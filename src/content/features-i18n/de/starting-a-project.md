---
title: "Ein Projekt beginnen"
summary: "Ein Projekt ohne Terminal beginnen: ein Maven-Projekt aus einem Archetyp, ein ganzes Projekt aus einer Vorlage, ein Git-Repository und jeder von etwa sechzig Dateitypen mit dem richtigen Paket schon eingetragen."
description: "Ein Maven-Projekt aus einem Archetyp oder ein Projekt aus einer Vorlage beginnen, git init für einen Ordner, und etwa sechzig Dateitypen mit dem richtigen Paket anlegen."
alt: "Die Auswahl Neues Projekt aus Vorlage mit sieben mitgelieferten Vorlagen, von HTML Page + CSS und Python Project bis GitHub Issue + PR Templates"
source: "d5771f7ca639"
---

Editora legt Projekte an, statt sie nur zu öffnen, sodass eine neue Idee ohne Umweg über das Terminal von null zu einem lauffähigen Projekt wird.

## Neues Maven-Projekt

**Maven: Neues Maven-Projekt…**, im Menü Datei und im Untermenü **Neu ▸** eines Ordners, baut ein Projekt aus einem Archetyp und öffnet es in einem eigenen Fenster.

- **Wählen Sie einen Archetyp** aus acht, die mit dem Editor ausgeliefert werden und auf einem aktuellen JDK bauen, oder **Vollständigen Katalog laden…** für alles auf Maven Central.
- **Startklar**: Eine Ausführungskonfiguration für die Hauptklasse wird angelegt und diese Klasse geöffnet, sodass [Ausführen](/features/run-files/) beim ersten Druck funktioniert.
- **Erweitert** legt das Java-Release aus Ihren installierten JDKs fest und kann die Abhängigkeiten und Plug-ins der erzeugten POM auf ihre neuesten Versionen aktualisieren.
- **Im Ordner eines anderen Projekts** funktioniert es auch: Ein gewöhnliches jar-Projekt dort bleibt unangetastet, und eine Aggregator-POM bekommt das neue Projekt als Modul.

## Neues Projekt aus Vorlage

**Projekt: neues Projekt aus Vorlage…** schreibt eine [Vorlage](/features/file-templates/) aus mehreren Dateien in einen neuen Ordner und öffnet ihn als Projekt, mit der Hauptdatei der Vorlage.

- **Python Project** liefert ein `src`-Layout, einen Test, eine Build-Datei und eine README, die durch eine virtuelle Umgebung und `pip install -e .` führt.
- **Node.js TypeScript Project** liefert eine `package.json`, eine `tsconfig.json`, einen Test und eine README.
- **Ihre eigenen** Vorlagen aus mehreren Dateien erscheinen in derselben Auswahl.

## Git: Repository initialisieren

**Git: Repository initialisieren…** stellt einen Ordner unter Versionskontrolle, standardmäßig den Projektstamm, und die [Git](/features/git/)-Statusleiste, das Commit-Fenster und die Änderungsbalken erscheinen sofort. Ein Repository innerhalb eines anderen wird abgelehnt, weil das fast immer ein Versehen ist.

## Neue Dateien in jedem Ordner

Das Untermenü **Neu ▸** eines Ordners bietet etwa sechzig Dateitypen, nach Familien gruppiert, von Java und Web bis zu Daten, Dokumentation und Build-Dateien.

- **Das richtige Paket**: **Neu ▸ Java ▸ Klasse** in `src/main/java/demo` schreibt `package demo;`, und `text.Slug` legt das Unterpaket an.
- **Der gemeinte Typ**: `notes.json` unter Textdatei ergibt JSON, nicht `notes.json.txt`.
- **Sicher**: Eine vorhandene Datei wird nie überschrieben.

Siehe den [Maven-Leitfaden](/docs/maven/#new-maven-project).
