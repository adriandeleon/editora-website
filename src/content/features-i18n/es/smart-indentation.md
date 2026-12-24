---
title: "Indentación inteligente"
summary: "<kbd>Enter</kbd> coloca la línea siguiente donde la espera el lenguaje, los cierres se alinean con sus aperturas y Retroceso borra una indentación de una sola pulsación."
description: "Indentación por lenguaje al pulsar Enter y al escribir un cierre, sangrías colgantes PEP 8 en Python y un Retroceso que borra la indentación de una sola pulsación."
alt: "Un archivo Python cuya nueva línea bajo una sentencia for se indenta automáticamente"
source: "f102d5a86747"
---

Pasas menos tiempo arreglando espacios en blanco: cada línea nueva empieza a la profundidad correcta para el lenguaje que escribes, y Retroceso quita una indentación de una sola pulsación.

- **Enter conserva la indentación** de la línea actual, y añade un nivel tras una apertura de bloque como `{`, un `:` final en Python o YAML, `do` o `then` en shell, o una etiqueta abierta.
- **Los pares se separan en un bloque.** Enter entre `{` y `}` pone el cursor en una línea indentada con el cierre bajado a la de abajo.
- **Los cierres se alinean.** Escribir `)`, `]`, `}` o una palabra clave de cierre como `end`, `fi` o `done` devuelve la línea a la altura de su apertura.

## En cada lenguaje

- **Python** sigue PEP 8: `else`, `except` y `finally` se alinean con su `if` o `try`, Enter tras `return` o `pass` sale un nivel, y un corchete abierto da una sangría colgante. **Tab** da a una línea la indentación que le daría Enter.
- **Los scripts de shell** se indentan como los dispone shfmt: los cuerpos de `case` se indentan, `fi`, `done` y `esac` se alinean, y la palabra de cierre de un here-document se queda en el margen para que bash la siga encontrando.
- **Los lenguajes con llaves** como Java, JavaScript y TypeScript indentan el cuerpo de un `case`, la única sentencia bajo un `if` sin llaves, el siguiente argumento de una llamada abierta y una cadena de llamadas con `.`. Enter dentro de `/** … */` lo continúa con ` * `.

## Retroceso y estilo de indentación

- **El Retroceso inteligente** borra toda la indentación de una línea de una sola pulsación y, en una línea en blanco indentada automáticamente, salta al final de la línea anterior. En Python y YAML, donde la indentación es sintaxis, quita un nivel cada vez.
- **Tabulaciones o espacios** se leen del archivo. Un archivo Python que los mezcla de una forma que Python rechaza muestra "sangría mixta" en la barra de estado.

Consulta la [guía de edición](/docs/editing/#auto-indent).
