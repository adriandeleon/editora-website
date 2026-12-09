---
title: "Codificaciones de archivo"
summary: "Reabre un archivo en la codificación en la que está de verdad, o guárdalo en otra: Shift_JIS, GBK, windows-1251 y cualquier otra codificación que conozca el JDK. La elección se recuerda por archivo."
description: "Reabre un archivo en la codificación en la que está de verdad, o guárdalo en otra, de Shift_JIS a windows-1251. La elección se recuerda por archivo."
alt: "Un archivo de texto Shift_JIS abierto como ISO-8859-1, con su codificación en el color de advertencia en la barra de estado y Reabrir con codificación filtrado por Shift_JIS"
source: "a393e3a79d54"
---

---
---
Abre un archivo en la codificación en la que se escribió de verdad, o guárdalo en la que espera otra herramienta, sin perder un solo byte por el camino. Editora lee UTF-8 salvo que una marca de orden de bytes o el [`.editorconfig`](/features/editorconfig/) digan otra cosa, y un archivo que no es UTF-8 válido se abre igualmente conservando todos los bytes, con su codificación en el color de advertencia en la barra de estado porque es una suposición.

Haz clic en la codificación de la barra de estado, o usa la paleta:

- **Búfer: Reabrir con codificación…** vuelve a leer el archivo en la codificación que elijas. Si los bytes no son válidos en ella, no cambia nada y la barra de estado indica el primer punto que falló.
- **Búfer: Guardar con codificación…** escribe el archivo en otra codificación a partir del siguiente guardado. El texto que esa codificación no puede representar se rechaza, indicando el carácter y su línea, en lugar de escribirse como signos de interrogación.
- **Todas las codificaciones que conoce el entorno de ejecución**: las habituales van primero, agrupadas por sistema de escritura, de Shift_JIS y GBK a windows-1251, y la lista es la misma en todos los sistemas.
- **Se recuerda por archivo**: la elección se mantiene tras reiniciar y renombrar, y funciona en un [host remoto](/features/remote-sftp/), donde no se lee el `.editorconfig`.
- **Seguro**: los cambios sin guardar se confirman antes de reabrir, y el Historial local guarda una copia.

Consulta la [guía de codificaciones de archivo](/docs/workspace/#file-encodings).
