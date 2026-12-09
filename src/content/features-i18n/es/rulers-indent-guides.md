---
title: "Reglas y guías de sangría"
summary: "Reglas en cualquier columna, con su propio conjunto por lenguaje, y guías tenues en cada nivel de indentación, que continúan a través de las líneas en blanco."
description: "Reglas de columna globales o por lenguaje, y guías de sangría en cada nivel que atraviesan las líneas en blanco y se mantienen alineadas con cualquier fuente."
alt: "Un archivo Rust con reglas en las columnas 60 y 80 y guías de sangría a lo largo de cada bloque anidado"
source: "b69830c7c5cb"
---

Ve de un vistazo tu límite de longitud de línea y a qué bloque pertenece una línea, en cualquier archivo, fuente o tamaño de tabulación.

## Reglas

- **Cualquier columna.** Una regla en la columna 80 por defecto, o tantas como quieras, como `80, 120`, configuradas en **Ajustes → Editor → Visualización** o con **Editor: Establecer reglas…**.
- **Por lenguaje.** Da a un tipo de archivo sus propias columnas, como `java: 100; python: 79, 88`, con **Editor: Establecer reglas para este lenguaje…**. Un lenguaje sin columnas no muestra reglas.
- **Desde el proyecto.** Un `max_line_length` de [`.editorconfig`](/features/editorconfig/) sustituye a la primera regla, y `off` las oculta todas.

## Guías de sangría

- **Una línea en cada nivel** de indentación, para que los bloques anidados sean fáciles de seguir. Las guías atraviesan las líneas en blanco dentro de un bloque, siguen los colores del tema y se saltan las líneas plegadas.
- **Siempre en su columna**, medidas sobre el texto ya maquetado, así que siguen alineadas con tabulaciones de cualquier ancho, con una fuente proporcional y cuando los números de línea se ensanchan.
- **Baratas a cualquier tamaño.** Su coste depende de las líneas en pantalla, no de la longitud del archivo.

Ambas se ocultan en el [modo Zen](/features/zen-mode/) y en el [modo de interfaz simple](/features/simple-ui-mode/), y se mantienen en el [modo Experto](/features/expert-mode/). Muéstralas u ocúltalas con **Ver: Alternar reglas** y **Ver: Alternar guías de sangría**.

**Activadas por defecto.** Desactívalas en **Ajustes → Editor → Visualización**. Consulta la [guía de reglas y guías de sangría](/docs/configuration/#rulers-and-indent-guides).
