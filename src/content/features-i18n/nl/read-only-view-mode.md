---
title: "Alleen-lezen / weergavemodus"
summary: "Zet een buffer op alleen-lezen om te bladeren zonder te bewerken, met een banner Weergavemodus en bladeren als in een pager met <kbd>Space</kbd>/<kbd>Backspace</kbd>."
description: "Zet een buffer op alleen-lezen met een weergavemodusbanner en pagertoetsen. Bestanden van 200.000 regels of 16 MB, zeer lange regels en geminimaliseerde code openen zo."
alt: "Een Java-bestand in de weergavemodus, met een oranje banner en een knop Bewerken inschakelen"
source: "c30667f17414"
---

Lees een bestand zonder het risico het per ongeluk te wijzigen. In de weergavemodus zijn typen en bewerkingsopdrachten geblokkeerd, terwijl markering, vouwen, zoeken en kopiëren blijven werken.

- **Schakel het om** met `C-x C-q` in het Emacs-sneltoetsenschema, of **Beeld: Alleen-lezen (weergavemodus) in-/uitschakelen** in het palet.
- **Een banner** boven de editor meldt dat het bestand om te bekijken is, met een knop **Bewerken inschakelen** als het bestand beschrijfbaar is.
- **Blader als in een pager**: Spatie bladert omlaag en Backspace bladert omhoog.
- **Bestanden waarnaar je niet kunt schrijven** openen alleen-lezen, en Opslaan vraagt het eerst voordat het er een vervangt.
- **Enorme bestanden openen in de weergavemodus**: 200.000 regels of 16 MB of meer, een regel van een miljoen tekens, of geminimaliseerde code. De banner zegt waarom.
- **Per bestand onthouden**, dus een bestand dat je op alleen-lezen zet, blijft zo.

Zie de [handleiding Alleen-lezen en weergavemodus](/docs/editing/#read-only-and-view-mode).
