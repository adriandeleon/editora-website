---
title: "Marcadores y notas"
summary: "Marcadores para volver a un sitio y notas personales en Markdown sobre el código, ambos guardados fuera de tus archivos fuente y listados en todo el proyecto."
description: "Marcadores de línea con un indicador en el margen, y notas personales en Markdown sobre palabras, líneas, rangos, archivos y carpetas, guardadas fuera de tus archivos fuente."
alt: "El diálogo de nota personal sobre un archivo Java, con indicadores de marcador en el margen"
source: "63e45b21ef3b"
---

Marca los sitios a los que quieres volver y toma notas sobre el código sin escribirlas en el archivo. Ambos siguen al código cuando cambia y pertenecen al [proyecto](/features/projects/) en el que estás.

## Marcadores

- **Alterna** un marcador en una línea con `C-c m` en el mapa de teclado de Emacs, o con **Añadir / Quitar marcador** en el menú contextual del editor. Un indicador en el margen lo muestra, y puede llevar una nota breve.
- **Salta** con `C-c ]` y `C-c [` dentro de un archivo, o con `M-g b` para elegir uno de cualquier archivo. Los demás mapas de teclado tienen **Marcadores: Ir a…** en la paleta.
- **Mnemónicos**: **Marcadores: Asignar mnemónico** da a un marcador un carácter, y cada dígito tiene un comando que puedes asignar a una sola tecla.
- **La ventana Marcadores** los lista de todos los archivos en el orden que elijas, arrastrando o con Alt+Arriba y Alt+Abajo.

## Notas personales

- **Añade una nota** a una palabra, una línea, un rango, un archivo o una carpeta con `C-c n` en el mapa de teclado de Emacs, o con **Añadir nota personal** en el menú contextual.
- **Fuera del archivo**, así que las notas funcionan en código de solo lectura, generado o compartido, y para contexto que no debe ir en el código fuente.
- **Markdown**: el fragmento anotado se tiñe, y al pasar el ratón por encima se muestra la nota renderizada.
- **Siguen al código** a través de ediciones, renombrados y cambios externos.
- **Encuéntralas de nuevo** con `M-g n` en el mapa de teclado de Emacs, **Buscar notas** o la ventana Notas personales. Las notas de carpeta se muestran como descripciones emergentes en el árbol Proyecto.
- **Resuelve** una nota con **Alternar nota resuelta** cuando esté hecha, o reábrela del mismo modo.
- **En el [Mapa del proyecto](/features/project-map/)**, las notas aparecen junto a las líneas de tarjeta a las que pertenecen.

**Activado de forma predeterminada.** Desactiva las notas personales en **Ajustes → Espacio de trabajo → Funciones** (**Activar notas personales**). Consulta la [guía de marcadores y notas](/docs/bookmarks-notes/).
