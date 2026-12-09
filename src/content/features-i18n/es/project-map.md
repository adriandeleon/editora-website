---
title: "Mapa del proyecto"
summary: "Ve un proyecto como un <strong>mapa</strong>: carpetas como columnas en un lienzo, el código que sigues como tarjetas conectadas, revisión de ramas, dependencias y puntos calientes, y recorridos que guían a un equipo por el código."
description: "Ve un proyecto como un mapa en su propia ventana: columnas de carpetas en un lienzo, tarjetas de código, llamadores y jerarquías como tarjetas conectadas, puntos calientes y recorridos."
alt: "El Mapa del proyecto: columnas de carpetas unidas por curvas, un archivo Java seleccionado y su columna Estructura"
source: "99e3e13bd762"
---

---
---
El Mapa del proyecto dispone un [proyecto](/features/projects/) como carpetas en un lienzo, con el código abierto en tarjetas junto a ellas, para que puedas explorar una base de código, seguir una cadena de llamadas o revisar una rama sin perder el sitio. Se abre en una **ventana propia**: `C-c o m` en el mapa de teclado de Emacs, `Alt+Shift+1` en los demás (`Cmd+Shift+1` en macOS), o el botón **Mapa** de la ventana de herramientas Proyecto.

## Explora las carpetas

- **Las columnas** abren los hijos de una carpeta en la columna siguiente, y la ruta que llevó hasta allí sigue en pantalla.
- **Las cadenas de un solo hijo** como `src/main/java/com/acme` se abren como una sola columna.
- **Desplázate y haz zoom** arrastrando y con la rueda. Con el zoom alejado, las columnas se convierten en bloques con etiqueta, así que incluso un proyecto grande cabe.
- **Revela** el archivo que estás editando con `C-c o r` en el mapa de teclado de Emacs, `Alt+F1` en los demás.
- **Lugares recordados**: las carpetas abiertas, la selección, el zoom y las tarjetas vuelven tras un reinicio.

## Lee código en tarjetas

![Una tarjeta de vista previa de solo lectura para Shelf.java en el Mapa del proyecto, abierta a continuación de la columna del archivo y unida a su fila por un conector, con Java resaltado, el último cambio del archivo y los botones de la tarjeta en su cabecera](/screenshots/docs/project-map-card.png "Una tarjeta de vista previa se abre a continuación de la columna del archivo, unida a su fila.")

- **Las tarjetas de vista previa** se abren desde el **ojo** de un archivo: de solo lectura, resaltadas como en el editor, con el texto sin guardar incluido y unidas a su fila.
- **Las tarjetas de declaración** muestran una clase o un método, elegido desde la columna **Estructura** de un archivo.
- **Como el editor**: colores semánticos, inlay hints, problemas y recuentos de usos, y un margen que pone puntos de interrupción y ejecuta pruebas.
- **Las notas personales** se colocan junto a las líneas a las que pertenecen; selecciona líneas en una tarjeta para añadir una [Nota personal](/features/bookmarks-notes/).

## Sigue el código

![Mostrar llamadores como tarjetas sobre Pricing.apply: los llamadores en Shelf.checkout y dos pruebas de ShelfTest se abren como tarjetas alrededor de Pricing.java, cada una unida a él por una arista discontinua etiquetada por nombre](/screenshots/map/references.png "Sin un servidor de lenguaje en marcha, los llamadores se encuentran por nombre, y las aristas lo indican.")

- **Ir a la definición y Buscar usos** dentro de una tarjeta responden con más tarjetas, cada una unida por una arista etiquetada.
- **Los llamadores, los llamados y las referencias** se abren como tarjetas alrededor de una declaración.
- **Las jerarquías y el Grafo de símbolos** muestran los llamadores, los llamados, los supertipos y los subtipos de un método como tarjetas que recorrer.
- **No hace falta un servidor de lenguaje**: si hay un [servidor de lenguaje](/features/lsp/) en marcha, responde él; sin uno, Editora compara nombres y dibuja esas aristas discontinuas.

## Revisa y entiende una base de código

![Mostrar cambios recientes en el repositorio de Editora: filas teñidas y subrayadas según la frecuencia con que cambiaron, con una descripción emergente que dice 5 commits en 90 días, el último de Adrian De Leon hace 2 semanas, y Owners: @adriandeleon desde .github/CODEOWNERS](/screenshots/map/recent-changes.png "Calor de cambios recientes, con el número de commits, el último autor y los propietarios en la descripción emergente.")

- **Revisar cambios** muestra cada archivo cambiado y su diff en una tarjeta, o todo lo que cambia tu rama, como hace un pull request.
- **Dependencias** muestra lo que usa un archivo o una carpeta y lo que lo usa a él, leído de las líneas de importación sin compilar.
- **Métricas de código** puntúa los puntos calientes: código que es complejo y además cambia a menudo.
- **Cambios recientes** tiñe cada fila según la frecuencia con que cambió en 90 días, y nombra a sus propietarios desde `CODEOWNERS`.
- **Resumen del proyecto** resume el README, la compilación, los lenguajes, los puntos de entrada y las pruebas en el primer Mapa de una sesión.

## Busca y filtra

![Cambios Git con Ocultar el resto activado: solo quedan los archivos cambiados y las carpetas que llevan a ellos, con una insignia de 65 filas ocultas, recuentos mostrados/total en cada columna y una línea N ocultas bajo cada una](/screenshots/map/filters.png "Cambios Git con Ocultar el resto: solo quedan los archivos cambiados y sus carpetas, y cada columna cuenta lo que ocultó.")

- **Busca en todo el proyecto** por nombre o ruta, `@` para declaraciones o `%` para texto.
- **Los filtros** dejan solo los archivos abiertos, sin guardar, con cambios Git, con marcadores, con notas o con problemas. **Ocultar el resto** quita los demás.

## Guarda vistas y comparte recorridos

![Un recorrido en reproducción: la barra dice Parada 2 de 4, Pricing.discountFor, la tarjeta resalta las líneas de ese método y la nota de la parada aparece junto a ella](/screenshots/map/trail.png "Un recorrido en su segunda parada: la tarjeta muestra las líneas de la parada, con su nota al lado.")

- **Las vistas de trabajo** devuelven exactamente la vista que guardaste.
- **Los recorridos** son visitas guiadas: tarjetas como paradas, una nota en cada una, reproducidos con `Ctrl+Right` (`Cmd+Right` en macOS). Se guardan en `.editora/map-trails/`, así que el equipo puede confirmarlos en el repositorio.
- **Imprimir, PDF y Exportar** generan el Mapa completo.
- **Teclado**: cada fila y cada botón es un comando que puedes asignar a una tecla.

Consulta la [guía del Mapa del proyecto](/docs/project-map/).
