#!/usr/bin/env python3
"""Arranque para Google Colab: clona/actualiza el repo, instala y revisa.

Uso en una celda de Colab:
    !python colab_setup.py
    (con REPO_URL en variable de entorno o editando REPO_URL abajo)

Sin argumentos funciona; también acepta:
    python colab_setup.py <url-del-repo> [<rama>] [<carpeta-destino>]
"""
import os, sys, subprocess, shutil
from pathlib import Path

# EDITAR: pon aquí la URL de tu repo cuando lo crees en GitHub.
REPO_URL = os.environ.get('VSQ_REPO_URL', 'https://github.com/TU_USUARIO/videos-sabias-que.git')
BRANCH = os.environ.get('VSQ_BRANCH', 'main')
DESTINO = os.environ.get('VSQ_DIR', '/content/videos-sabias-que')

def run(cmd, cwd=None, check=True):
    print('>', ' '.join(cmd), flush=True)
    r = subprocess.run(cmd, cwd=cwd, text=True, capture_output=True)
    if r.stdout: print(r.stdout, flush=True)
    if r.stderr: print(r.stderr, flush=True)
    if check and r.returncode: sys.exit(f'falló: {cmd[0]} (código {r.returncode})')
    return r

def main():
    url = sys.argv[1] if len(sys.argv) > 1 else REPO_URL
    branch = sys.argv[2] if len(sys.argv) > 2 else BRANCH
    dest = Path(sys.argv[3] if len(sys.argv) > 3 else DESTINO)

    # 1) clonar o actualizar
    if (dest / '.git').exists():
        run(['git', 'fetch', 'origin', branch], cwd=dest)
        run(['git', 'reset', '--hard', f'origin/{branch}'], cwd=dest)
    else:
        dest.parent.mkdir(parents=True, exist_ok=True)
        run(['git', 'clone', '--depth', '1', '--branch', branch, url, str(dest)])

    # 2) dependencias Python
    req = dest / 'scripts' / 'requisitos.txt'
    if req.exists():
        run([sys.executable, '-m', 'pip', 'install', '-q', '-r', str(req)])

    # 3) navegador para dibujar (Chromium de Playwright)
    run([sys.executable, '-m', 'playwright', 'install', 'chromium'],
        check=False)
    # ffmpeg de sistema para concat/encode si imageio no lo encuentra
    if not shutil.which('ffmpeg'):
        subprocess.run('apt-get update -qq && apt-get install -y -qq ffmpeg',
                       shell=True, check=False)

    # 4) chequeo
    r = subprocess.run([sys.executable, str(dest / 'scripts' / 'taller.py'), 'revisar'],
                       cwd=str(dest), text=True, capture_output=True)
    print(r.stdout)
    if r.stderr: print(r.stderr)
    print('Todo listo en', dest, '-> ahora: python scripts/taller.py <orden> videos/<tema>')
    return r.returncode

if __name__ == '__main__':
    sys.exit(main())
