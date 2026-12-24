---
title: "Mermaid-Diagramme"
summary: "Mermaid-Diagramme direkt in Markdown und in eigenständigen <code>.mmd</code>-Dateien darstellen, mit Live-Linting und Export nach SVG / PNG / PDF."
description: "Mermaid-Diagramme erscheinen in Markdown-Vorschauen und .mmd-Dateien über mmdc, mit Live-Linting durch maid und Export nach SVG, PNG und PDF."
alt: "Ein Mermaid-Flussdiagramm in der geteilten Ansicht, das gerenderte Diagramm neben seinem Quelltext"
source: "3cfa2b674133"
---

Zeichnen Sie Flussdiagramme, Sequenzdiagramme und Charts als Text und sehen Sie sie beim Schreiben dargestellt, in Markdown-Dokumenten und in eigenen Dateien.

- **In Markdown** wird ein ` ```mermaid `-Block in der [Vorschau](/features/markdown-preview/) zum Diagramm, gezeichnet für das helle oder dunkle Design der Vorschau.
- **In `.mmd`-Dateien** bekommt das Diagramm die Ansichten Editor, Geteilt und Vorschau.
- **Live-Linting** unterstreicht Fehler beim Tippen, mit genauer Zeile und Spalte, wenn der Linter `maid` installiert ist.
- **Vervollständigung** bietet Mermaid-Schlüsselwörter innerhalb eines Blocks an.
- **Exportieren** Sie ein Diagramm nach SVG, PNG oder PDF mit **Mermaid: Diagramm exportieren (SVG/PNG/PDF)**. Aus Markdown exportiertes HTML enthält die gezeichneten Diagramme.

Diagramme zeichnet der Befehl `mmdc`, und nichts erscheint, bevor er gefunden wird. Installieren Sie ihn mit der Schaltfläche **Installieren…** unter **Einstellungen → Mermaid**, die zeigt, ob jedes Werkzeug gefunden wird, und fügen Sie den Linter mit `npm i -g @probelabs/maid` hinzu.

**Standardmäßig an.** Schalten Sie es unter **Einstellungen → Mermaid** aus. Siehe den [Mermaid-Leitfaden](/docs/markdown/#mermaid-diagrams).
