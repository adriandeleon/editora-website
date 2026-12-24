---
title: "ADE: Agentsitzungen"
summary: "Eine zweite Art von Fenster, um Agentsitzungen herum gebaut: mehrere gleichzeitig über Ihre Projekte hinweg, jede in einem eigenen Git-Worktree, mit Plan, Diff, Terminal und Tests neben dem Transkript."
description: "Ein Fenster rund um Sitzungen von Coding-Agenten: mehrere gleichzeitig, jede im eigenen Git-Worktree, mit Plan, Diff, Terminal und Tests neben dem Transkript."
alt: "Das ADE-Fenster: eine Liste von Agentsitzungen, das Transkript der geöffneten Sitzung und ihr Plan in einem Seitenbereich"
source: "f657be100fde"
---

Das **ADE** (agentic development environment) ist eine zweite Art von Editora-Fenster für den Fall, dass der Agent die Arbeit macht und Sie zusehen, antworten und prüfen. Es führt dieselben Agenten aus wie das [Panel KI-Agent](/features/ai/), über denselben Sitzungen, sodass Sie zwischen beiden wechseln können.

## Mehrere Sitzungen gleichzeitig

- **Eine Liste über alle Projekte.** Die Seitenleiste zeigt, welche Sitzungen arbeiten, auf Sie warten oder fertig sind.
- **Jede in ihrem Worktree.** In einem Git-Repository arbeitet eine neue Sitzung standardmäßig auf einem eigenen Branch, getrennt von Ihren Dateien und von anderen Sitzungen.
- **Mit einem Issue beginnen.** Wählen Sie ein Issue von GitHub oder GitLab, und sein Text geht mit dem ersten Prompt mit.

## Alles neben dem Transkript

- **Seitenbereiche** zeigen den Plan, das Diff, ein Terminal, Dateien, Ausführungen und Tests, Probleme, den Pull Request, eine Browservorschau, Git und den Debugger.
- **Geprüft oder nicht.** Ein Zug, der Code geändert hat, sagt, ob der Agent nach seiner letzten Änderung etwas geprüft hat.

## Sie behalten die Kontrolle

- **Er fragt zuerst.** Mit Claude Code und dem Editora-Agenten wartet das Veröffentlichen eines Pakets, ein Deployment oder das Pushen eines anderen Branches als dem der Sitzung in jedem Modus auf Ihre Antwort.
- **Nehmen Sie es zurück.** **Bis hierher zurückspulen…** stellt die Dateien so wieder her, wie sie vor einem Prompt waren. In einem Git-Repository gilt das auch für Dateien, die ein Shell-Befehl geändert hat.
- **Prüfen, bevor Sie mergen.** **KI-Review** lässt einen zweiten Agenten, der nur liest, die Änderungen kommentieren. **Auto-fix** reagiert, sobald Sie es einschalten, auf fehlgeschlagene Checks, Konflikte und Review-Kommentare im Pull Request.

**Alpha, und untätig, bis Sie KI einschalten.** Öffnen Sie es mit **Fenster: ADE öffnen** oder `editora --ade`. Siehe den [Leitfaden zum ADE](/docs/ade/#before-you-start).
