---
title: "Volledige IDE"
summary: "De standaardindeling: menubalk, werkbalk, tabbladen, toolvensters, marge, minimap en statusbalk, met elke functie beschikbaar."
description: "De standaardindeling van Editora: menubalk, werkbalk, tabbladen, toolvensters, marge, minimap en statusbalk, met elke functie beschikbaar."
alt: "De volledige IDE: een Java-bestand met de projectboom rechts en eronder het venster Git-log, met v0.29.0 op master bovenaan de commitgraaf"
source: "ed9313d292e7"
---

De volledige IDE is de indeling waarmee Editora start. Niets is verborgen: de menubalk, werkbalk, tabbalk, breadcrumb, marge, minimap en statusbalk staan allemaal op het scherm, en toolvensters zoals Project, Git-log, TODO en Uitvoer zijn rond de editor vastgezet.

Sommige functies werken zodra je een map opent, en sommige wachten op hun tool of tot je de map vertrouwt:

- **Meteen beschikbaar:** [build-tools](/features/build-tools/), [voorbeelden](/features/previews/), [projecten](/features/projects/) en [Lokale geschiedenis](/features/local-file-history/).
- **Zodra hun tool geïnstalleerd is:** [Git](/features/git/) en [GitHub](/features/github/), die `git` en `gh` gebruiken, [taalservers](/features/lsp/) en [debuggen](/features/debugging/). Een bestand waarvan de server ontbreekt, biedt aan die te installeren, en servers die de build van een project zouden uitvoeren, wachten tot je de map vertrouwt.

Elk onderdeel van de interface kan apart getoond of verborgen worden vanuit het menu **Beeld** of **Instellingen → Interface**. Voor een wijziging van het hele venster gebruik je een van de andere drie manieren om de editor te gebruiken: [Zenmodus](/features/zen-mode/) en [Expertmodus](/features/expert-mode/) verbergen delen van de interface en laten elke functie draaien, en de [Eenvoudige UI-modus](/features/simple-ui-mode/) verbergt meer en schakelt ook de zwaardere functies uit.

Zie de [handleiding Vensteronderdelen](/docs/workspace-layout/#window-chrome).
