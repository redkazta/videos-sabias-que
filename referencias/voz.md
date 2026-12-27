# La voz

Cualquier audio sirve (mp3, wav, m4a): ElevenLabs, otro programa o la propia persona grabándose con el celular. Guárdalo en la carpeta del video con el nombre puesto en `"voz"`.

**Tono:** grave y neutro, como alguien que te cuenta algo de noche. Sin gritar, sin susurrar y sin tristeza actuada. Usa siempre la misma voz: la gente la reconoce.

**En ElevenLabs (cuenta de la persona):**
- Elige una voz con acento de su país, narrador, tono grave.
- Estabilidad alta (alrededor de 0.85 a 0.9) y similitud 0.75.
- Pega `texto_para_la_voz.txt` tal cual: la línea en blanco entre frases crea las pausas que el programa usa para cortar.
- Una sola toma. Dile antes cuántos caracteres son; se cobran de sus créditos.
- Si hay un conector de ElevenLabs en la sesión, puedes generarla tú, con su permiso. Nunca pidas contraseñas ni claves por el chat.
- Para vender o monetizar, la persona debe revisar que su plan permita uso comercial.

**Si sale mal cortada:** corre `voz` y mira la lista. Con `"arreglos": {"4": [12.30, 14.05]}` fijas el inicio y fin de esa frase. Si hay muchas mal, casi siempre es porque la voz dijo algo distinto al guion.
