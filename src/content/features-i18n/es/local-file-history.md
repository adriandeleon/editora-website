---
title: "Historial local"
summary: "Instantáneas de tus archivos a lo largo del tiempo, tomadas al guardar, al guardar automáticamente y antes de una recarga externa, para comparar o restaurar una versión anterior sin necesidad de Git."
description: "Instantáneas de tus archivos al guardar, al autoguardar y en recargas externas, para comparar o restaurar versiones, con etiquetas y recuperación de borrados. Sin Git."
alt: "La ventana Historial local: las versiones guardadas de un archivo Java, con una comparada con el texto actual"
source: "f29229a993b6"
---

---
---
Editora guarda versiones anteriores de tus archivos en esta máquina, así que una mala edición, una tarde perdida o un borrado accidental se pueden deshacer incluso en una carpeta que no está en Git.

## Qué guarda

- **Cada guardado y guardado automático** se convierte en una revisión, y también se guarda la versión con la que empezaste la sesión.
- **Antes de que algo sustituya tu texto**: un cambio externo, una reversión, Reemplazar en archivos, una escritura de un agente de IA o un descarte de Git guardan antes una copia.
- **Archivos eliminados**: al eliminar un archivo en Editora se toma antes una instantánea, para que pueda volver.

## Mira atrás y restaura

- **La ventana Historial local** se abre con `M-g l` en el mapa de teclado de Emacs, `Alt+Shift+H` en los demás (`Ctrl+Cmd+H` en macOS), y lista las revisiones del archivo con cuándo y por qué se registró cada una.
- **Compara** cualquier revisión con el archivo actual lado a lado, y el diff sigue tus ediciones.
- **Restaura** la revisión completa, o recupera cambios sueltos con las flechas del diff. Ambas acciones se pueden deshacer, y no se escribe nada hasta que guardas.
- **Etiquetas**: **Historial local: poner etiqueta…** da nombre a un momento, como "antes de la refactorización", y las versiones etiquetadas se conservan más tiempo.
- **Historial local: cambios recientes…** lista las últimas revisiones del proyecto en todos los archivos.
- **El historial de una carpeta**: haz clic derecho en una carpeta del árbol Proyecto para ver todos los archivos que contiene, con los eliminados tachados, y recuperar uno.

El historial sigue a un archivo cuando lo renombras o lo mueves, y las revisiones antiguas se eliminan según los límites que establezcas.

**Activado de forma predeterminada.** Desactívalo en **Ajustes → Espacio de trabajo → Historial local**. Consulta la [guía del historial local](/docs/local-history/).
