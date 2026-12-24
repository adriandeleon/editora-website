---
title: "Diagramas como código"
summary: "Una vista previa de 3 modos para archivos Graphviz DOT (<code>.dot</code>/<code>.gv</code>) y PlantUML (<code>.puml</code>) mediante las CLI <code>dot</code> / <code>plantuml</code>, con exportación a SVG / PNG / PDF."
description: "Los archivos Graphviz DOT y PlantUML tienen vistas Editor, Dividido y Vista previa renderizadas por dot y plantuml, con exportación a SVG, PNG y PDF."
alt: "Un archivo Graphviz DOT en la vista Dividido, con el grafo renderizado junto a su código fuente"
source: "1259d8e59451"
---

Guarda tus diagramas de arquitectura y UML como texto plano en el repositorio, y velos dibujados junto al código fuente mientras editas.

- **Graphviz y PlantUML.** Los archivos `.dot` y `.gv` y los archivos `.puml` y `.plantuml` tienen las vistas Editor, Dividido y Vista previa, dibujadas por las herramientas `dot` y `plantuml`.
- **Se redibujan rápido.** Un diagrama sin cambios no se vuelve a dibujar, y el zoom redimensiona la imagen.
- **Exporta** un diagrama a SVG, PNG o PDF con **Diagrama: Exportar (SVG/PNG/PDF)**, o imprímelo.
- **Seguros de abrir.** PlantUML se ejecuta en un entorno aislado, así que un diagrama no puede incluir archivos locales ni URL.

No aparece nada hasta que se encuentran las herramientas. Instálalas con tu gestor de paquetes, por ejemplo `brew install graphviz plantuml`; **Ajustes → Diagramas** muestra si se ha encontrado cada una.

**Activado de forma predeterminada.** Desactívalo en **Ajustes → Diagramas**. Consulta la [guía de diagramas](/docs/diagrams/).
