---
title: "Debugging (DAP)"
summary: "Vollständiges Debugging für Java, Python, JavaScript, TypeScript, Groovy, Kotlin, Clojure, Scala, Go, Rust, C, C++, C#, Ruby, PHP, Bash, PowerShell, Elixir, Dart und Lua: Haltepunkte, Hineinspringen/Überspringen/Heraustreten, Überwachungen, Werte setzen, bis zum Cursor ausführen, Inline-Werte, Debug-Verlauf und eine interaktive Konsole."
description: "Debuggen Sie 20 Sprachen über das Debug Adapter Protocol: Haltepunkte jeder Art, schrittweise Ausführung, Überwachungen, Inline-Werte, Debug-Verlauf und Speicheransichten."
alt: "Ein Java-Programm, an einem Haltepunkt angehalten, mit Inline-Werten sowie Aufrufstapel und Variablen im Fenster Debuggen"
source: "776cb181886f"
---

Halten Sie ein Programm dort an, wo es schiefgeht, lesen Sie seine Werte und gehen Sie es Schritt für Schritt durch, in einem einzigen Debug-Fenster, das in jeder Sprache gleich funktioniert.

## Eine Sitzung starten

**Debuggen: Starten / Fortsetzen** ist `C-c C-d d` in der Emacs-Tastenbelegung und `F5` in den Tastenbelegungen CUA, Sublime Text und VS Code (für IntelliJ IDEA siehe die [Tastenkürzel](/keybindings/)). Es baut zuerst und hält bei Kompilierfehlern an.

- **Datei debuggen** im Kontextmenü des Editors debuggt die Datei, in der Sie sich befinden.
- **Test an Cursorposition debuggen** debuggt einen einzelnen Test, in JUnit, pytest, Go, Rust, Jest, RSpec, PHPUnit und den meisten anderen Frameworks.
- **Web-Apps** werden so debuggt, wie sie ausgeliefert werden: Django, Flask, FastAPI, Rails, PHP und Electron.
- **Im Browser debuggen…** öffnet eine Seite in Chrome, Edge oder Firefox unter dem Debugger.
- **Die `launch.json` von VS Code** startet wie in VS Code, samt Compounds und `preLaunchTask`.
- **Mehrere Sitzungen** laufen gleichzeitig, jede in ihrem eigenen Tab.
- **An Prozess anhängen…** listet die Programme auf diesem Rechner, die Sie debuggen können, und Stoppen lässt das gewählte weiterlaufen.
- **An entferntes Programm anhängen…** debuggt ein C-, C++- oder Rust-Programm unter gdbserver oder lldb-server auf einem anderen Rechner, und **An entferntes Delve anhängen…** ein Go-Programm unter Delve.
- **Core-Dump öffnen…** öffnet, was ein abgestürztes Go-, C-, C++- oder Rust-Programm hinterlassen hat.

## Haltepunkte setzen

**Debuggen: Haltepunkt umschalten** ist `C-c C-b` in der Emacs-Tastenbelegung und `F9` in den Tastenbelegungen CUA, Sublime Text und VS Code.

- **Bedingungen und Trefferzahlen** entscheiden, wann ein Haltepunkt anhält, und ein **temporärer** entfernt sich selbst, sobald er getroffen wurde.
- **Logpoints** geben eine Meldung aus, ohne anzuhalten; Shift+Klick in die Randleiste fügt einen hinzu.
- **Ausgelöste** Haltepunkte warten auf einen anderen, und **aufzeichnende** notieren den Halt und lassen das Programm weiterlaufen.
- **Inline-Haltepunkte** halten an der Cursorposition innerhalb einer Zeile an, nicht am Zeilenanfang.
- **Lambda-, Methoden- und Feld-Haltepunkte** halten in einem Lambda an, beim Eintritt in eine Java-Methode oder wenn sich ein Feld ändert.
- **Ausnahme-Haltepunkte** halten bei den Ausnahmen an, die Sie angeben, etwa `java.io.*`, und eine Karte unter der auslösenden Zeile zeigt, was geworfen wurde.
- **Filter** beschränken einen Haltepunkt auf bestimmte Threads, Aufrufer oder ein markiertes Objekt.
- **Gruppen** schalten eine Reihe von Haltepunkten gemeinsam, und mit **Export und Import** teilen Sie sie.

