---
title: "Een menubalk, boven dezelfde opdrachten"
summary: "<strong>Bestand / Bewerken / Zoeken / Beeld / Navigeren / Code / Uitvoeren / Git / Tools / Venster / Help</strong>-menu's, gebouwd op het opdrachtenregister, zodat elk item zijn actuele sneltoets toont. Verberg de balk met één toetsaanslag."
description: "Menu's van Bestand tot Help, gebouwd op het opdrachtenregister, elk item met zijn actuele sneltoets. Op Windows en Linux deelt de menubalk standaard de titelbalk."
alt: "Het menu Git geopend, met de opdrachten, hun sneltoetsen en submenu's zoals Branches en Stash"
source: "91a3a1831655"
---

Het opdrachtpalet vindt alles wat je kunt benoemen, maar is lastig om door te bladeren. De menubalk is er om te zien wat de editor kan: elf menu's, van **Bestand** tot **Help**, elk item een geregistreerde [opdracht](/features/command-driven-core/), dus een menu noemt nooit een actie die niet bestaat.

## Ontdek wat Editora kan

- **Actuele toetsen**: elk item toont zijn huidige sneltoets en werkt bij wanneer je [van sneltoetsenschema wisselt](/features/keymaps/).
- **Een stabiele kaart**: een opdracht waarvan de functie is uitgeschakeld, wordt grijs in plaats van verwijderd, dus de menu's schuiven nooit van plaats.
- **Overal dezelfde pictogrammen**: een item draagt het symbool dat die actie in contextmenu's heeft, dus Opslaan ziet er overal hetzelfde uit.
- **Korte menu's**: dagelijkse items staan bovenaan en de rest zit een niveau dieper. Git groepeert zijn opdrachten naar waarop ze werken, Uitvoeren houdt de debugger in vier submenu's, en **Bestand ▸ Exporteren** bevat de exportformaten.
- **Een zorgvuldige selectie**: Editora heeft meer dan 1.600 opdrachten, dus de menu's bevatten de nuttige en het palet blijft de volledige index.

## Houd hem uit de weg

- **Vanaf het toetsenbord**: **Beeld: Menubalk focussen** (`F10` in het Emacs-sneltoetsenschema, `Ctrl+Shift+F10` in CUA, VS Code en Sublime Text) opent het eerste menu.
- **Eén rij vensterkader**: op Linux en Windows delen de menu's de titelbalk van het venster, zodat de editor een hele rij terugkrijgt. Zet **Menubalk samenvoegen met de titelbalk** uit in **Instellingen → Interface** voor de titelbalk van het systeem; dat geldt na een herstart.
- **Op macOS** staan de menu's in de menubalk van het systeem.
- **Verberg hem** met **Beeld: Menubalk in- of uitschakelen**. Hij verbergt zichzelf in de zen- en expertmodus, en de [eenvoudige modus](/features/simple-ui-mode/) houdt een beperkte menubalk, omdat juist een nieuwe gebruiker het vaakst rondkijkt.

**Standaard aan.** Zet het uit in **Instellingen → Interface → Vensterkader**. Zie de [handleiding Werkruimte](/docs/workspace-layout/#window-chrome).
