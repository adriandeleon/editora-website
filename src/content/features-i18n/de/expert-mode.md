---
title: "Expertenmodus"
summary: "Ein leichterer Fokusmodus als Zen: Menüleiste, Symbolleiste, Tabs, Brotkrümelnavigation und Werkzeugleisten verschwinden, Zeilennummern, Minimap und Statusleiste bleiben."
description: "Ein leichterer Fokusmodus: Menüleiste, Symbolleiste, Tabs, Brotkrümelnavigation und Werkzeugleisten verschwinden, Zeilennummern, Minimap und Statusleiste bleiben."
alt: "Expertenmodus: eine Java-Datei, umgeben nur von Zeilennummern, Minimap und Statusleiste, und die Schaltfläche E, die den Modus verlässt"
source: "de3f0b061651"
---

Der Expertenmodus entfernt die Fensterelemente rund um den Editor und lässt den Editor selbst vollständig. Die [Menüleiste](/features/menu-bar/), die Symbolleiste, die Tab-Leiste, die Brotkrümelnavigation, die Werkzeugleisten und die Leerraum-Hilfslinien werden ausgeblendet; wo sich die Menüs die Titelleiste teilen, bleiben Titel und Fensterschaltflächen. Zeilennummern, die Minimap, die Lineale, die Einrückungslinien, die Hervorhebung der aktuellen Zeile und die Statusleiste bleiben.

Er passt zu allen, die den Editor über die Tastatur steuern und den Platz zurückhaben wollen, ohne in der Datei die Orientierung zu verlieren. Nichts wird abgeschaltet, Sprachserver, Git und jeder Befehl funktionieren also weiter.

- Schalten Sie ihn mit `C-c C-e` in der Emacs-Tastenbelegung um, mit **Ansicht: Expertenmodus umschalten** aus der Befehlspalette, über **Einstellungen → Oberfläche → Modi**, oder starten Sie mit dem Flag `--expert` direkt darin.
- Eine kleine schwebende Schaltfläche **E** in der Ecke schaltet ihn wieder aus.
- Er gilt für ein Fenster und ändert nie Ihre gespeicherten Einstellungen.
- Experten- und [Zen-Modus](/features/zen-mode/) schließen sich gegenseitig aus: Wird einer eingeschaltet, schaltet sich der andere aus.

Die drei anderen Arten, den Editor zu nutzen, sind der [Zen-Modus](/features/zen-mode/), der [einfache UI-Modus](/features/simple-ui-mode/) und die [vollständige IDE](/features/full-ide/).

Siehe den [Leitfaden zu Fokusmodi](/docs/workspace-layout/#focus-modes).
