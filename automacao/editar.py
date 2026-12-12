#!/usr/bin/env python3
"""Monta um vídeo vertical (1080x1920) a partir de uma pasta de história.

Pasta esperada:
  voz.mp3 (ou .wav/.m4a)  -> sua narração
  roteiro.txt             -> texto narrado (vira legenda)
  fundos/                 -> imagens (.jpg/.png) e/ou vídeos (.mp4/.mov)

Uso: python editar.py historias/minha-historia [--musica musica.mp3] [--saida video.mp4]
"""
import argparse, subprocess, sys, tempfile, re
from pathlib import Path

W, H, FPS = 1080, 1920, 30
IMG = {".jpg", ".jpeg", ".png", ".webp"}
VID = {".mp4", ".mov", ".mkv", ".webm"}


def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode:
        sys.exit(f"Erro no ffmpeg:\n{r.stderr[-1500:]}")
    return r.stdout


def duracao(arq):
    return float(run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                      "-of", "csv=p=0", str(arq)]).strip())


def tempo_ass(s):
    h, m = int(s // 3600), int(s % 3600 // 60)
    return f"{h}:{m:02d}:{s % 60:05.2f}"


def gerar_legendas(texto, total, destino, max_palavras=4):
    """Divide o roteiro em blocos curtos; o tempo é proporcional ao nº de letras."""
    palavras = texto.split()
    blocos = [" ".join(palavras[i:i + max_palavras]) for i in range(0, len(palavras), max_palavras)]
    pesos = [len(b) + 4 for b in blocos]  # +4 dá fôlego às frases curtas
    soma, t, linhas = sum(pesos), 0.0, []
    for b, p in zip(blocos, pesos):
        d = total * p / soma
        linhas.append(f"Dialogue: 0,{tempo_ass(t)},{tempo_ass(t + d)},Default,,0,0,0,,{b.upper()}")
        t += d
    cab = f"""[Script Info]
ScriptType: v4.00+
PlayResX: {W}
PlayResY: {H}

[V4+ Styles]
Format: Name,Fontname,Fontsize,PrimaryColour,OutlineColour,BackColour,Bold,Italic,Underline,StrikeOut,ScaleX,ScaleY,Spacing,Angle,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV,Encoding
Style: Default,DejaVu Sans,78,&H00FFFFFF,&H00000000,&H80000000,1,0,0,0,100,100,0,0,1,6,2,2,60,60,560,1

[Events]
Format: Layer,Start,End,Style,Name,MarginL,MarginR,MarginV,Effect,Text
"""
    Path(destino).write_text(cab + "\n".join(linhas) + "\n", encoding="utf-8")


def legendas_whisper(voz, destino, max_palavras=4):
    """Legendas sincronizadas palavra a palavra (pip install faster-whisper)."""
    from faster_whisper import WhisperModel
    segs, _ = WhisperModel("small", compute_type="int8").transcribe(str(voz), language="pt", word_timestamps=True)
    pal = [w for sg in segs for w in sg.words]
    linhas = []
    for i in range(0, len(pal), max_palavras):
        g = pal[i:i + max_palavras]
        fim = pal[i + max_palavras].start if i + max_palavras < len(pal) else g[-1].end
        txt = " ".join(w.word.strip() for w in g).upper()
        linhas.append(f"Dialogue: 0,{tempo_ass(g[0].start)},{tempo_ass(fim)},Default,,0,0,0,,{txt}")
    base = Path(destino).read_text(encoding="utf-8").split("[Events]")[0]
    Path(destino).write_text(base + "[Events]\nFormat: Layer,Start,End,Style,Name,MarginL,MarginR,MarginV,Effect,Text\n" + "\n".join(linhas) + "\n", encoding="utf-8")


def clipe(arq, dur, saida):
    """Converte uma imagem/vídeo em clipe vertical de `dur` segundos."""
    ajuste = f"scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H}"
    if arq.suffix.lower() in IMG:
        frames = int(dur * FPS)
        vf = (f"scale=2160:3840:force_original_aspect_ratio=increase,crop=2160:3840,"
              f"zoompan=z='min(zoom+0.0006,1.15)':d={frames}:s={W}x{H}:fps={FPS},"
              f"fade=t=in:d=0.4,fade=t=out:st={max(dur-0.4,0):.2f}:d=0.4")
        entrada = ["-i", str(arq)]
    else:
        vf = f"{ajuste},fps={FPS},fade=t=in:d=0.4,fade=t=out:st={max(dur-0.4,0):.2f}:d=0.4"
        entrada = ["-stream_loop", "-1", "-i", str(arq)]
    run(["ffmpeg", "-y", *entrada, "-t", f"{dur:.2f}", "-vf", vf, "-an",
         "-c:v", "libx264", "-pix_fmt", "yuv420p", "-preset", "veryfast", str(saida)])


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("pasta")
    ap.add_argument("--musica")
    ap.add_argument("--saida")
    ap.add_argument("--whisper", action="store_true", help="sincroniza legendas pela transcrição da voz")
    a = ap.parse_args()

    pasta = Path(a.pasta)
    voz = next((p for e in ("mp3", "wav", "m4a", "ogg") for p in pasta.glob(f"voz.{e}")), None)
    if not voz:
        sys.exit("Falta voz.mp3 (ou .wav/.m4a) na pasta.")
    roteiro = (pasta / "roteiro.txt").read_text(encoding="utf-8")
    fundos = sorted(p for p in (pasta / "fundos").iterdir() if p.suffix.lower() in IMG | VID)
    if not fundos:
        sys.exit("Coloque imagens/vídeos em fundos/.")

    total = duracao(voz) + 0.8  # respiro no final
    saida = Path(a.saida) if a.saida else pasta / "video.mp4"
    por_cena = max(total / len(fundos), 2.0)

    with tempfile.TemporaryDirectory() as tmp:
        tmp = Path(tmp)
        lista, restante, i = [], total, 0
        while restante > 0.05:  # repete os fundos se a voz for longa
            d = min(por_cena, restante)
            c = tmp / f"c{i:03d}.mp4"
            clipe(fundos[i % len(fundos)], d, c)
            lista.append(f"file '{c}'")
            restante -= d
            i += 1
        (tmp / "lista.txt").write_text("\n".join(lista))
        gerar_legendas(re.sub(r"\s+", " ", roteiro).strip(), duracao(voz), tmp / "leg.ass")
        if a.whisper:
            legendas_whisper(voz, tmp / "leg.ass")

        entradas = ["-f", "concat", "-safe", "0", "-i", str(tmp / "lista.txt"), "-i", str(voz)]
        if a.musica:
            entradas += ["-stream_loop", "-1", "-i", a.musica]
            # música a 50% do volume da voz, com fade-out no fim
            audio = (f"[2:a]volume=0.5,afade=t=out:st={total-2:.2f}:d=2[m];"
                     f"[1:a]apad[vz];[vz][m]amix=inputs=2:duration=first:normalize=0[a]")
        else:
            audio = "[1:a]apad[a]"
        filtro = f"[0:v]ass={tmp / 'leg.ass'}[v];{audio}"
        run(["ffmpeg", "-y", *entradas, "-filter_complex", filtro, "-map", "[v]", "-map", "[a]",
             "-t", f"{total:.2f}", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "20",
             "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", str(saida)])
    print(f"Pronto: {saida} ({total:.1f}s)")


if __name__ == "__main__":
    main()
