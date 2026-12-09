---
title: "In Dateien suchen"
summary: "Projektweites Suchen und Ersetzen mit nach Datei gruppierten Ergebnissen, ungespeicherter Text eingeschlossen, schnell mit ripgrep, dazu inkrementelle Suche in der Datei und AceJump."
description: "Projektweites Suchen und Ersetzen mit nach Datei gruppierten Ergebnissen, mit ripgrep, wenn installiert, und auf dem Host bei entfernten Ordnern, dazu AceJump."
alt: "In Dateien suchen durchsucht das Projekt mit ripgrep nach \"themeFor\": 10 Treffer in 6 Dateien, nach Datei gruppiert"
source: "51f78f5c3fce"
---

Suchen und ersetzen Sie in einem ganzen Projekt, ungespeicherte Änderungen eingeschlossen, und bekommen Sie schnell Antworten, auch in einem großen Repository oder auf einem Server.

## Das Projekt durchsuchen

- **In Dateien suchen** öffnet sich mit `C-S-f` in der Emacs-Tastenbelegung und mit `Ctrl+Shift+F` in den anderen (`Cmd+Shift+F` unter macOS), mit nach Datei gruppierten Treffern.
- **Groß-/Kleinschreibung, Regex und ganze Wörter** als Optionen, dazu Ein- und Ausschluss-Globs, grenzen ein, was gefunden wird.
- **Ungespeicherter Text zählt**: Geöffnete Dateien werden so durchsucht, wie sie im Editor stehen, nicht wie sie auf der Festplatte liegen.
- **Lässt das Rauschen weg**: was `.gitignore` ausschließt, jeden `node_modules`-Ordner, Binärdateien und Dateien über 2 MB.
- **Schnell mit ripgrep**, wenn es installiert ist. In einem [entfernten Ordner](/features/remote-sftp/) sucht das ripgrep des Hosts mit einem einzigen Befehl.
- **In Dateien suchen (Popup)** ist eine schnelle, tastaturorientierte Suche, wenn Sie das Werkzeugfenster nicht brauchen.

## In mehreren Dateien ersetzen

**In Dateien ersetzen** schreibt die Treffer nach einer Bestätigung um. Geöffnete Dateien ändern sich im Editor, wo Rückgängig funktioniert, und geschlossene Dateien behalten ihre Zeilenenden.

## In der aktuellen Datei suchen

- **Inkrementelle Suche** mit `C-s` und `C-r` in der Emacs-Tastenbelegung, `Ctrl+F` in den anderen (`Cmd+F` unter macOS), hebt jeden Treffer hervor und zählt sie.
- **Gehe zu: AceJump**, `M-g j` in der Emacs-Tastenbelegung, beschriftet jede sichtbare Stelle, sodass Sie den Cursor durch Tippen ihrer Beschriftung dorthin springen lassen können.

Siehe den [Leitfaden zu In Dateien suchen](/docs/navigation/#find-in-files).
