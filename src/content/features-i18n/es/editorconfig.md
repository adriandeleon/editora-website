---
title: "EditorConfig"
summary: "Respeta el <code>.editorconfig</code> del proyecto: estilo y tamaño de sangría, ancho de tabulación, fin de línea, juego de caracteres, longitud máxima de línea y, al guardar, recorte de espacios y salto de línea final. Activado de forma predeterminada."
description: "Editora sigue el .editorconfig del proyecto: estilo y tamaño de sangría, ancho de tabulación, fin de línea, juego de caracteres, longitud máxima de línea, recorte y salto final."
alt: "Un archivo .editorconfig con secciones para todos los archivos, Java, XML, JSON y YAML"
source: "aa02d7709c80"
---

Editora lee el `.editorconfig` de un proyecto para que tus archivos sigan automáticamente las convenciones del proyecto. Al abrir un archivo resuelve la configuración más cercana, subiendo por el árbol de directorios hasta un archivo con `root = true`, y prevalece el directorio más cercano.

Respeta las claves habituales:

- **`indent_style`** / **`indent_size`** / **`tab_width`**: Tab e Intro las siguen, igual que los archivos nuevos creados desde plantillas.
- **`end_of_line`** y **`charset`** (utf-8, utf-8-bom, latin1, utf-16le/be), que se conservan al leer y al guardar. Una codificación que elijas tú para un archivo ([Reabrir o guardar con codificación](/features/file-encodings/)) tiene prioridad.
- **`max_line_length`**, que establece la primera [regla](/features/rulers-indent-guides/) (`off` las oculta todas).
- Al guardar, **`trim_trailing_whitespace`** e **`insert_final_newline`**.

Los scripts de shell conservan los finales de línea LF y no llevan marca de orden de bytes: `end_of_line = crlf` y `charset = utf-8-bom` no se les aplican, porque bash no puede ejecutar un script así.

Sin un `.editorconfig`, se sigue aplicando la preferencia global **Estilo de sangría** (Detectar / Espacios / Tabulaciones). **Ver: Alternar compatibilidad con EditorConfig** activa o desactiva EditorConfig desde la paleta.

**Activado de forma predeterminada.** Desactívalo en **Ajustes → Editor**. Consulta la [guía de EditorConfig](/docs/editorconfig/#supported-keys).
