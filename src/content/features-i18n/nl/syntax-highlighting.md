---
title: "Syntaxiskleuring"
summary: "TextMate-grammatica's voor tientallen talen, van Java, Python, Rust en Go tot Astro, SQL en Markdown, met kleuren voor haakjesparen en taaldetectie via een shebang."
description: "Nauwkeurige kleuring voor tientallen talen die typen nooit laat wachten, met de taal herkend uit een shebang of modeline, en kleuren voor haakjesparen."
alt: "Een Java-klasse in het thema Editora Light, met sleutelwoorden, types, strings en commentaar in hun eigen kleuren"
source: "b256002271b7"
---

Nauwkeurige kleuren maken code sneller leesbaar en fouten makkelijker te zien. Editora kleurt tientallen talen met TextMate-grammatica's, het formaat dat VS Code en Sublime Text gebruiken, en houdt de kleuring bij met elke toetsaanslag zonder je typen te vertragen.

## De juiste taal voor elk bestand

- **Tientallen talen**: Java, Python, Rust, Go, C en C++, C#, Kotlin, Ruby, PHP, TypeScript, Elixir, Dart, SQL, Markdown en nog veel meer, plus configuratieformaten zoals YAML, TOML, INI en Dockerfile.
- **Gemengde bestanden** kleuren elk deel in zijn eigen taal: de frontmatter, HTML en CSS van Astro gebruiken de officiële Astro-grammatica.
- **Een bestand zonder veelzeggende naam** haalt zijn taal uit een shebang zoals `#!/usr/bin/env bash` of een modeline van vim of Emacs.
- **De taalkiezer in de statusbalk** stelt de taal met de hand in, en de taalserver, Uitvoeren en het pictogram van het tabblad volgen.
- **Bekende bestandsnamen** openen zonder extensie in de juiste taal, zoals `.bashrc`, `.envrc`, `requirements.txt` en de `BUILD`-bestanden van Bazel.

## Correct en snel

- **Met toestand**: de grammaticatoestand gaat mee van regel tot regel, dus blokcommentaar, heredocs en strings over meerdere regels krijgen de juiste kleur.
- **Incrementeel**: een bewerking tokeniseert alleen opnieuw vanaf de gewijzigde regel, op de achtergrond, zodat een groot bestand vlot blijft.
- **Met thema**: tokenkleuren volgen het editorthema dat je kiest.

## Kleuren voor haakjesparen

Elk `()`, `[]` en `{}` krijgt een tint naar hoe diep het genest is, zodat "hoe diep zit ik?" leesbaar is zonder te tellen. De markering van het bijpassende haakje beantwoordt "waar sluit *dit* haakje?", en de twee gaan samen op hetzelfde teken. Haakjes binnen strings en commentaar worden overgeslagen, dus een losse `{` in een string verschuift niet de kleur van elk haakje eronder.

**Standaard aan.** Zet de kleuren voor haakjesparen uit in **Instellingen → Editor**. Zie de [handleiding Talen](/docs/languages/#syntax-highlighting).
