---
title: "Opgebouwd rond opdrachten"
summary: "Elke actie is een geregistreerde opdracht, gekoppeld aan een toetscombinatie of één <kbd>M-x</kbd>-zoekopdracht verwijderd. Er zijn meer dan 1.600 opdrachten en geen verborgen acties."
description: "Elke actie in Editora is een geregistreerde opdracht met een id, titel en beschrijving: meer dan 1.600, één M-x-zoekopdracht verwijderd, aan elke toets te koppelen."
alt: "Het opdrachtpalet gefilterd op \"git\", met Git-opdrachten en de beschrijving van de gemarkeerde"
source: "b3c561305a2a"
---

Editora heeft geen verborgen acties. Elke mogelijkheid (opslaan, een bladwijzer aan- of uitzetten, de debugger starten, van thema wisselen) is een geregistreerde opdracht met een id en een titel. Op dat register zijn vier dingen gebouwd:

- Het **opdrachtpalet** (`M-x`) doorzoekt fuzzy alle 1.600+ opdrachten, elk met een beschrijving van één regel. Een opdracht wordt ook gevonden via het eerste deel van haar id, dus "markdown table" vindt de `Table: …`-opdrachten.
- **Sneltoetsen** zijn een koppeling van een toetscombinatie aan een opdracht-id, dus alles kan gekoppeld of opnieuw gekoppeld worden.
- **Werkbalkknoppen** voeren dezelfde opdrachten uit, dus de interface en het toetsenbord lopen nooit uit elkaar.
- De **[menubalk](/features/menu-bar/)** is een samengestelde weergave van hetzelfde register, dus elk item toont zijn actuele sneltoets en kan nooit een actie noemen die niet bestaat.

Als je het kunt omschrijven, vind je het door een paar letters te typen. In het palet opent de documentatietoets (`C-h` in het Emacs-sneltoetsenschema; in de andere noemt de hintregel hem) de pagina van de gemarkeerde opdracht in de gebruikershandleiding die met Editora wordt meegeleverd, dezelfde die **Help ▸ Documentatie** opent: de handleiding voor de versie die je gebruikt, ook offline leesbaar. Blader door de volledige [lijst met opdrachten](/commands/).

Zie de [handleiding Navigatie](/docs/navigation/#command-palette).
