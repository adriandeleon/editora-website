---
title: "Proyectos"
summary: "Espacios de trabajo de una sola carpeta, cada uno en su <strong>propia ventana</strong> con su propia sesión guardada, explorados como árbol de archivos o en el Mapa del proyecto, con ajustes que el equipo puede confirmar en el repositorio."
description: "Proyectos de una sola carpeta, cada uno en su propia ventana con una sesión guardada, un árbol de archivos y el Mapa del proyecto, y ajustes que un equipo puede confirmar."
alt: "Un archivo Java abierto en el proyecto Editora, con las carpetas del proyecto en el árbol Proyecto a la derecha y el menú Git en la barra de menús"
source: "86be4cbc982f"
---

Un proyecto es una carpeta que se abre en su propia ventana y recuerda cómo la dejaste, así que cambiar de un repositorio a otro nunca mezcla sus archivos, pestañas ni ajustes.

## Una ventana por proyecto

- **Abre una carpeta** con `C-x C-p` en el mapa de teclado de Emacs, o con **Proyecto: Abrir carpeta…** en la paleta; cambia de proyecto con `C-x p` o **Proyecto: Cambiar…**.
- **Su propia sesión**: los archivos abiertos con sus cursores y fijaciones, la pestaña activa, los plegados, la disposición de los [grupos de editores](/features/editor-groups/) y las ventanas de herramientas vuelven todos.
- **Su propio ámbito**: todo lo que hay en una ventana actúa sobre su proyecto, y los marcadores, las notas y las [configuraciones de ejecución](/features/run-configurations/) le pertenecen.
- **Las carpetas remotas** también son proyectos: una [carpeta en un servidor](/features/remote-sftp/) tiene su propia ventana, sus pestañas y su confianza.
- **Cerrar** un proyecto te devuelve a la sesión global.

## Árbol y mapa

La ventana de herramientas Proyecto muestra la carpeta como un árbol, con selección múltiple, arrastrar para mover y las acciones de archivo que esperas. Su botón **Mapa** abre el mismo proyecto en el [Mapa del proyecto](/features/project-map/), y ambos comparten un único menú contextual, así que Nuevo, renombrar, Historial local, marcadores, Git y lo demás funcionan en cualquiera de los dos.

Para empezar un proyecto desde un arquetipo o una plantilla, consulta [Empezar un proyecto](/features/starting-a-project/).

## Ajustes que puedes confirmar

Un proyecto puede llevar `.editora/settings.json`, cuyos valores sustituyen a los tuyos para cualquiera que lo abra:

- **Edición**: indentación, tamaño de tabulación, reglas, ajuste de línea, espacios finales, el salto de línea final y el idioma del corrector ortográfico.
- **Herramientas**: el comando que ejecuta cada herramienta de compilación, los programas de depuración de Java, Python y JavaScript, y el JDK y las herramientas de compilación que usa el proyecto.
- **Servidores de lenguaje**: cuál se ejecuta para un lenguaje, y si se ejecuta o no.

Así, un repositorio puede usar indentación de dos espacios y un servidor con JDK 17 mientras otro usa tabulaciones y JDK 25, sin ningún ajuste global que cambiar. Los valores se aplican cuando la carpeta es de confianza, y `.editorconfig` sigue teniendo prioridad. En una ventana de proyecto, Ajustes alterna entre **Todos los proyectos** y **Este proyecto** en la parte superior, y **Proyecto: editar los ajustes del proyecto…** crea el archivo con un ejemplo. La apariencia, el mapa de teclado y las fuentes siguen siendo personales.

**Activado por defecto.** Desactívalo en **Ajustes → Espacio de trabajo** (**Activar proyectos**). Consulta la [guía de proyectos](/docs/workspace/#projects).
