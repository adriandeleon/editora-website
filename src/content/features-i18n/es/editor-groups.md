---
title: "Grupos del editor"
summary: "Divide el editor en grupos independientes con sus propias pestañas para ver dos archivos a la vez, anida las divisiones, arrastra una pestaña de uno a otro y recupera toda la disposición en el siguiente inicio."
description: "Divide el editor en grupos con sus propias pestañas, anida las divisiones, arrastra pestañas entre ellos y recupera la misma disposición en el siguiente inicio."
alt: "Dos grupos del editor lado a lado: un archivo CSV a la izquierda y un archivo Markdown a la derecha"
source: "7525760ce130"
---

---
---
Pon dos o más archivos lado a lado, cada grupo con sus propias pestañas, para tener una cabecera junto a su implementación o una prueba junto a lo que prueba.

- **Divide** con **Vista: dividir el grupo del editor a la derecha** o **Vista: dividir el grupo del editor abajo**, que mueven el archivo actual a un grupo nuevo.
- **Anida** las divisiones: una pareja lado a lado puede contener una pareja apilada. Dividir dos veces en la misma dirección da tres columnas iguales.
- **Arrastra una pestaña** a otro grupo para moverla allí, o al borde de un grupo para dividirlo; un resaltado muestra dónde caerá.
- **Muévete entre ellos** con **Vista: mover el archivo al siguiente grupo del editor** y **Vista: enfocar el siguiente grupo del editor**, y **Vista: unir los grupos del editor** lo vuelve a juntar todo en uno.
- **Sin paneles vacíos**: al cerrar el último archivo de un grupo se cierra el grupo.
- **Se restaura al iniciar**: la disposición se guarda con la sesión del [proyecto](/features/projects/).

Los cinco comandos están en la paleta y se pueden asignar a teclas. Para ver dos partes del *mismo* archivo, **Ver: Dividir editor — lado a lado** (`C-x 3` en el mapa de teclado de Emacs) divide un archivo en dos vistas, y se combina con los grupos.

Consulta la [guía de grupos del editor](/docs/workspace-layout/#editor-groups-two-files-at-once).
