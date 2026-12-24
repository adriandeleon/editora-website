---
title: "Meerdere cursors"
summary: "Voeg een cursor toe bij het volgende voorkomen, erboven/eronder, bij elk voorkomen of aan het einde van elke geselecteerde regel, splits een selectie in regels, of sleep met <kbd>Alt</kbd> een kolom-/blokselectie om veel plekken tegelijk te bewerken."
description: "Voeg cursors toe bij het volgende of elk voorkomen, erboven of eronder, of aan regeleinden, splits een selectie in regels, of sleep met Alt een kolomselectie."
alt: "Vijf cursors in een kolom Java-regels, met bij elk hetzelfde woord getypt"
source: "e4f81e44b9f5"
---

Wijzig tien plekken tegelijk in plaats van tien keer dezelfde bewerking te doen. Zet een cursor overal waar de bewerking hoort, typ één keer, en de bewerking komt bij elke cursor terecht; `Esc` brengt het terug tot één.

## Cursors toevoegen

- **Slepen met Alt** tekent een kolom- of blokselectie met een cursor op elke regel, in elk sneltoetsenschema.
- **Bewerken: Cursor toevoegen bij volgende voorkomen** voegt een cursor toe bij de volgende overeenkomst met de selectie.
- **Bewerken: Cursor erboven toevoegen** en **Bewerken: Cursor eronder toevoegen** stapelen cursors op de aangrenzende regels.
- **Bewerken: Alle voorkomens selecteren** zet een cursor op elk voorkomen van de selectie, of van het woord onder de cursor.
- **Alt+Enter in de zoekbalk** zet een cursor op elke overeenkomst, dus de schakelaars voor hoofdlettergevoeligheid, regex en hele woorden van de zoekopdracht bepalen wat er een krijgt.
- **Bewerken: Cursors toevoegen aan regeleinden** zet een cursor aan het einde van elke geselecteerde regel.
- **Bewerken: Selectie splitsen in regels** maakt van een selectie één selectie per regel die ze beslaat.

## De set vormgeven

- **Bewerken: Voorkomen overslaan** verplaatst de nieuwste selectie naar de volgende overeenkomst in plaats van er een toe te voegen.
- **Bewerken: Laatst toegevoegde cursor verwijderen** neemt de meest recente cursor terug, één voor één.

## Bewerken bij elke cursor

- **Typen, Tab en Shift+Tab** gebeuren bij elke cursor, en de [regelopdrachten](/features/line-and-text-tools/) draaien bij elke cursor als één ongedaan-maakstap.
- **Beweging waaiert uit**: de pijltoetsen en `C-f`, `C-b`, `C-n`, `C-p`, `C-a`, `C-e`, `M-f` en `M-b` verplaatsen elke cursor. Pagina- en documentbewegingen verplaatsen alleen de hoofdcursor.

In het Emacs-sneltoetsenschema staan de cursoropdrachten in het palet. De sneltoetsenschema's VS Code, Sublime Text en IntelliJ IDEA koppelen ze zoals die editors dat doen, zoals `Ctrl+D` voor het volgende voorkomen in VS Code en Sublime Text (`Cmd+D` op macOS); zie de [sneltoetsen](/keybindings/).

**Standaard aan.** Zet het uit in **Instellingen → Editor**. Zie de [handleiding Bewerken](/docs/editing/#multiple-cursors).
