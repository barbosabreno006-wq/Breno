# Automação de vídeos de histórias emocionantes

Requer: `ffmpeg` (e `pip install anthropic` + `ANTHROPIC_API_KEY` só para o roteiro).

1. **Ideias:** `python roteiro.py ideias 10`
2. **Roteiro:** `python roteiro.py escrever "ideia escolhida" historias/pai-na-estacao`
3. Grave sua narração lendo o `roteiro.txt` e salve como `historias/pai-na-estacao/voz.mp3`
4. Coloque imagens/vídeos em `historias/pai-na-estacao/fundos/` (ordem alfabética = ordem das cenas)
5. **Montar:** `python editar.py historias/pai-na-estacao --musica musica/triste.mp3` (ou `python fazer.py video pai-na-estacao`; `--whisper` sincroniza a legenda pela voz, requer `pip install faster-whisper`)
   -> gera `video.mp4` vertical 1080x1920 com legendas, zoom suave, música a 50% da voz.

Legendas: tempo distribuído pelo tamanho do texto (funciona offline). Se a narração
tiver pausas longas, dá para trocar por transcrição com Whisper.
