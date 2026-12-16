---
title: "Diferencias y fusión"
summary: "Compara archivos, carpetas, parches y cambios de Git lado a lado o en vista unificada, aplica los cambios bloque a bloque y resuelve conflictos de fusión a tres bandas."
description: "Diferencias lado a lado y unificadas de archivos, carpetas, parches y cambios de Git, con palabras resaltadas, acciones por bloque y un resolutor de fusión a tres bandas."
alt: "Un archivo Java lado a lado con su versión de HEAD, con la línea y las palabras cambiadas resaltadas"
source: "c7dbb1be7dc9"
---

Ve exactamente qué ha cambiado, quédate con las partes que quieras y resuelve los conflictos de fusión sin editar a mano los marcadores de conflicto.

## Compara lo que sea

- **Un archivo con Git**: **Diferencias: Comparar con HEAD** (`C-x v =` en el mapa de teclado de Emacs), o con un commit, una rama o una etiqueta. Los cambios sin guardar cuentan.
- **Dos archivos o dos carpetas**, o un archivo con el portapapeles o con un texto vacío.
- **Un conjunto de cambios completo**: todos los cambios preparados o del árbol de trabajo, o un archivo `.patch`, se abren como una sola revisión que recorres archivo por archivo.

## Lee los cambios

- **Lado a lado o unificado**, con las palabras cambiadas resaltadas dentro de cada línea y una vista general de todo el archivo en el borde derecho.
- **Quita el ruido**: ignora los espacios en blanco o las mayúsculas, contrae las líneas sin cambios, ajusta las líneas largas o intercambia los lados.
- **Alinea las líneas relacionadas** con la alineación inteligente, para que una línea cambiada quede junto a su versión anterior aunque se hayan insertado o eliminado líneas a su alrededor.
- **Inteligencia de código en ambos lados**: la información al pasar el ratón, Ir a la definición, Buscar referencias y Mostrar en el mapa funcionan en un diff, también en las líneas de la propia revisión.
- **Revisa varios archivos en orden**: primero el código fuente, luego las pruebas, la configuración y la documentación, con los archivos generados apartados. Marca cada archivo como visto, o pide a la IA un recorrido guiado.
- **Comenta mientras lees**: añade comentarios de revisión en líneas del lado de tu archivo, como en el editor. Consulta [Git](/features/git/).

## Aplica lo que quieras

- **Lleva un cambio** a tu archivo con las acciones del margen, cada una se puede deshacer, o edita un borrador del resultado y guárdalo.
- **Trabaja con Git** desde el diff: prepara, quita de preparados o revierte un bloque o una sola línea, copia un bloque o abre la línea cambiada en el editor.
- **Exporta** la comparación como parche.

## Resuelve conflictos

**Fusión: Resolver conflictos** abre un resolutor a tres bandas a partir de la base, lo nuestro y lo suyo de Git. Los cambios compatibles se combinan solos, cada conflicto restante ofrece Nuestro, Suyo, Ambos o Base, y una resolución completa guarda y prepara el archivo. Los cambios en líneas contiguas cuentan como un solo conflicto, como en Git, así que nada se fusiona a escondidas.

Consulta la [guía de diferencias y fusión](/docs/diff-merge/).
