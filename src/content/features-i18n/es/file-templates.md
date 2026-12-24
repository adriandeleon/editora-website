---
title: "Plantillas de archivo"
summary: "Nuevo archivo desde plantilla: estructuras de uno o varios archivos que rellenan por ti el autor, la fecha, el nombre de archivo y el paquete, con 37 incluidas y sitio para las tuyas."
description: "Nuevo archivo desde plantilla: 37 plantillas incluidas, de uno o varios archivos, que piden sus variables, más plantillas propias."
alt: "El selector Nuevo archivo desde plantilla con plantillas de Java, HTML, Markdown, Python y shell"
source: "0c04bb1b1332"
---

Empieza un archivo desde una plantilla en lugar de una página en blanco o una copia del último. **Plantilla: Nuevo archivo desde plantilla…**, `C-c C-n` en el mapa de teclado de Emacs o el botón de la barra de herramientas, solo pregunta lo que no puede rellenar, y todos los campos empiezan rellenos, así que con solo pulsar **Crear** obtienes un archivo que funciona.

## Qué incluye

Editora incluye 37 plantillas:

- **Código**: una clase Java, una prueba de JUnit 5, scripts de Python, Node.js, shell y Zsh, una página HTML y un `pom.xml` de Maven.
- **XML**: un esquema, una hoja de estilos XSLT y un archivo XML vinculado a un esquema para que se valide desde el principio.
- **Archivos que Editora previsualiza o ejecuta**: Markdown, Typst, Mermaid, Markwhen y peticiones HTTP con archivos de entorno.
- **Escritura**: un README, un registro de cambios, un registro de decisiones, una entrada de blog y notas de reunión.
- **Archivos de proyecto**: licencias MIT y Apache 2.0, `.gitignore`, `.editorconfig`, plantillas de incidencias y PR de GitHub, y un Dockerfile para Java.
- **Proyectos completos**: las plantillas de varios archivos inician un proyecto; consulta [Empezar un proyecto](/features/starting-a-project/).

## Cómo se rellena

- **Las variables** como el autor, la fecha, el nombre de archivo y el paquete se rellenan por ti, y el cursor queda donde indica la plantilla.
- **No se sobrescribe nada**: antes de escribir, una plantilla lista los archivos que ya existen.
- **Se adapta al proyecto**: los archivos siguen su `.editorconfig`, y un script que empieza con `#!` se hace ejecutable.

## Tus propias plantillas

Añade plantillas en `~/.editora/templates/`, o usa **Plantilla: Editar plantillas de usuario…** para copiar una incluida y modificarla.

Consulta la [guía de plantillas de archivo](/docs/snippets-templates/#file-templates).
