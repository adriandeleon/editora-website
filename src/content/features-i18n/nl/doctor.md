---
title: "Doctor"
summary: "Een gezondheidsscherm voor elke externe tool die Editora gebruikt: wat er gevonden is, welke versie en waar. Problemen komen eerst, met een knop <strong>Installeren…</strong> of <strong>Inschakelen</strong> waar Editora het kan oplossen."
description: "Doctor controleert elke externe tool die Editora kan gebruiken, toont wat er gevonden is, met versie en pad, en installeert of schakelt in wat je nodig hebt."
alt: "Doctor met Git, de GitHub CLI, ripgrep en de diagramtools als gevonden, met hun versies"
source: "c635359f6222"
---

Editora gebruikt de tools die op je machine geïnstalleerd zijn, in plaats van eigen kopieën mee te leveren. Doctor toont in één tabblad wat er gevonden is, welke versie het is en waar het staat, en helpt je te verhelpen wat ontbreekt.

Open het met **Beeld: Doctor** vanuit het menu **Tools** of het palet, vanaf de welkomstpagina, of met de knop **Doctor openen** in het berichtenlog.

## Wat het controleert

Doctor controleert Git en de GitHub CLI, ripgrep, GnuPG, de voorbeeld- en diagramtools, elke taalserver die je hebt ingeschakeld, de formatters en linters, elke debugadapter, de interpreters die Uitvoeren gebruikt, de build-tools, de AI-provider en -agent, de container-engine en WSL, en elke plug-in die niet kon laden. Regels zijn gegroepeerd per gebied, en een gebied waar alles in orde is, klapt in tot één regel.

## Alleen wat je gebruikt telt

- **Problemen eerst.** **Aandacht nodig** bovenaan verzamelt wat ontbreekt en wat gevonden is maar nog niet bruikbaar, zoals een `gh` die niet is aangemeld of een JDK die te oud is om een bestand uit te voeren.
- **Geen vals alarm.** Een ontbrekende tool telt alleen als het venster hem nodig heeft: er is een bestand in die taal open, het project heeft het markeringsbestand van de tool, zoals `pom.xml` of `go.mod`, of je hebt het commando ervan ingesteld. Anders staat er in de regel **Niet geïnstalleerd**.
- **Altijd actueel.** Elke controle onderzoekt de machine opnieuw, en de kop vertelt wanneer die liep. In een project op een SSH-host, in WSL of in een container vermeldt de kop dat de regels deze computer beschrijven.

## Herstel het vanuit de regel

- **Installeren…** haalt de tool op, **Inschakelen** zet een functie aan die uitstaat, **Hoe te installeren** legt de stappen uit waar Editora het niet zelf kan, en **Instellingen…** opent de pagina waar je hem configureert.
- **Bijwerken…** verschijnt als een server die Editora op een geteste release installeert, ouder is dan die release.
- **Op nieuwere versies controleren** zoekt de nieuwste releases van de andere tools op, alleen als je erop klikt, en somt ze op onder **Updates beschikbaar**.
- **Rapport kopiëren** zet het hele rapport, met de versie van Editora, het besturingssysteem en Java, op het klembord voor een bugmelding.

Zie de [handleiding Doctor](/docs/doctor/#reading-the-report).
