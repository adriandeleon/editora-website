---
title: "Git-integratie"
summary: "Native Git: branch in de statusbalk, wijzigingsbalken in de marge ten opzichte van HEAD, een toolvenster Commit, merges en rebases met een conflictoplosser, branches, remotes, tags, stashes en patches, een gepagineerd log met commitgraaf, en blame."
description: "Git via je eigen git: branch in de statusbalk, wijzigingsbalken in de marge, een Commit-venster, conflictoplosser, gepagineerd log met graaf, en blame."
alt: "Het Commit-venster naast een Java-bestand: één gewijzigd bestand, twee niet-gevolgde, en een getypt commitbericht"
source: "3e97b8416730"
---

Doe je dagelijkse Git-werk zonder de editor te verlaten. Editora gebruikt je eigen geïnstalleerde `git`, dus het gedraagt zich precies als de opdrachtregel, met je eigen configuratie en inloggegevens.

## Zien wat er veranderd is

- **De branch in de statusbalk**, met het aantal commits voor en achter en een menu om van branch te wisselen of er een aan te maken, en om te pullen, fetchen en pushen.
- **Wijzigingsbalken in de marge** markeren toegevoegde, gewijzigde en verwijderde regels. Klik erop om de oude regels te zien en die hunk terug te zetten of te stagen.
- **De projectboom is gekleurd naar status**: toegevoegde, gewijzigde, verwijderde, hernoemde en niet-gevolgde bestanden, met gewijzigde mappen getint.

## Committen

- **Het Commit-venster** (`M-4` in het Emacs-sneltoetsenschema) groepeert gestagede, gewijzigde en niet-gevolgde bestanden, met stagen, unstagen, verwerpen en een berichtveld.
- **Commitopties**: Aanpassen, Committen en pushen, Ondertekenen, en Laatste commit ongedaan maken.

## Mergen, rebasen en synchroniseren

- **Lopende bewerkingen**, zoals een merge, rebase, cherry-pick of revert, staan in de statusbalk en het Commit-venster met Doorgaan, Overslaan en Afbreken.
- **Conflicten** krijgen een eigen groep en openen in de [driewegoplosser](/features/diff-merge/). Een oplossing afronden staget het bestand.
- **Pull zoals jij wilt**, alleen fast-forward, rebase of merge, en push met lease of naar een andere remote.
- **Beheer branches** vanuit het menu in de statusbalk: hernoemen, mergen, rebasen op, upstream instellen, vergelijken en verwijderen.
- **Remotes, worktrees, tags, stashes en patches** hebben elk hun eigen opdrachten.

## Code reviewen

- **Reviewopmerkingen**: **Reviewopmerking toevoegen** bij regels van een bestand, of **Wijziging voorstellen** met nieuwe tekst. Een thread opent een kaart om te antwoorden, op te lossen, met een reden af te wijzen of de suggestie toe te passen.
- **Threads volgen hun regels** terwijl je bewerkt, en raken verouderd als hun regels verdwenen zijn. **Reviewopmerkingen** somt ze allemaal op, bevindingen van agents inbegrepen.
- **Privé bewaard** in je configuratiemap, of in `.editora/reviews.json` van de repository om ze met je team te delen.

## Geschiedenis verkennen

- **Het Git-log** (`C-x v S-l` in het Emacs-sneltoetsenschema) bladert door de hele geschiedenis met een commitgraaf. Zoek op bericht, auteur, inhoud, datum of pad, en druk op Enter bij een commit om alles te bekijken wat die veranderde.
- **Blame** (`C-x v g` in het Emacs-sneltoetsenschema) toont wie elke regel het laatst heeft gewijzigd. Het kan witruimte negeren, verplaatste regels volgen, en een regel terugvolgen door eerdere revisies.

## Weten wat er is uitgevoerd

- **Een Git-transcript** in de console Uitvoer somt elk commando op waar je om vroeg, met de uitvoer, afsluitcode en duur. Clone, fetch, pull en push tonen daar hun voortgang, met een knop Stoppen.
- **Externe mappen werken ook.** In een [externe map](/features/remote-sftp/) draait de eigen `git` van de host via dezelfde SSH-verbinding.

Er verschijnt niets tot `git` gevonden is. De toetscombinaties van de andere sneltoetsenschema's staan op de pagina [sneltoetsen](/keybindings/).

**Standaard aan.** Zet het uit in **Instellingen → Versiebeheer → Git**. Zie de [handleiding Git](/docs/git/#git-integration).
