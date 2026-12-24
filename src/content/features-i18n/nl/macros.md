---
title: "Toetsenbordmacro's"
summary: "Neem een reeks bewerkingen op en speel die opnieuw af: in het Emacs-sneltoetsenschema <kbd>F3</kbd> om te starten, <kbd>F4</kbd> om te stoppen, <kbd>C-x e</kbd> om af te spelen. Geef macro's een naam, sla ze op en koppel ze aan toetsen."
description: "Neem toetsenbordmacro's op van opdrachten en getypte tekst, speel ze af als één ongedaan-maakstap en sla benoemde macro's op als koppelbare opdrachten."
alt: "Het opdrachtpalet gefilterd op \"macro\", met de macro-opdrachten en F3, F4 en C-x e"
source: "4420260b2637"
---

Als dezelfde bewerking veertig keer moet gebeuren, doe je die één keer en laat je Editora hem herhalen. Een macro neemt de opdrachten op die je uitvoert en de tekst die je typt, en speelt ze precies zo af, inclusief automatisch inspringen en automatisch sluiten.

## Opnemen en afspelen

- **Opnemen**: `F3` start de opname en `F4` stopt die in het Emacs-sneltoetsenschema; `Esc` annuleert en behoudt de vorige macro.
- **Afspelen**: `C-x e` speelt de laatste macro af, en **Macro: Laatste N keer afspelen** herhaalt hem zo vaak als je vraagt.
- **Alles wat je doet telt**: tekst die je in de zoekbalk, een prompt of een kiezer typt, wordt ook opgenomen, dus een zoekopdracht wordt afgespeeld als zoekopdracht.
- **Eén ongedaan-maakstap**: een hele afspeelronde wordt in één keer ongedaan gemaakt.

## Bewaar de goede

- **Macro: Laatste een naam geven en opslaan** bewaart een macro over sessies heen.
- **Elke opgeslagen macro is een eigen opdracht**, dus hij verschijnt in het palet en krijgt een sneltoets in **Instellingen → Sneltoetsenschema's**.
- **Macro: Opgeslagen uitvoeren** en **Macro: Opgeslagen verwijderen** kiezen uit je opgeslagen macro's.

In de sneltoetsenschema's CUA en Sublime Text is `F3` Zoeken, dus CUA start en stopt de opname met `Ctrl+Shift+R` (`Cmd+Shift+R` op macOS) en Sublime Text speelt af met `Ctrl+Shift+Q`. In elk sneltoetsenschema staan de macro-opdrachten in het palet.

Zie de [handleiding Macro's](/docs/macros/#record-and-replay).
