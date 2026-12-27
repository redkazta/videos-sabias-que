# Cómo dibujar las escenas

`escenas.js` define `function escena(t)`. Se llama en cada cuadro; `t` son los segundos. Todo se dibuja en un lienzo de 1080x1920 con `g` (contexto 2D). Cada cuadro se dibuja desde cero, así que nada de `Math.random` ni variables que se acumulen: usa `t` y `rnd(i)`.

**Zonas:** letrero arriba en y=290; dibujo entre y=380 y 1330; subtítulos en y=1420 (automáticos). Abajo de 1600 y pegado a la derecha tapan los botones de TikTok.

## Tiempo
- `SC(t)` número de frase actual · `PR(k,t)` avance 0 a 1 de la frase k · `PR(k,t,j)` avance de k hasta que empieza j
- `M0(i)` `E0(i)` inicio y fin de la frase i · `C0(i)` cambio de escena (un poco antes de la voz) · `D` segundo del golpe
- `ss(a,b,t)` va suave de 0 a 1 entre los segundos a y b · `mix(a,b,q)` mezcla · `back(q)` entra con rebote · `cl(x)` limita a 0..1 · `mc('#aaa','#bbb',q)` mezcla colores

## Base
- `grad(a,b)` fondo degradado · `glow(x,y,r,'255,200,90',fuerza)` luz · `rr(x,y,w,h,r,relleno,borde,grosor)` · `ell(x,y,rx,ry,color)` · `line(x1,y1,x2,y2,grosor,color)` · `poly([[x,y],…],relleno,borde,grosor)` · `curva([x,y, cx,cy, x,y,…],grosor,color)`
- `txt(s,x,y,tam,color,'900')` · `at(x,y,escala,()=>{…},giro)` dibuja centrado en 0,0 · `cam(zoom,cx,cy,()=>{…})` cámara
- Deja siempre `g.globalAlpha=1` al terminar.

## Catálogo (míralo en catalogo.jpg)
**Personas:** `guy({girl,m,worry,lx,ly,shut,red,sweat,col,col2,lit})` ocupa toda la pantalla: `m` boca de -1 a 1, `worry` cejas, `lx/ly` mirada, `lit` 0 oscuro. `him(t,opciones,dx,dy)` igual pero respira. `duo(t,{him:{…},her:{…}})`, `trio(t,q,{him,her})` (q: llega el tercero). `walker(x,y,s,t,color)` y `herWalk(…)` siluetas caminando, `body(x,y,s,t,{m,k,back,h})`, `nightRoom(t,luz)`.
Mujer: `{girl:1,col:'#c94a5a',col2:'#a23545'}`. El otro: `{...OT}`. Para achicar: `at(x,y,.5,()=>{g.translate(-540,-960);guy({…})})`.
**Cosas** `(x,y,escala,…)`: `cel16(x,y,s,{scr:1},()=>cara16({m,shut,lx}))` celular · `mon(x,y,s,()=>{…})` monitor · `phone(t,t0,[{s:'texto',y:680,t:seg,r:1}],'en línea')` chat completo · `reloj(x,y,radio,avance)` · `glass(x,y,s,nivel,t)` · `pila(x,y,w,h,nivel,color)` · `heart(x,y,s,color)` · `flame(x,y,s,t)` · `handMatch(x,y,s,{lit,t})` · `bolt` `doc` `bote` `disco(x,y,s,t)` `pencil(x,y,s,giro)` `atom` `trash` `dumb` `bulb(x,y,s,on,t)` `drop7(x,y,s,color)` `cel` (célula) `house(x,y,s,luz,t)` `tree(x,y,s,{t})` `pot` `sunf(x,y,s,giro,t)` `eye(t,oscuro,pupila)` `earth(x,y,r,t)` `moon(x,y,r)` `star(x,y,s,t)` `comet(x,y,s,giro,t)` `cloud(x,y,s)`
**Animales** `(x,y,s,t,{…})`: `dog` `duck` `bird` `peng` `crow` `octo` `lob`; `fish7(x,y,s,giro,t)` `moth(x,y,s,giro,t)`
**Fondos:** `day(t)` `noche(t)` `sky(t)` `forest(t)` `ice(t)` `seaB(t)` `sea(y,t)` `road(t)` `circ(t)` `mesa()` `gymB(t)` `vein(t)` `paper(t)` `fondo(a,b,t)`+`suelo(y,color,sombra)`; encima: `rain(t)` `snow(t)` `motes(t,n,color,alfa)` `embers(t,n)` `rays(…)`
**Letreros:** `pill(s,t0,t)` · `chip(s,x,y,fondo,color,t0,t,tam)` · `sello(s,y,t0,t,color,tam,ancho)` · `tag(s,x,y,color,t0,t,tam)` · `voz(x,y,s,color,t0,t,tam)` globo de diálogo · `bar(x,y,w,avance,color,s)` · `split(()=>izq,()=>der,t)` + `lab(s,x)` · `palo(x,y,s,q)` · `cruz(x,y,s,color,q)`
**Efectos:** `hit(t,C0(k))` oscurón del golpe · `fadeOut(t)` en la última escena · `humo(x,y,t)` · `splash(x,y,t0,t)` · `cracks(t)`

**Primera persona** (lo que ve el personaje con sus ojos): `parpadeo(t,C0(k))` abre los ojos al empezar la escena · `vineta()` oscurece las orillas · `manosCel(t,()=>{…})` sus manos con el celular; dentro se dibuja la pantalla, entre x=322-758 y y=584-1396.

## Tercera y primera persona
Combínalas: primero se ve al personaje y, cuando la frase habla de lo que él ve o siente, se cambia a sus ojos. Orden dentro de la escena: fondo, cosas, manos, `vineta()` y al final `parpadeo(t,C0(k))`. Usa 3 a 6 escenas en primera persona, no todas. En la del golpe funciona muy bien verla a ella de frente, con la mirada de él.

Si el dato es sobre una parte del cuerpo, dibuja al personaje completo y no la pieza suelta: sola se ve rara.

## Lo que se ve bien
- Una idea por escena, grande y centrada. Se debe entender sin sonido.
- Algo se mueve siempre: respira, parpadea, avanza, o la cámara se acerca: `cam(1.03+.05*p,540,900,…)`.
- El cambio importante cae con la palabra clave: `M0(k)+.6`, no al inicio de la escena.
- Ponle ojos y boca al objeto protagonista: se vuelve personaje.
- Si lo que necesitas no está en el catálogo, dibújalo con `at` + `poly`, `ell`, `line` y `curva`, colores planos y borde oscuro grueso.
- De la escena del golpe en adelante: `noche(t)`, personas y `hit(t,C0(k))`. La última lleva `fadeOut(t)`.
- Los letreros no deben tapar caras, subtítulos ni el gancho.
