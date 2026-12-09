---
title: "Spring-pop-ups"
summary: "Spring fuzzy naar recente bestanden, symbolen, geopende tabbladen en toolvensters, plus een padzoeker in de stijl van Emacs' <code>find-file</code>."
description: "Fuzzy kiezers voor recente bestanden, symbolen, geopende tabbladen, toolvensters, bladwijzers en notities, plus een padzoeker in de stijl van Emacs' find-file."
alt: "De kiezer Naar structuur springen met een Java-klasse en haar methoden"
source: "743ba073ba64"
---

Kom overal in een project zonder de muis aan te raken. Elke kiezer opent met een toetscombinatie, filtert terwijl je typt en toont onderaan een legenda van zijn toetsen.

- **Recente bestanden: Springen naar…** (`C-x C-r` in het Emacs-sneltoetsenschema) heropent een bestand dat je open had.
- **Structuur: Springen naar…** (`M-g i`) toont de symbolen van het huidige bestand.
- **Geopende bestanden: Springen naar…** (`C-x b`) wisselt tussen geopende tabbladen.
- **Toolvensters: Springen naar…** (`M-g t`) opent elk toolvenster op naam.
- **Bladwijzers: Springen naar…** (`M-g b`) en **Ga naar notitie…** (`M-g n`) brengen je naar je bladwijzers en notities in alle bestanden.
- **Bestand: Bestand zoeken…** (`C-x C-f`) is een padzoeker in Emacs-stijl: Tab vult aan, Enter gaat een map in of opent een bestand, en maakt het zo nodig aan, en `C-d` opent een map als project.

**Slimme rangschikking**: elke kiezer beoordeelt wat je typte op aaneengeslotenheid, woord- en camelCase-grenzen en exacte hoofdletters, en zet de gevonden tekens vet, dus `mcon` vindt eerst `MainController`.

De andere sneltoetsenschema's koppelen een aantal hiervan in de stijl van hun eigen editors; zie de [sneltoetsen](/keybindings/). Weet je niet welke kiezer iets bevat, gebruik dan [Overal zoeken](/features/search-everywhere/).

Zie de [handleiding Navigatie](/docs/navigation/#jump-pickers).
