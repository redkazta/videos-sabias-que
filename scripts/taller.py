#!/usr/bin/env python3
"""Taller de videos "¿Sabias que...?".  Uso:  python taller.py ORDEN carpeta_del_video
ordenes: revisar | nuevo | texto | prueba | voz | hoja | cuadro | mezcla | video | todo"""
import sys, os, json, base64, asyncio, subprocess, shutil, re
from cierre import CIERRE_FRASES
from math import gcd
from pathlib import Path
try: sys.stdout.reconfigure(encoding='utf-8')
except Exception: pass
AQUI = Path(__file__).resolve().parent.parent
SR, FPS = 48000, 30
FALTA = []
try:
    import numpy as np, soundfile as sf
    from scipy.signal import butter, sosfilt, resample_poly
except ImportError as e: FALTA.append(str(e))
try: from PIL import Image
except ImportError as e: FALTA.append(str(e))
try: from playwright.async_api import async_playwright
except ImportError as e: FALTA.append(str(e))

def ffmpeg():
    f = shutil.which('ffmpeg')
    if f: return f
    try:
        import imageio_ffmpeg; return imageio_ffmpeg.get_ffmpeg_exe()
    except ImportError: sys.exit('No encuentro ffmpeg. Corre: python -m pip install imageio-ffmpeg')
def ff(*a):
    r = subprocess.run([ffmpeg(), '-hide_banner', '-loglevel', 'error', '-y', *map(str, a)], capture_output=True, text=True, encoding='utf-8', errors='replace')
    if r.returncode: sys.exit('ffmpeg fallo: ' + r.stderr[-800:])
def limpio(s): return s.replace('*', '').replace('|', ' ')

BASE = dict(titulo='', golpe_frase=None, frases=[], efectos=[], voz='voz.mp3', arreglos={}, cancion=None, cancion_golpe=None,
            cancion_dura=None, final_clip=None, final_texto='AMOR', dura_final=8, gancho='¿SABÍAS QUE…?', dura_max=55.0)
class Video:
    def __init__(s, d):
        s.d = Path(d).resolve(); p = s.d/'guion.json'
        if not p.exists(): sys.exit(f'No existe {p}. Primero: python taller.py nuevo "{d}"')
        try: s.c = {**BASE, **json.loads(p.read_text(encoding='utf-8'))}
        except json.JSONDecodeError as e: sys.exit(f'guion.json tiene un error de escritura: {e}')
        s.F = s.c['frases'] + (CIERRE_FRASES if s.c.get('cierre', False) else []); n = len(s.F)
        if n < 4: sys.exit('guion.json necesita al menos 4 frases')
        s.g = s.c['golpe_frase'] if s.c['golpe_frase'] is not None else n-4
        if not 0 < s.g < n: sys.exit('golpe_frase debe ser el numero de la frase donde llega el golpe (la primera es 0)')
        s.t = s.d/'trabajo'; s.t.mkdir(exist_ok=True)
        if s.c['cancion'] and s.c['cancion_golpe'] is None: sys.exit('Pusiste cancion pero falta cancion_golpe: el segundo de la cancion donde explota')
        s.fin = float(s.c['cancion_dura'] or s.c['dura_final'])
        if s.c['final_clip']: s.fin = float(s.c['dura_final'])
        s.c['dura_final'] = s.fin
    def ruta(s, r):
        q = Path(r); q = q if q.is_absolute() else s.d/q
        if not q.exists(): sys.exit(f'No encuentro el archivo {q}')
        return q
    def tiempos(s):
        p = s.t/'tiempos.json'
        if not p.exists(): sys.exit('Faltan los tiempos: corre antes "voz" (o "prueba" si aun no hay audio)')
        J = json.loads(p.read_text(encoding='utf-8'))
        if len(J['tm']) != len(s.F): sys.exit('El guion cambio de numero de frases: vuelve a correr "voz" o "prueba"')
        return J

# ---------- voz
def subtitulos(F, tm, D):
    cap = []
    for tx, (a, b) in zip(F, tm):
        Q = tx.split('|'); l = [len(limpio(p))+3 for p in Q]; q = a
        for j, p in enumerate(Q): w = q+(b-a)*l[j]/sum(l); cap.append([q-.04, w-.04, p]); q = w
    for i in range(len(cap)): cap[i][1] = min(cap[i][1]+.3, cap[i+1][0] if i+1 < len(cap) else D-.06)
    return [dict(a=round(a, 3), b=round(b, 3), s=x, y=1420) for a, b, x in cap]
