---
title: "Solo lectura / modo Visualización"
summary: "Pon un búfer en solo lectura para recorrerlo sin editar, con un aviso de modo Visualización y paginación al estilo de un paginador con <kbd>Space</kbd>/<kbd>Backspace</kbd>."
description: "Pon un búfer en solo lectura con un aviso de modo Visualización y teclas de paginador. Los archivos de 200.000 líneas o 16 MB, las líneas muy largas y el código minificado se abren así."
alt: "Un archivo Java en modo Visualización, con un aviso ámbar y un botón Activar edición"
source: "c30667f17414"
---

Lee un archivo sin riesgo de cambiarlo por accidente. En el modo Visualización, la escritura y los comandos de edición están bloqueados, mientras que el resaltado, el plegado, la búsqueda y la copia siguen funcionando.

- **Actívalo o desactívalo** con `C-x C-q` en el mapa de teclado de Emacs, o con **Ver: Alternar solo lectura (modo Vista)** en la paleta.
- **Un aviso** encima del editor indica que el archivo es para consulta, con un botón **Activar edición** cuando el archivo se puede escribir.
- **Pagina como en un paginador**: Espacio avanza una página y Retroceso retrocede una.
- **Los archivos que no puedes escribir** se abren en solo lectura, y Guardar pregunta antes de sustituir uno.
- **Los archivos enormes se abren en modo Visualización**: 200.000 líneas o 16 MB o más, una línea de un millón de caracteres o código minificado. El aviso dice por qué.
- **Se recuerda por archivo**, así que un archivo que pones en solo lectura sigue así.

Consulta la [guía de solo lectura y modo Visualización](/docs/editing/#read-only-and-view-mode).
