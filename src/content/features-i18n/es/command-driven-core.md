---
title: "Núcleo basado en comandos"
summary: "Cada acción es un comando registrado, asignado a un atajo o a una búsqueda de <kbd>M-x</kbd>. Hay más de 1600 comandos y ninguna acción oculta."
description: "Cada acción de Editora es un comando registrado con id, título y descripción: más de 1600, a una búsqueda de M-x, y asignables a cualquier tecla."
alt: "La paleta de comandos filtrada por \"git\", con la lista de comandos de Git y la descripción del resaltado"
source: "b3c561305a2a"
---

Editora no tiene acciones ocultas. Cada función (guardar, alternar un marcador, iniciar el depurador, cambiar de tema) es un comando registrado con un id y un título. Sobre ese registro se construyen cuatro cosas:

- La **paleta de comandos** (`M-x`) hace una búsqueda difusa entre los más de 1600 comandos, cada uno con una descripción de una línea. Un comando también se encuentra por la primera parte de su id, así que "markdown table" encuentra los comandos `Table: …`.
- Los **atajos de teclado** son un mapa de una combinación de teclas a un id de comando, así que se puede asignar, o reasignar, cualquier cosa.
- Los **botones de la barra de herramientas** lanzan los mismos comandos, así que la interfaz y el teclado nunca se desincronizan.
- La **[barra de menús](/features/menu-bar/)** es una vista seleccionada del mismo registro, así que cada elemento muestra su atajo actual y nunca puede nombrar una acción que no existe.

Si puedes describirlo, puedes encontrarlo escribiendo unas pocas letras. En la paleta, la tecla de documentación (`C-h` en el mapa de teclado de Emacs; en los demás la nombra la línea de ayuda) abre la página del comando resaltado en la guía de usuario que viene con Editora, la que abre **Ayuda ▸ Documentación**: la guía de la versión que usas, legible sin conexión. Consulta la [lista completa de comandos](/commands/).

Consulta la [guía de navegación](/docs/navigation/#command-palette).
