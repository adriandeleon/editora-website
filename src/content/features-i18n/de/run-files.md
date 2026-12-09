---
title: "Dateien & Hauptklassen ausführen"
summary: "Führen Sie die Datei, die Sie gerade ansehen, über ein ▶ in der Randleiste aus: ein Skript, ein Programm oder die <code>main</code>-Klasse eines Projekts, in den meisten Sprachen, die Editora unterstützt. Ausgabe, Eingabe und anklickbare Stacktraces stehen in der Ausführungskonsole."
description: "Eine Java-, Python-, Node.js-, Shell-, Kotlin-, Ruby-, PHP-, Go- oder Rust-Datei und viele mehr per Randleisten-Schaltfläche ausführen, mit Eingabe und anklickbaren Stacktraces."
alt: "Ein Python-Skript mit einem ▶ in der Randleiste und seiner Ausgabe im Fenster Ausführen darunter"
source: "676aadc310cb"
---

---
---
Ein grünes ▶ in der Randleiste führt die Datei aus, die Sie gerade ansehen, ohne dass vorher etwas einzurichten ist. Es wählt die Laufzeit, die das Projekt verlangt, etwa sein `.venv`, seine `.nvmrc` oder sein JDK, und funktioniert auch bei ausgeschalteten Sprachdiensten.

## Was das ▶ ausführt

- **Skripte**: Python, Node.js und TypeScript, Shell, Ruby, PHP, Deno, Elixir und PowerShell.
- **JVM-Dateien**: ein Java-Programm aus einer Datei oder ein kompaktes Java-Programm, Groovy, Kotlin, Scala und Clojure, jeweils über den eigenen Build, wenn es einen gibt.
- **Kompilierte Programme**: C, C++, Go, Rust und Dart, gebaut so, wie Debuggen sie baut, und dann ausgeführt.
- **Tests**: Eine Testdatei läuft unter ihrem eigenen Runner, etwa pytest, Jest, Vitest, RSpec, PHPUnit oder GoogleTest, mit jedem Test in den Testergebnissen aufgelistet.
- **Web-Apps**: Django, Flask, FastAPI, Rails, PHP und Electron starten ihren Server.

Die Seite jeder Sprache unter [Sprachen](/docs/languages/) sagt genau, was ihr ▶ ausführt.

**Datei: Ausführen** liegt auf `C-c r` in der Emacs-Tastenbelegung und auf `Ctrl+Shift+B` in der VS-Code-Tastenbelegung (`Cmd+Shift+B` unter macOS). **Ausführen: Letzten wiederholen** führt die letzte Datei mit denselben Argumenten erneut aus.

## Die Hauptklasse eines Projekts

In einem Maven- oder Gradle-Projekt steht ein ▶ neben jedem `public static void main`, und **Ausführen: Hauptklasse ausführen…** wählt eine davon. Der Klassenpfad kommt vom Java-Sprachserver oder, wenn der Server nicht eingerichtet ist, vom Build-Werkzeug.

## Die Ausführungskonsole

- **Eingabe**: Die Konsole nimmt `stdin` entgegen, sodass Programme funktionieren, die Eingaben lesen, und **Ausführen: Programmeingabe beenden** beendet sie.
- **Anklickbare Stacktraces**: Frames aus Java, Python und Node.js, Shell-Fehler und pytest-Fundstellen öffnen die Datei an dieser Zeile.
- **Farben und Fortschrittsbalken** erscheinen so, wie das Programm sie ausgibt.
- **Programmargumente** werden pro Datei über Ausführungen hinweg gemerkt.
- **Die Laufzeit**, unter der das Programm läuft, steht neben der Konsole, etwa *Python 3.13.5*, ausgelesen aus dem Programm, das gelaufen ist.
- **Stoppen** gibt einem Python-Programm unter macOS und Linux die Gelegenheit, seine `finally`-Blöcke auszuführen.

## Trace, entfernte und gespeicherte Ausführungen

- **Ausführen: Mit Ablaufverfolgung ausführen** führt ein Shell-Skript mit `bash -x` aus, und jede verfolgte Zeile verlinkt auf ihre Quelle.
- Eine Datei in einem [entfernten Ordner](/features/remote-sftp/) läuft auf ihrem Host, mit derselben Ausgabe, Eingabe und Stoppen.
- Für alles, was Sie mehr als einmal ausführen, speichern Sie eine [Ausführungskonfiguration](/features/run-configurations/).

Siehe den [Leitfaden zum Ausführen von Programmen](/docs/run-debug/#running-files).
