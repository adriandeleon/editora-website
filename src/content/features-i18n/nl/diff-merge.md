---
title: "Diff en samenvoegen"
summary: "Vergelijk bestanden, mappen, patches en Git-wijzigingen naast elkaar of verenigd, pas wijzigingen hunk voor hunk toe en los samenvoegconflicten op in drie richtingen."
description: "Diffs naast elkaar en verenigd van bestanden, mappen, patches en Git-wijzigingen, met nadruk op woorden, hunk-acties en een driewegsamenvoeging voor conflicten."
alt: "Een Java-bestand naast zijn HEAD-versie, met de gewijzigde regel en woorden gemarkeerd"
source: "c7dbb1be7dc9"
---

Zie precies wat er veranderd is, neem de delen over die je wilt, en los samenvoegconflicten op zonder conflictmarkeringen met de hand te bewerken.

## Vergelijk alles

- **Een bestand met Git**: **Diff: Vergelijken met HEAD** (`C-x v =` in het Emacs-sneltoetsenschema), of met een commit, branch of tag. Niet-opgeslagen bewerkingen tellen mee.
- **Twee bestanden of twee mappen**, of een bestand met het klembord of met lege tekst.
- **Een hele set wijzigingen**: elke gestagede wijziging of wijziging in de werkmap, of een `.patch`-bestand, opent als één review waar je bestand voor bestand doorheen stapt.

## De wijzigingen lezen

- **Naast elkaar of verenigd**, met de gewijzigde woorden gemarkeerd binnen elke regel en een overzicht van het hele bestand aan de rechterrand.
- **Minder ruis**: negeer witruimte of hoofdletters, klap ongewijzigde regels in, laat lange regels teruglopen of wissel de kanten om.
- **Zet verwante regels naast elkaar** met slimme uitlijning, zodat een gewijzigde regel naast zijn oude versie staat, ook als er regels omheen zijn ingevoegd of verwijderd.
- **Code-intelligentie aan beide kanten**: hover, Ga naar definitie, Verwijzingen zoeken en Op kaart tonen werken in een diff, ook op de eigen regels van de revisie.
- **Bekijk meerdere bestanden op volgorde**: eerst de broncode, dan tests, configuratie en documentatie, met gegenereerde bestanden weggestopt. Markeer elk bestand als bekeken, of vraag de AI om een rondleiding.
- **Reageer terwijl je leest**: plaats reviewopmerkingen bij regels aan de kant van je eigen bestand, net als in de editor. Zie [Git](/features/git/).

## Pas toe wat je wilt

- **Neem een wijziging over** in je bestand met de acties in de marge, elk ongedaan te maken, of bewerk een conceptresultaat en sla het op.
- **Werk met Git** vanuit de diff: stage, unstage of zet een hunk of één regel terug, kopieer een hunk, of open de gewijzigde regel in de editor.
- **Exporteer** de vergelijking als patch.

## Conflicten oplossen

**Samenvoegen: Conflicten oplossen** opent een driewegoplosser met de basis, onze en hun versie uit Git. Verenigbare bewerkingen worden vanzelf gecombineerd, elk overgebleven conflict biedt Onze, Hun, Beide of Basis aan, en een volledige oplossing slaat het bestand op en staget het. Bewerkingen op naburige regels tellen als één conflict, net als in Git, zodat er niets buiten je zicht wordt samengevoegd.

Zie de [handleiding Diff en samenvoegen](/docs/diff-merge/).
