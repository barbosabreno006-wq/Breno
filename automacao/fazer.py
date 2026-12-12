#!/usr/bin/env python3
"""Tudo em um comando.

  python fazer.py nova "ideia da história" nome   -> cria pasta + roteiro
  python fazer.py video nome [--musica m.mp3] [--whisper]  -> monta o MP4 (precisa de voz.mp3 e fundos/)
"""
import subprocess, sys
from pathlib import Path

aqui = Path(__file__).parent
if len(sys.argv) < 3 or sys.argv[1] not in ("nova", "video"):
    sys.exit(__doc__)
if sys.argv[1] == "nova":
    ideia, nome = sys.argv[2], sys.argv[3]
    subprocess.run([sys.executable, aqui / "roteiro.py", "escrever", ideia, aqui / "historias" / nome], check=True)
else:
    subprocess.run([sys.executable, aqui / "editar.py", aqui / "historias" / sys.argv[2], *sys.argv[3:]], check=True)
