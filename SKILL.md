---
name: videos-sabias-que
description: 'Crea videos verticales animados "¿Sabías que…?" para TikTok, Reels y Shorts: dato curioso real y serio, con cierre que invita a seguir la página. Úsala para su guion, voz, animación o edición.'
---

# Videos "¿Sabías que…?"

Convierte un tema en un MP4 vertical (1080x1920, 30 cuadros por segundo) con guion, ilustración animada, voz, efectos y música que sube y explota al final. La imagen debe explicar el dato con objetos bien construidos, composición clara, profundidad y luz; los subtítulos no sustituyen la ilustración. La persona normalmente no programa: háblale sencillo, en español, y corre tú los comandos.

`SKILL` es la carpeta de este archivo. Usa `python` o `python3`, el que exista. Trabaja siempre en la carpeta de la persona (por ejemplo `videos/mi_tema`), nunca dentro de `SKILL`.

## Primera vez
Corre `python SKILL/scripts/taller.py revisar`. Si falta algo, avisa qué vas a instalar y, con su permiso:
`python -m pip install -r SKILL/scripts/requisitos.txt` y, solo si sigue faltando el navegador, `python -m playwright install chromium`. El programa también sabe usar Chrome o Edge si ya están instalados.

**Dónde estás corriendo:**
- *En la computadora de la persona (Claude Code o la app):* guarda todo en su carpeta y dale la ruta.
- *En claude.ai (nube):* trabaja en tu carpeta de trabajo y entrégale el MP4 como archivo para descargar. Pídele que adjunte ahí la voz y la canción. Si el navegador no abre y la red no deja instalarlo, dilo claro y recomiéndale Claude Code en su computadora.

## Pasos

1. **Tema.** Pregunta lo que falte: tema (o propón 5 datos) y si tiene canción propia.
2. **Verifica el dato** en internet con dos fuentes confiables antes de escribir. Si no se confirma, cambia de dato. Dile las fuentes.
3. **Guion y dirección.** Lee `referencias/guion.md`. Antes de producir, prepara un brief visual con el nivel de detalle de `ideas/abejas-y-el-cero.md`: una ficha global de estilo, guion numerado y una ficha de dirección por cada frase hablada. Enséñale el guion y espera su visto bueno: la voz puede costar créditos. No reduzcas la entrega a una sinopsis o una lista de temas.
4. **Crea el video:** `taller.py nuevo videos/mi_tema` y llena `guion.json` (abajo está el formato).
5. **Voz.** `taller.py texto videos/mi_tema` escribe `texto_para_la_voz.txt`. Lee `referencias/voz.md`. Pide una sola toma. Mientras llega la voz puedes avanzar con `taller.py prueba …`, que inventa los tiempos.
6. **Tiempos reales:** `taller.py voz videos/mi_tema`. Revisa la lista: cada frase debe coincidir con su trozo. Si marca REVISAR, corrige con `arreglos`.
7. **Ilustración y animación.** Si el dato depende de un animal, producto, objeto reconocible, anatomía o mecanismo, construye sus planos principales como láminas 3D de Blender en `videos/mi_tema/blender_scene.py`. Usa Cycles en CPU para producir una imagen `scene_00.jpg`, `scene_01.jpg` y así una por frase; `scripts/render_blender.py videos/mi_tema` las deja en `trabajo/plates/`. Luego `escenas.js` las anima con cámara suave, rótulos y gráficos 2D. Usa Canvas solo para subtítulos, rótulos, diagramas simples y detalles de movimiento. No resuelvas el tema con óvalos, curvas y una etiqueta cuando el guion pide un animal o un mecanismo reconocible. Si un plano es abstracto, haz que lo siga siendo a propósito y explica visualmente qué representa.
8. **Revisa con tus ojos:** corre `taller.py hoja videos/mi_tema` y abre `trabajo/hoja.jpg`. Revisa cada frase como un cuadro terminado: sujeto reconocible, gesto/acción correcta, silueta limpia, contraste, zonas seguras y relación con la narración. Cada frase debe tener una composición o escala distinta cuando cambia la idea. Si el objeto parece un garabato, un emoji o una forma genérica, vuelve al modelo y a la luz; no lo tapes con más texto. Corrige y repite. No pases al video final sin revisar la hoja.
9. **Final:** `taller.py mezcla videos/mi_tema` y luego `taller.py video videos/mi_tema`. Tarda alrededor de un minuto o más, según la computadora.
10. **Entrega** el MP4, un texto corto para publicar, 3 o 4 hashtags del tema y las fuentes del dato. Pídele que lo escuche completo: tú no puedes oírlo.

