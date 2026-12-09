---
title: "Diagramme als Code"
summary: "Eine Vorschau mit 3 Modi für Graphviz-DOT- (<code>.dot</code>/<code>.gv</code>) und PlantUML-Dateien (<code>.puml</code>) über die CLIs <code>dot</code> / <code>plantuml</code>, mit Export nach SVG / PNG / PDF."
description: "Graphviz-DOT- und PlantUML-Dateien bekommen die Ansichten Editor, Geteilt und Vorschau, gerendert von dot und plantuml, mit Export nach SVG, PNG und PDF."
alt: "Eine Graphviz-DOT-Datei in der geteilten Ansicht, mit dem gerenderten Graphen neben dem Quelltext"
source: "1259d8e59451"
---

Halten Sie Ihre Architektur- und UML-Diagramme als reinen Text im Repository und sehen Sie sie beim Bearbeiten neben dem Quelltext gezeichnet.

- **Graphviz und PlantUML.** Dateien mit `.dot` und `.gv` sowie `.puml` und `.plantuml` bekommen die Ansichten Editor, Geteilt und Vorschau, gezeichnet von den Werkzeugen `dot` und `plantuml`.
- **Schnell neu gezeichnet.** Ein unverändertes Diagramm wird nicht noch einmal gezeichnet, und Zoomen skaliert das Bild.
- **Exportieren** Sie ein Diagramm mit **Diagramm: Exportieren (SVG/PNG/PDF)** nach SVG, PNG oder PDF, oder drucken Sie es.
- **Sicher zu öffnen.** PlantUML läuft in einer Sandbox, sodass ein Diagramm keine lokalen Dateien oder URLs einbinden kann.

Es erscheint nichts, solange die Werkzeuge nicht gefunden werden. Installieren Sie sie mit Ihrem Paketmanager, etwa `brew install graphviz plantuml`; **Einstellungen → Diagramme** zeigt, ob jedes davon gefunden wird.

**Standardmäßig an.** Schalten Sie es unter **Einstellungen → Diagramme** aus. Siehe den [Diagramm-Leitfaden](/docs/diagrams/).
