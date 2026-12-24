---
title: "Empezar un proyecto"
summary: "Empieza un proyecto sin terminal: un proyecto Maven a partir de un arquetipo, un proyecto completo a partir de una plantilla, un repositorio Git y cualquiera de unos sesenta tipos de archivo con el paquete correcto ya escrito."
description: "Crea un proyecto Maven desde un arquetipo o un proyecto desde una plantilla, haz git init en una carpeta y añade unos sesenta tipos de archivo con el paquete correcto."
alt: "El selector Nuevo proyecto desde plantilla con siete plantillas incluidas, desde HTML Page + CSS y Python Project hasta GitHub Issue + PR Templates"
source: "d5771f7ca639"
---

Editora crea proyectos además de abrirlos, así que una idea nueva pasa de nada a un proyecto que se ejecuta sin pasar por el terminal.

## Nuevo proyecto Maven

**Maven: nuevo proyecto Maven…**, en el menú Archivo y en el submenú **Nuevo ▸** de una carpeta, crea un proyecto a partir de un arquetipo y lo abre en su propia ventana.

- **Elige un arquetipo** entre los ocho que vienen con el editor y compilan con un JDK actual, o usa **Cargar el catálogo completo…** para cualquiera de Maven Central.
- **Listo para ejecutar**: se crea una configuración de ejecución para la clase principal y esa clase se abre, así que [Ejecutar](/features/run-files/) funciona a la primera.
- **Avanzado** fija la versión de Java a partir de los JDK que tienes instalados, y puede actualizar las dependencias y los plugins del pom generado a sus últimas versiones.
- **Dentro de la carpeta de otro proyecto** también funciona: un proyecto jar normal que esté allí se deja como está, y un pom agregador recibe el nuevo proyecto como módulo.

## Nuevo proyecto desde plantilla

**Proyecto: nuevo proyecto desde plantilla…** escribe una [plantilla](/features/file-templates/) de varios archivos en una carpeta nueva y la abre como proyecto, en el archivo principal de la plantilla.

- **Python Project** crea una estructura `src`, una prueba, un archivo de compilación y un README que explica paso a paso un entorno virtual y `pip install -e .`.
- **Node.js TypeScript Project** crea un `package.json`, un `tsconfig.json`, una prueba y un README.
- **Tus propias** plantillas de varios archivos aparecen en el mismo selector.

## Git: inicializar repositorio

**Git: inicializar repositorio…** pone una carpeta bajo control de versiones, por defecto la raíz del proyecto, y la barra de estado de [Git](/features/git/), la ventana Confirmar y las barras de cambios aparecen al instante. Se rechaza un repositorio dentro de otro, porque eso es casi siempre un error.

## Archivos nuevos en cualquier carpeta

El submenú **Nuevo ▸** de una carpeta ofrece unos sesenta tipos de archivo, agrupados por familia, desde Java y web hasta datos, documentación y archivos de compilación.

- **El paquete correcto**: **Nuevo ▸ Java ▸ Clase** en `src/main/java/demo` escribe `package demo;`, y `text.Slug` crea el subpaquete.
- **El tipo que querías**: `notes.json` en Archivo de texto te da JSON, no `notes.json.txt`.
- **Seguro**: nunca se sobrescribe un archivo existente.

Consulta la [guía de Maven](/docs/maven/#new-maven-project).
