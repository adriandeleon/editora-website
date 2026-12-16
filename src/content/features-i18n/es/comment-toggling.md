---
title: "Alternar comentarios"
summary: "Una tecla comenta o descomenta la línea o la selección con la sintaxis del propio lenguaje: <code>//</code>, <code>#</code>, <code>&lt;!-- --&gt;</code>, <code>--</code> y las demás."
description: "Una tecla comenta o descomenta la línea o la selección con la sintaxis del propio lenguaje, conserva la sangría y nunca toca una línea shebang."
alt: "Un método Java comentado como un único comentario de bloque, con sus líneas resaltadas"
source: "ff4ceaa7b5da"
---

Comenta una línea o un bloque con una tecla, en el lenguaje que sea, y vuelve a pulsarla para recuperar el código.

- **Una tecla** para todos los lenguajes: **Editar: Alternar comentario** es `M-;` en el mapa de teclado de Emacs y `Ctrl+/` en los demás mapas de teclado (`Cmd+/` en macOS).
- **La sintaxis correcta**: `//` y `/* */` en Java y lenguajes tipo C, `#` en Python, shell y YAML, `<!-- -->` en HTML, XML y Markdown, `--` en SQL, etcétera.
- **Líneas o bloques.** Una sola línea recibe un comentario de línea y una selección de varias líneas un comentario de bloque, o la forma que tenga el lenguaje.
- **Marcadores ordenados.** Se conserva la sangría, y los marcadores de varias líneas se alinean en una columna.
- **Los scripts siguen siendo ejecutables.** Una línea shebang `#!` nunca se comenta, y un here-document de shell se deja tal cual salvo que selecciones la línea que lo abre.
- **Sigue al archivo.** En un archivo INI como `setup.cfg`, el carácter de comentario es el que usa el archivo.

Consulta la [guía de comentarios](/docs/editing/#comments).
