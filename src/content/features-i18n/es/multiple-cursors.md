---
title: "Múltiples cursores"
summary: "Añade un cursor en la siguiente coincidencia, arriba o abajo, en todas las coincidencias o al final de cada línea seleccionada, divide una selección en líneas o arrastra con <kbd>Alt</kbd> una selección de columna o rectangular para editar muchos sitios a la vez."
description: "Añade cursores en la siguiente coincidencia o en todas, arriba o abajo, o al final de las líneas, divide una selección en líneas o arrastra con Alt una selección de columna."
alt: "Cinco cursores en una columna de líneas Java, con la misma palabra escrita en cada uno"
source: "e4f81e44b9f5"
---

Cambia diez sitios a la vez en lugar de hacer la misma edición diez veces. Pon un cursor en cada lugar donde va la edición, escribe una vez y la edición llega a cada cursor; `Esc` vuelve a dejar uno solo.

## Añadir cursores

- **Arrastrar con Alt** dibuja una selección de columna o rectangular con un cursor en cada línea, en todos los mapas de teclado.
- **Editar: añadir cursor en la siguiente coincidencia** añade un cursor en la siguiente coincidencia de la selección.
- **Editar: añadir cursor arriba** y **Editar: añadir cursor abajo** apilan cursores en las líneas vecinas.
- **Editar: Seleccionar todas las apariciones** pone un cursor en cada aparición de la selección, o de la palabra bajo el cursor.
- **Alt+Enter en la barra de búsqueda** pone un cursor en cada coincidencia, así que los interruptores de mayúsculas, expresión regular y palabra completa de la búsqueda deciden cuáles reciben uno.
- **Editar: añadir cursores al final de las líneas** pone un cursor al final de cada línea seleccionada.
- **Editar: dividir la selección en líneas** convierte una selección en una selección por cada línea que abarca.

## Ajustar el conjunto

- **Editar: omitir coincidencia** mueve la selección más reciente a la siguiente coincidencia en lugar de añadir otra.
- **Editar: quitar el último cursor añadido** retira el cursor más reciente, uno cada vez.

## Editar en cada cursor

- **Escribir, Tab y Shift+Tab** actúan en cada cursor, y los [comandos de línea](/features/line-and-text-tools/) se ejecutan en cada uno como un único paso de deshacer.
- **El movimiento se reparte**: las flechas y `C-f`, `C-b`, `C-n`, `C-p`, `C-a`, `C-e`, `M-f` y `M-b` mueven todos los cursores. Los movimientos por página y por documento mueven solo el cursor principal.

En el mapa de teclado de Emacs, los comandos de cursores están en la paleta. Los mapas de teclado de VS Code, Sublime Text e IntelliJ IDEA los asignan como lo hacen esos editores, como `Ctrl+D` para la siguiente coincidencia en VS Code y Sublime Text (`Cmd+D` en macOS); consulta los [atajos de teclado](/keybindings/).

**Activado por defecto.** Desactívalo en **Ajustes → Editor**. Consulta la [guía de edición](/docs/editing/#multiple-cursors).
