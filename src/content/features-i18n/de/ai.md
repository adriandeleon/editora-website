---
title: "KI-Unterstützung"
summary: "Einmalige KI-Aktionen (Erklären, Umschreiben, Commit-Nachricht, Inline-Vervollständigung) und ein eingebetteter Coding-Agent über ACP. Anthropic, Codex oder ein lokales Modell. Standardmäßig aus."
description: "Optionale KI-Aktionen (Erklären, Umschreiben, Commit-Nachrichten, Inline-Vervollständigung) und ein ACP-Coding-Agent mit Anthropic, Codex oder lokalem Modell. Standardmäßig aus."
alt: "Einstellungen → KI-Agent mit eingeschaltetem Agenten, Claude Code als aktivem Client und Editor-Kontext in den Prompts"
source: "0830f1befd47"
---

KI hält sich in Editora zurück, bis Sie sie brauchen: schnelle Aktionen für den Code vor Ihnen oder ein Coding-Agent, dessen Änderungen auf Ihre Prüfung warten.

## Schnelle Aktionen

- **KI: Commit-Nachricht generieren** schreibt aus dem gestagten Diff eine Nachricht ins Commit-Fenster.
- **KI: Auswahl erklären** erklärt den ausgewählten Code in einem eigenen Markdown-Puffer.
- **KI: Auswahl umschreiben…** schreibt die Auswahl nach Ihrer Anweisung um, als eine einzige Änderung, die Sie rückgängig machen können.
- **Inline-Vervollständigung** zeigt nach einer Tipppause einen gedämpften einzeiligen Vorschlag am Cursor, Tab übernimmt ihn. Sie hat einen eigenen Schalter und ein eigenes schnelles Modell.

## Ein Coding-Agent neben Ihrem Code

- **Ihr Agent nach Wahl.** Claude Code ist voreingestellt, Gemini CLI, GitHub Copilot CLI, Codex, Qwen Code und OpenCode funktionieren ebenfalls, über das [Agent Client Protocol](https://agentclientprotocol.com). Den Agenten installieren Sie selbst; Editora liefert keinen mit.
- **Er sieht, was Sie sehen.** Was der Agent liest, enthält auch Ihre ungespeicherten Änderungen.
- **Sie prüfen jede Änderung.** Seine Änderungen an geöffneten Dateien kommen als rückgängig machbare Pufferänderungen an, die Sie selbst speichern, und vor jeder Aktion fragt er um Erlaubnis.
- **Einen Zug prüfen und zurücknehmen.** **Agent: Änderungen prüfen** zeigt die Dateien, die ein Zug geschrieben hat, vorher gegen jetzt, und **Zug zurücknehmen** stellt sie wieder her. Der Dateiverlauf hält pro Zug einen Wiederherstellungspunkt fest.
- **Zeigen Sie ihm den Code.** **Zum Agent-Prompt hinzufügen** fügt dem Prompt eine Auswahl, eine Änderung aus einem Diff oder einen Review-Thread hinzu, und **Mit Agent beheben** schickt ihm einen Review-Befund.
- **Er bekommt Editoras Werkzeuge.** Solange der [MCP-Server](/features/mcp/) läuft, kann der Agent darüber auch Diagnosen und Review-Kommentare lesen und Änderungen vorschlagen.
- **Er bleibt im Projekt.** Seine Lese- und Schreibzugriffe bleiben im Projektordner seines Fensters, und vor seinem ersten Prompt dort bittet er Sie, dem Ordner zu vertrauen.
- **Ein eigenes Fenster.** Um mehrere Agenten nebeneinander laufen zu lassen, öffnen Sie das [ADE](/features/ade/).

## Ihr Modell, Ihre Schlüssel

- **Anthropic API**, mit dem Schlüssel aus `ANTHROPIC_API_KEY` oder den Einstellungen.
- **Ein lokales Modell** über einen beliebigen OpenAI-kompatiblen Server oder über LM Studio oder Bionic, die den Agenten auch über OpenCode ausführen können.
- **Codex**, über Ihre vorhandene Codex-Anmeldung. Es führt die schnellen Aktionen aus, aber keine Inline-Vervollständigung.
- **Schlüssel bleiben, wo sie hingehören.** Jeder Anbieter hat seinen eigenen Schlüssel, Endpunkt und sein eigenes Modell, daher landet beim Anbieterwechsel nie ein Schlüssel auf dem Server eines anderen Anbieters. In den Einstellungen eingegebene Schlüssel kommen in den Schlüsselbund des Systems, nie in `settings.json`.

**Standardmäßig aus.** Schalten Sie es unter **Einstellungen → KI** ein. Siehe den [KI-Leitfaden](/docs/ai/#turning-it-on).
