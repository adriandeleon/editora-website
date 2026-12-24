---
title: "Historial de deshacer"
summary: "Una línea de tiempo del archivo mientras lo editas, con un punto de control por cada ráfaga de escritura. Vuelve a cualquier estado reciente desde una ventana emergente filtrable, sin pulsar deshacer cuarenta veces."
description: "Una línea de tiempo de puntos de control de la sesión, uno por ráfaga de escritura. Vuelve a cualquier estado anterior del búfer desde una ventana emergente o una ventana de herramientas."
alt: "La ventana Historial de deshacer junto a un archivo Python, con cada edición y su hora"
source: "534a7379d336"
---

Vuelve a como estaba el archivo hace unos minutos sin pulsar deshacer una y otra vez. Editora guarda un punto de control por cada ráfaga de escritura, así que puedes elegir el estado que quieres de una lista.

- **Elige un punto de control** con **Historial de deshacer: Elegir punto…** (`M-g v` en el mapa de teclado de Emacs). Cada entrada muestra la línea del cursor y la hora, y la lista se filtra mientras escribes.
- **Deshaz el salto** si elegiste el equivocado: restaurar un punto de control es un único paso que se puede deshacer.
- **Tenlo acoplado** en la ventana de herramientas **Historial de deshacer** (`M-g u` en el mapa de teclado de Emacs), donde un doble clic o Enter te lleva de vuelta. Su botón en la franja lateral está desactivado hasta que lo activas en **Ajustes → Ventanas de herramientas**.
- **Hasta 50 puntos de control** por archivo, dentro de un presupuesto de memoria compartido, conservados durante la sesión.

El Historial de deshacer es más fino que el [Historial local](/features/local-file-history/), que conserva las versiones guardadas entre sesiones. Está desactivado para archivos muy grandes. Los demás mapas de teclado ejecutan ambos comandos desde la paleta.

Consulta la [guía del Historial de deshacer](/docs/undo-history/#the-popup-recommended).
