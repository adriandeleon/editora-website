---
title: "Herramientas externas"
summary: "Define tus propios comandos de CLI y ejecútalos sobre el archivo o el búfer actual, con macros <code>$Name$</code>, envío por stdin y salida a una consola o de vuelta al texto."
description: "Ejecuta tus propias herramientas de línea de comandos sobre el archivo o la selección actual, con macros $Name$, envío por stdin y salida a una consola o de vuelta al texto."
alt: "El selector Herramientas externas: Ejecutar con tres herramientas y lo que hace cada una con su salida"
source: "a2c480be60ca"
---

Convierte cualquier herramienta de línea de comandos en un comando de Editora: ejecuta un verificador sobre el archivo actual, o pasa la selección por `jq`, `sort` o `sed` y vuelve a poner el resultado.

- **Define una herramienta** en **Ajustes → Herramientas externas** con su comando, sus argumentos, su entrada y su salida. La lista empieza vacía.
- **Rellena el contexto** con macros como `$FilePath$`, `$SelectedText$` y `$LineNumber$`, ocho en total, para el archivo, la selección, el cursor y el proyecto actuales.
- **Envíale texto.** Una herramienta puede pasar la selección o todo el búfer a la entrada estándar del comando.
- **Elige adónde va la salida:** una consola de solo lectura, la selección, todo el búfer como una sola edición que se puede deshacer, o el cursor.
- **Ejecútala como cualquier comando.** Cada herramienta es su propio comando de la paleta que puedes asignar a una tecla, y **Herramientas externas: Ejecutar…** y **Herramientas externas: Reejecutar última** eligen una o repiten la última.

Las herramientas se ejecutan en segundo plano con un límite de tiempo, así que una lenta nunca congela el editor. Las herramientas externas están desactivadas en el [modo de interfaz simple](/features/simple-ui-mode/).

Consulta la [guía de herramientas externas](/docs/external-tools/#macros).
