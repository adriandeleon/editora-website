---
title: "Selectores de salto"
summary: "Salta con búsqueda difusa a archivos recientes, símbolos, pestañas abiertas y ventanas de herramientas, además de un buscador de rutas al estilo de <code>find-file</code> de Emacs."
description: "Selectores con búsqueda difusa para archivos recientes, símbolos, pestañas abiertas, ventanas de herramientas, marcadores y notas, más un buscador de rutas al estilo find-file de Emacs."
alt: "El selector Estructura: Ir a… con una clase Java y sus métodos"
source: "743ba073ba64"
---

Llega a cualquier parte de un proyecto sin tocar el ratón. Cada selector se abre con un atajo, filtra mientras escribes y muestra al pie una leyenda con sus teclas.

- **Archivos recientes: Ir a…** (`C-x C-r` en el mapa de teclado de Emacs) vuelve a abrir un archivo que tenías abierto.
- **Estructura: Ir a…** (`M-g i`) lista los símbolos del archivo actual.
- **Archivos abiertos: Ir a…** (`C-x b`) cambia entre las pestañas abiertas.
- **Ventanas de herramientas: Ir a…** (`M-g t`) abre cualquier ventana de herramientas por su nombre.
- **Marcadores: Ir a…** (`M-g b`) e **Ir a nota…** (`M-g n`) llegan a tus marcadores y notas de todos los archivos.
- **Archivo: Buscar archivo…** (`C-x C-f`) es un buscador de rutas al estilo de Emacs: Tab completa, Intro entra en una carpeta o abre un archivo, creándolo si hace falta, y `C-d` abre una carpeta como proyecto.

**Ordenación inteligente**: cada selector puntúa lo que escribes según la contigüidad, los límites de palabra y de camelCase y la coincidencia exacta de mayúsculas, y pone en negrita los caracteres que coinciden, así que `mcon` encuentra `MainController` en primer lugar.

Los demás mapas de teclado asignan varios de estos al estilo de sus propios editores; consulta los [atajos de teclado](/keybindings/). Cuando no sepas qué selector contiene algo, usa [Buscar en todas partes](/features/search-everywhere/).

Consulta la [guía de navegación](/docs/navigation/#jump-pickers).
