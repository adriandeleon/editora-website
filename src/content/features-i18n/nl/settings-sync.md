---
title: "Instellingensynchronisatie"
summary: "Houdt je fragmenten, afkortingen, sjablonen, persoonlijke woordenboek en sneltoetsen gelijk op elke computer, via een privé Git-repository van jezelf. Standaard uit."
description: "Synchroniseer fragmenten, afkortingen, sjablonen, je woordenboek en sneltoetsen tussen computers via een privé Git-repository van jezelf. Standaard uit."
alt: "Instellingen → Synchronisatie met een repository-URL, knoppen Verbinden en Maken op GitHub, en wat er gesynchroniseerd wordt"
source: "1931ab47d173"
---

Maak een fragment op je laptop en vind het terug op je desktop. Er is geen Editora-account of -server: synchronisatie loopt via een privé Git-repository van jezelf en meldt zich aan met je eigen Git-inloggegevens.

## Instellen

- **Verbind** in **Instellingen → Synchronisatie** door de repository-URL te plakken, of gebruik **Maken op GitHub…** als `gh` is aangemeld. Verbinden laat eerst zien wat de repository zou meebrengen.
- **Je eigen inloggegevens.** Synchronisatie gebruikt je Git credential helper of SSH-sleutel, en Editora ziet nooit een token. Een repository-URL met een wachtwoord of token erin wordt geweigerd.
- **Meerdere GitHub-accounts.** Synchronisatie vindt het `gh`-account dat de repository kan lezen en blijft dat gebruiken, ook na `gh auth switch`.

## Wanneer er gesynchroniseerd wordt

- **Vanzelf** na het opstarten, kort nadat je iets wijzigt, en elke 15 minuten. Automatische synchronisaties vragen nooit iets.
- **Op verzoek** met **Instellingensynchronisatie: Nu synchroniseren**. Je kunt een lopende synchronisatie annuleren tot die bestanden op deze computer begint te schrijven.

## Als twee computers het oneens zijn

- **Item voor item.** Twee computers die elk een fragment toevoegden, houden ze allebei. Als hetzelfde item op beide is gewijzigd, behoudt de computer die synchroniseert zijn versie en blijft de andere in de geschiedenis van de repository.
- **Eerst back-ups.** Bestanden die een synchronisatie vervangt, worden gekopieerd naar een back-upmap in de configuratiemap.
- **Fouten goed zichtbaar.** Een mislukte synchronisatie toont "Sync ⚠" in de statusbalk, en de pagina Synchronisatie toont een label Verbonden, Niet verbonden of Synchronisatie mislukt en zegt waarom Verbinden werd geweigerd.

## Wat op elke computer blijft

Sneltoetsen die je hebt gewijzigd, worden voor elk sneltoetsenschema gesynchroniseerd, maar welk sneltoetsenschema elke computer gebruikt niet. Andere voorkeuren in `settings.json`, macro's en thema's blijven lokaal.

**Standaard uit.** Zet het aan in **Instellingen → Synchronisatie** door een repository te verbinden. Zie de [handleiding Instellingensynchronisatie](/docs/settings-sync/#setting-it-up).
