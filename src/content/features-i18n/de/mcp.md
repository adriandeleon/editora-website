---
title: "MCP-Server"
summary: "Lässt einen KI-Agenten wie Claude Code lesen, was in Editora geöffnet ist, Änderungen vorschlagen, die Sie annehmen oder ablehnen, und an Code-Reviews teilnehmen. Nur Loopback, fragt vor jeder Aktion, standardmäßig aus."
description: "Ein MCP-Server nur auf Loopback in Editora: Agenten wie Claude Code lesen den Editorzustand, schlagen Änderungen vor, führen genehmigte Befehle aus und kommentieren Reviews."
alt: "Einstellungen → MCP-Server mit eingeschaltetem Loopback-MCP-Server"
source: "029d5cc9d37d"
---

Der MCP-Server lässt einen KI-Agenten wie Claude Code mit dem Editor arbeiten, den Sie geöffnet haben. Der Agent sieht Ihre Dateien, Probleme und den Git-Status und handelt über Editoras eigene Befehle, sodass Sie sehen und rückgängig machen können, was er tut.

## Einmal einrichten

- **Ein Befehl für Claude Code**: `claude mcp add --scope user editora -- editora mcp`. Er findet den laufenden Editor von selbst und funktioniert weiter, wenn Editora neu startet. **Verbindungsbefehl kopieren** unter **Einstellungen → MCP-Server** kopiert die Zeile.
- **Claude Desktop** installiert Editoras Werkzeuge über eine Erweiterung, und ein Claude-Code-Plug-in fügt Review-Skills und Slash-Befehle hinzu.

## Was ein Agent tun kann

- **Live-Zustand lesen**: geöffnete Dateien mit ungespeichertem Text, die Auswahl, Diagnosen, Symbole, Definitionen, Verweise und Hover, den Git-Status, den lokalen Verlauf, Testergebnisse und den angehaltenen Debugger.
- **Ressourcen beobachten**: Er erfährt, wenn eine Datei geöffnet oder geschlossen wird und wenn sich eine beobachtete ändert.
- **Änderungen vorschlagen**: Eine Änderung öffnet sich als Diff mit der Begründung des Agenten, und Sie nehmen sie an, ändern sie oder lehnen sie ab.
- **Genehmigte Befehle ausführen**: Vor jedem Befehl, den er ausführt, wird zuerst gefragt, mit **Immer erlauben** für einen, dem Sie vertrauen.
- **An Code-Reviews teilnehmen**: Review-Threads auflisten, Befunde an Zeilen hinterlassen, antworten und auflösen, was er behoben hat.
- **Refaktorieren und debuggen**: ein Symbol umbenennen, eine Schnellkorrektur anwenden oder über den Sprachserver formatieren und einen fehlschlagenden Test im Debugger ausführen.

## Bleibt in Ihrer Hand

- **Fragen ist der Standard.** Änderungen werden vorgeschlagen und Befehle vorher erfragt, auch bei Installationen von vor dieser Neuerung. Ein Agent kann keines von beiden abschalten.
- **Machen Sie rückgängig, was er getan hat.** **Agent: Änderungen prüfen** zeigt, was ein Durchlauf von Agent-Änderungen verändert hat, und **Zug zurücknehmen** stellt es wieder her.
- **Nur auf diesem Computer.** Der Server lauscht auf Loopback, braucht ein Token und weist Anfragen von Webseiten ab.
- **Fern von privaten Orten.** Änderungen werden in Editoras Konfigurationsordner, im eigenen `.editora/`-Ordner eines Projekts und in Versionskontrollordnern wie `.git/` abgewiesen, und kein Werkzeug liest eine verschlüsselte Datei.

**Standardmäßig aus.** Schalten Sie es unter **Einstellungen → MCP-Server** oder mit **Ansicht: MCP-Server umschalten** ein und bestätigen Sie den Sicherheitshinweis. Siehe den [Leitfaden zum MCP-Server](/docs/mcp/#enabling-and-connecting).
