---
title: "Lokale geschiedenis"
summary: "Momentopnamen van je bestanden door de tijd heen, gemaakt bij opslaan, automatisch opslaan en voor het herladen na een externe wijziging, zodat je een eerdere versie kunt vergelijken of terugzetten, zonder dat Git nodig is."
description: "Momentopnamen bij opslaan, automatisch opslaan en extern herladen: vergelijk of herstel een eerdere versie, met labels en herstel van verwijderde bestanden. Zonder Git."
alt: "Het venster Lokale geschiedenis: de opgeslagen versies van een Java-bestand, waarvan er één wordt vergeleken met de huidige tekst"
source: "f29229a993b6"
---

---
---
Editora bewaart eerdere versies van je bestanden op deze machine, zodat een slechte bewerking, een verloren middag of een per ongeluk verwijderd bestand ongedaan kan worden gemaakt, zelfs in een map die niet in Git staat.

## Wat het bewaart

- **Elke keer opslaan en automatisch opslaan** wordt een revisie, en de versie waarmee je de sessie begon, wordt ook bewaard.
- **Voordat iets je tekst vervangt**: een wijziging van buitenaf, een terugzetting, Vervangen in bestanden, een schrijfactie van een AI-agent of een verworpen wijziging in Git bewaren elk eerst een kopie.
- **Verwijderde bestanden**: een bestand dat je in Editora verwijdert, krijgt eerst een momentopname, zodat het terug kan komen.

## Terugkijken en terugzetten

- **Het venster Lokale geschiedenis** opent met `M-g l` in het Emacs-sneltoetsenschema en `Alt+Shift+H` in de andere (`Ctrl+Cmd+H` op macOS), en toont de revisies van het bestand met wanneer en waarom elk is vastgelegd.
- **Vergelijk** elke revisie naast elkaar met het huidige bestand, en de diff volgt je bewerkingen.
- **Zet** de hele revisie **terug**, of kopieer losse wijzigingen terug met de pijlen in de diff. Beide zijn ongedaan te maken, en er wordt niets geschreven tot je opslaat.
- **Labels**: **Lokale geschiedenis: Label plaatsen…** geeft een moment een naam, zoals "voor de refactoring", en versies met een label worden langer bewaard.
- **Lokale geschiedenis: Recente wijzigingen…** toont de nieuwste revisies van het project over alle bestanden.
- **De geschiedenis van een map**: klik met rechts op een map in de projectboom om elk bestand eronder te zien, verwijderde doorgestreept, en haal er een terug.

De geschiedenis volgt een bestand als je het hernoemt of verplaatst, en oude revisies worden opgeruimd volgens limieten die je zelf instelt.

**Standaard aan.** Zet het uit in **Instellingen → Werkruimte → Lokale geschiedenis**. Zie de [handleiding Lokale geschiedenis](/docs/local-history/).
