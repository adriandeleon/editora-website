---
title: "Codenavigatie"
summary: "Ga naar symbool <strong>zonder taalserver</strong>, sticky scroll, Definitie bekijken, voorbeeldtabbladen en sprongen naar gerelateerde bestanden. Beweeg door code zonder je plek kwijt te raken."
description: "Ga naar symbool en Ga naar definitie zonder taalserver, links bij Ctrl- of Cmd-hover, sticky scroll, Definitie bekijken, voorbeeldtabbladen en gerelateerde bestanden."
alt: "De kiezer Ga naar symbool in project boven een Java-bestand, met klassen en hun bestanden en regels"
source: "fe517bfb8aa8"
---

Navigeren vraagt twee dingen: een symbool moet **vindbaar** zijn, en je moet ernaartoe kunnen springen **zonder je plek kwijt te raken**.

## Vinden

- **Ga naar symbool in project** doorzoekt elke declaratie in het project met de eigen index van Editora, dus het werkt meteen bij de eerste start en in 19 talen zonder dat er een server geïnstalleerd is.
- **Ga naar definitie** gebruikt dezelfde index als er geen server draait: het zoekt de naam bij de cursor eerst in het bestand en daarna in het project.
- **Een draaiende [taalserver](/features/lsp/)** geeft betere antwoorden en neemt het over zodra hij start.
- **Betrouwbare resultaten**: de index laat weg waar hij niet zeker van is, dus hij stuurt je nooit naar een plek die niet bestaat.

## Je plek houden

- **Sticky scroll** zet de koppen van de omsluitende scopes vast boven de code, zodat je diep in een lange methode nog ziet waar die bij hoort.
- **Ctrl-hover** (Cmd op macOS) onderstreept het symbool onder de muis als Ga naar definitie het kan volgen; klik om erheen te gaan.
- **LSP: Definitie bekijken** toont een definitie boven de editor en laat je plek, scrollpositie en tabbladen zoals ze waren. Enter maakt de echte sprong; hiervoor is een taalserver nodig.
- **Voorbeeldtabbladen** hergebruiken één tabblad terwijl je rondkijkt, in plaats van er een per bestand te openen. De titel staat cursief, en het bestand bewerken of het echt openen maakt er een gewoon tabblad van.
- **Ga naar: Recente locaties…** toont het spoor van de sessie met de regel waarop je stond, en geeft van elke locatie een voorbeeld terwijl je er met de pijltjestoetsen doorheen gaat.
- **Ga naar: Gerelateerd bestand** (`C-c S-t` in het Emacs-sneltoetsenschema) springt tussen een test en de code die hij test, een header en zijn implementatie, of een component en zijn stylesheet.

Zie de [handleiding Codenavigatie](/docs/code-navigation/#go-to-symbol-in-project).