## Schritt für Schritt durch den Code

- **Hineinspringen, Überspringen und Heraustreten**, wobei die Dauer jedes Schritts hinter der Zeile steht.
- **Bis zum Cursor ausführen**, oder an allen Haltepunkten vorbei mit **Bis zum Cursor ausführen (Haltepunkte ignorieren)**.
- **Nicht hineinspringen…** lässt Hineinspringen eine Klasse, ein Paket, ein Modul oder eine Datei überspringen.
- **Gezielt hineinspringen…** wählt den Aufruf, in den gesprungen wird, und **Frame neu starten** führt eine Funktion erneut aus.
- **Hot Code Replace** lädt eine gespeicherte Java-Änderung in das laufende Programm.
- **Schritt zurück** führt C und C++ unter GDB rückwärts aus, sobald **Debuggen: Ausführung aufzeichnen** eingeschaltet ist.
- **Einen Thread anhalten oder fortsetzen**, während die anderen weiterlaufen.

## Werte untersuchen

- **Inline-Werte** stehen während der Pause hinter jeder Zeile, und beim Darüberfahren klappt ein Wert als Baum auf.
- **Der Baum Variablen** hebt hervor, was der letzte Schritt geändert hat, und bearbeitet einen Wert direkt an Ort und Stelle.
- **Ausdruck auswerten** führt Code im angehaltenen Frame aus, in einem eigenen Fenster oder mit Alt+Klick.
- **Die Debug-Konsole** klappt die Felder eines Objekts an Ort und Stelle auf und faltet `console.group`.
- **Überwachungen und angeheftete Werte** aktualisieren sich bei jedem Halt; ein angehefteter Wert steht am Ende seiner Zeile.
- **Auto** listet die Werte, die die angehaltene Zeile verwendet, und ein Heraustreten zeigt den Rückgabewert, sofern der Debugger ihn meldet.
- **Wert anzeigen als** zeigt eine Zahl hexadezimal, binär, oktal oder als Zeichen.
- **Typ-Renderer** zeigen einen Typ nach Ihren Wünschen, etwa ein `Money` als `12.50 EUR`.
- **Als Tabelle anzeigen** öffnet eine Liste oder Map als sortierbare Tabelle und einen pandas-DataFrame oder ein numpy-Array als dessen Zeilen.
- **Objekt markieren** versieht ein Objekt mit einem Label, und **Anzeigen als JSON oder XML** formatiert einen String.

## Zurückblicken und tiefer schauen

- **Debug-Verlauf** zeigt einen früheren Halt so, wie er war, mit Stapel, Werten und Überwachungen.
- **Thread-Dump** zeigt den Stapel jedes Threads, auch in einem hängenden Programm, und **Parallele Stapel** zeichnet sie als einen Baum.
- **Die Ansichten Disassembly und Speicher** gehen anweisungsweise vor und bearbeiten Bytes in C, C++, Rust und Go.
- **Geladene Quellen** öffnet Code ohne Datei, etwa `eval`-Code, dort, wo er anhält.

## Sprachen und Adapter

Der Debugger jeder Sprache wird separat installiert: Seine Karte unter **Einstellungen → Debuggen** zeigt, ob er gefunden wurde, und bietet **Installieren…** an. **Debuggen: Debug-Adapter bearbeiten** fügt jeden anderen Debugger hinzu, der das Debug Adapter Protocol spricht. Jede Seite unter [Sprachen](/docs/languages/) nennt, was ihr Debugger unterstützt.

**Standardmäßig an.** Schalten Sie es unter **Einstellungen → Debuggen** aus. Siehe den [Debugging-Leitfaden](/docs/debugging/#start-debugging).
