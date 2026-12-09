---
title: "Eine Menüleiste über denselben Befehlen"
summary: "Die Menüs <strong>Datei / Bearbeiten / Suchen / Ansicht / Navigieren / Code / Ausführen / Git / Werkzeuge / Fenster / Hilfe</strong>, aufgebaut auf der Befehlsregistrierung, sodass jeder Eintrag sein aktuelles Tastenkürzel zeigt. Mit einem Tastendruck ausgeblendet."
description: "Menüs von Datei bis Hilfe auf Basis der Befehlsregistrierung, jeder Eintrag mit seinem aktuellen Tastenkürzel. Unter Windows und Linux teilt sich die Menüleiste standardmäßig die Titelleiste."
alt: "Das geöffnete Menü Git mit seinen Befehlen samt Tastenkürzeln und Untermenüs wie Branches und Stash"
source: "91a3a1831655"
---

Die Befehlspalette findet alles, was Sie benennen können, aber man kann schlecht darin stöbern. Die Menüleiste zeigt, was der Editor kann: elf Menüs, von **Datei** bis **Hilfe**, jeder Eintrag ein registrierter [Befehl](/features/command-driven-core/), sodass ein Menü nie eine Aktion nennt, die es nicht gibt.

## Entdecken, was Editora kann

- **Aktuelle Tasten**: Jeder Eintrag zeigt sein aktuelles Tastenkürzel und aktualisiert sich, wenn Sie [die Tastenbelegung wechseln](/features/keymaps/).
- **Eine stabile Karte**: Ein Befehl, dessen Funktion ausgeschaltet ist, wird ausgegraut statt entfernt, sodass sich die Menüs nie umsortieren.
- **Überall dieselben Symbole**: Ein Eintrag trägt das Symbol, das die Aktion in Kontextmenüs hat, sodass Speichern überall gleich aussieht.
- **Kurze Menüs**: Alltägliche Einträge stehen oben, der Rest eine Ebene tiefer. Git gruppiert seine Befehle nach dem, worauf sie wirken, Ausführen verteilt den Debugger auf vier Untermenüs, und **Datei ▸ Exportieren** enthält die Exportformate.
- **Eine kuratierte Auswahl**: Editora hat über 1.600 Befehle, daher enthalten die Menüs die nützlichen, und die Palette bleibt das vollständige Verzeichnis.

## Aus dem Weg halten

- **Per Tastatur**: **Ansicht: Menüleiste fokussieren** (`F10` in der Emacs-Tastenbelegung, `Ctrl+Shift+F10` in CUA, VS Code und Sublime Text) öffnet das erste Menü.
- **Eine Zeile Fensterrahmen**: Unter Linux und Windows teilen sich die Menüs die Titelleiste des Fensters, und der Editor gewinnt eine ganze Zeile zurück. Schalten Sie **Menüleiste in die Titelleiste einfügen** unter **Einstellungen → Oberfläche** aus, um die Titelleiste des Systems zu bekommen; das wirkt nach einem Neustart.
- **Unter macOS** sitzen die Menüs in der Menüleiste des Systems.
- **Ausblenden** mit **Ansicht: Menüleiste ein-/ausblenden**. Im Zen- und Expertenmodus blendet sie sich selbst aus, und der [Einfache UI-Modus](/features/simple-ui-mode/) behält eine reduzierte Menüleiste, weil gerade Erstnutzer am ehesten darin stöbern.

**Standardmäßig an.** Schalten Sie sie unter **Einstellungen → Oberfläche → Fensterelemente** aus. Siehe den [Leitfaden zum Arbeitsbereich](/docs/workspace-layout/#window-chrome).
