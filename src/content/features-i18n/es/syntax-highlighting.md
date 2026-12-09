---
title: "Resaltado de sintaxis"
summary: "Gramáticas TextMate para decenas de lenguajes, de Java, Python, Rust y Go a Astro, SQL y Markdown, con colores por pareja de corchetes y detección del lenguaje a partir de un shebang."
description: "Resaltado preciso para decenas de lenguajes que nunca hace esperar al escribir, con el lenguaje detectado por shebang o modeline, y colores por pareja de corchetes."
alt: "Una clase Java con el tema Editora Light, con palabras clave, tipos, cadenas y comentarios en sus propios colores"
source: "b256002271b7"
---

Unos colores precisos hacen el código más rápido de leer y los errores más fáciles de ver. Editora resalta decenas de lenguajes con gramáticas TextMate, el formato que usan VS Code y Sublime Text, y mantiene el resaltado al día con cada pulsación sin ralentizar tu escritura.

## El lenguaje correcto para cada archivo

- **Decenas de lenguajes**: Java, Python, Rust, Go, C y C++, C#, Kotlin, Ruby, PHP, TypeScript, Elixir, Dart, SQL, Markdown y muchos más, además de formatos de configuración como YAML, TOML, INI y Dockerfile.
- **Los archivos mixtos** resaltan cada parte en su propio lenguaje: el frontmatter, el HTML y el CSS de Astro usan la gramática oficial de Astro.
- **Un archivo sin un nombre revelador** toma su lenguaje de un shebang como `#!/usr/bin/env bash` o de una modeline de vim o de Emacs.
- **El selector de lenguaje de la barra de estado** lo fija a mano, y el servidor de lenguaje, Ejecutar y el icono de la pestaña lo siguen.
- **Los nombres de archivo conocidos** se abren en el lenguaje correcto sin extensión, como `.bashrc`, `.envrc`, `requirements.txt` y los archivos `BUILD` de Bazel.

## Correcto y rápido

- **Con estado**: el estado de la gramática pasa de una línea a la siguiente, así que los comentarios de bloque, los heredocs y las cadenas de varias líneas se colorean bien.
- **Incremental**: una edición vuelve a tokenizar solo desde la línea cambiada, en segundo plano, así que un archivo grande sigue respondiendo.
- **Con tema**: los colores de los tokens siguen el tema del editor que elijas.

## Colores por pareja de corchetes

Cada `()`, `[]` y `{}` se tiñe según lo anidado que está, así que "¿a qué profundidad estoy?" se lee sin contar. El resaltado del corchete correspondiente responde a "¿dónde se cierra *este*?", y los dos se combinan sobre el mismo carácter. Los corchetes dentro de cadenas y comentarios se omiten, así que un `{` suelto en una cadena no cambia el color de todos los corchetes que hay debajo.

**Activado por defecto.** Desactiva los colores por pareja de corchetes en **Ajustes → Editor**. Consulta la [guía de lenguajes](/docs/languages/#syntax-highlighting).
