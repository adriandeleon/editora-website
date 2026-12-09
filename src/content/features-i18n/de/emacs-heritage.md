---
title: "Emacs-Erbe"
summary: "Das <em>Bearbeitungsmodell</em> von Emacs, nicht nur seine Tastenkürzel: ein Kill-Ring und ein Markenring, Register, <code>C-x r</code>-Rechtecke, Einschränken, interaktives Ersetzen, <kbd>C-u</kbd>-Präfixargumente und strukturelle Sexp-Bewegung. Emacs ist die Standard-Tastenbelegung."
description: "Das Bearbeitungsmodell von Emacs in Editora: Kill-Ring, Markenring, Register, C-x r-Rechtecke, Einschränken, Query-Replace, C-u-Präfixargumente und Sexp-Bewegung."
alt: "Die Befehlspalette, gefiltert nach \"kill\", mit den Kill-Befehlen von Emacs und ihren Tastenkürzeln"
source: "36c90b904d2c"
---

Viele Editoren bringen eine „Emacs-Tastenbelegung“ mit, die eine Handvoll Tastenkürzel auf ihre eigenen Befehle legt. Editora baut das Modell darunter nach, sodass die Konzepte, zu denen ein Emacs-Nutzer ohne nachzudenken greift, echte Funktionen sind und keine Tastenkürzel-Aliase. Jedes Tastenkürzel unten gehört zur Emacs-Tastenbelegung, der Standardbelegung; dieselben Befehle stehen in der Befehlspalette und lassen sich in den vier anderen Tastenbelegungen belegen.

## Kill und Yank

Der Kill-Ring fasst die letzten 120 Kills, aufeinanderfolgende Kills werden zu einem Eintrag zusammengefasst, und der Ring wird in beide Richtungen mit der Zwischenablage des Systems geteilt.

- **Kill**: `C-k` Zeile, `M-d` Wort, `M-backspace` Wort rückwärts, `C-S-backspace` ganze Zeile, `M-z` bis zum Zeichen, `C-M-k` Sexp.
- **Yank**: `C-y` fügt ein, und `M-y` geht im Ring zurück.

## Marke, Rechtecke und Register

- **Die Marke**: `C-space` setzt sie, `C-x C-space` geht im Ring zurück, `C-x h` markiert den ganzen Puffer. Der Ring gilt pro Puffer, und Marken bleiben beim Bearbeiten an ihrem Text.
- **Rechtecke**: Die ganze `C-x r`-Familie arbeitet auf den Spalten zwischen Punkt und Marke: ausschneiden, kopieren, einfügen, löschen, leeren, öffnen, string-rectangle und Zeilen nummerieren, jeweils ein Rückgängig-Schritt.
- **Textregister**: `C-x r s` kopiert die Region in ein Register mit einem Zeichen, und `C-x r i` fügt es ein.
- **Positionsregister**: `C-x r space` speichert den Punkt, und `C-x r j` springt dorthin zurück und öffnet die Datei, falls sie geschlossen ist. Die Position folgt den Änderungen an ihrer Datei.
- **Bearbeiten: Register auflisten** zeigt sie alle. Register gelten für die Sitzung, ein Satz pro Fenster.

## Einschränken, suchen und bewegen

