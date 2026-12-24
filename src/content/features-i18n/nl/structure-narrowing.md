---
title: "Beperken via Structuur"
summary: "Loop een bestand functie voor functie door: een schakelaar in het toolvenster Structuur beperkt de editor tot het symbool waarop je klikt, en een klik op het volgende gaat daarheen."
description: "Lees een bestand declaratie voor declaratie: het venster Structuur beperkt de editor tot het gekozen symbool, zoals in Emacs, met een banner Verbreden."
alt: "Een beperkte Java-methode: een oranje banner meldt dat regels 39 tot 62 van 74 bereikbaar zijn, met Verbreden, en het venster Structuur ernaast"
source: "30e05b352bf9"
---

Een lang bestand leest makkelijker functie voor functie. Zet beperken aan in het toolvenster **Structuur**, en elk symbool dat je kiest vult de editor in zijn eentje, met de rest van het bestand uit de weg tot je verbreedt.

## Een bestand doorlopen

- **De schakelaar**: **Beperken tot vouwgebied**, aan het einde van de sorteerrij van het venster Structuur, beperkt de editor tot het blok van het gekozen symbool.
- **Volgend symbool**: zolang de schakelaar aan staat, beperkt een klik of Enter op een ander symbool de editor daartoe in plaats van er alleen naartoe te scrollen.
- **Markdown** beperkt een kop tot zijn sectie.
- **Vanaf het toetsenbord**: `f` zet de schakelaar om als het overzicht de focus heeft, en **Structuur: Beperken tot vouwgebied in-/uitschakelen** kan in elk sneltoetsenschema een toets krijgen.
- **Vanuit de [Projectkaart](/features/project-map/)**: **Openen** op een declaratiekaart opent het bestand beperkt tot die declaratie.

## Wat beperken betekent

- **Echt beperken, zoals in Emacs**: zoeken, vervangen, macro's en Alles selecteren zien alleen het gebied, en opslaan schrijft nog steeds het hele bestand.
- **Je weet het altijd**: een oranje banner noemt de getoonde regels, zoals *Beperkt tot regels 32–36 van 81*, met een knop **Verbreden**.
- **De eigen regelnummers van het bestand** blijven in de marge, de statusbalk en het overzicht, en het overzicht dempt de rijen buiten het gebied.
- **Verbreed op elke manier** om te stoppen: de banner, het statusbalklabel of `C-x n w` in het Emacs-sneltoetsenschema. De `C-x n`-toetscombinaties uit de [Emacs-erfenis](/features/emacs-heritage/) beperken ook.
- **Zolang er beperkt is**, pauzeren de taalserverfuncties, en bladwijzers, notities en breakpoints worden pas opgeslagen als je verbreedt.

Zie de [handleiding Emacs-bewerkingsmodel](/docs/editing/#the-emacs-editing-model).
