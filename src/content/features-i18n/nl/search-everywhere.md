---
title: "Overal zoeken"
summary: "Eén kiezer voor <strong>opdrachten, bestanden en symbolen</strong>. Typ de naam van wat je zoekt in plaats van eerst te kiezen in welke zoeker het staat. Een voorvoegsel <code>&gt;</code>, <code>#</code> of <code>@</code> beperkt de zoektocht als je het al weet."
description: "Eén kiezer voor opdrachten, projectbestanden en symbolen, gegroepeerd per bron. Een voorvoegsel > (opdrachten), # (bestanden) of @ (symbolen) beperkt het tot één soort."
alt: "Overal zoeken naar \"theme\", met overeenkomende bestanden en symbolen in aparte groepen"
source: "ef9ed9d1cad6"
---

Elke andere kiezer vraagt je eerst te bepalen wat voor iets je zoekt voordat je de naam kunt typen. Overal zoeken slaat die stap over: typ de naam, en opdrachten, projectbestanden en symbolen worden samen doorzocht.

- **Openen**: `M-S-x` in het Emacs-sneltoetsenschema, `Ctrl+Shift+E` in de andere (`Cmd+Shift+E` op macOS).
- **Beperk als je het weet**: begin met `>` voor alleen opdrachten, `#` voor alleen bestanden of `@` voor alleen symbolen.
- **Gegroepeerde resultaten**: opdrachten, bestanden en symbolen houden elk hun eigen groep en een eerlijk deel van de rijen, zodat duizenden symbolen nooit die ene opdracht die je zocht van de lijst duwen.
- **Beste groep eerst**: groepen worden geordend op hun beste overeenkomst, niet op hoeveel overeenkomsten ze hebben.
- **Leert je net als het palet**: een lege zoekopdracht toont elke opdracht, de opdracht van een uitgeschakelde functie wordt grijs weergegeven met de instelling die haar inschakelt, en de beschrijving van de gemarkeerde rij staat onder de lijst.
- **Geen server nodig**: symbolen komen uit Editora's eigen [projectsymboolindex](/features/code-navigation/), dus ze werken zonder geïnstalleerde taalserver.
- **Eén toetscombinatie voor alles**: **Palet-sneltoets opent Overal zoeken** in **Instellingen → Interface → Kiezers** geeft de toetscombinatie van het palet aan Overal zoeken.

In een [extern project](/features/remote-sftp/) toont het bestanden van de host en heeft het geen symbolen.

Zie de [handleiding Navigatie](/docs/navigation/#search-everywhere).
