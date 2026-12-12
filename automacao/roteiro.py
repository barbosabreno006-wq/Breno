#!/usr/bin/env python3
"""Gera ideias e roteiros de histórias emocionantes (pt-BR) com Claude.

Requer: pip install anthropic  e  export ANTHROPIC_API_KEY=...
  python roteiro.py ideias 10
  python roteiro.py escrever "Um pai que ..." historias/pai
"""
import sys
from pathlib import Path
import anthropic

MODELO = "claude-sonnet-5-5"
cli = anthropic.Anthropic()


def pedir(prompt):
    r = cli.messages.create(model=MODELO, max_tokens=2000,
                            messages=[{"role": "user", "content": prompt}])
    return r.content[0].text.strip()


if len(sys.argv) < 2:
    sys.exit(__doc__)
if sys.argv[1] == "ideias":
    n = sys.argv[2] if len(sys.argv) > 2 else "10"
    print(pedir(f"Dê {n} ideias de histórias curtas emocionantes (superação, família, gratidão, "
                "reencontros) para vídeos verticais de 45-60s em português do Brasil. "
                "Uma linha cada, com um gancho forte."))
elif sys.argv[1] == "escrever":
    ideia, pasta = sys.argv[2], Path(sys.argv[3])
    texto = pedir(f"Escreva o roteiro narrado (130-160 palavras, português do Brasil, frases curtas, "
                  f"gancho nos 3 primeiros segundos, final que emociona) da história: {ideia}. "
                  "Responda SÓ com o texto a ser narrado, sem títulos nem marcações.")
    (pasta / "fundos").mkdir(parents=True, exist_ok=True)
    (pasta / "roteiro.txt").write_text(texto, encoding="utf-8")
    print(texto, f"\n\nSalvo em {pasta}/roteiro.txt. Grave a voz como {pasta}/voz.mp3 e ponha imagens em {pasta}/fundos/")
