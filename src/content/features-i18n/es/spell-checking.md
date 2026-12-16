---
title: "Corrección ortográfica"
summary: "Subrayados ondulados rojos en la prosa, los comentarios y las cadenas, nunca en tus identificadores, con sugerencias a un clic derecho. Inglés, español y francés."
description: "Corrección ortográfica de prosa, comentarios y cadenas en inglés, español y francés, con sugerencias, un diccionario personal y un diccionario técnico."
alt: "Un párrafo Markdown con cuatro palabras mal escritas subrayadas en rojo"
source: "569b37f9d45f"
---

Las erratas reciben un subrayado ondulado rojo allí donde la gente va a leer el texto, y los identificadores de tu código se dejan en paz, así que los subrayados que quedan merecen corregirse.

## Qué se revisa

- **La prosa** en texto plano, Markdown, HTML y Typst se revisa entera, salvo el código, los destinos de los enlaces y el marcado.
- **En el código fuente** solo se revisan los comentarios y las cadenas literales.
- **Los formatos de datos y de configuración** como JSON, YAML y TOML están desactivados por defecto. Activa o desactiva cualquier tipo de archivo en **Ajustes → Ortografía → Tipos de archivo**.

## Corrige una palabra

- **Haz clic derecho** en una palabra marcada para ver sugerencias, **Añadir al diccionario** o **Ignorar en esta sesión**.
- **Trabaja desde el teclado** con **Ortografía: Siguiente error ortográfico** y **Ortografía: Corregir la palabra en el cursor…** (`M-S-4` en el mapa de teclado de Emacs). Los comandos de añadir e ignorar también están en la paleta.

## Diccionarios

- **Inglés** (EE. UU. y Reino Unido), **español** y **francés** vienen con la aplicación, sin ninguna biblioteca nativa que instalar. Elige uno por archivo con **Ortografía: Establecer idioma…**, o fija el predeterminado en **Ajustes → Ortografía**.
- **Tus palabras** se guardan en `dictionary.txt` y se conservan entre sesiones.
- **Un diccionario técnico** de más de 2.000 términos, como `async`, `kubernetes` y `worktree`, evita que se marquen palabras de programación, plurales y posesivos incluidos.

**Activada por defecto.** Desactívala en **Ajustes → Ortografía**. Consulta la [guía de corrección ortográfica](/docs/languages/#spell-checking).
