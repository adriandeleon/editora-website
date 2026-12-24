---
title: "Zenmodus"
summary: "Verbergt elke balk, de regelnummers en de minimap, zodat alleen de tekst overblijft. Alles wat je hebt ingeschakeld, blijft draaien."
description: "De zenmodus verbergt elke balk, de regelnummers en de minimap, zodat alleen de tekst overblijft, terwijl elke functie en sneltoets blijft werken."
alt: "Zenmodus: een Java-bestand zonder menu's, tabbladen, werkbalken of statusbalk eromheen"
source: "a5de59ba5161"
---

De zenmodus laat alleen de tekst van het bestand over. Hij verbergt de menubalk, werkbalk, tabbladbalk, het kruimelpad, de toolvensterbalken en de statusbalk, samen met de regelnummers, de minimap, de linialen en de inspringlijnen. Vouwmarkeringen blijven in de marge.

Er wordt niets uitgeschakeld. Taalservers, Git en elke opdracht en sneltoets blijven werken, dus het palet (`M-x` in het Emacs-sneltoetsenschema) en je toetscombinaties bereiken nog steeds alles terwijl de interface verborgen is.

- Schakel hem om met `C-c z` in het Emacs-sneltoetsenschema, met **Beeld: Zenmodus in-/uitschakelen** in het palet, via **Instellingen → Interface → Modi**, of start erin met de vlag `--zen`.
- Een kleine zwevende knop **Z** in de hoek zet hem weer uit.
- Hij geldt voor één venster en wijzigt nooit je opgeslagen instellingen, dus de interface komt terug zoals je hem achterliet.
- De zenmodus en de [expertmodus](/features/expert-mode/) sluiten elkaar uit: de ene aanzetten zet de andere uit.

De andere drie manieren om de editor te gebruiken zijn de [expertmodus](/features/expert-mode/), de [eenvoudige UI-modus](/features/simple-ui-mode/) en de [volledige IDE](/features/full-ide/).

Zie de [handleiding Focusmodi](/docs/workspace-layout/#focus-modes).
