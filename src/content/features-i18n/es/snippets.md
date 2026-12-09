---
title: "Fragmentos"
summary: "Escribe un prefijo corto, pulsa <kbd>Tab</kbd> y rellena los huecos. Plantillas al estilo de VS Code y TextMate, incluidas para 35 lenguajes."
description: "Fragmentos al estilo de VS Code y TextMate con tabulaciones, campos reflejados, opciones y variables, incluidos para 35 lenguajes, más los tuyos en Ajustes."
alt: "El selector Insertar fragmento con fragmentos Java como main, class, record, enum y method"
source: "8bbeb2e57d01"
---

El código repetitivo se escribe con unas pocas pulsaciones: escribe un disparador corto como `fori` o `main`, pulsa **Tab** y rellena los huecos que el fragmento te deja.

## Usa un fragmento

- **Expande** un disparador con **Tab**, o elige uno por su nombre en **Fragmento: Insertar…** (`C-c i` en el mapa de teclado de Emacs, `Ctrl+J` en el de IntelliJ, `Cmd+J` en macOS).
- **Rellena los campos.** Los marcadores de posición quedan seleccionados para que escribas encima, **Tab** y **Shift+Tab** pasan de un campo a otro, y los campos repetidos se actualizan a la vez.
- **Elige de una lista** cuando un campo ofrece opciones, y termina en la posición final del cursor cuando acabas.
- **Sabe dónde estás.** Los campos aparecen recuadrados, y la barra de estado muestra "Fragmento 2/3".

## Se expande solo donde quieres

- **No en comentarios ni en cadenas**, ni en un nombre de miembro tras un `.`, así que ahí Tab indenta o completa como siempre.
- **No en mitad de una frase en prosa.** En Markdown y en texto plano, un disparador que parece una palabra solo se expande cuando está solo en su línea; la ventana de autocompletado lo sigue ofreciendo.
- **Por delante de otras sugerencias.** Un disparador escrito completo gana a una sugerencia en línea del diccionario o de la IA, y encabeza la lista de autocompletado del servidor de lenguaje.

## Qué viene incluido

Hay fragmentos para 35 lenguajes, además de un conjunto para cualquier archivo. Usan los modismos de cada lenguaje: los fragmentos de shell escriben pruebas `[ ]` con `sh` o `dash` y `[[ ]]` con bash, y el conjunto de Java cubre declaraciones con el nombre del archivo, loggers, streams, bloques de texto y pruebas de JUnit 5.

## Tus propios fragmentos

- **Añade o cambia fragmentos** de cualquier lenguaje en **Ajustes → Fragmentos**, o en `~/.editora/snippets/<language>.json`. Tu fragmento sustituye a uno incluido con el mismo disparador.
- **Desactiva** un fragmento incluido que no quieras nunca.

Consulta la [guía de fragmentos](/docs/snippets-templates/#snippets).
