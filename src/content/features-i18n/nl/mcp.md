---
title: "MCP-server"
summary: "Laat een AI-agent zoals Claude Code lezen wat er in Editora open staat, bewerkingen voorstellen die je accepteert of afwijst, en meedoen aan code review. Alleen loopback, vraagt voordat hij iets doet, standaard uit."
description: "Een loopback-MCP-server in Editora: agents zoals Claude Code lezen de editorstatus, stellen bewerkingen voor, voeren goedgekeurde opdrachten uit en laten reviewopmerkingen achter."
alt: "Instellingen → MCP-server met de loopback-MCP-server ingeschakeld"
source: "029d5cc9d37d"
---

Met de MCP-server werkt een AI-agent zoals Claude Code samen met de editor die je open hebt. De agent ziet je bestanden, problemen en Git-status, en handelt via de eigen opdrachten van Editora, waar je kunt zien en ongedaan maken wat hij doet.

## Eén keer instellen

- **Eén opdracht voor Claude Code**: `claude mcp add --scope user editora -- editora mcp`. Die vindt de draaiende editor zelf en blijft werken nadat Editora opnieuw is gestart. **Verbindingsopdracht kopiëren** in **Instellingen → MCP-server** kopieert de regel.
- **Claude Desktop** installeert de tools van Editora via een extensie, en een Claude Code-plug-in voegt reviewskills en slash-opdrachten toe.

## Wat een agent kan doen

- **Live status lezen**: geopende bestanden met niet-opgeslagen tekst, de selectie, diagnostiek, symbolen, definities, verwijzingen en hover, Git-status, Lokale geschiedenis, testresultaten en de gepauzeerde debugger.
- **Resources volgen**: hij krijgt bericht wanneer een bestand opent of sluit en wanneer een gevolgd bestand verandert.
- **Bewerkingen voorstellen**: een bewerking opent als diff met de reden van de agent, en jij accepteert, wijzigt of verwerpt die.
- **Opdrachten uitvoeren die je goedkeurt**: voor elke opdracht die hij uitvoert, wordt eerst toestemming gevraagd, met **Altijd toestaan** voor een opdracht die je vertrouwt.
- **Meedoen aan code review**: reviewthreads tonen, bevindingen op regels achterlaten, reageren en oplossen wat hij heeft verholpen.
- **Refactoren en debuggen**: een symbool hernoemen, een snelle oplossing toepassen of opmaken via de taalserver, en een mislukte test in de debugger uitvoeren.

## Blijft in jouw handen

- **Vragen is de standaard.** Bewerkingen worden voorgesteld en voor opdrachten wordt eerst toestemming gevraagd, ook bij installaties van voordat dit werd toegevoegd. Een agent kan geen van beide uitschakelen.
- **Maak ongedaan wat hij deed.** **Agent: Wijzigingen beoordelen** toont wat een reeks agentbewerkingen heeft veranderd, en **Beurt terugdraaien** zet het terug.
- **Alleen op deze computer.** De server luistert op loopback, vereist een token en weigert verzoeken van webpagina's.
- **Weg van privéplekken.** Bewerkingen weigeren de configuratiemap van Editora, de eigen `.editora/`-map van een project en versiebeheermappen zoals `.git/`, en geen enkele tool leest een versleuteld bestand.

**Standaard uit.** Zet het aan in **Instellingen → MCP-server** of met **Beeld: MCP-server in-/uitschakelen**, en accepteer de beveiligingsmelding. Zie de [handleiding MCP-server](/docs/mcp/#enabling-and-connecting).
