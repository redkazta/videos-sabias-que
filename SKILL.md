---
name: videos-sabias-que
description: 'Crea videos verticales animados "¿Sabías que…?" para TikTok, Reels y Shorts: dato curioso real y serio, con cierre que invita a seguir la página. Úsala para su guion, voz, animación o edición.'
---

# Videos "¿Sabías que…?"

Convierte un tema en un MP4 vertical (1080x1920, 30 cuadros por segundo) con guion, subtítulos, animación dibujada por código, voz, efectos y música que sube y explota al final. La persona normalmente no programa: háblale sencillo, en español, y corre tú los comandos.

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
3. **Guion.** Lee `referencias/guion.md`. Enséñaselo y espera su visto bueno: la voz puede costar créditos.
4. **Crea el video:** `taller.py nuevo videos/mi_tema` y llena `guion.json` (abajo está el formato).
5. **Voz.** `taller.py texto videos/mi_tema` escribe `texto_para_la_voz.txt`. Lee `referencias/voz.md`. Pide una sola toma.
   Mientras llega la voz puedes avanzar con `taller.py prueba …`, que inventa los tiempos.
6. **Tiempos reales:** `taller.py voz videos/mi_tema`. Revisa la lista: cada frase debe coincidir con su trozo. Si marca REVISAR, corrige con `arreglos`.
7. **Animación.** Lee `referencias/dibujos.md` y mira `referencias/catalogo.jpg`. Escribe `escenas.js`: una escena distinta por frase, que muestre justo lo que se dice. Combina tercera y primera persona cuando ayude. `ejemplos/bateria/` es un video completo: úsalo como nivel de calidad, no lo copies.
8. **Revisa con tus ojos:** `taller.py hoja videos/mi_tema` y abre `trabajo/hoja.jpg`. Corrige lo que se encime, se corte o no se entienda, y repite. No pases al video final sin esto.
9. **Final:** `taller.py mezcla videos/mi_tema` y luego `taller.py video videos/mi_tema`. Tarda alrededor de un minuto o más, según la computadora.
10. **Entrega** el MP4, un texto corto para publicar y 3 o 4 hashtags del tema. Pídele que lo escuche completo: tú no puedes oírlo.

`taller.py cuadro videos/mi_tema 12.5 13` saca cuadros sueltos. `todo` corre voz, mezcla y video cuando `escenas.js` ya está revisado.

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
- `final_clip`: video opcional para el final; dura `dura_final`. Sin él sale `final_texto` con un corazón. Se puede cambiar redefiniendo `finalAnimado=(d,L)=>{…}` en `escenas.js`.
- `arreglos`: solo si una frase quedó mal cortada. Inicio y fin en segundos del audio original.

## Reglas
- **Nunca aceleres la voz.** Si queda largo, quita palabras al guion. El video entero debe durar entre 35 y 46 segundos.
- La música está en silencio hasta el segundo 2, entra muy bajita y explota al terminar la última frase. El programa ya lo hace.
- Tono serio e informativo de principio a fin: sin corazones, parejas, chistes ni comparaciones con "ella". El cierre es el CTA fijo de comenta/comparte/síguenos que ya dibuja el motor.
- Usa solo música, clips e imágenes que la persona pueda usar. Si quiere una canción conocida, recuérdale que la plataforma puede silenciar o no monetizar el video, y que es más seguro agregarla desde la biblioteca de TikTok o Instagram.
- No dibujes personajes con dueño, logos ni personas reales.
- No prometas vistas ni que será viral.
- Pide permiso antes de instalar, descargar o gastar créditos.
