---
title: "Comandos de línea y herramientas de texto"
summary: "Inserta, elimina, selecciona y sangra líneas completas en cada cursor; ordena, filtra y quita duplicados de las líneas; codifica, decodifica y escapa la selección; incrementa el número de cada cursor."
description: "Comandos de línea que actúan en cada cursor, más ordenación, filtrado, conversión de mayúsculas, codificación Base64 y URL e incremento de números."
alt: "Doce líneas Map.entry seleccionadas en un archivo Java con el selector Manipulación de cadenas filtrado por sort"
source: "214fafb3a7d8"
---

Las pequeñas ediciones que haces todo el día, como comandos que funcionan en **cada cursor** y se deshacen en un solo paso.

## Comandos de línea

- **Insertar línea debajo** (`Ctrl+Enter`) abre una línea nueva y sangrada bajo la actual, esté donde esté el cursor en ella; **Insertar línea encima** (`Ctrl+Shift+Enter`) abre una encima.
- **Eliminar línea** (`Ctrl+Shift+K`, `Ctrl+Y` en el mapa de teclado de IntelliJ) elimina la línea, o todas las líneas que toca una selección, y mantiene la columna del cursor. No toca el portapapeles ni el kill ring.
- **Seleccionar línea** (`Ctrl+L`) selecciona la línea completa; vuelve a pulsarlo para añadir la siguiente.
- **Aumentar sangría de líneas** / **Reducir sangría de líneas** (`Ctrl+]` / `Ctrl+[`) desplazan la línea según la unidad de sangría del archivo, esté donde esté el cursor.
- **Duplicar línea** y **Mover línea arriba / abajo** actúan sobre la línea o el bloque seleccionado.

Un pliegue contraído se abre antes de que un comando de línea lo modifique, y una lista ordenada de Markdown que se modifica se vuelve a numerar en secuencia. Los atajos de arriba son los del mapa de teclado de VS Code (`Cmd` en macOS). Sublime Text usa los mismos, CUA comparte Insertar línea y Eliminar línea, e IntelliJ asigna sus propios atajos a esos dos. En el mapa de teclado de Emacs predeterminado, estos comandos de línea se ejecutan desde la paleta; todos los atajos están en la página de [atajos de teclado](/keybindings/).

## Manipulación de cadenas

**Editar: Manipulación de cadenas…** (`C-c x` en el mapa de teclado de Emacs) es un único selector filtrable con todo esto:

- **Mayúsculas y minúsculas**: camelCase, PascalCase, snake_case, SCREAMING_SNAKE_CASE, kebab-case, dot.case, invertir mayúsculas y minúsculas, y un ciclo por los estilos.
- **Líneas**: ordenar de forma ascendente o descendente en orden natural (números por su valor, sin distinguir mayúsculas), ordenar distinguiendo mayúsculas, ordenar dejando una de cada, ordenar por longitud, invertir, barajar, eliminar duplicados o líneas vacías, quitar los espacios finales, y **conservar** o **eliminar las líneas que coinciden** con una expresión regular. Actúan sobre las líneas seleccionadas, o sobre todo el archivo si no hay nada seleccionado.
- **Codifica y decodifica la selección**: Base64, codificación URL, escapes de cadena JSON, entidades HTML y escapes `\uXXXX`. Con varias selecciones se convierte cada una, en un solo paso de deshacer; si una decodificación no puede leer alguna de ellas, no cambia ninguna.
- **Incrementar / Decrementar número** cambian el número de cada cursor, o el siguiente de su línea: los negativos, el relleno con ceros (`007` → `008`) y el hexadecimal (`0x0f` → `0x10`) conservan su forma. En el mapa de teclado de Emacs son `C-c =` y `C-c -`, y `C-u 10` avanza de diez en diez.

Consulta la [guía de manipulación de cadenas](/docs/editing/#string-manipulation).
