---
title: "Integración con GitHub"
summary: "Revisa pull requests con comentarios en líneas y archivos vistos, envía revisiones, abre un archivo en GitHub en la línea del cursor y salta de un log de CI fallido a la línea. Usa tu propia CLI <code>gh</code>, así que Editora nunca maneja un token."
description: "Revisa pull requests con comentarios en líneas y archivos vistos, envía revisiones, sigue los checks de CI y abre los logs fallidos en la línea, con tu propia CLI gh."
alt: "La ventana de herramientas GitHub con las pull requests de un repositorio y las pestañas Issues y Ejecuciones"
source: "0b47aedfe7bb"
---

Revisa pull requests, sigue la CI y salta a una línea que falla sin abrir un navegador. Editora trabaja a través de la [CLI `gh`](https://cli.github.com) con la que has iniciado sesión, así que nunca maneja un token, y GitHub Enterprise funciona sin configuración adicional.

## Revisa pull requests

- **Lee una pull request en el editor.** **GitHub: Revisar diff de la pull request…** abre una pestaña con los archivos modificados, la descripción renderizada como Markdown y los recuentos de `+` y `−` por archivo. Haz clic en un archivo para ver su diff.
- **Recorre los cambios** con `n` y `p` dentro de cualquier diff de solo lectura, y marca cada archivo como visto sobre la marcha, con las marcas propias de GitHub. **Cambios desde tu última revisión** muestra solo lo nuevo.
- **Comentarios en líneas.** El diff de un archivo muestra los hilos de revisión en sus líneas: léelos, respóndelos, resuélvelos o reábrelos, y redacta tus propios comentarios o cambios sugeridos.
- **Envía una revisión**, para aprobar, pedir cambios o comentar, con **GitHub: Enviar la revisión…**. Tus borradores van con ella como comentarios en líneas.
- **Haz checkout de una pull request** para trabajar en ella en local.

## Abre y comparte

- **Crea una pull request** a partir de los commits de la rama y la plantilla del repositorio, con un selector de rama base y la opción de hacer push de la rama antes.
- **Abre el archivo actual en GitHub** en la línea del cursor.

## Encuentra lo que necesitas

- **Una sola ventana de herramientas** para pull requests, issues y ejecuciones de Actions (`M-g p` en el mapa de teclado de Emacs). Un único cuadro de filtro coincide con cualquier cosa que muestre una fila, así que tanto `42` como `#42` encuentran la PR 42.
- **Acota las listas** por estado, como abiertas, cerradas o fusionadas, o a tus propios elementos, y carga más bajo demanda.

## Sigue la CI

- **Los checks de CI en la barra de estado** para la pull request de la rama actual, actualizados mientras se ejecutan, con una lista de checks y sus logs a un clic.
- **Los logs fallidos se abren en la línea.** El log de una ejecución fallida se abre en la consola Salida con marcos de pila en los que se puede hacer clic, asignados a tu copia local.
- **Una transcripción** de los comandos `gh` que ejecutó Editora, con códigos de salida y duraciones, está en la pestaña GitHub de la consola.

No aparece nada hasta que la compatibilidad con Git está activada, `gh` tiene la sesión iniciada y el repositorio tiene una pull request, una issue o una ejecución de workflow abierta.

**Activado de forma predeterminada.** Desactívalo en **Ajustes → Control de versiones → GitHub**. Consulta la [guía de GitHub](/docs/github/).
