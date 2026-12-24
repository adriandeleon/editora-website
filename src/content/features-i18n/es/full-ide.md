---
title: "IDE completo"
summary: "La disposición predeterminada: barra de menús, barra de herramientas, pestañas, ventanas de herramientas, margen, minimapa y barra de estado, con todas las funciones disponibles."
description: "La disposición predeterminada de Editora: barra de menús, barra de herramientas, pestañas, ventanas de herramientas, margen, minimapa y barra de estado, con todas las funciones disponibles."
alt: "El IDE completo: un archivo Java con el árbol Proyecto a la derecha y la ventana de herramientas Historial de Git debajo, con su grafo de commits encabezado por v0.29.0 en master"
source: "ed9313d292e7"
---

El IDE completo es la disposición con la que arranca Editora. No hay nada oculto: la barra de menús, la barra de herramientas, la barra de pestañas, la ruta de navegación, el margen, el minimapa y la barra de estado están todos en pantalla, y ventanas de herramientas como Proyecto, Historial de Git, TODO y Salida se acoplan alrededor del editor.

Algunas funciones están disponibles en cuanto abres una carpeta, y otras esperan a su herramienta o a que confíes en la carpeta:

- **Disponibles desde el principio:** [herramientas de compilación](/features/build-tools/), [vistas previas](/features/previews/), [proyectos](/features/projects/) e [Historial local](/features/local-file-history/).
- **En cuanto se instala su herramienta:** [Git](/features/git/) y [GitHub](/features/github/), que usan `git` y `gh`, los [servidores de lenguaje](/features/lsp/) y la [depuración](/features/debugging/). Un archivo cuyo servidor falta ofrece instalarlo, y los servidores que ejecutarían la compilación de un proyecto esperan a que confíes en la carpeta.

Cada parte de la interfaz se puede mostrar u ocultar por separado desde el menú **Ver** o en **Ajustes → Interfaz**. Para un cambio de toda la ventana, usa una de las otras tres formas de usar el editor: el [modo Zen](/features/zen-mode/) y el [modo Experto](/features/expert-mode/) ocultan partes de la interfaz y dejan todas las funciones en marcha, y el [modo de interfaz simple](/features/simple-ui-mode/) oculta más y además desactiva las funciones más pesadas.

Consulta la [guía de elementos de la ventana](/docs/workspace-layout/#window-chrome).