`taller.py cuadro videos/mi_tema 12.5 13` saca cuadros sueltos. `todo` corre voz, mezcla y video cuando `escenas.js` ya está revisado.

## Estándar de ilustración

- Elige una dirección visual concreta y mantenla: documental de naturaleza, maqueta de estudio, diorama, ilustración científica o la que mejor explique el tema. No cambies el acabado entre planos sin una razón narrativa.
- Modela los rasgos que hacen reconocible al sujeto: proporción general, perfil, patas, ojos, material y textura. Revisa primero una imagen de prueba antes de crear las otras escenas. Una esfera con ojos no cuenta como personaje terminado.
- Construye profundidad con primer plano, sujeto y fondo; separa el sujeto del fondo con luz principal, relleno suave y contraluz/acento. Mantén el rostro, la pieza o el fenómeno importante como el área de mayor contraste y evita fondos ruidosos detrás.
- Da a cada frase una acción visible. Para procesos, cambia el estado del modelo de escena a escena: una misma toma genérica repetida trece veces no cuenta como cobertura.
- Para un personaje orgánico con pelaje o anatomía detallada, usa una ilustración original de `image_gen` como recorte PNG maestro cuando la herramienta esté disponible. Reutiliza el mismo recorte y escala/encuádralo distinto; no vuelvas a inventar el personaje en cada plano. Blender aporta sets, materiales, diagramas, luz, sombras y movimiento alrededor de esa figura.
- Mantén título y subtítulos en Canvas para conservar bordes nítidos. Deja espacio deliberado arriba para el rótulo y abajo para subtítulos y CTA. No incrustes texto generado dentro de la imagen 3D.
- Las reconstrucciones científicas deben verse como modelos explicativos, no como fotografías del experimento. Mantén las proporciones plausibles, marca incertidumbre cuando exista y no añadas órganos o pasos que la fuente no respalde.
- Evita renderizar los 30 cuadros por segundo con Cycles en el runner estándar. Renderiza una placa por frase con Cycles CPU y usa movimiento de cámara, cortes, overlays y composición con el taller actual. El runner estándar de GitHub Actions se debe tratar como CPU; no diseñes el flujo suponiendo una GPU.

## Brief visual obligatorio

Antes de animar, concreta la intención visual para que otra persona o agente pueda ejecutarla sin adivinar. Por cada idea documenta:

- **Promesa y límite factual:** qué aprenderá la audiencia y qué no se debe insinuar. Separa hallazgo, reconstrucción visual e inferencia.
- **Ficha global:** formato, paleta, fondos, tratamiento de personajes y objetos, cámara, ritmo, continuidad, tipografía y zonas seguras. Usa la imagen de referencia que aporte la persona para orientar el cierre; describe lo que de hecho aparece en ella y no contradigas la referencia por una suposición.
- **Guion final numerado:** conserva una frase por segmento de voz y marcas de énfasis compatibles con `guion.json`.
- **Ficha por frase:** intervalo estimado; texto literal de voz; encuadre y composición; elementos en primer plano, medio y fondo; acción antes, durante y al final de la frase; movimiento de cámara; cambio de plano o transición con su segundo/ palabra gatillo; texto en pantalla; subtítulo; sonido; continuidad con la frase anterior; y error visual que debe evitarse.
- **Correspondencia directa:** cada sustantivo o acción importante del audio debe tener representación visible. Si una frase enumera pasos, especifica un microplano por paso en el mismo segmento y el orden de aparición.
- **Validación:** fuentes, advertencias de precisión, duración y una lista corta de control visual.

Los segundos son estimados hasta que exista una voz grabada. No afirmes sincronía exacta antes de medir esa voz con el taller. Para una escena 3D, define en la ficha qué se modela, su pose, escala relativa, cámara, lente/encuadre, material, textura, luz y espacio reservado para texto. No des por válido un objeto solo porque ya está creado: renderiza una prueba, mírala y ajusta forma y contraste.

### Flujo Blender para GitHub Actions

