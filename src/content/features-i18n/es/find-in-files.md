---
title: "Buscar en archivos"
summary: "Búsqueda y reemplazo en todo el proyecto con resultados agrupados por archivo, incluido el texto sin guardar, rápida con ripgrep, además de búsqueda incremental en el archivo y AceJump."
description: "Búsqueda y reemplazo en todo el proyecto con resultados agrupados por archivo, con ripgrep si está instalado y en el host en las carpetas remotas, más AceJump."
alt: "Buscar en archivos buscando \"themeFor\" en el proyecto con ripgrep: 10 coincidencias en 6 archivos, agrupadas por archivo"
source: "51f78f5c3fce"
---

Busca y reemplaza en todo un proyecto, incluidos los cambios sin guardar, y obtén respuestas rápidas incluso en un repositorio grande o en un servidor.

## Busca en el proyecto

- **Buscar en archivos** se abre con `C-S-f` en el mapa de teclado de Emacs y `Ctrl+Shift+F` en los demás (`Cmd+Shift+F` en macOS), con las coincidencias agrupadas por archivo.
- **Las opciones de mayúsculas, regex y palabra completa**, más los globs de inclusión y exclusión, acotan lo que encuentra.
- **El texto sin guardar cuenta**: los archivos abiertos se buscan tal como están en el editor, no como están en disco.
- **Se salta el ruido**: lo que excluye `.gitignore`, todas las carpetas `node_modules`, los archivos binarios y los de más de 2 MB.
- **Rápida con ripgrep** cuando está instalado. En una [carpeta remota](/features/remote-sftp/), el propio ripgrep del host busca en un solo comando.
- **Buscar en archivos (ventana emergente)** es una búsqueda rápida, pensada para el teclado, para cuando no quieres la ventana de herramientas.

## Reemplaza en varios archivos

**Reemplazar en archivos** reescribe las coincidencias tras una confirmación. Los archivos abiertos cambian en el editor, donde funciona Deshacer, y los archivos cerrados conservan sus finales de línea.

## Busca en el archivo actual

- **La búsqueda incremental** con `C-s` y `C-r` en el mapa de teclado de Emacs, y `Ctrl+F` en los demás (`Cmd+F` en macOS), resalta cada coincidencia y las cuenta.
- **Ir: AceJump**, `M-g j` en el mapa de teclado de Emacs, etiqueta cada punto visible para que puedas saltar allí con el cursor escribiendo su etiqueta.

Consulta la [guía de buscar en archivos](/docs/navigation/#find-in-files).
