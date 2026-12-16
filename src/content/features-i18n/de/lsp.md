---
title: "Sprachserver (LSP)"
summary: "Gehe zur Definition, Code-Aktionen, Umbenennen, Inline-Vorschläge, Inlay-Hinweise, eine Farbauswahl, Hierarchien, Diagnosen und Vervollständigungen über 29 Sprachserver (Java, Astro, TypeScript, Python, Go, Rust, C/C++ und mehr), automatisch erkannt, nie mitgeliefert."
description: "Definitionen, Verweise, Umbenennen, Code-Aktionen, Hover, Inlay-Hinweise und Diagnosen von 29 Sprachservern, die Editora in Ihrem PATH findet oder installiert."
alt: "Schnellkorrekturen für eine nicht aufgelöste ArrayList in einer Java-Datei, über dem Fenster Probleme mit zwei Fehlern"
source: "8cd97907273a"
---

Ein Sprachserver ist die Analyse-Engine einer Sprache, gepflegt von ihrer eigenen Community. Editora arbeitet mit 29 davon, sodass Definitionen, Korrekturen, Refactorings und Fehler aus denselben Werkzeugen kommen, die Sie auch auf der Kommandozeile ausführen würden, in jeder Sprache, die Sie verwenden.

## Code lesen

- **Gehe zur Definition** (`M-.` in der Emacs-Tastenbelegung oder Ctrl-Klick, unter macOS Cmd-Klick) springt zur Definition eines Symbols, auch aus einem geöffneten JDK- oder Bibliotheksquelltext-Tab heraus.
- **Referenzen suchen** (`M-S-/`) listet jede Verwendung im Werkzeugfenster **Verweise**, jede Zeile mit ihrer Syntaxhervorhebung.
- **Gehe zu Implementierung, Typdefinition und Deklaration** erscheinen überall, wo der Server sie unterstützt.
- **Aufruf- und Typhierarchie** öffnen sich als Baum im Werkzeugfenster **Hierarchie**, jede Ebene wird beim Aufklappen abgerufen.
- **Zu Symbol im Arbeitsbereich springen** (`M-g s`) durchsucht jedes Symbol im Projekt und springt dorthin.
- **Hover-Dokumentation** (`C-c h`), **Signaturhilfe** beim Tippen von `(` oder `,`, die Hervorhebung von Vorkommen und Inlay-Hinweise erklären den Code vor Ihnen. Fahren Sie über einen Inlay-Hinweis, um mehr zu sehen, oder doppelklicken Sie auf einen, den der Server als Code anbietet, um ihn einzufügen.
- **Bibliotheksquellen** öffnen sich mit ihrem echten Quelltext, wenn ein Maven-Repository ihn hat, oder dekompiliert, mit **Quellen herunterladen** im Tab.

## Code ändern

- **Code-Aktionen und Schnellkorrekturen** (`C-c l a` oder `Ctrl+.` in den anderen Tastenbelegungen, `Cmd+.` unter macOS) öffnen sich am Cursor, mit der bevorzugten Korrektur des Servers zuerst.
- **Importe organisieren, Extrahieren und Inline** kommen aus demselben Menü. Für Python ergänzt Editora Korrekturen, die Pyright fehlen: einen fehlenden Namen importieren, einen ungenutzten Import entfernen, in dieser Zeile ignorieren.
- **Symbol umbenennen** (`C-c l r`, `F2` in den meisten anderen Tastenbelegungen) benennt im ganzen Arbeitsbereich um und listet vorher jede betroffene Datei auf, sodass Sie einzelne abwählen können.
- **Dokument formatieren** formatiert die Datei über den Server neu und behält die Einrückung der Datei bei. Python-Dateien verwenden Ruff oder Black, auch bei ausgeschalteten Sprachservern.
- **Java-Codegenerierung** erzeugt toString, equals und hashCode, Konstruktoren, Getter und Setter, Delegaten und Overrides, jeweils über eine Auswahl mit Kontrollkästchen.
- **Java-Refactorings**, die eine Angabe brauchen, fragen danach: Verschieben, Interface extrahieren und Signatur ändern.
- **Eingefügter Java-Code importiert sich selbst**, und ein mitten in einem Ausdruck getipptes `;` wandert ans Ende der Anweisung.
- **Inline-Vorschläge** von einem Server, der Ghost-Text anbietet, etwa dem Copilot-Sprachserver: Tab übernimmt, Escape verwirft.
- **Gepaarte Tags werden gemeinsam umbenannt**, nach der Antwort des Servers, in HTML, XML, Astro, JSX und TSX, und eine **Farbauswahl** an CSS-Farbfeldern schreibt die Farbe in jeder Form, die der Server anbietet.