1. Crea `videos/mi_tema/blender_scene.py` con una escena de Blender por frase del guion. El script escribe `trabajo/plates/scene_00.jpg` en orden y sin texto horneado. La misma versión de Blender debe poder ejecutarlo localmente y en Actions.
2. Usa Blender 4.5 LTS fijado en el workflow, Cycles CPU y dos hilos en el runner estándar. Denoise con OpenImageDenoise cuando la distribución oficial lo incluye. Produce láminas verticales 720×1280; el taller compone el MP4 final a 1080×1920. Sube las muestras solo si una placa de prueba muestra ruido.
3. Corre `python scripts/render_blender.py videos/mi_tema`, después `python scripts/taller.py hoja videos/mi_tema`. El taller exige el mismo número de láminas que frases para no publicar un render a medias.
4. Revisa `trabajo/hoja.jpg`. Si una escena está mal encuadrada, repetida, poco legible o visualmente floja, corrige Blender y vuelve a renderizar. Solo después corre `mezcla` y `video`.

El runner `ubuntu-latest` no es una máquina gráfica dedicada: no se debe asumir GPU. El modo background de Blender permite renderizar sin interfaz; las placas únicas por frase aprovechan Cycles sin pagar el coste de renderizar cientos de cuadros completos. Revisa las referencias oficiales al cambiar esta ruta: [Blender: renderizado por línea de comandos](https://docs.blender.org/manual/en/latest/advanced/command_line/render.html), [Cycles: muestreo y denoise](https://docs.blender.org/manual/en/4.5/render/cycles/render_settings/sampling.html), [GitHub: hardware de runners](https://docs.github.com/en/actions/reference/runners/github-hosted-runners).

## guion.json
```json
{
 "titulo": "El archivo",
 "gancho": "¿SABÍAS QUE…?",
 "frases": ["¿*Sabías* *que* cuando borras|un *archivo*…", "en realidad *no* se *borra?*"],
 "golpe_frase": 11,
 "efectos": [["pop", 0, 0.3], ["golpe", 1, 0.4]],
 "voz": "voz.mp3",
 "arreglos": {"9": [22.09, 23.58]},
 "cancion": "mi_cancion.mp3", "cancion_golpe": 54.07, "cancion_dura": 10,
 "final_clip": null, "final_texto": "AMOR", "dura_final": 8
}
```
- `*palabra*` sale en rojo (marca cada palabra, no la frase entera). `|` corta el subtítulo en dos.
- Las frases se cuentan desde 0. `golpe_frase` marca el último tramo del dato (antes del cierre).
- `efectos`: nombre, frase y segundos después de que empieza. Hay `pop aire golpe clic bip baja reloj toc`. Uno o dos por frase. Los del golpe final salen solos.
- `cancion_golpe`: segundo de la canción que debe caer justo al terminar la última frase (el coro o el grito). `cancion_dura`: cuánto suena después. Pregúntale el segundo a la persona; no lo inventes.
- Sin canción se usa una música de muestra original, generada por el programa.
- `final_clip`: video opcional para el final; dura `dura_final`. Sin él se usa la tarjeta de cierre del canal con `final_texto` y el CTA. Se puede cambiar redefiniendo `finalAnimado=(d,L)=>{…}` en `escenas.js`.
- `arreglos`: solo si una frase quedó mal cortada. Inicio y fin en segundos del audio original.

## Reglas
- **Nunca aceleres la voz.** Si queda largo, quita palabras al guion. El video entero debe durar entre 35 y 46 segundos.
- La música está en silencio hasta el segundo 2, entra muy bajita y explota al terminar la última frase. El programa ya lo hace.
- Tono serio e informativo de principio a fin: sin corazones en la explicación, parejas, chistes ni comparaciones con "ella". Si la referencia o el cierre del canal lleva un corazón, consérvalo solo como parte de ese CTA visual; no lo conviertas en evidencia o metáfora del dato. El cierre es el CTA fijo de comenta/comparte/síguenos que ya dibuja el motor.
- Usa solo música, clips e imágenes que la persona pueda usar. Si quiere una canción conocida, recuérdale que la plataforma puede silenciar o no monetizar el video, y que es más seguro agregarla desde la biblioteca de TikTok o Instagram.
- No dibujes personajes con dueño, logos ni personas reales.
- No prometas vistas ni que será viral.
- Pide permiso antes de instalar, descargar o gastar créditos.
