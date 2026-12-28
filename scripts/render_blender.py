#!/usr/bin/env python3
"""Render one editorial 3D still per spoken scene with the video's Blender script."""
from __future__ import annotations

import json
import os
import shutil
import subprocess
import sys
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


def fail(message: str) -> None:
    raise SystemExit(message)


def main() -> None:
    if len(sys.argv) != 2:
        fail("Uso: python scripts/render_blender.py videos/mi_tema")
    folder = (ROOT / sys.argv[1]).resolve() if not Path(sys.argv[1]).is_absolute() else Path(sys.argv[1]).resolve()
    scene_script = folder / "blender_scene.py"
    if not scene_script.is_file():
        fail(f"No existe el renderizador de escenas {scene_script}")
    try:
        phrases = json.loads((folder / "guion.json").read_text(encoding="utf-8"))["frases"]
    except (OSError, KeyError, json.JSONDecodeError) as exc:
        fail(f"No se pudo leer guion.json para contar las placas: {exc}")

    blender = shutil.which("blender")
    if not blender:
        fail("Falta Blender. En Ubuntu Actions: sudo apt-get install blender")
    out = folder / "trabajo" / "plates"
    out.mkdir(parents=True, exist_ok=True)
    for stale in out.glob("scene_*.jpg"):
        stale.unlink()

    command = [
        blender, "--background", "--factory-startup", "--threads", os.getenv("BLENDER_THREADS", "2"),
        "--python", str(scene_script), "--", "--out", str(out),
    ]
    result = subprocess.run(command, cwd=ROOT)
    if result.returncode:
        fail(f"Blender terminó con código {result.returncode}; revisa el error anterior.")
    plates = sorted(out.glob("scene_*.jpg"))
    if len(plates) != len(phrases):
        fail(f"El guion tiene {len(phrases)} frases y Blender produjo {len(plates)} placas en {out}.")
    print(f"Placas 3D listas: {len(plates)} escenas en {out}")


if __name__ == "__main__":
    main()
