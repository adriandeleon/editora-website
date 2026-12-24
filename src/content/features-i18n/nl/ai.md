---
title: "AI-ondersteuning"
summary: "Eenmalige AI-acties (uitleggen, herschrijven, commitbericht, inline aanvulling) en een ingebouwde codeeragent via ACP. Anthropic, Codex of een lokaal model. Standaard uit."
description: "Optionele AI-acties (uitleggen, herschrijven, commitberichten, inline aanvulling) en een ACP-codeeragent, met Anthropic, Codex of een lokaal model. Standaard uit."
alt: "Instellingen → AI-agent met de agent aan, Claude Code als actieve client en editorcontext opgenomen in prompts"
source: "0830f1befd47"
---

AI in Editora blijft op de achtergrond tot je erom vraagt: snelle acties op de code die voor je staat, of een codeeragent waarvan de bewerkingen op jouw beoordeling wachten.

## Snelle acties

- **AI: Commitbericht genereren** schrijft op basis van de gestagede diff een bericht in het Commit-venster.
- **AI: Selectie uitleggen** legt de geselecteerde code uit in een eigen Markdown-buffer.
- **AI: Selectie herschrijven…** herschrijft de selectie volgens jouw instructie, als één bewerking die je ongedaan kunt maken.
- **Inline aanvulling** toont na een pauze in het typen een gedempte suggestie van één regel bij de cursor, en Tab neemt die over. Ze heeft een eigen schakelaar en een eigen snel model.

## Een codeeragent naast je code

- **De agent van jouw keuze.** Claude Code is de standaard, en ook Gemini CLI, GitHub Copilot CLI, Codex, Qwen Code en OpenCode werken, via het [Agent Client Protocol](https://agentclientprotocol.com). Je installeert de agent zelf; Editora levert er nooit een mee.
- **Hij ziet wat jij ziet.** Wat de agent leest, bevat ook je niet-opgeslagen wijzigingen.
- **Jij beoordeelt elke bewerking.** Zijn bewerkingen in geopende bestanden komen binnen als buffer-bewerkingen die je ongedaan kunt maken en zelf opslaat, en voor elke actie vraagt hij eerst je toestemming.
- **Een beurt beoordelen en terugdraaien.** **Agent: Wijzigingen beoordelen** toont de bestanden die een beurt heeft geschreven, vroeger tegenover nu, en **Beurt terugdraaien** zet ze terug. De bestandsgeschiedenis bewaart per beurt een herstelpunt.
- **Wijs hem op de code.** **Aan agentprompt toevoegen** voegt een selectie, een wijziging uit een diff of een reviewthread aan de prompt toe, en **Oplossen met agent** stuurt hem een bevinding uit een review.
- **Hij krijgt de tools van Editora.** Zolang de [MCP-server](/features/mcp/) aanstaat, kan de agent daarlangs ook diagnostiek en reviewopmerkingen lezen en bewerkingen voorstellen.
- **Hij blijft in het project.** Zijn lees- en schrijfacties op bestanden blijven binnen de projectmap van zijn venster, en hij vraagt je een map te vertrouwen voor zijn eerste prompt daar.
- **Een eigen venster.** Open de [ADE](/features/ade/) om meerdere agents naast elkaar te laten werken.

## Jouw model, jouw sleutels

- **Anthropic API**, met de sleutel uit `ANTHROPIC_API_KEY` of uit de instellingen.
- **Een lokaal model** via elke OpenAI-compatibele server, of via LM Studio of Bionic, die de agent ook via OpenCode kunnen draaien.
- **Codex**, via je bestaande Codex-login. Het voert de snelle acties uit, maar geen inline aanvulling.
- **Sleutels blijven waar ze horen.** Elke provider houdt zijn eigen sleutel, endpoint en model, dus wisselen van provider stuurt nooit een sleutel naar de server van een andere provider. Sleutels die je in de instellingen typt, gaan naar de sleutelhanger van het systeem, nooit naar `settings.json`.

**Standaard uit.** Zet het aan in **Instellingen → AI**. Zie de [AI-handleiding](/docs/ai/#turning-it-on).
