---
title: "Mermaid-diagrammen"
summary: "Geef Mermaid-diagrammen inline weer in Markdown en in losse <code>.mmd</code>-bestanden, met live linting en export naar SVG / PNG / PDF."
description: "Mermaid-diagrammen worden via mmdc weergegeven in Markdown-voorbeelden en .mmd-bestanden, met live linting door maid en export naar SVG, PNG en PDF."
alt: "Een Mermaid-stroomdiagram in gesplitste weergave, met het weergegeven diagram naast de bron"
source: "3cfa2b674133"
---

Teken stroomdiagrammen, sequentiediagrammen en grafieken als tekst, en zie ze weergegeven terwijl je schrijft, in Markdown-documenten en in eigen bestanden.

- **In Markdown** wordt een ` ```mermaid `-blok een diagram in het [voorbeeld](/features/markdown-preview/), getekend voor het lichte of donkere thema van het voorbeeld.
- **In `.mmd`-bestanden** krijgt het diagram de weergaven Editor, Gesplitst en Voorbeeld.
- **Live linting** onderstreept fouten terwijl je typt, met de exacte regel en kolom, wanneer de linter `maid` is geïnstalleerd.
- **Aanvulling** biedt Mermaid-sleutelwoorden aan binnen een blok.
- **Exporteer** een diagram naar SVG, PNG of PDF met **Mermaid: Diagram exporteren (SVG/PNG/PDF)**. HTML die uit Markdown is geëxporteerd, bevat de getekende diagrammen.

Diagrammen worden getekend door de opdracht `mmdc`, en er verschijnt niets tot die gevonden is. Installeer hem met de knop **Installeren…** in **Instellingen → Mermaid**, die laat zien of elke tool gevonden is, en voeg de linter toe met `npm i -g @probelabs/maid`.

**Standaard aan.** Zet het uit in **Instellingen → Mermaid**. Zie de [handleiding Mermaid](/docs/markdown/#mermaid-diagrams).
