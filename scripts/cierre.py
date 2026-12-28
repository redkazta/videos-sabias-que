# -*- coding: utf-8 -*-
"""Closing fijo (voz + subtitulos) que se anexa al final de todos los videos.

Se usa tanto en scripts/taller.py (tiempos/subtitulos) como en
scripts/generar_voz.py (texto que se lee en voz alta).
"""

# Frases del cierre. Se muestran como subtitulos y la voz las dice.
CIERRE_FRASES = [
    "¡*Espera!*|Si te *gustó*|este video,|¡*recomiéndanos*|a tus *amigos!*",
    "¡*Compártelo*|con alguien|que *necesite*|saber esto!",
    "¡*Síguenos*|para más|datos *curiosos*|que te van|a *volar*|la *cabeza!*",
    "Y *déjanos*|un *comentario:*|¿*tú* lo *sabías?*",
    "¡*Dale*|*like*|y *comenta!*",
    "¡*Nosotros*|traemos|el *dato,*|y tú|traes|la *curiosidad!*",
]

# Texto en pantalla de la pantalla final (lo dibuja finalAnimado)
CIERRE_PANTALLA = (
    "Si te gustó este video, ¡recomiéndanos a tus amigos! "
    "Compártelo con alguien que necesite saber esto, "
    "síguenos para más datos curiosos y déjanos un comentario: ¿tú lo sabías? "
    "¡Comenta, comparte y dale like! Nosotros traemos el dato, tú traes la curiosidad."
)
