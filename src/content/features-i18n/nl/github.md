---
title: "GitHub-integratie"
summary: "Review pull requests met regelopmerkingen en bekeken bestanden, dien reviews in, open een bestand op GitHub bij de cursor, en spring van een mislukt CI-log naar de regel. Gebruikt je eigen <code>gh</code>-CLI, dus Editora komt nooit aan een token."
description: "Review pull requests met regelopmerkingen en bekeken bestanden, dien reviews in, volg CI-checks en open mislukte logs bij de regel, via je eigen gh-CLI."
alt: "Het toolvenster GitHub met de pull requests van een repository, en de tabbladen Issues en Runs"
source: "0b47aedfe7bb"
---

Review pull requests, volg CI en spring naar een falende regel zonder een browser te openen. Editora werkt via de [`gh` CLI](https://cli.github.com) waarmee je bent aangemeld, dus het komt nooit aan een token, en GitHub Enterprise werkt zonder extra configuratie.

## Pull requests reviewen

- **Lees een pull request in de editor.** **GitHub: Diff van pull request reviewen…** opent een tabblad met de gewijzigde bestanden, met de beschrijving opgemaakt als Markdown en per bestand het aantal `+` en `−`. Klik op een bestand voor de diff ervan.
- **Stap door de wijzigingen** met `n` en `p` in elke alleen-lezen diff, en markeer elk bestand onderweg als bekeken, met de eigen markeringen van GitHub. **Wijzigingen sinds je laatste review** toont alleen wat nieuw is.
- **Regelopmerkingen.** De diff van een bestand toont de reviewthreads bij hun regels: lees ze, beantwoord ze, los ze op of heropen ze, en maak concepten van je eigen opmerkingen of voorgestelde wijzigingen.
- **Dien een review in**, om goed te keuren, wijzigingen te vragen of opmerkingen te geven, met **GitHub: Beoordeling indienen…**. Je concepten gaan mee als regelopmerkingen.
- **Check een pull request uit** om er lokaal aan te werken.

## Openen en delen

- **Maak een pull request aan** op basis van de commits van de branch en het sjabloon van de repository, met een keuze voor de basisbranch en het aanbod om de branch eerst te pushen.
- **Open het huidige bestand op GitHub** bij de regel van de cursor.

## Vinden wat je nodig hebt

- **Eén toolvenster** voor pull requests, issues en runs van Actions (`M-g p` in het Emacs-sneltoetsenschema). Eén filterveld zoekt in alles wat een regel toont, dus `42` en `#42` vinden allebei PR 42.
- **Beperk de lijsten** op status, zoals open, gesloten of gemerged, of tot je eigen items, en laad meer wanneer je wilt.

## CI volgen

- **CI-checks in de statusbalk** voor de pull request van de huidige branch, bijgewerkt terwijl de checks lopen, met een lijst van checks en hun logs op één klik afstand.
- **Mislukte logs openen bij de regel.** Het log van een mislukte run opent in de console Uitvoer, met klikbare stackframes die naar je lokale checkout verwijzen.
- **Een transcript** van de `gh`-commando's die Editora heeft uitgevoerd, met afsluitcodes en duur, staat in het tabblad GitHub van de console.

Er verschijnt niets tot Git-ondersteuning aanstaat, `gh` is aangemeld en de repository een open pull request, issue of workflowrun heeft.

**Standaard aan.** Zet het uit in **Instellingen → Versiebeheer → GitHub**. Zie de [handleiding GitHub](/docs/github/).
