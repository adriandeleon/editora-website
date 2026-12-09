---
title: "Diagramas Mermaid"
summary: "Renderiza diagramas Mermaid en línea dentro de Markdown y en archivos <code>.mmd</code> independientes, con lint en directo y exportación a SVG / PNG / PDF."
description: "Los diagramas Mermaid se renderizan en las vistas previas de Markdown y en archivos .mmd mediante mmdc, con lint en directo de maid y exportación a SVG, PNG y PDF."
alt: "Un diagrama de flujo Mermaid en vista Dividido, con el diagrama renderizado junto a su código fuente"
source: "3cfa2b674133"
---

Dibuja diagramas de flujo, diagramas de secuencia y gráficos como texto, y velos renderizados mientras escribes, en documentos Markdown y en sus propios archivos.

- **En Markdown**, un bloque ` ```mermaid ` se convierte en un diagrama en la [vista previa](/features/markdown-preview/), dibujado para el tema claro u oscuro de la vista previa.
- **En archivos `.mmd`**, el diagrama tiene las vistas Editor, Dividido y Vista previa.
- **El lint en directo** subraya los errores mientras escribes, con la línea y la columna exactas, cuando el linter `maid` está instalado.
- **El autocompletado** ofrece las palabras clave de Mermaid dentro de un bloque.
- **Exporta** un diagrama a SVG, PNG o PDF con **Mermaid: Exportar diagrama (SVG/PNG/PDF)**. El HTML exportado desde Markdown incluye los diagramas dibujados.

Los diagramas los dibuja el comando `mmdc`, y no aparece nada hasta que se encuentra. Instálalo con el botón **Instalar…** de **Ajustes → Mermaid**, que muestra si se encuentra cada herramienta, y añade el linter con `npm i -g @probelabs/maid`.

**Activado por defecto.** Desactívalo en **Ajustes → Mermaid**. Consulta la [guía de Mermaid](/docs/markdown/#mermaid-diagrams).
