---
title: "Zen-Modus"
summary: "Blendet jede Leiste, die Zeilennummern und die Minimap aus und lässt nur den Text. Alles, was Sie eingeschaltet haben, läuft weiter."
description: "Der Zen-Modus blendet jede Leiste, die Zeilennummern und die Minimap aus und lässt nur den Text, während jede Funktion und jedes Tastenkürzel weiter funktioniert."
alt: "Zen-Modus: eine Java-Datei ohne Menüs, Tabs, Symbolleisten oder Statusleiste ringsum"
source: "a5de59ba5161"
---

Der Zen-Modus lässt nur den Text der Datei übrig. Er blendet Menüleiste, Symbolleiste, Tableiste, Brotkrümelnavigation, Werkzeugleisten und Statusleiste aus, dazu die Zeilennummern, die Minimap, die Lineale und die Einrückungslinien. Die Faltmarkierungen bleiben am Rand.

Nichts wird abgeschaltet. Sprachserver, Git und jeder Befehl und jedes Tastenkürzel funktionieren weiter, sodass die Palette (`M-x` in der Emacs-Tastenbelegung) und Ihre Tastenkombinationen alles erreichen, während die Oberfläche ausgeblendet ist.

- Umschalten mit `C-c z` in der Emacs-Tastenbelegung, mit **Ansicht: Zen-Modus umschalten** in der Palette, unter **Einstellungen → Oberfläche → Modi**, oder starten Sie mit dem Flag `--zen` direkt darin.
- Eine kleine schwebende Schaltfläche **Z** in der Ecke schaltet ihn wieder aus.
- Er gilt für ein Fenster und ändert nie Ihre gespeicherten Einstellungen, sodass die Oberfläche so zurückkommt, wie Sie sie verlassen haben.
- Zen- und [Expertenmodus](/features/expert-mode/) schließen sich gegenseitig aus: Das Einschalten des einen schaltet den anderen aus.

Die anderen drei Arten, den Editor zu betreiben, sind der [Expertenmodus](/features/expert-mode/), der [Einfache UI-Modus](/features/simple-ui-mode/) und die [vollständige IDE](/features/full-ide/).

Siehe den [Leitfaden zu Fokusmodi](/docs/workspace-layout/#focus-modes).
