---
title: "Integración con Git"
summary: "Git nativo: rama en la barra de estado, barras de cambios en el margen frente a HEAD, una ventana de herramientas Confirmar, fusiones y rebases con un resolutor de conflictos, ramas, remotos, etiquetas, stashes y parches, un historial paginado con grafo de commits y blame."
description: "Git con tu propio git: rama en la barra de estado, barras de cambios en el margen, ventana Confirmar, resolutor de conflictos, historial paginado con grafo y blame."
alt: "La ventana Confirmar junto a un archivo Java: un archivo cambiado, dos sin seguimiento y un mensaje de commit escrito"
source: "3e97b8416730"
---

Haz tu trabajo diario con Git sin salir del editor. Editora ejecuta el `git` que tienes instalado, así que se comporta exactamente como la línea de comandos, con tu propia configuración y tus credenciales.

## Ve qué ha cambiado

- **La rama en la barra de estado**, con los commits por delante y por detrás y un menú para cambiar de rama o crear una, hacer pull, fetch y push.
- **Las barras de cambios en el margen** marcan las líneas añadidas, cambiadas y eliminadas. Haz clic en una para ver las líneas anteriores y revertir o preparar ese bloque.
- **El árbol Proyecto se colorea según el estado**: archivos añadidos, modificados, eliminados, renombrados y sin seguimiento, con las carpetas con cambios teñidas.

## Haz commit

- **La ventana Confirmar** (`M-4` en el mapa de teclado de Emacs) agrupa los archivos preparados, cambiados y sin seguimiento, con preparar, quitar de preparados, descartar y un cuadro para el mensaje.
- **Opciones de commit**: Enmendar, Confirmar y enviar, Firmar (sign-off) y Deshacer la última confirmación.

## Fusiona, haz rebase y sincroniza

- **Las operaciones en curso**, como una fusión, un rebase, un cherry-pick o un revert, se muestran en la barra de estado y en la ventana Confirmar con Continuar, Omitir y Abortar.
- **Los conflictos** tienen su propio grupo y se abren en el [resolutor a tres bandas](/features/diff-merge/). Al terminar una resolución, el archivo se prepara.
- **Haz pull a tu manera**, solo fast-forward, con rebase o con fusión, y haz push con lease o a otro remoto.
- **Gestiona las ramas** desde el menú de la barra de estado: renombrar, fusionar, hacer rebase sobre, establecer upstream, comparar y eliminar.
- **Remotos, worktrees, etiquetas, stashes y parches** tienen cada uno sus propios comandos.

## Revisa código

- **Comentarios de revisión**: **Añadir comentario de revisión** en líneas de un archivo, o **Sugerir cambio** con texto nuevo. Un hilo abre una tarjeta para responder, resolver, descartar con un motivo o aplicar la sugerencia.
- **Los hilos siguen a sus líneas** mientras editas, y quedan obsoletos cuando sus líneas desaparecen. **Comentarios de revisión** los lista todos, incluidos los hallazgos de los agentes.
- **Se guardan en privado** en tu carpeta de configuración, o en el `.editora/reviews.json` del repositorio para compartirlos con tu equipo.

## Explora el historial

- **El Historial de Git** (`C-x v S-l` en el mapa de teclado de Emacs) recorre página a página todo el historial con un grafo de commits. Busca por mensaje, autor, contenido, fecha o ruta, y pulsa Intro en un commit para revisar todo lo que cambió.
- **Blame** (`C-x v g` en el mapa de teclado de Emacs) muestra quién cambió por última vez cada línea. Puede ignorar los espacios en blanco, seguir las líneas movidas y recorrer una línea hacia atrás por revisiones anteriores.

## Qué ha ejecutado

- **Una transcripción de Git** en la consola Salida lista cada comando que pediste, con su salida, su código de salida y su duración. Clone, fetch, pull y push muestran ahí su progreso, con un botón Detener.
- **Las carpetas remotas también funcionan.** En una [carpeta remota](/features/remote-sftp/), el propio `git` del host se ejecuta por la misma conexión SSH.

No aparece nada hasta que se encuentra `git`. Los atajos de los demás mapas de teclado están en la página de [atajos de teclado](/keybindings/).

**Activado de forma predeterminada.** Desactívalo en **Ajustes → Control de versiones → Git**. Consulta la [guía de Git](/docs/git/#git-integration).
