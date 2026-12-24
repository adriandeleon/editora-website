---
title: "Expertmodus"
summary: "Een lichtere focusmodus dan Zen: de menubalk, werkbalk, tabbladen, breadcrumb en toolstroken verdwijnen, terwijl regelnummers, de minimap en de statusbalk blijven."
description: "Een lichtere focusmodus: de menubalk, werkbalk, tabbladen, breadcrumb en stroken verdwijnen, terwijl regelnummers, minimap en statusbalk blijven."
alt: "Expertmodus: een Java-bestand met alleen regelnummers, de minimap en de statusbalk eromheen, en de knop E die de modus verlaat"
source: "de3f0b061651"
---

De expertmodus haalt de vensteronderdelen rond de editor weg en laat de editor zelf compleet. De [menubalk](/features/menu-bar/), werkbalk, tabbalk, breadcrumb, stroken van de toolvensters en witruimtehulplijnen worden verborgen; waar de menu's de titelbalk delen, blijven de titel en de vensterknoppen staan. Regelnummers, de minimap, de linialen, de inspringhulplijnen, de markering van de huidige regel en de statusbalk blijven.

Hij is geschikt voor mensen die de editor met het toetsenbord bedienen en de ruimte terug willen zonder hun oriëntatie in het bestand te verliezen. Er wordt niets uitgeschakeld, dus taalservers, Git en elke opdracht blijven werken.

- Zet hem aan of uit met `C-c C-e` in het Emacs-sneltoetsenschema, met **Beeld: Expertmodus in-/uitschakelen** vanuit het palet, via **Instellingen → Interface → Modi**, of start erin met de vlag `--expert`.
- Een kleine zwevende knop **E** in de hoek zet hem weer uit.
- Hij geldt voor één venster en verandert nooit je opgeslagen instellingen.
- Expert- en [Zenmodus](/features/zen-mode/) sluiten elkaar uit: de ene aanzetten zet de andere uit.

De andere drie manieren om de editor te gebruiken zijn [Zenmodus](/features/zen-mode/), [Eenvoudige UI-modus](/features/simple-ui-mode/) en de [volledige IDE](/features/full-ide/).

Zie de [handleiding Focusmodi](/docs/workspace-layout/#focus-modes).
