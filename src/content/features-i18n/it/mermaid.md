---
title: "Diagrammi Mermaid"
summary: "Mostra i diagrammi Mermaid direttamente nel Markdown e nei file <code>.mmd</code> autonomi, con lint in tempo reale ed esportazione in SVG / PNG / PDF."
description: "I diagrammi Mermaid vengono resi nelle anteprime Markdown e nei file .mmd tramite mmdc, con lint in tempo reale di maid ed esportazione in SVG, PNG e PDF."
alt: "Un diagramma di flusso Mermaid in vista Diviso, con il diagramma reso accanto al sorgente"
source: "3cfa2b674133"
---

Disegna diagrammi di flusso, diagrammi di sequenza e grafici come testo, e guardali prendere forma mentre scrivi, nei documenti Markdown e nei loro file dedicati.

- **Nel Markdown**, un blocco ` ```mermaid ` diventa un diagramma nell’[anteprima](/features/markdown-preview/), disegnato per il tema chiaro o scuro dell’anteprima.
- **Nei file `.mmd`**, il diagramma ha le viste Editor, Diviso e Anteprima.
- **Il lint in tempo reale** sottolinea gli errori mentre digiti, con riga e colonna esatte, quando è installato il linter `maid`.
- **Il completamento** propone le parole chiave Mermaid dentro un blocco.
- **Esporta** un diagramma in SVG, PNG o PDF con **Mermaid: Esporta diagramma (SVG/PNG/PDF)**. L’HTML esportato dal Markdown include i diagrammi disegnati.

I diagrammi vengono disegnati dal comando `mmdc`, e non compare nulla finché non viene trovato. Installalo con il pulsante **Installa…** in **Impostazioni → Mermaid**, che mostra se ogni strumento è stato trovato, e aggiungi il linter con `npm i -g @probelabs/maid`.

**Attivo per impostazione predefinita.** Disattivalo in **Impostazioni → Mermaid**. Consulta la [guida a Mermaid](/docs/markdown/#mermaid-diagrams).
