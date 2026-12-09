---
title: "Resaltado de TODO"
summary: "Patrones de expresiones regulares configurables (TODO, FIXME y los tuyos) se resaltan en el editor y se reúnen en una ventana de herramientas TODO, con marcas en la barra de desplazamiento y en el minimapa."
description: "TODO, FIXME y tus propios patrones de expresiones regulares se resaltan en el editor, se listan en una ventana TODO y se marcan en la barra de desplazamiento y el minimapa."
alt: "Comentarios TODO resaltados en un archivo Java, con la ventana TODO contando 1.309 coincidencias en 163 archivos"
source: "167ddd4b700a"
---

---
---
Cada TODO, FIXME y patrón propio destaca donde está escrito y se reúne en una sola lista, así que las notas que dejas en el código se retoman.

## Velos

- **Resaltados en la línea**, cada patrón en su propio color.
- **Las marcas** en la barra de desplazamiento y en el borde del minimapa muestran dónde están; haz clic en una para saltar allí.
- **La ventana TODO** se abre con `M-g o` en el mapa de teclado de Emacs, o con **Ventana de herramientas: TODO** en la paleta, y lista cada coincidencia del proyecto, agrupada por archivo.
- **Coincidencia siguiente y anterior** en el archivo con `M-g ]` y `M-g [` en el mapa de teclado de Emacs, o con **TODO: coincidencia siguiente** en la paleta.

## Organízalos

- **Etiquetas y prioridades**: escribe `TODO [auth] (high) fix token refresh`, y la ventana TODO agrupa las coincidencias por archivo, prioridad, etiqueta o palabra clave.
- **Edita desde la lista**: haz clic derecho en una coincidencia para marcarla como hecha, fijar su prioridad o cambiar su texto, y el código fuente cambia en consecuencia.

## Elige los patrones

**Ajustes → TODO → Resaltado de TODO** fija el nombre, la expresión regular, el color y la distinción de mayúsculas de cada patrón. Editora incluye seis: TODO, FIXME, HACK, NOTE, XXX y DONE. La expresión regular de un patrón nuevo se rellena a partir de su nombre.

**Activado por defecto.** Desactívalo en **Ajustes → TODO → Resaltado de TODO** (**Resaltar patrones TODO/FIXME**). Consulta la [guía de resaltado de TODO](/docs/todo/).
