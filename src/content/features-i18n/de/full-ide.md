---
title: "Vollständige IDE"
summary: "Das Standardlayout: Menüleiste, Symbolleiste, Tabs, Werkzeugfenster, Randleiste, Minimap und Statusleiste, mit allen Funktionen."
description: "Das Standardlayout von Editora: Menüleiste, Symbolleiste, Tabs, Werkzeugfenster, Randleiste, Minimap und Statusleiste, mit allen Funktionen."
alt: "Die vollständige IDE: eine Java-Datei mit dem Projektbaum rechts und dem Fenster Git-Verlauf darunter, dessen Commit-Graph von v0.29.0 auf master angeführt wird"
source: "ed9313d292e7"
---

Die vollständige IDE ist das Layout, mit dem Editora startet. Nichts ist ausgeblendet: Menüleiste, Symbolleiste, Tab-Leiste, Brotkrümelnavigation, Randleiste, Minimap und Statusleiste sind alle sichtbar, und Werkzeugfenster wie Projekt, Git-Verlauf, TODO und Ausgabe docken rund um den Editor an.

Manche Funktionen arbeiten, sobald Sie einen Ordner öffnen, andere warten auf ihr Werkzeug oder darauf, dass Sie dem Ordner vertrauen:

- **Von Anfang an verfügbar:** [Build-Werkzeuge](/features/build-tools/), [Vorschauen](/features/previews/), [Projekte](/features/projects/) und [Lokaler Verlauf](/features/local-file-history/).
- **Sobald ihr Werkzeug installiert ist:** [Git](/features/git/) und [GitHub](/features/github/), die `git` und `gh` verwenden, [Sprachserver](/features/lsp/) und [Debugging](/features/debugging/). Eine Datei, deren Server fehlt, bietet an, ihn zu installieren, und Server, die den Build eines Projekts ausführen würden, warten, bis Sie dem Ordner vertrauen.

Jeder Teil der Oberfläche lässt sich einzeln über das Menü **Ansicht** oder unter **Einstellungen → Oberfläche** ein- oder ausblenden. Für eine Änderung am ganzen Fenster nutzen Sie eine der drei anderen Arten, den Editor zu betreiben: Der [Zen-Modus](/features/zen-mode/) und der [Expertenmodus](/features/expert-mode/) blenden Teile der Oberfläche aus und lassen alle Funktionen laufen, und der [einfache UI-Modus](/features/simple-ui-mode/) blendet mehr aus und schaltet auch die schwereren Funktionen ab.

Siehe den [Leitfaden zu den Fensterelementen](/docs/workspace-layout/#window-chrome).
