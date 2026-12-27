#!/usr/bin/env python3
"""Crea la carpeta de un video nuevo copiando la estructura base.

Uso:
    python scripts/nuevo_video.py videos/mi_tema "Mi tema"

Crea:
    videos/mi_tema/guion.json     (base editable, con titulo = nombre)
    videos/mi_tema/escenas.js     (plantilla para programar animaciones)
"""
import sys, json, shutil
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
PLANTILLA = RAIZ / 'assets' / 'plantilla_escenas.js'
BASE = {
    'titulo': '', 'golpe_frase': None, 'frases': ['¿*Sabías* *que* …'],
    'efectos': [], 'voz': 'voz.mp3', 'arreglos': {},
    'cancion': None, 'cancion_golpe': None, 'cancion_dura': None,
    'final_clip': None, 'final_texto': 'AMOR', 'dura_final': 8,
    'gancho': '¿SABÍAS QUE…?', 'dura_max': 36.5,
}

def main():
    if len(sys.argv) < 2:
        sys.exit('Uso: python scripts/nuevo_video.py videos/<tema> ["Titulo"]')
    d = Path(sys.argv[1])
    if not d.is_absolute():
        d = RAIZ / d
    titulo = sys.argv[2] if len(sys.argv) > 2 else d.name.replace('_', ' ')

    if d.exists() and (d / 'guion.json').exists():
        sys.exit(f'Ese video ya existe: {d}. No lo sobrescribo.')

    d.mkdir(parents=True, exist_ok=True)
    g = dict(BASE)
    g['titulo'] = titulo
    (d / 'guion.json').write_text(
        json.dumps(g, ensure_ascii=False, indent=1), encoding='utf-8')
    shutil.copy(PLANTILLA, d / 'escenas.js')
    print(f'Creado {d}')
    print('  - guion.json   (agrega frases, efecto, etc.)')
    print('  - escenas.js   (define function escena(t) con tus animaciones)')

if __name__ == '__main__':
    main()
