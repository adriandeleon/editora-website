---
title: "Zoeken in bestanden"
summary: "Zoeken en vervangen in het hele project met resultaten per bestand gegroepeerd, niet-opgeslagen tekst inbegrepen, snel met ripgrep, plus incrementeel zoeken in het bestand en AceJump."
description: "Zoeken en vervangen in het hele project met resultaten per bestand, via ripgrep als dat geïnstalleerd is en op de host bij externe mappen, plus AceJump."
alt: "Zoeken in bestanden doorzoekt het project op \"themeFor\" met ripgrep: 10 treffers in 6 bestanden, gegroepeerd per bestand"
source: "51f78f5c3fce"
---

Zoek en vervang in een heel project, niet-opgeslagen bewerkingen inbegrepen, en krijg snel antwoord, zelfs in een grote repository of op een server.

## Het project doorzoeken

- **Zoeken in bestanden** opent met `C-S-f` in het Emacs-sneltoetsenschema en met `Ctrl+Shift+F` in de andere (`Cmd+Shift+F` op macOS), met de treffers gegroepeerd per bestand.
- Opties voor **hoofdlettergevoelig, regex en hele woorden**, plus globs om in en uit te sluiten, beperken wat er gevonden wordt.
- **Niet-opgeslagen tekst telt mee**: geopende bestanden worden doorzocht zoals ze in de editor staan, niet zoals ze op schijf staan.
- **Slaat de ruis over**: wat `.gitignore` uitsluit, elke `node_modules`-map, binaire bestanden en bestanden van meer dan 2 MB.
- **Snel met ripgrep** als dat geïnstalleerd is. In een [externe map](/features/remote-sftp/) zoekt de eigen ripgrep van de host in één commando.
- **Zoeken in bestanden (popup)** is een snelle zoekopdracht die op het toetsenbord gericht is, voor als je het toolvenster niet wilt.

## Vervangen in bestanden

**Vervangen in bestanden** herschrijft de treffers na een bevestiging. Geopende bestanden veranderen in de editor, waar Ongedaan maken werkt, en gesloten bestanden behouden hun regeleinden.

## Zoeken in het huidige bestand

- **Incrementeel zoeken** met `C-s` en `C-r` in het Emacs-sneltoetsenschema en `Ctrl+F` in de andere (`Cmd+F` op macOS) markeert elke treffer en telt ze.
- **Ga naar: AceJump**, `M-g j` in het Emacs-sneltoetsenschema, zet een label op elke zichtbare plek, zodat je de cursor daarheen laat springen door het label te typen.

Zie de [handleiding Zoeken in bestanden](/docs/navigation/#find-in-files).
