#!/usr/bin/env python3
"""Genera voz.mp3 a partir de guion.json usando edge-tts (gratis, sin API key).

Uso:
    python scripts/generar_voz.py videos/<tema>
    python scripts/generar_voz.py videos/<tema> --voz es-MX-JorgeNeural
    python scripts/generar_voz.py videos/<tema> --rate -5% --pitch -2Hz

Lee las frases de guion.json (limpia * y |), las une con una linea en blanco
entre cada frase (asi taller.py separa los cortes) y escribe voz.mp3 en la
carpeta del video (o el nombre que diga "voz" en guion.json).
"""
import sys, json, asyncio
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent

from cierre import CIERRE_FRASES


def limpio(s):
    return s.replace('*', '').replace('|', ' ')

async def generar(texto, salida, voz, rate, pitch):
    import edge_tts
    comm = edge_tts.Communicate(texto, voice=voz, rate=rate, pitch=pitch)
    await comm.save(str(salida))

def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    d = Path(sys.argv[1])
    if not d.is_absolute():
        d = RAIZ / d
    guion = d / 'guion.json'
    if not guion.exists():
        sys.exit(f'No existe {guion}')

    g = json.loads(guion.read_text(encoding='utf-8'))
    # Opciones por video. Los guiones anteriores conservan la voz predeterminada.
    opciones = g.get('voz_opciones', {})
    voz = opciones.get('voz', 'es-MX-JorgeNeural')
    rate = opciones.get('rate', '-4%')
    pitch = opciones.get('pitch', '-2Hz')
    args = sys.argv[2:]
    for i, a in enumerate(args):
        if a == '--voz' and i + 1 < len(args): voz = args[i + 1]
        if a == '--rate' and i + 1 < len(args): rate = args[i + 1]
        if a == '--pitch' and i + 1 < len(args): pitch = args[i + 1]

    frases = [limpio(f) for f in g['frases']] + ([limpio(f) for f in CIERRE_FRASES] if g.get('cierre', False) else [])
    texto = '\n\n'.join(frases)  # linea en blanco = pausa que taller.py usa para cortar

    salida = d / (g.get('voz') or 'voz.mp3')
    print(f'Generando {salida.name} con voce {voz} ({len(frases)} frases)...')
    asyncio.run(generar(texto, salida, voz, rate, pitch))
    mb = salida.stat().st_size / 1e6
    print(f'Listo: {salida} ({mb:.2f} MB)')
    print('Sigue: python scripts/taller.py voz', d)

if __name__ == '__main__':
    main()
