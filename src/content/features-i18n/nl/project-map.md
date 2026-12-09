---
title: "Projectkaart"
summary: "Bekijk een project als <strong>kaart</strong>: mappen als kolommen op een canvas, code die je volgt als verbonden kaarten, branchreview, dependencies en hotspots, en routes die een team door de code leiden."
description: "Bekijk een project als kaart in een eigen venster: mapkolommen op een canvas, codekaarten, aanroepers en hiërarchieën als verbonden kaarten, hotspots en routes."
alt: "De Projectkaart: mapkolommen verbonden door curves, een Java-bestand geselecteerd en de kolom Structuur ervan"
source: "99e3e13bd762"
---

---
---
De Projectkaart legt een [project](/features/projects/) uit als mappen op een canvas, met de code geopend in kaarten ernaast, zodat je een codebase kunt verkennen, een aanroepketen kunt volgen of een branch kunt reviewen zonder je plek kwijt te raken. Ze opent in een **eigen venster**: `C-c o m` in het Emacs-sneltoetsenschema, `Alt+Shift+1` in de andere (`Cmd+Shift+1` op macOS), of de knop **Kaart** in het toolvenster Project.

## Door de mappen bladeren

- **Kolommen** openen de inhoud van een map in de volgende kolom, en het pad dat erheen leidde blijft in beeld.
- **Ketens met één kind**, zoals `src/main/java/com/acme`, openen als één kolom.
- **Pannen en zoomen** met slepen en het scrollwiel. Uitgezoomd worden kolommen gelabelde blokken, zodat ook een groot project past.
- **Toon** het bestand dat je bewerkt met `C-c o r` in het Emacs-sneltoetsenschema, `Alt+F1` in de andere.
- **Onthouden plekken**: geopende mappen, selectie, zoomniveau en kaarten komen terug na een herstart.

## Code lezen in kaarten

![Een alleen-lezen voorbeeldkaart voor Shelf.java op de Projectkaart, geopend voorbij de kolom van het bestand en met een verbindingslijn aan de rij gekoppeld, met Java-code in syntaxiskleuring, en de laatste wijziging van het bestand en de knoppen van de kaart in de kop](/screenshots/docs/project-map-card.png "Een voorbeeldkaart opent voorbij de kolom van het bestand, gekoppeld aan de rij.")

- **Voorbeeldkaarten** openen via het **oog** van een bestand: alleen-lezen, gemarkeerd zoals in de editor, inclusief niet-opgeslagen tekst, en gekoppeld aan hun rij.
- **Declaratiekaarten** tonen één klasse of methode, gekozen uit de kolom **Structuur** van een bestand.
- **Net als de editor**: semantische kleuren, inlay hints, problemen en gebruiksaantallen, en een marge die breakpoints zet en tests uitvoert.
- **Persoonlijke notities** staan naast de regels waar ze bij horen; selecteer regels in een kaart om een [Persoonlijke notitie](/features/bookmarks-notes/) toe te voegen.

## De code volgen

![Aanroepers als kaarten tonen op Pricing.apply: de aanroepers in Shelf.checkout en twee ShelfTest-tests geopend als kaarten rond Pricing.java, elk ermee verbonden door een gestippelde lijn met een label op naam](/screenshots/map/references.png "Zonder draaiende taalserver worden de aanroepers op naam gevonden, en de lijnen zeggen dat ook.")

- **Ga naar definitie en Gebruiken zoeken** in een kaart antwoorden met meer kaarten, elk verbonden door een gelabelde lijn.
- **Aanroepers, aangeroepen methoden en verwijzingen** openen als kaarten rond een declaratie.
- **Hiërarchieën en de Symboolgrafiek** tonen de aanroepers, aangeroepen methoden, supertypes en subtypes van een methode als kaarten om doorheen te lopen.
- **Geen taalserver nodig**: een draaiende [taalserver](/features/lsp/) geeft antwoord; zonder taalserver vergelijkt Editora namen en tekent die lijnen gestippeld.

## Een codebase reviewen en begrijpen

![Recente wijzigingen tonen in de Editora-repo: rijen getint en onderstreept naar hoe vaak ze veranderden, met een tooltip met 5 commits in 90 dagen, laatste: Adrian De Leon, 2 weken geleden, en Eigenaren: @adriandeleon uit .github/CODEOWNERS](/screenshots/map/recent-changes.png "Warmte van recente wijzigingen, met het aantal commits, de laatste auteur en de eigenaren in de tooltip.")

- **Wijzigingen beoordelen** toont elk gewijzigd bestand en de diff ervan in één kaart, of alles wat je branch wijzigt, zoals een pull request dat doet.
- **Dependencies** toont wat een bestand of map gebruikt en wat het gebruikt, gelezen uit importregels zonder build.
- **Codemetrieken** beoordeelt hotspots: code die zowel complex is als vaak verandert.
- **Recente wijzigingen** tint elke rij naar hoe vaak die in 90 dagen veranderde, en noemt de eigenaren uit `CODEOWNERS`.
- **Projectoverzicht** vat de README, build, talen, startpunten en tests samen bij de eerste Kaart van een sessie.

## Zoeken en filteren

![Git gewijzigd met Niet-overeenkomende verbergen aan: alleen de gewijzigde bestanden en de mappen die ernaartoe leiden blijven over, met een badge 65 rijen verborgen, getoond/totaal-aantallen op elke kolom en een regel N verborgen onder elke kolom](/screenshots/map/filters.png "Git gewijzigd met Niet-overeenkomende verbergen: alleen de gewijzigde bestanden en hun mappen blijven, en elke kolom telt wat hij verborg.")

- **Doorzoek het hele project** op naam of pad, `@` voor declaraties of `%` voor tekst.
- **Filters** houden alleen geopende, niet-opgeslagen of in Git gewijzigde bestanden over, of bestanden met een bladwijzer, notitie of probleem. **Niet-overeenkomende verbergen** haalt de rest weg.

## Weergaven bewaren en rondleidingen delen

![Een route die wordt afgespeeld: de balk toont Halte 2 van 4, Pricing.discountFor, de kaart markeert de regels van die methode en de notitie van de halte staat ernaast](/screenshots/map/trail.png "Een route bij de tweede halte: de kaart toont de regels van de halte, met de notitie ernaast.")

- **Worksets** brengen precies de weergave terug die je hebt bewaard.
- **Routes** zijn rondleidingen: kaarten als haltes, met bij elke halte een notitie, afgespeeld met `Ctrl+Right` (`Cmd+Right` op macOS). Ze staan in `.editora/map-trails/`, zodat het team ze kan committen.
- **Afdrukken, PDF en Exporteren** voeren de hele Kaart uit.
- **Toetsenbord**: elke rij en knop is een opdracht die je aan een toets kunt koppelen.

Zie de [handleiding Projectkaart](/docs/project-map/).
