---
title: "Ausführungskonfigurationen"
summary: "Speichern Sie, wie eine Hauptklasse, ein Skript, ein Programm, ein make-Target oder ein npm-Skript startet, mit Argumenten, Umgebung und einem Schritt vor dem Start, führen Sie es dann aus der Symbolleiste aus oder debuggen Sie es, und teilen Sie es mit dem Projekt."
description: "Speichern, wie eine Hauptklasse, ein Skript, ein make-Target oder ein npm-Skript läuft, mit Argumenten, Umgebung und Schritt vor dem Start, und im Projekt teilen."
alt: "Eine Ausführungskonfiguration für ein Python-Skript: Skript, Interpreter, Argumente, Arbeitsordner, Konsole und Ausführen auf"
source: "3f163e396522"
---

---
---
Eine Ausführungskonfiguration speichert, wie etwas startet, sodass Sie sie in der Symbolleiste auswählen und **Ausführen** oder **Debuggen** drücken, statt Argumente neu einzutippen. Die Auswahl bleibt über Neustarts hinweg erhalten, und eine Konfiguration lässt sich mit dem Projekt teilen.

## Was eine Konfiguration enthält

- **Was gestartet wird**: eine Hauptklasse, ein Skript, ein Programm, ein make-Target oder ein npm-Skript.
- **Argumente und Umgebung**: Programm- und VM-Argumente sowie Umgebungsvariablen, wobei `$NAME` ersetzt wird und `@.env` eine `.env`-Datei lädt.
- **Laufzeit**: ein JDK für diese Konfiguration oder der Interpreter eines Skripts mit seinen Optionen.
- **Arbeitsordner**, relativ zum Projektstamm.
- **Ausführen auf**: diesem Rechner oder einer der [Bereitstellungen](/features/deployments/) des Projekts.

## Arten

Wählen Sie einen **Typ** in **Ausführen: Ausführungskonfigurationen bearbeiten…**:

- eine **Java-Hauptklasse**, gefunden über den Sprachserver oder Ihren Maven- oder Gradle-Build
- ein **Python-Skript** oder **Python-Modul** (`python -m`)
- ein **Node.js-Skript** oder ein benanntes **npm-Skript**, ausgeführt mit dem Paketmanager des Projekts
- ein **Shell-Skript**, ausgeführt über seine Shebang-Zeile
- ein **Groovy**-, **Kotlin**-, **Clojure**- oder **Scala**-Skript oder -Programm, auf dem JDK der Konfiguration
- ein **C**-, **C++**-, **Go**-, **Rust**- oder **Dart**-Programm, gebaut so, wie Debuggen es baut
- ein **make-Target**

Jede Art außer Shell und make lässt sich debuggen, und ein [Verbund](/docs/debugging-sessions/#compounds) startet mehrere Konfigurationen zusammen. Ein Bash-Skript wird stattdessen aus seinem eigenen Tab debuggt.

## Zuerst einen Schritt ausführen

Eine Konfiguration kann einen Befehl nennen, der vorher läuft, etwa einen Build oder einen Codegenerator. Ein **Exit-Code ungleich null stoppt den Start**, sodass nie versehentlich ein veraltetes Binary läuft. Bei Java verwendet Debuggen diesen Schritt als Build.

## Mit dem Team teilen

**Ausführen: Konfigurationen ins Projekt exportieren** schreibt sie nach `.editora/run-configurations.json`, zum Committen neben den [Projekteinstellungen](/features/projects/). **Ausführen: Konfigurationen aus dem Projekt importieren** führt sie **nach Name** zusammen, sodass zweimaliges Importieren nie dupliziert und die Änderung eines Kollegen Ihre vorhandene aktualisiert.

## Komfort

- **Jede Konfiguration ist ein Befehl** in der Palette und kann daher ein eigenes Tastenkürzel haben.
- **Ausführen: Ausführungskonfiguration hinzufügen** füllt das Formular aus der geöffneten Datei: ihr Skript, ihre Hauptklasse und einen Namen.
- **Das Formular zeigt nur die Felder**, die der gewählte Typ verwendet, und **Durchsuchen…** wählt das Skript, die Klasse oder das npm-Skript.
- **Eine unvollständige Konfiguration öffnet ihr Formular** an dem Feld, das Sie noch ausfüllen müssen.
- **Die Auswahl in der Symbolleiste** erscheint nur in einem Projekt mit etwas zum Starten.

Ausführungskonfigurationen gehören zu einem [Projekt](/features/projects/). Außerhalb eines Projekts führen Sie eine Datei über ihr ▶ in der Randleiste aus (siehe [Dateien ausführen](/features/run-files/)).

Siehe den [Leitfaden zum Ausführen von Programmen](/docs/run-debug/#run-configurations).