def guarda(v, tm, D, real):
    (v.t/'tiempos.json').write_text(json.dumps(dict(tm=tm, D=D, real=real, cap=subtitulos(v.F, tm, D)), ensure_ascii=False), encoding='utf-8')
def prueba(v):
    t, tm = .26, []
    for i, f in enumerate(v.F):
        d = max(.6, len(limpio(f))/16.5); tm.append([round(t, 3), round(t+d, 3)]); t += d+(1.1 if i+1 == v.g else .5)
    D = round((tm[-1][1]+.36)*FPS)/FPS; guarda(v, tm, D, False); print(f'Tiempos de prueba (sin voz): golpe en {D:.1f} s, video de {D+v.fin:.1f} s')
def carga(p, t, mono=False):
    w = t/('_'+re.sub(r'\W', '_', Path(p).stem)+'.wav'); ff('-i', p, '-ar', SR, *(['-ac', 1] if mono else ['-ac', 2]), w)
    x, _ = sf.read(str(w), always_2d=True); w.unlink(); return x[:, 0] if mono else x
def voz(v):
    x = carga(v.ruta(v.c['voz']), v.t, True); x = x/(np.abs(x).max()+1e-9)*.85
    h = SR//100; r = np.sqrt(np.convolve(x**2, np.ones(2*h)/(2*h), 'same')[::h]); act = r > max(.008, .02*np.percentile(r, 95)*3)
    S, i = [], 0
    while i < len(act):
        if act[i]:
            j = i
            while j < len(act) and act[j]: j += 1
            if S and i-S[-1][1] < 9: S[-1][1] = j
            else: S.append([i, j])
            i = j
        else: i += 1
    S = [[a/100, b/100] for a, b in S if b-a > 4]
    if not S: sys.exit('El audio de voz parece estar en silencio')
    # donde la voz corrio dos frases, ofrece cortes en los puntos mas callados
    P = []
    for a, b in S:
        cuts = []
        if b-a > 1.5:
            m = np.convolve(r, np.ones(3)/3, 'same')
            for k in range(int(a*100)+45, int(b*100)-45):
                if m[k] < .035 and m[k] == m[max(0, k-14):k+15].min() and (not cuts or k/100-cuts[-1] > .2): cuts.append(k/100)
        e = [a, *cuts, b]; P += list(zip(e[:-1], e[1:]))
    S = P; N, K = len(S), len(v.F)
    if N < K: sys.exit(f'Solo distingo {N} trozos de voz para {K} frases. Genera la voz con una linea en blanco entre frases.')
    L = np.array([len(limpio(f))+4+6*f.count(',')+6*f.count('. ') for f in v.F], float); ritmo = sum(b-a for a, b in S)/L.sum()
    G = [S[i+1][0]-S[i][1] for i in range(N-1)]+[1]; c = np.cumsum([0]+[b-a for a, b in S])
    ds = np.cumsum([0]+[max(0, q-.22) for q in G])
    best = np.full((K+1, N+1), 1e9); best[0, 0] = 0; bk = {}
    for p in range(1, K+1):
        ex = L[p-1]*ritmo
        for e in range(p, N+1):
            for s in range(p-1, e):
                if best[p-1, s] > 1e8: continue
                q = best[p-1, s]+((c[e]-c[s]-ex)/(.3+.25*ex))**2+2.2*(ds[e-1]-ds[s])-2.5*min(G[e-1], .7)
                if q < best[p, e]: best[p, e] = q; bk[p, e] = s
    R, e = [], N
    for p in range(K, 0, -1): s = bk[p, e]; R.insert(0, [S[s][0], S[e-1][1]]); e = s
    for k, ab in (v.c['arreglos'] or {}).items(): R[int(k)] = [float(ab[0]), float(ab[1])]
    for i in range(K-1):
        if R[i+1][0] < R[i][1]-.001: sys.exit(f'Las frases {i} y {i+1} se enciman; revisa "arreglos"')
    g0 = np.array([R[i+1][0]-R[i][1] for i in range(K-1)]); pegada = g0 < .03
    g = np.minimum(.95, g0); g[v.g-1] = 1.5; g[K-2] = max(.55, g[K-2]); g[pegada] = 0; mn = np.where(pegada, 0, .14)
    sp = sum(b-a for a, b in R); D0 = max(24, min(v.c['dura_max'], .62+sp+g.sum()*.75)); av = D0-.62-sp; lo, hi = 0, 1.15
    for _ in range(50):
        m = (lo+hi)/2
        if np.maximum(mn, g*m).sum() > av: hi = m
        else: lo = m
    g = np.maximum(mn, g*lo); D = float(np.ceil((.62+sp+g.sum())*FPS)/FPS); y = np.zeros(int((D+.6)*SR)); t, tm = .26, []
    for i, (a, b) in enumerate(R):
        pi, pf = i > 0 and pegada[i-1], i < K-1 and pegada[i]
        pre = 0 if pi else min(.08, (g[i-1] if i else .16)/2, a); post = 0 if pf else (min(.2, g[i]*.55) if i < K-1 else .22)
        z = x[int((a-pre)*SR):int((b+post)*SR)].copy(); q = int((.002 if pi else .02)*SR); z[:q] *= np.linspace(0, 1, q); q = int((.002 if pf else .05)*SR); z[-q:] *= np.linspace(1, 0, q)
        if i == K-1: z *= 1.2
        o = int((t-pre)*SR); n = min(len(z), len(y)-o); y[o:o+n] += z[:n]; tm.append([round(t, 3), round(t+b-a, 3)]); t += b-a+(g[i] if i < K-1 else 0)
    sf.write(str(v.t/'voz.wav'), y/np.abs(y).max()*.85, SR); guarda(v, tm, D, True)
    print(f'Golpe en {D:.1f} s, video de {D+v.fin:.1f} s. Frases (segundos en el audio original):'); raro = 0
    for i, (a, b) in enumerate(R):
        q = (b-a)/(L[i]*ritmo); m = '' if .62 < q < 1.6 else '   <-- REVISAR'; raro += bool(m)
        print(f'  {i:2d}  {a:6.2f}-{b:6.2f}  {limpio(v.F[i])}{m}')
    if raro: print('Hay frases con duracion rara. Corrige con "arreglos": {"3": [inicio, fin]} en guion.json y repite "voz".')
    if D+v.fin > 60: print('AVISO: pasa de 60 s; quita palabras al guion.')

