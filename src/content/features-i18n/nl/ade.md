---
title: "ADE: agentsessies"
summary: "Een tweede soort venster, gebouwd rond agentsessies: meerdere tegelijk in al je projecten, elk in een eigen Git-worktree, met het plan, de diff, de terminal en de tests naast het transcript."
description: "Een venster rond sessies van codeeragents: meerdere tegelijk, elk in een eigen Git-worktree, met plan, diff, terminal en tests naast het transcript."
alt: "Het ADE-venster: een lijst met agentsessies, het transcript van de geopende sessie en het plan ervan in een zijpaneel"
source: "f657be100fde"
---

De **ADE** (agentic development environment) is een tweede soort Editora-venster, voor als de agent het werk doet en jij kijkt, antwoordt en nakijkt. De ADE draait dezelfde agents als het [paneel AI-agent](/features/ai/), met dezelfde sessies, dus je kunt tussen beide wisselen.

## Meerdere sessies tegelijk

- **Eén lijst voor alle projecten.** De zijbalk toont welke sessies werken, op je wachten of klaar zijn.
- **Elk een eigen worktree.** In een Git-repository werkt een nieuwe sessie standaard op een eigen branch, weg van je bestanden en van andere sessies.
- **Begin met een issue.** Kies er een van GitHub of GitLab, en de tekst gaat mee met de eerste prompt.

## Alles naast het transcript

- **Zijpanelen** tonen het plan, de diff, een terminal, bestanden, uitvoeringen en tests, problemen, de pull request, een browservoorbeeld, Git en de debugger.
- **Gecontroleerd of niet.** Een beurt die code heeft gewijzigd, zegt of de agent na zijn laatste bewerking iets heeft gecontroleerd.

## Jij houdt de controle

- **Hij vraagt het eerst.** Met Claude Code en de Editora-agent wacht het publiceren van een pakket, een deployment of het pushen van een andere branch dan die van de sessie in elke modus op jouw antwoord.
- **Draai het terug.** **Terugspoelen tot hier…** zet de bestanden terug zoals ze voor een prompt waren. In een Git-repository geldt dat ook voor bestanden die een shellopdracht heeft gewijzigd.
- **Kijk na voordat je merget.** Met **AI-review** geeft een tweede agent, die alleen leest, commentaar op de wijzigingen. **Auto-fix** reageert, zodra je het aanzet, op mislukte checks, conflicten en reviewopmerkingen bij de pull request.

**Alfa, en inactief tot je AI aanzet.** Open de ADE met **Venster: ADE openen** of `editora --ade`. Zie de [handleiding ADE](/docs/ade/#before-you-start).
