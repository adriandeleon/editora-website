---
title: "Restricción desde Estructura"
summary: "Recorre un archivo función a función: un interruptor en la ventana de herramientas Estructura restringe el editor al símbolo en el que haces clic, y un clic en el siguiente te lleva a él."
description: "Lee un archivo declaración a declaración: la ventana Estructura restringe el editor al símbolo que eliges, al estilo de Emacs, con un aviso para ampliar."
alt: "Un método Java restringido: un aviso ámbar dice que las líneas 39 a 62 de 74 están al alcance, con Ampliar, y la ventana Estructura al lado"
source: "30e05b352bf9"
---

Un archivo largo se lee mejor función a función. Activa la restricción en la ventana de herramientas **Estructura**, y cada símbolo que eliges ocupa el editor por sí solo, con el resto del archivo apartado hasta que amplíes.

## Recorre un archivo

- **El interruptor**: **Restringir al bloque**, al final de la fila de ordenación de la ventana Estructura, restringe el editor al bloque del símbolo elegido.
- **Siguiente símbolo**: mientras el interruptor está activo, un clic o Enter sobre otro símbolo restringe a ese en lugar de solo desplazarse hasta él.
- **Markdown** restringe un encabezado a su sección.
- **Desde el teclado**: `f` cambia el interruptor mientras el esquema tiene el foco, y **Estructura: Alternar restricción al bloque** admite una tecla en cualquier mapa de teclado.
- **Desde el [Mapa del proyecto](/features/project-map/)**: **Abrir** en una tarjeta de declaración abre su archivo restringido a esa declaración.

## Qué significa restringir

- **Restricción real, como en Emacs**: buscar, reemplazar, las macros y Seleccionar todo solo ven la región, y al guardar se sigue escribiendo el archivo completo.
- **Siempre lo sabes**: un aviso ámbar indica las líneas mostradas, como *Restringido a las líneas 32–36 de 81*, con un botón **Ampliar**.
- **Los números de línea del propio archivo** se mantienen en el margen, la barra de estado y el esquema, y el esquema atenúa las filas fuera de la región.
- **Amplía como quieras** para terminar: desde el aviso, la insignia de la barra de estado o `C-x n w` en el mapa de teclado de Emacs. Los atajos `C-x n` de la [herencia de Emacs](/features/emacs-heritage/) también restringen.
- **Mientras está restringido**, las funciones del servidor de lenguaje se pausan, y los marcadores, las notas y los puntos de interrupción no se guardan hasta que amplías.

Consulta la [guía del modelo de edición de Emacs](/docs/editing/#the-emacs-editing-model).
