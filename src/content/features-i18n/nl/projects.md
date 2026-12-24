---
title: "Projecten"
summary: "Werkruimten van één map, elk in een <strong>eigen venster</strong> met een eigen opgeslagen sessie, te verkennen als bestandsboom of op de Projectkaart, met instellingen die het team kan committen."
description: "Projecten van één map, elk in een eigen venster met een opgeslagen sessie, een bestandsboom en Projectkaart, en instellingen die een team kan committen."
alt: "Een Java-bestand geopend in het Editora-project, met de mappen van het project in de Project-boom rechts en het menu Git in de menubalk"
source: "86be4cbc982f"
---

Een project is een map die in een eigen venster opent en onthoudt hoe je hem achterliet, zodat wisselen tussen repository's nooit hun bestanden, tabbladen of instellingen door elkaar haalt.

## Eén venster per project

- **Open een map** met `C-x C-p` in het Emacs-sneltoetsenschema, of **Project: Map openen…** in het palet; wissel met `C-x p` of **Project: Wisselen…**.
- **Een eigen sessie**: geopende bestanden met hun cursors en vastgezette tabbladen, het actieve tabblad, samengevouwen blokken, de indeling van de [editorgroepen](/features/editor-groups/) en de toolvensters komen allemaal terug.
- **Een eigen bereik**: alles in een venster werkt op het eigen project, en bladwijzers, notities en [uitvoerconfiguraties](/features/run-configurations/) horen erbij.
- **Externe mappen** zijn ook projecten: een [map op een server](/features/remote-sftp/) krijgt een eigen venster, tabbladen en vertrouwen.
- **Sluiten** van een project brengt je terug naar de globale sessie.

## Boom en kaart

Het toolvenster Project toont de map als boom, met meervoudige selectie, slepen om te verplaatsen en de bestandsacties die je verwacht. De knop **Kaart** opent hetzelfde project op de [Projectkaart](/features/project-map/), en beide delen één contextmenu, dus Nieuw, hernoemen, Lokale geschiedenis, bladwijzers, Git en de rest werken in allebei.

Om een project te starten vanuit een archetype of een sjabloon, zie [Een project starten](/features/starting-a-project/).

## Instellingen die je kunt committen

Een project kan `.editora/settings.json` meedragen, waarvan de waarden de jouwe overschrijven voor iedereen die het opent:

- **Bewerken**: inspringing, tabgrootte, linialen, regelafbreking, witruimte aan het regeleinde, het afsluitende regeleinde en de taal van de spellingcontrole.
- **Tools**: de opdracht die elke build-tool uitvoert, de debuggerprogramma's voor Java, Python en JavaScript, en de JDK en build-tools die het project gebruikt.
- **Taalservers**: welke er voor een taal draait, en of die überhaupt draait.

Zo kan de ene repository inspringing van twee spaties en een JDK 17-server gebruiken, terwijl een andere tabs en JDK 25 gebruikt, zonder een globale instelling om te zetten. De waarden gelden zodra de map wordt vertrouwd, en `.editorconfig` gaat nog steeds voor. In een projectvenster wisselt Instellingen bovenaan tussen **Alle projecten** en **Dit project**, en **Project: Projectinstellingen bewerken…** maakt het bestand aan met een voorbeeld. Weergave, sneltoetsenschema en lettertypen blijven persoonlijk.

**Standaard aan.** Zet het uit in **Instellingen → Werkruimte** (**Projecten inschakelen**). Zie de [handleiding Projecten](/docs/workspace/#projects).
