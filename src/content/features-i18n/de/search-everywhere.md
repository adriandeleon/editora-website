---
title: "Überall suchen"
summary: "Eine Auswahl über <strong>Befehle, Dateien und Symbole</strong>. Tippen Sie den Namen des Gesuchten, statt erst zu wählen, in welcher Suche es steckt. Ein Präfix <code>&gt;</code>, <code>#</code> oder <code>@</code> grenzt ein, wenn Sie es schon wissen."
description: "Eine Auswahl über Befehle, Projektdateien und Symbole, gruppiert nach Quelle. Ein Präfix > (Befehle), # (Dateien) oder @ (Symbole) grenzt auf eine Art ein."
alt: "Überall suchen nach „theme“, mit passenden Dateien und Symbolen in getrennten Gruppen"
source: "ef9ed9d1cad6"
---

Jede andere Auswahl verlangt, dass Sie erst entscheiden, welche Art von Ding Sie suchen, bevor Sie seinen Namen tippen können. Überall suchen überspringt diesen Schritt: Tippen Sie den Namen, und Befehle, Projektdateien und Symbole werden gemeinsam durchsucht.

- **Öffnen**: `M-S-x` in der Emacs-Tastenbelegung, `Ctrl+Shift+E` in den anderen (`Cmd+Shift+E` unter macOS).
- **Eingrenzen, wenn Sie es wissen**: Beginnen Sie mit `>` nur für Befehle, `#` nur für Dateien oder `@` nur für Symbole.
- **Gruppierte Ergebnisse**: Befehle, Dateien und Symbole behalten jeweils ihre eigene Gruppe und einen fairen Anteil an Zeilen, sodass Tausende von Symbolen nie den einen gesuchten Befehl aus der Liste drängen.
- **Beste Gruppe zuerst**: Gruppen werden nach ihrem besten Treffer sortiert, nicht nach der Zahl ihrer Treffer.
- **Lehrt wie die Palette**: Eine leere Anfrage listet jeden Befehl, der Befehl einer ausgeschalteten Funktion ist ausgegraut, mit der Einstellung, die sie aktiviert, und die Beschreibung der markierten Zeile steht unter der Liste.
- **Kein Server nötig**: Symbole kommen aus Editoras eigenem [Projekt-Symbolindex](/features/code-navigation/), funktionieren also ohne installierten Sprachserver.
- **Eine Tastenkombination für alles**: **Palettenkürzel öffnet Überall suchen** unter **Einstellungen → Oberfläche → Auswahlfenster** gibt die Tastenkombination der Palette an Überall suchen.

In einem [entfernten Projekt](/features/remote-sftp/) listet es Dateien vom Host und hat keine Symbole.

Siehe den [Leitfaden zur Navigation](/docs/navigation/#search-everywhere).
