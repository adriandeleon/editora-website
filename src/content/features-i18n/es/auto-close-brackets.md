---
title: "Cierre automático y emparejamiento de corchetes"
summary: "Al escribir <code>([{</code> o comillas se inserta el cierre, puedes escribir encima para saltarlo, envolver una selección, y Retroceso borra un par vacío. El corchete junto al cursor se resalta junto con su pareja."
description: "Corchetes y comillas se cierran al escribir, se sobrescriben al teclear el cierre, envuelven una selección y se borran en pareja. El corchete del cursor muestra su pareja."
alt: "Un script de Python cuya última línea tiene corchetes y comillas cerrados automáticamente alrededor del cursor"
source: "db57c8bfcc00"
---

Los corchetes y las comillas se ocupan de sí mismos: el cierre aparece al escribir la apertura, y nunca acabas con uno de más o de menos.

- **Se cierran al escribir.** Escribir `(`, `[`, `{`, `"`, `'` o `` ` `` añade el cierre y deja el cursor entre ambos.
- **Escribes encima del cierre** cuando está junto al cursor, así que teclearlo tú no hace ningún daño.
- **Envuelven una selección** cuando escribes una apertura con texto seleccionado.
- **Se borran en pareja.** Retroceso dentro de un par vacío elimina ambas mitades.
- **No estorban.** Un corchete solo se empareja donde cabe un cierre, así que `(` escrito delante de `foo` da `(foo`, y el apóstrofo de `don't` se deja tal cual.
- **Conocen las cadenas de Python.** Una comilla tras un prefijo como `f` o `rb` se empareja, y la tercera comilla de `"""` añade la triple comilla de cierre.
- **Muestran la pareja.** Cuando el cursor está junto a un corchete, este y su pareja se resaltan.

Consulta la [guía de corchetes y comillas](/docs/editing/#brackets-and-quotes).