## Probleme sehen

- **Inline-Diagnosen** unterstreichen Fehler, blenden ungenutzten Code ab und streichen veraltete Aufrufe durch, mit Markierungen auf der Scrollleiste und der Minimap.
- **Das Werkzeugfenster Probleme** zeigt den Regelcode jedes Problems, etwa `[SC2086]`, und öffnet die Dokumentation dieser Regel. **LSP: Projekt erstellen (alle Probleme aktualisieren)** prüft das ganze Projekt.
- **Code-Lenses** zeigen nach einer Deklaration die Anzahl der Verweise und Implementierungen; ein Klick öffnet, was gezählt wird.
- **Projektwerkzeuge machen mit**: In einem vertrauenswürdigen JavaScript- oder TypeScript-Projekt prüfen und formatieren dessen eigenes ESLint, Prettier oder Biome die Dateien, und Shell-Skripte bekommen ShellCheck und shfmt.

## Server

Editora unterstützt Server für Java, Astro, TypeScript und JavaScript, Python, Go, Rust, C und C++, C#, Ruby, PHP, Kotlin, Groovy, Clojure, Scala, HTML, CSS, XML, YAML, JSON, Bash, Lua, SQL, Terraform, TOML, Dockerfile, Typst, PowerShell, Elixir und Dart.

- **Gefunden, nie mitgeliefert**: Editora verwendet den Server in Ihrem PATH, und die Karte jedes Servers unter **Einstellungen → LSP** zeigt, ob sein Programm gefunden wird.
- **Installation mit einem Klick**: eine Schaltfläche **Installieren…** pro Server, ein Banner, wenn der Server einer Datei fehlt, oder **Installieren: Sprachserver…** holt ihn, und er startet ohne Neustart.
- **Python** verwendet Pyright mit dem eigenen Interpreter des Projekts, angezeigt in der Statusleiste und gewechselt mit **Python: Interpreter auswählen**.
- **Entfernte Ordner** führen den Server auf dem Host aus, gefunden im PATH des Hosts oder pro Host festgelegt.
- **Pro Projekt**: Ein [Projekt](/features/projects/) kann festschreiben, welchen Server es verwendet und ob er läuft.
- **Sicher in einem Ordner, dem Sie nicht vertrauen**: Ein Server, der den Build des Projekts ausführen würde, wartet, bis Sie **Ordner vertrauen** wählen.
- **Ein Server für mehrere Wurzeln**: Pyright, gopls, rust-analyzer und yaml-language-server bedienen eine zweite Wurzel des Fensters, etwa ein Unterprojekt mit eigenem `.venv`, ohne neu zu starten.
- **Kümmert sich um sich selbst**: Ein abgestürzter Server startet neu, und ein untätiger beendet sich einige Minuten, nachdem seine letzte Datei geschlossen wurde.

**Standardmäßig an.** Schalten Sie es unter **Einstellungen → LSP** aus; jeder Server startet, sobald er installiert ist. Siehe den [Leitfaden zu Sprachservern](/docs/lsp/#servers-are-auto-detected-never-bundled).
