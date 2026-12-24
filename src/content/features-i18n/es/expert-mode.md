---
title: "Modo Experto"
summary: "Un modo de concentración más ligero que Zen: desaparecen la barra de menús, la barra de herramientas, las pestañas, la ruta de navegación y las franjas de herramientas, mientras que los números de línea, el minimapa y la barra de estado se quedan."
description: "Un modo de concentración más ligero: se ocultan menús, barra de herramientas, pestañas, ruta y franjas; quedan los números de línea, el minimapa y la barra de estado."
alt: "Modo Experto: un archivo Java con solo los números de línea, el minimapa y la barra de estado alrededor, y el botón E que sale del modo"
source: "de3f0b061651"
---

El modo Experto quita los elementos de la ventana que rodean al editor y deja el propio editor completo. La [barra de menús](/features/menu-bar/), la barra de herramientas, la barra de pestañas, la ruta de navegación, las franjas de las ventanas de herramientas y las guías de espacios en blanco se ocultan; donde los menús comparten la barra de título, el título y los botones de la ventana se quedan. Los números de línea, el minimapa, las reglas, las guías de sangría, el resaltado de la línea actual y la barra de estado se quedan.

Va bien a quien maneja el editor con el teclado y quiere recuperar espacio sin perder la orientación en el archivo. No se desactiva nada, así que los servidores de lenguaje, Git y todos los comandos siguen funcionando.

- Actívalo o desactívalo con `C-c C-e` en el mapa de teclado de Emacs, con **Ver: Alternar modo Experto** desde la paleta, desde **Ajustes → Interfaz → Modos**, o empieza en él con la opción `--expert`.
- Un pequeño botón flotante **E** en la esquina lo vuelve a desactivar.
- Se aplica a una ventana y nunca cambia tus ajustes guardados.
- El modo Experto y el [modo Zen](/features/zen-mode/) son excluyentes: activar uno desactiva el otro.

Las otras tres formas de usar el editor son el [modo Zen](/features/zen-mode/), el [modo de interfaz simple](/features/simple-ui-mode/) y el [IDE completo](/features/full-ide/).

Consulta la [guía de modos de concentración](/docs/workspace-layout/#focus-modes).