- **Einschränken**: `C-x n n`, `C-x n d` und `C-x n f` schränken auf die Region, die Funktion oder einen Faltbereich ein, und `C-x n w` erweitert wieder. Suchen, Ersetzen und Makros sehen nur den eingeschränkten Teil; beim Speichern wird die ganze Datei geschrieben. Siehe [Strukturbasiertes Einschränken](/features/structure-narrowing/).
- **Inkrementelle Suche**: `C-s` und `C-r`, wobei das wiederholte Tastenkürzel durch die Treffer geht.
- **Interaktives Ersetzen**: `M-S-5` (Emacs' `M-%`) und `C-M-S-5` für die Regex-Variante, mit den üblichen Antworten `y`, `n`, `!`, `.` und `q`.
- **Occur**: `M-s o` listet jede passende Zeile im Puffer.
- **Sexps und Defuns**: `C-M-f` und `C-M-b` bewegen sich um einen Sexp, `C-M-space` markiert einen, `C-M-a` und `C-M-e` springen an Anfang und Ende einer Defun.
- **Per Label springen**: `M-g j` und `M-g S-l` springen zu jedem sichtbaren Zeichen oder jeder sichtbaren Zeile, indem Sie deren Label tippen, im Sinne von avy.

## Wiederholen und aufzeichnen

- **Präfixargumente**: `C-u` wiederholt den nächsten Befehl, etwa `C-u 5 C-n`, oder `C-u 40 -` für eine Reihe Bindestriche.
- **Tastaturmakros**: `F3` zeichnet auf, `F4` stoppt, `C-x e` spielt ab, und ein gespeichertes Makro wird zu einem Befehl, den Sie belegen können. Siehe [Tastaturmakros](/features/macros/).
- **M-x** findet jeden Befehl nach Namen, mit Beschreibung und Taste, und eine ausgegraute Zeile sagt, warum ein Befehl nicht ausgeführt werden kann. Siehe den [befehlsgesteuerten Kern](/features/command-driven-core/).

## Der Rest des Muskelgedächtnisses

- **Vertauschen**: `C-t`, `M-t` und `C-x C-t`.
- **Auffüllen**: `M-q` füllt einen Absatz bis zur Füllspalte auf, optional mit automatischem Auffüllen.
- **Groß-/Kleinschreibung**: `M-u`, `M-l` und `M-c`.
- **Leerraum und Zeilen**: `M-\`, `M-space`, `C-x C-o`, `C-o` und `M-S-6` (Emacs' `M-^`).
- **Kommentare und Abkürzungen**: `M-;` kommentiert, `C-x a g` definiert eine Abkürzung und `C-x a e` erweitert sie.
- **Abbrechen**: `C-g` bricht alles ab.

## Was Editora anders macht

- **Kein Elisp.** Editora beantwortet „Kann es X?“, indem es [die Werkzeuge ausführt, die Sie installiert haben](/features/doctor/): Ihr `git`, Ihr `ripgrep`, Ihre Sprachserver. Sie erweitern es mit [Plug-ins](/features/plugins/) und dem Befehlssystem; eine fein abgestimmte Emacs-Konfiguration ersetzt es also nicht.
- **Von Haus aus auffindbar.** Jede Aktion hat einen Titel und eine Beschreibung, die Einstellungen sind ein echtes Fenster mit Kontrollkästchen, und Sie sollten das Handbuch nicht brauchen, um eine Funktion zu finden.
- **Ein Standard, keine Pflicht.** Vier weitere vollständige [Tastenbelegungen](/features/keymaps/) werden mitgeliefert, und jeder Befehl lässt sich neu belegen.
- **Moderne Fenster.** Tabs, Werkzeugfenster, ein Projektbaum, Drag-and-drop und eine funktionierende Maus ersetzen das Puffer- und Fenstermodell von Emacs.

## Grenzen der Portierung

- `C-u` wiederholt, statt ein echtes numerisches Argument zu übergeben, daher kehrt ein negatives Argument eine Bewegung nicht um.
- Rechtecke zählen Zeichenspalten, ein Tab zählt also als eine.
- Zahlen-, Rechteck- und Fensterkonfigurations-Register, ein globaler pufferübergreifender Markenring und dabbrev werden nicht unterstützt; `M-/` öffnet stattdessen die Vervollständigung.

Durchstöbern Sie die [Befehlsliste](/commands/) oder die [Tastenkürzel](/keybindings/). Siehe den [Leitfaden zum Emacs-Bearbeitungsmodell](/docs/editing/#the-emacs-editing-model).
