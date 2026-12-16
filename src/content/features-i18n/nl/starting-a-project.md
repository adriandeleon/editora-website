---
title: "Een project starten"
summary: "Start een project zonder terminal: een Maven-project uit een archetype, een heel project uit een sjabloon, een Git-repository, en zo'n zestig bestandstypen met het juiste package al ingevuld."
description: "Start een Maven-project uit een archetype of een project uit een sjabloon, voer git init uit op een map, en voeg zo'n zestig bestandstypen toe met het juiste package."
alt: "De kiezer Nieuw project uit sjabloon met zeven meegeleverde sjablonen, van HTML Page + CSS en Python Project tot GitHub Issue + PR Templates"
source: "d5771f7ca639"
---

Editora maakt projecten aan en opent ze niet alleen, zodat een nieuw idee van niets tot een draaiend project komt zonder omweg via de terminal.

## Nieuw Maven-project

**Maven: Nieuw Maven-project…**, in het menu Bestand en in het submenu **Nieuw ▸** van een map, bouwt een project uit een archetype en opent het in een eigen venster.

- **Kies een archetype** uit acht die met de editor worden meegeleverd en op een actuele JDK bouwen, of **Volledige catalogus laden…** voor alles op Maven Central.
- **Klaar om te draaien**: er wordt een uitvoerconfiguratie voor de hoofdklasse aangemaakt en die klasse wordt geopend, zodat [Uitvoeren](/features/run-files/) bij de eerste druk werkt.
- **Geavanceerd** stelt de Java-release in op basis van de JDK's die je hebt geïnstalleerd, en kan de dependencies en plug-ins van de gegenereerde pom bijwerken naar hun nieuwste versies.
- **In de map van een ander project** werkt ook: een gewoon jar-project daar blijft ongemoeid, en een aggregator-pom krijgt het nieuwe project als module.

## Nieuw project uit sjabloon

**Project: Nieuw project uit sjabloon…** schrijft een [sjabloon](/features/file-templates/) met meerdere bestanden naar een nieuwe map en opent die als project, op het hoofdbestand van het sjabloon.

- **Python Project** levert een `src`-indeling, een test, een buildbestand en een README die je door een virtuele omgeving en `pip install -e .` leidt.
- **Node.js TypeScript Project** levert een `package.json`, `tsconfig.json`, een test en een README.
- **Je eigen** sjablonen met meerdere bestanden verschijnen in dezelfde kiezer.

## Git: Repository initialiseren

**Git: Repository initialiseren…** zet een map onder versiebeheer, standaard de projectroot, en de [Git](/features/git/)-statusbalk, het venster Commit en de wijzigingsbalken verschijnen meteen. Een repository binnen een andere wordt geweigerd, omdat dat bijna altijd een vergissing is.

## Nieuwe bestanden in elke map

Het submenu **Nieuw ▸** van een map biedt zo'n zestig bestandstypen, gegroepeerd per familie, van Java en web tot data, documentatie en buildbestanden.

- **Het juiste package**: **Nieuw ▸ Java ▸ Klasse** in `src/main/java/demo` schrijft `package demo;`, en `text.Slug` maakt het subpackage aan.
- **Het type dat je bedoelde**: `notes.json` onder Tekstbestand geeft je JSON, niet `notes.json.txt`.
- **Veilig**: een bestaand bestand wordt nooit overschreven.

Zie de [handleiding Maven](/docs/maven/#new-maven-project).
