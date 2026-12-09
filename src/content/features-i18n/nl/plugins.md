---
title: "Plug-ins"
summary: "Breid de editor uit met opdrachten, toolvensters en integraties. Installeer uit het ingebouwde, ondertekende register, of schrijf je eigen plug-in (Java of een eenvoudig manifest)."
description: "Voeg opdrachten, sneltoetsen en toolvensters toe met plug-ins in Java of uit een manifest, na jouw toestemming geïnstalleerd uit een ondertekend register."
alt: "De kiezer Plug-ins zoeken met registerplug-ins, hun versies en beschrijvingen"
source: "98988844078a"
---

Plug-ins breiden Editora uit zonder het te forken. Een plug-in voegt opdrachten, sneltoetsen, toolvensters, items in het editormenu en segmenten in de statusbalk toe.

- **Schrijf er een in Java** tegen een kleine API, of **declareer er een** in een `plugin.json`-manifest met mappen met fragmenten en sjablonen.
- **Installeer uit het register** met **Plug-ins: Plug-ins zoeken**. De index van het register is ondertekend, en elke download wordt gecontroleerd aan de hand van zijn SHA-256-hash. Blader er op het web doorheen in de [plug-incatalogus](/plugins/).
- **Installeer uit een bestand** met **Plug-ins: Installeren vanuit bestand…** voor een lokaal `.zip`-bestand.

## Jij houdt de controle

Plug-ins draaien niet in een sandbox, dus installeer alleen plug-ins die je vertrouwt. Editora helpt je beslissen:

- **Het vraagt eerst.** Het toestemmingsvenster toont de code van een plug-in, de externe opdrachten die hij uitvoert en de toetscombinaties die hij vervangt. Er wordt niets geïnstalleerd tot je akkoord gaat.
- **Het vraagt opnieuw** wanneer een update de code, opdrachten of toetscombinaties wijzigt waarmee je akkoord ging.
- **Ingebouwde opdrachten blijven veilig.** De opdrachten van een plug-in staan in een eigen namespace, dus hij kan geen ingebouwde opdracht vervangen.
- **Problemen zijn makkelijk uit te sluiten.** Start met `--disable-plugins` voor een sessie zonder plug-ins, en [Doctor](/features/doctor/) toont een plug-in die niet kon laden of starten, of traag startte.

**Standaard uit.** Zet het aan in **Instellingen → Plug-ins**. Zie de [handleiding Plug-ins](/docs/plugins/#installing).
