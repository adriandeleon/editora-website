---
title: "Autocompletado"
summary: "Autocompletado mientras escribes: una ventana emergente para el código (LSP + fragmentos) y texto fantasma en línea para la prosa. Actívalo con <kbd>C-M-i</kbd> / <kbd>M-/</kbd>."
description: "Una ventana de autocompletado que combina resultados del servidor de lenguaje y fragmentos para el código, y sugerencias de texto fantasma en línea para la prosa."
alt: "Una ilustración provisional de un editor, con líneas tenues de código y la palabra Autocomplete"
source: "7988251ce0fe"
---

El autocompletado te ahorra pulsaciones y viajes a la documentación: Editora sugiere lo que sigue mientras escribes, a partir de tu servidor de lenguaje y tus fragmentos en el código, y de una lista de palabras en la prosa.

- **Una sola ventana emergente en el código** combina resultados del servidor de lenguaje y fragmentos; Intro o Tab aceptan.
- **La lista completa**: se muestra todo lo que ofrece el servidor, así que `os.` en Python muestra todos los miembros del módulo.
- **La documentación junto a la lista** muestra la firma y la documentación del elemento resaltado, y se ensancha para que quepa una firma larga.
- **Los fragmentos** inician una sesión de tabulaciones, así que Tab recorre los campos por rellenar.
- **Las importaciones vienen incluidas**: aceptar un elemento de Java añade su importación, y un solo deshacer revierte ambas cosas.
- **Un servidor lento lo indica**: una fila como «Esperando a Pyright…» se muestra hasta que llega su respuesta.
- **Texto fantasma en la prosa** completa la palabra que escribes en texto plano y Markdown como un sufijo atenuado; Tab lo acepta.

El autocompletado aparece mientras escribes. Para pedirlo, pulsa `C-M-i` o `M-/` en el mapa de teclado de Emacs, o `Ctrl+Space` en los demás.

**Activado de forma predeterminada.** Desactívalo en **Ajustes → Autocompletado**, donde las palabras, los fragmentos y las palabras clave de Mermaid tienen cada uno su propio interruptor. Consulta la [guía de lenguajes](/docs/languages/#autocomplete).
