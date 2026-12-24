---
title: "Externe tools"
summary: "Definieer je eigen CLI-commando's en voer ze uit op het huidige bestand of de buffer, met <code>$Name$</code>-macro's, invoer via stdin en uitvoer naar een console of terug in de tekst."
description: "Voer je eigen opdrachtregeltools uit op het huidige bestand of de selectie, met $Name$-macro's, invoer via stdin en uitvoer naar een console of terug in de tekst."
alt: "De kiezer Externe tools: Uitvoeren met drie tools en wat elk ervan met zijn uitvoer doet"
source: "a2c480be60ca"
---

Maak van elke opdrachtregeltool een opdracht in Editora: draai een checker op het huidige bestand, of stuur de selectie door `jq`, `sort` of `sed` en zet het resultaat terug.

- **Definieer een tool** in **Instellingen → Externe tools** met zijn commando, argumenten, invoer en uitvoer. De lijst begint leeg.
- **Vul de context in** met macro's zoals `$FilePath$`, `$SelectedText$` en `$LineNumber$`, acht in totaal, voor het huidige bestand, de selectie, de cursor en het project.
- **Stuur er tekst naartoe.** Een tool kan de selectie of de hele buffer naar de standaardinvoer van het commando sturen.
- **Kies waar de uitvoer heen gaat:** een alleen-lezen console, de selectie, de hele buffer als één bewerking die je ongedaan kunt maken, of de cursor.
- **Voer hem uit zoals elke opdracht.** Elke tool is een eigen opdracht in het palet die je aan een toets kunt koppelen, en **Externe tools: Uitvoeren…** en **Externe tools: Laatste opnieuw uitvoeren** kiezen of herhalen er een.

Tools draaien op de achtergrond met een tijdslimiet, dus een trage tool laat de editor nooit vastlopen. Externe tools staan uit in de [Eenvoudige UI-modus](/features/simple-ui-mode/).

Zie de [handleiding Externe tools](/docs/external-tools/#macros).
