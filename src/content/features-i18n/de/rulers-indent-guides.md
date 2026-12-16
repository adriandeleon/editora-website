---
title: "Lineale und Einrückungslinien"
summary: "Lineale an beliebigen Spalten, mit eigenem Satz je Sprache, und dezente Linien auf jeder Einrückungsebene, die durch Leerzeilen weiterlaufen."
description: "Spaltenlineale global oder je Sprache, und Einrückungslinien auf jeder Ebene, die durch Leerzeilen laufen und in jeder Schrift ausgerichtet bleiben."
alt: "Eine Rust-Datei mit Linealen an den Spalten 60 und 80 und Einrückungslinien entlang jedes verschachtelten Blocks"
source: "b69830c7c5cb"
---

Sehen Sie Ihre Zeilenlängengrenze und den Block, zu dem eine Zeile gehört, auf einen Blick, in jeder Datei, Schrift und Tabulatorbreite.

## Lineale

- **Beliebige Spalten.** Standardmäßig ein Lineal an Spalte 80, oder so viele Sie möchten, etwa `80, 120`, festgelegt unter **Einstellungen → Editor → Anzeige** oder mit **Editor: Lineale festlegen…**.
- **Je Sprache.** Geben Sie einem Dateityp eigene Spalten, etwa `java: 100; python: 79, 88`, mit **Editor: Lineale für diese Sprache festlegen…**. Eine Sprache ohne Spalten zeigt keine Lineale.
- **Aus dem Projekt.** Ein `max_line_length` aus [`.editorconfig`](/features/editorconfig/) ersetzt das erste Lineal, und `off` blendet alle aus.

## Einrückungslinien

- **Eine Linie auf jeder Ebene** der Einrückung, sodass verschachtelte Blöcke leicht zu verfolgen sind. Die Linien laufen durch Leerzeilen innerhalb eines Blocks, folgen den Farben des Designs und überspringen eingeklappte Zeilen.
- **Immer auf ihren Spalten**, gemessen am gesetzten Text, sodass sie bei Tabs jeder Breite, in einer Proportionalschrift und bei breiter werdenden Zeilennummern ausgerichtet bleiben.
- **Günstig in jeder Größe.** Ihr Aufwand hängt von den Zeilen auf dem Bildschirm ab, nicht von der Länge der Datei.

Beide verschwinden im [Zen-Modus](/features/zen-mode/) und im [Einfachen UI-Modus](/features/simple-ui-mode/) und bleiben im [Expertenmodus](/features/expert-mode/). Ein- und ausblenden mit **Ansicht: Lineale umschalten** und **Ansicht: Einrückungslinien umschalten**.

**Standardmäßig an.** Schalten Sie sie unter **Einstellungen → Editor → Anzeige** aus. Siehe den [Leitfaden zu Linealen und Einrückungslinien](/docs/configuration/#rulers-and-indent-guides).
