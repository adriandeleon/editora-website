---
title: "Befehlsgesteuerter Kern"
summary: "Jede Aktion ist ein registrierter Befehl, an ein Tastenkürzel gebunden oder eine <kbd>M-x</kbd>-Suche entfernt. Es gibt über 1.600 Befehle und keine versteckten Aktionen."
description: "Jede Aktion in Editora ist ein registrierter Befehl mit ID, Titel und Beschreibung: über 1.600 davon, eine M-x-Suche entfernt und auf jede Taste legbar."
alt: "Die Befehlspalette, gefiltert nach \"git\", mit Git-Befehlen und der Beschreibung des markierten Befehls"
source: "b3c561305a2a"
---

Editora hat keine versteckten Aktionen. Jede Fähigkeit (speichern, ein Lesezeichen setzen, den Debugger starten, das Design wechseln) ist ein registrierter Befehl mit einer ID und einem Titel. Vier Dinge bauen auf diesem Register auf:

- Die **Befehlspalette** (`M-x`) durchsucht unscharf alle über 1.600 Befehle, jeder mit einer einzeiligen Beschreibung. Ein Befehl wird auch über den ersten Teil seiner ID gefunden, sodass „markdown table“ die `Table: …`-Befehle findet.
- **Tastenkürzel** sind eine Zuordnung von einem Tastenkürzel zu einer Befehls-ID, daher lässt sich alles belegen oder neu belegen.
- **Schaltflächen der Symbolleiste** lösen dieselben Befehle aus, sodass Oberfläche und Tastatur nie auseinanderlaufen.
- Die **[Menüleiste](/features/menu-bar/)** ist eine kuratierte Ansicht desselben Registers, daher zeigt jeder Eintrag sein aktuelles Tastenkürzel und kann nie eine Aktion nennen, die es nicht gibt.

Was Sie beschreiben können, finden Sie mit ein paar Buchstaben. In der Palette öffnet die Doku-Taste (`C-h` in der Emacs-Tastenbelegung; in den anderen nennt sie die Hinweiszeile) die Seite des markierten Befehls im Benutzerhandbuch, das mit Editora ausgeliefert wird und das auch **Hilfe ▸ Dokumentation** öffnet: das Handbuch für die Version, die Sie verwenden, offline lesbar. Durchstöbern Sie die vollständige [Befehlsliste](/commands/).

Siehe den [Navigations-Leitfaden](/docs/navigation/#command-palette).