# ---------- mezcla
def musica_muestra(D, fin):
    """Musica original sintetizada: tranquila y, en el golpe, entra completa. Regresa audio y segundo del golpe."""
    N = int((D+fin+1)*SR); t = np.arange(N)/SR; y = np.zeros(N); beat = .5; o = D % (beat*8)
    ac = [(57, 60, 64), (53, 57, 60), (48, 52, 55), (55, 59, 62)]; f = lambda n: 440*2**((n-69)/12); rng = np.random.default_rng(1)
    def put(a, s, z=1):
        i = int(s*SR)
        if i < 0: a = a[-i:]; i = 0
        n = min(len(a), N-i)
        if n > 0: y[i:i+n] += z*a[:n]
    c = int(np.ceil(D/(beat*4)))+1
    for k in range(-c, int(fin/(beat*4))+1):
        s = D+k*beat*4; q = np.arange(int(beat*4.2*SR))/SR; env = np.minimum(1, q*4)*np.minimum(1, (q[-1]-q)*5); A = ac[k % 4]; on = k >= 0
        put(sum(np.sin(2*np.pi*f(n)*q)+.4*np.sin(2*np.pi*f(n)*1.004*q) for n in A)*env, s, .10 if on else .08)
        for j in range(8):
            e = np.arange(int(.5*SR))/SR; n = A[(j*2) % 3]+12*(1+j % 2); put(np.sin(2*np.pi*f(n)*e)*np.exp(-e*7), s+j*beat/2, .14 if on else .09)
        if on:
            for j in range(4):
                e = np.arange(int(.35*SR))/SR; put(np.sin(2*np.pi*(50*e+7*(1-np.exp(-e*30))))*np.exp(-e*9), s+j*beat, .75)
                w = rng.normal(size=int(.06*SR)); put(w*np.exp(-np.arange(len(w))/SR*60), s+(j+.5)*beat, .10)
                b = np.arange(int(beat*SR))/SR; put(np.tanh(2*np.sin(2*np.pi*f(A[0]-24)*b))*np.exp(-b*2.5), s+j*beat, .28)
    return np.repeat(y[:, None], 2, 1), D
