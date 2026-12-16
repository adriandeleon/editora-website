---
title: "Einfacher UI-Modus"
summary: "Ein Schalter macht Editora zu einem schlichten Editor: keine Randleiste, keine Minimap, keine zusätzlichen Symbolleisten, und Sprachserver, Debugging, Git und KI sind aus, bis Sie den Modus verlassen."
description: "Ein Schalter blendet Randleiste, Minimap und zusätzliche Symbolleisten aus und schaltet Sprachserver, Debugging, Git und KI ab, für einen ruhigen, minimalen Editor."
alt: "Einfacher UI-Modus: eine Java-Datei mit kurzer Menüleiste, kleiner Symbolleiste und ohne Randleiste oder Werkzeugfenster"
source: "a0b33655e39b"
---

Der Einfache UI-Modus behält nur, was Sie zum Öffnen, Schreiben und Speichern von Dateien brauchen. Er eignet sich zum Schreiben und für alle, die mit Code-Editoren gerade anfangen und ein ruhiges Fenster möchten.

- **Weniger auf dem Bildschirm.** Er blendet die zusätzlichen Gruppen der Symbolleiste, die Projektauswahl, die Werkzeugfensterleiste, die Brotkrümelnavigation, die gesamte Randleiste, die Minimap und die meisten Segmente der Statusleiste aus.
- **Weniger laufende Funktionen.** Sprachserver, Debugging, Git, KI, mehrere Cursor, externe Werkzeuge und Plug-ins sind aus, solange der Modus an ist.
- **Eine kurze Menüleiste.** Die [Menüleiste](/features/menu-bar/) behält Datei, Bearbeiten, Suchen, Ansicht und Hilfe. Die Menüs ausgeschalteter Funktionen verschwinden, statt ausgegraut dazustehen.
- **Gekürzte Kontextmenüs.** Die Menüs von Tab, Editor, Projektbaum und Vorschau behalten Speichern, Bearbeiten, Drucken, Schließen und die Dateiverwaltung.
- **Ein einfacher Weg zurück.** Das reduzierte Menü Ansicht behält den Schalter, und das Ausschalten des Modus stellt alles genau so wieder her, wie es war.

Umschalten mit **Ansicht: Einfachen UI-Modus umschalten** in der Palette, mit der Schaltfläche in der Symbolleiste neben Einstellungen oder unter **Einstellungen → Oberfläche → Modi**. Das Flag `--simple` startet eine Sitzung in diesem Modus.

Die anderen drei Arten, den Editor zu betreiben, sind der [Zen-Modus](/features/zen-mode/), der [Expertenmodus](/features/expert-mode/) und die [vollständige IDE](/features/full-ide/).

**Standardmäßig aus.** Schalten Sie es unter **Einstellungen → Oberfläche → Modi** ein. Siehe den [Leitfaden zu Fokusmodi](/docs/workspace-layout/#focus-modes).
