---
title: "Modo Zen"
summary: "Oculta todas las barras, los números de línea y el minimapa, y deja solo el texto. Todo lo que tienes activado sigue funcionando."
description: "El modo Zen oculta todas las barras, los números de línea y el minimapa, y deja solo el texto, mientras todas las funciones y los atajos siguen funcionando."
alt: "Modo Zen: un archivo Java sin menús, pestañas, barras de herramientas ni barra de estado alrededor"
source: "a5de59ba5161"
---

El modo Zen deja solo el texto del archivo. Oculta la barra de menús, la barra de herramientas, la barra de pestañas, la ruta de navegación, las franjas de ventanas de herramientas y la barra de estado, junto con los números de línea, el minimapa, las reglas y las guías de sangría. Los marcadores de plegado se quedan en el margen.

No se desactiva nada. Los servidores de lenguaje, Git y todos los comandos y atajos siguen funcionando, así que la paleta (`M-x` en el mapa de teclado de Emacs) y tus atajos siguen llegando a todo mientras la interfaz está oculta.

- Actívalo o desactívalo con `C-c z` en el mapa de teclado de Emacs, con **Ver: Alternar modo Zen** desde la paleta, desde **Ajustes → Interfaz → Modos**, o arranca en él con la opción `--zen`.
- Un pequeño botón flotante **Z** en la esquina lo vuelve a desactivar.
- Se aplica a una sola ventana y nunca cambia tus ajustes guardados, así que la interfaz vuelve tal como la dejaste.
- El modo Zen y el [modo Experto](/features/expert-mode/) son excluyentes: activar uno desactiva el otro.

Las otras tres formas de usar el editor son el [modo Experto](/features/expert-mode/), el [modo de interfaz simple](/features/simple-ui-mode/) y el [IDE completo](/features/full-ide/).

Consulta la [guía de modos de concentración](/docs/workspace-layout/#focus-modes).