def mezcla(v):
    J = v.tiempos(); tm, D = J['tm'], J['D']; K = len(tm); END = D+v.fin; N = int(round(END*SR)); tt = np.arange(N)/SR; T = lambda d: np.arange(int(d*SR))/SR
    vo = np.zeros(N)
    if J['real']:
        x, _ = sf.read(str(v.t/'voz.wav')); vo[:min(N, len(x))] = x[:N]; vo = sosfilt(butter(2, 70, 'high', fs=SR, output='sos'), vo); a = np.abs(vo) > .02; vo *= 10**(-17/20)/np.sqrt((vo[a]**2).mean())
    else: print('AVISO: aun no hay voz; el audio lleva solo musica y efectos.')
    rng = np.random.default_rng(3); fx = np.zeros(N); fil = lambda y, c, k: sosfilt(butter(2, c, k, fs=SR, output='sos'), y)
    def put(y, t, a):
        i = max(0, int(t*SR)); n = min(len(y), N-i)
        if n > 0: fx[i:i+n] += a*y[:n]
    def pop(t): q = T(.13); put(np.sin(2*np.pi*(420*q+900*q*q))*np.exp(-q*32), t, .15)
    def aire(t): q = T(.45); put(fil(rng.normal(size=len(q)), [500, 3500], 'band')*np.sin(np.pi*q/.45)**2, t-.2, .12)
    def golpe(t, a=.3): q = T(.9); put(np.sin(2*np.pi*(48*q+3.2*(1-np.exp(-q*18))))*np.exp(-q*5), t, a)
    def clic(t, a=.28): q = T(.05); put(fil(rng.normal(size=len(q)), 1800, 'high')*np.exp(-q*110), t, a)
    def bip(t): q = T(.14); put(np.sin(2*np.pi*880*q)*np.minimum(1, q*200)*np.exp(-q*14), t, .07)
    def baja(t): q = T(.45); put(np.sin(2*np.pi*(620*q-560*q*q))*np.exp(-q*5), t, .11)
    def reloj(t): [clic(t+i*.22, .13) for i in range(4)]
    def toc(t):
        for i in (0, .22): q = T(.16); put(np.sin(2*np.pi*165*q)*np.exp(-q*30)+.4*np.sin(2*np.pi*410*q)*np.exp(-q*50), t+i, .45)
    M = dict(pop=pop, aire=aire, golpe=golpe, clic=clic, bip=bip, baja=baja, reloj=reloj, toc=toc)
    for n, i, d in v.c['efectos']:
        if n not in M: sys.exit(f'Efecto desconocido "{n}". Hay: {", ".join(M)}')
        if not 0 <= i < K: sys.exit(f'El efecto {n} apunta a la frase {i}, que no existe')
        M[n](tm[i][0]+d)
    golpe(tm[v.g][0]-.12, .5); [aire(tm[i][0]) for i in range(v.g+1, K)]
    if v.c['cancion']: S0, CI = carga(v.ruta(v.c['cancion']), v.t), float(v.c['cancion_golpe'])
    else: S0, CI = musica_muestra(D, v.fin); print('Sin cancion propia: uso la musica de muestra, que es original.')
    o = int((CI-D)*SR); pad = max(0, -o); o = max(0, o); s = np.pad(S0[o:o+max(0, N-pad)], ((pad, 0), (0, 0))); s = np.pad(s, ((0, N-len(s)), (0, 0)))
    if len(S0) < int((CI+v.fin)*SR)-SR//2: print('AVISO: la cancion se acaba antes que el video; baja cancion_dura.')
    p = (s**2).mean(1); w = SR//2; c = np.cumsum(np.r_[np.zeros(w), p, np.zeros(w)]); rms = np.sqrt(np.maximum((c[2*w:]-c[:-2*w])/(2*w), 1e-8))[:N]
    X = [0, 2, 7, tm[v.g//2][1]+3, tm[v.g-1][0], tm[v.g][0], tm[K-1][0], D-.01]; Y = [-48, -46, -41, -37, -31, -26, -19, -15]; X = np.maximum.accumulate(np.array(X)+np.arange(8)*1e-4)
    g = 10**(np.interp(tt, X, Y)/20)/np.maximum(rms, .01)*np.interp(tt, [0, 2, 4.5], [0, 0, 1])
    ref = np.sqrt(max(1e-8, p[int(D*SR):int((END-.2)*SR)].mean())); k = np.clip((tt-(D-.01))/.02, 0, 1); g = (g*(1-k)+10**(-11/20)/ref*k)*np.interp(tt, [0, END-.35, END-.02], [1, 1, 0])
    out = s*g[:, None]+(vo+fx)[:, None]; out = np.where(np.abs(out) > .7, np.sign(out)*(.7+.2*np.tanh((np.abs(out)-.7)/.2)), out)
    sf.write(str(v.t/'mezcla.wav'), out, SR); print(f'Mezcla lista: la musica entra en el segundo 2, sube y explota en {D:.1f} s')

# ---------- imagen
async def abre(p):
    """Abre el navegador de Playwright; si no esta, usa Chrome, Edge o un Chromium que ya exista."""
    try: return await p.chromium.launch()
    except Exception as e: primero = e
    otros = [dict(channel='chrome'), dict(channel='msedge')]
    otros += [dict(executable_path=x) for x in map(shutil.which, ('chromium', 'chromium-browser', 'google-chrome')) if x]
    r = os.environ.get('PLAYWRIGHT_BROWSERS_PATH')
    if r and Path(r).is_dir(): otros += [dict(executable_path=str(x)) for n in ('chrome', 'headless_shell', 'chrome-headless-shell') for x in Path(r).glob('*/*/'+n)]
    for o in otros:
        try: return await p.chromium.launch(**o)
        except Exception: pass
    raise primero
async def pagina(p, v, J):
    if not (v.d/'escenas.js').exists(): sys.exit(f'Falta {v.d/"escenas.js"}')
    placas = []
    if (v.d/'blender_scene.py').exists():
        placas = sorted((v.t/'plates').glob('scene_*.jpg'))
        if len(placas) != len(J['tm']):
            sys.exit(f'Faltan placas de Blender: hay {len(placas)} para {len(J["tm"])} frases. Corre: python scripts/render_blender.py {v.d}')
        placas = ['data:image/jpeg;base64,' + base64.b64encode(x.read_bytes()).decode('ascii') for x in placas]
    cutout = v.d/'wombat_cutout.png'
    sujeto = 'data:image/png;base64,' + base64.b64encode(cutout.read_bytes()).decode('ascii') if cutout.exists() else None
    b = await abre(p); q = await b.new_page(); err = []; q.on('pageerror', lambda e: err.append(str(e)))
    await q.goto((AQUI/'assets'/'lienzo.html').as_uri()); await q.add_script_tag(content=(v.d/'escenas.js').read_text(encoding='utf-8'))
    if err: sys.exit('escenas.js tiene un error: '+err[0])
    cfg = {**{k: v.c[k] for k in ('final_texto', 'dura_final', 'gancho')},
           'cierre_n': (len(CIERRE_FRASES) if v.c.get('cierre', False) else 0), 'placas': placas, 'sujeto': sujeto}
    await q.evaluate('([a,b,c,d])=>init(a,b,c,d)', [J['tm'], J['D'], J['cap'], cfg]); return q
async def foto(q, t):
    try: return base64.b64decode((await q.evaluate(f'shot({t})'))[23:])
    except Exception as e: sys.exit(f'escenas.js fallo en el segundo {t:.2f}: {str(e)[:500]}')
async def fotos(v, ts):
    async with async_playwright() as p:
        q = await pagina(p, v, v.tiempos()); return [await foto(q, t) for t in ts]
def hoja(v):
    import io
    J = v.tiempos(); ts = [a+(b-a)*.8 for a, b in J['tm']]+[J['D']-.3]+([] if v.c['final_clip'] else [J['D']+1.2]); I = [Image.open(io.BytesIO(x)).resize((300, 533)) for x in asyncio.run(fotos(v, ts))]
    n = 6; H = Image.new('RGB', (n*300, -(-len(I)//n)*533)); [H.paste(im, (i % n*300, i//n*533)) for i, im in enumerate(I)]; H.save(v.t/'hoja.jpg', quality=88); print(f'Revisa la hoja de escenas: {v.t/"hoja.jpg"} (de izquierda a derecha, una por frase)')
def cuadro(v, ts):
    for t, x in zip(ts, asyncio.run(fotos(v, ts))): f = v.t/f'cuadro_{t:.2f}.jpg'; f.write_bytes(x); print(f)
COD = '-c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -r 30 -video_track_timescale 15360'.split()
async def tramo(p, v, J, i, a, b):
    q = await pagina(p, v, J); f = v.t/f'tramo{i}.mp4'
    o = await asyncio.create_subprocess_exec(ffmpeg(), '-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-vf', 'scale=out_range=tv,format=yuv420p', *COD, str(f), stdin=subprocess.PIPE)
    for k in range(a, b): o.stdin.write(await foto(q, k/FPS)); await o.stdin.drain()
    o.stdin.close()
    if await o.wait(): sys.exit('ffmpeg fallo al armar el video')
def video(v):
    J = v.tiempos()
    if not (v.t/'mezcla.wav').exists(): sys.exit('Falta la mezcla: corre "mezcla"')
    clip = v.c['final_clip']; N = round((J['D']+(0 if clip else v.fin))*FPS); n = max(1, min(4, (os.cpu_count() or 2)//2 or 1, N)); n = max(n, min(2, os.cpu_count() or 1)); e = [N*i//n for i in range(n+1)]
    async def go():
        async with async_playwright() as p: await asyncio.gather(*[tramo(p, v, J, i, e[i], e[i+1]) for i in range(n)])
    print(f'Dibujando {N} cuadros...'); asyncio.run(go()); L = [f'tramo{i}.mp4' for i in range(n)]
    if clip:
        ff('-i', v.ruta(clip), '-t', v.fin, '-an', '-vf', f'scale=1080:1920:force_original_aspect_ratio=decrease,pad=1080:1920:-1:-1:black,setsar=1,fps=30,tpad=stop_mode=clone:stop_duration={v.fin},format=yuv420p', '-t', v.fin, *COD, v.t/'final.mp4'); L.append('final.mp4')
    (v.t/'lista.txt').write_text(''.join(f'file {x}\n' for x in L)); nom = re.sub(r'[^\w -]', '', v.c['titulo'] or v.d.name).strip().replace(' ', '_'); out = v.d/f'{nom}.mp4'
    ff('-f', 'concat', '-i', v.t/'lista.txt', '-i', v.t/'mezcla.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-af', 'alimiter=limit=0.89:level=0', '-ar', SR, '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', out)
    [(v.t/x).unlink() for x in L]
    if not J['real']: print('OJO: este video NO lleva voz (tiempos de prueba).')
    print(f'LISTO: {out}  ({(N/FPS)+(v.fin if clip else 0):.1f} s, {out.stat().st_size/1e6:.1f} MB)')

def revisar():
    print('Python', sys.version.split()[0]); ok = not FALTA
    for f in FALTA: print('FALTA:', f)
    try: ff('-version'); print('ffmpeg: bien')
    except SystemExit as e: ok = False; print(e)
    if not FALTA:
        async def t():
            async with async_playwright() as p: b = await abre(p); await b.close()
        try: asyncio.run(t()); print('navegador para dibujar: bien')
        except Exception as e: ok = False; print('FALTA el navegador. Corre: python -m playwright install chromium\n', str(e)[:300])
    print('TODO LISTO' if ok else 'Instala lo que falta: python -m pip install -r "%s"' % (AQUI/'scripts'/'requisitos.txt')); sys.exit(0 if ok else 1)
def nuevo(d):
    d = Path(d); d.mkdir(parents=True, exist_ok=True)
    if (d/'guion.json').exists(): sys.exit('Ese video ya existe; no lo sobrescribo.')
    (d/'guion.json').write_text(json.dumps({**{k: x for k, x in BASE.items() if k not in ('dura_max',)}, 'titulo': d.name, 'frases': ['¿*Sabías* *que* …'], 'golpe_frase': 0}, ensure_ascii=False, indent=1), encoding='utf-8')
    shutil.copy(AQUI/'assets'/'plantilla_escenas.js', d/'escenas.js'); print('Creado', d.resolve())
def main():
    if len(sys.argv) < 2: sys.exit(__doc__)
    o = sys.argv[1]
    if o == 'revisar': return revisar()
    if FALTA: sys.exit('Faltan programas: '+'; '.join(FALTA)+'\nCorre: python taller.py revisar')
    if len(sys.argv) < 3: sys.exit(__doc__)
    if o == 'nuevo': return nuevo(sys.argv[2])
    v = Video(sys.argv[2])
    if o == 'texto':
        x = '\n\n'.join(limpio(f) for f in v.F); (v.d/'texto_para_la_voz.txt').write_text(x, encoding='utf-8'); print(x+f'\n\n({len(x)} caracteres)'); return
    if o == 'cuadro': return cuadro(v, [float(t) for t in sys.argv[3:]])
    F = dict(prueba=[prueba], voz=[voz], hoja=[hoja], mezcla=[mezcla], video=[video], todo=[voz, mezcla, video])
    if o not in F: sys.exit(__doc__)
    for f in F[o]: f(v)
if __name__ == '__main__': main()
