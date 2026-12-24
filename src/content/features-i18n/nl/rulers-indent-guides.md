---
title: "Linialen en inspringlijnen"
summary: "Linialen op willekeurige kolommen, met een eigen set per taal, en vage lijnen op elk inspringniveau, doorlopend over lege regels."
description: "Kolomlinialen, globaal of per taal ingesteld, en inspringlijnen op elk niveau die over lege regels doorlopen en in elk lettertype uitgelijnd blijven."
alt: "Een Rust-bestand met linialen op kolom 60 en 80 en inspringlijnen langs elk geneste blok"
source: "b69830c7c5cb"
---

Zie in één oogopslag je limiet voor regellengte en bij welk blok een regel hoort, in elk bestand, lettertype of elke tabgrootte.

## Linialen

- **Willekeurige kolommen.** Standaard één liniaal op kolom 80, of zoveel als je wilt, zoals `80, 120`, ingesteld in **Instellingen → Editor → Weergave** of met **Editor: Linialen instellen…**.
- **Per taal.** Geef een bestandstype eigen kolommen, zoals `java: 100; python: 79, 88`, met **Editor: Linialen voor deze taal instellen…**. Een taal zonder kolommen toont geen linialen.
- **Vanuit het project.** Een [`.editorconfig`](/features/editorconfig/) `max_line_length` vervangt de eerste liniaal, en `off` verbergt ze allemaal.

## Inspringlijnen

- **Een lijn op elk niveau** van inspringing, zodat geneste blokken makkelijk te volgen zijn. De lijnen lopen door over lege regels binnen een blok, volgen de kleuren van het thema en slaan samengevouwen regels over.
- **Altijd op hun kolom**, gemeten aan de opgemaakte tekst, zodat ze uitgelijnd blijven bij tabs van elke breedte, in een proportioneel lettertype en wanneer de regelnummers breder worden.
- **Goedkoop bij elke grootte.** Wat ze kosten hangt af van de regels op het scherm, niet van de lengte van het bestand.

Beide verdwijnen in de [zenmodus](/features/zen-mode/) en de [eenvoudige UI-modus](/features/simple-ui-mode/), en blijven in de [expertmodus](/features/expert-mode/). Toon of verberg ze met **Beeld: Linialen in-/uitschakelen** en **Beeld: Inspringlijnen in-/uitschakelen**.

**Standaard aan.** Zet ze uit in **Instellingen → Editor → Weergave**. Zie de [handleiding Linialen en inspringlijnen](/docs/configuration/#rulers-and-indent-guides).
