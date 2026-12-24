---
title: "Projekte"
summary: "Arbeitsbereiche aus einem Ordner, jeder in seinem <strong>eigenen Fenster</strong> mit eigener gespeicherter Sitzung, erkundet als Dateibaum oder auf der Projektkarte, mit Einstellungen, die das Team committen kann."
description: "Projekte aus einem Ordner, jedes in eigenem Fenster mit gespeicherter Sitzung, Dateibaum und Projektkarte, und Einstellungen, die ein Team committen kann."
alt: "Eine Java-Datei im Editora-Projekt geöffnet, mit den Ordnern des Projekts im Projektbaum rechts und dem Menü Git in der Menüleiste"
source: "86be4cbc982f"
---

Ein Projekt ist ein Ordner, der sich in einem eigenen Fenster öffnet und sich merkt, wie Sie ihn verlassen haben, sodass beim Wechsel zwischen Repositorys nie Dateien, Tabs oder Einstellungen durcheinandergeraten.

## Ein Fenster pro Projekt

- **Öffnen Sie einen Ordner** mit `C-x C-p` in der Emacs-Tastenbelegung oder mit **Projekt: Ordner öffnen…** in der Palette; wechseln Sie mit `C-x p` oder **Projekt: Wechseln…**.
- **Eigene Sitzung**: Geöffnete Dateien mit ihren Cursorn und Anheftungen, der aktive Tab, Faltungen, das Layout der [Editorgruppen](/features/editor-groups/) und die Werkzeugfenster kommen alle zurück.
- **Eigener Bereich**: Alles in einem Fenster wirkt auf dessen Projekt, und Lesezeichen, Notizen und [Ausführungskonfigurationen](/features/run-configurations/) gehören dazu.
- **Entfernte Ordner** sind ebenfalls Projekte: Ein [Ordner auf einem Server](/features/remote-sftp/) bekommt sein eigenes Fenster, seine eigenen Tabs und sein eigenes Vertrauen.
- **Schließen** Sie ein Projekt, kehren Sie zur globalen Sitzung zurück.

## Baum und Karte

Das Werkzeugfenster Projekt zeigt den Ordner als Baum, mit Mehrfachauswahl, Verschieben per Ziehen und den Dateiaktionen, die Sie erwarten. Seine Schaltfläche **Karte** öffnet dasselbe Projekt auf der [Projektkarte](/features/project-map/), und beide teilen ein Kontextmenü, sodass Neu, Umbenennen, Lokaler Verlauf, Lesezeichen, Git und der Rest in beiden funktionieren.

Wie Sie ein Projekt aus einem Archetyp oder einer Vorlage beginnen, steht unter [Ein Projekt beginnen](/features/starting-a-project/).

## Einstellungen zum Committen

Ein Projekt kann `.editora/settings.json` mitbringen, dessen Werte Ihre für jeden überschreiben, der es öffnet:

- **Bearbeiten**: Einrückung, Tabulatorbreite, Lineale, Zeilenumbruch, Leerraum am Zeilenende, der abschließende Zeilenumbruch und die Sprache der Rechtschreibprüfung.
- **Werkzeuge**: der Befehl, den jedes Build-Werkzeug ausführt, die Debugger-Programme für Java, Python und JavaScript sowie das JDK und die Build-Werkzeuge, die das Projekt verwendet.
- **Sprachserver**: welcher für eine Sprache läuft und ob er überhaupt läuft.

Ein Repository kann dann Einrückung mit zwei Leerzeichen und einen Server mit JDK 17 verwenden, ein anderes Tabs und JDK 25, ohne dass eine globale Einstellung umgestellt werden muss. Die Werte gelten, sobald dem Ordner vertraut wird, und `.editorconfig` hat weiterhin Vorrang. In einem Projektfenster wechseln die Einstellungen oben zwischen **Alle Projekte** und **Dieses Projekt**, und **Projekt: Projekteinstellungen bearbeiten…** legt die Datei mit einem Beispiel an. Erscheinungsbild, Tastenbelegung und Schriften bleiben persönlich.

**Standardmäßig an.** Schalten Sie es unter **Einstellungen → Arbeitsbereich** (**Projekte aktivieren**) aus. Siehe den [Leitfaden zu Projekten](/docs/workspace/#projects).
