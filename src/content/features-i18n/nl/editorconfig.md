---
title: "EditorConfig"
summary: "Respecteert de <code>.editorconfig</code> van een project: inspringstijl/-grootte, tabbreedte, regeleinden, tekenset, maximale regellengte, en bij opslaan witruimte bijsnijden / afsluitende nieuwe regel. Standaard aan."
description: "Editora volgt de .editorconfig van een project: inspringstijl en -grootte, tabbreedte, regeleinden, tekenset, maximale regellengte, bijsnijden en afsluitende nieuwe regel."
alt: "Een .editorconfig-bestand met secties voor alle bestanden, Java, XML, JSON en YAML"
source: "aa02d7709c80"
---

Editora leest de `.editorconfig` van een project, zodat je bestanden vanzelf de conventies van het project volgen. Bij het openen van een bestand zoekt het de dichtstbijzijnde configuratie op, omhoog door de mappenboom tot een bestand met `root = true`, waarbij de dichtstbijzijnde map wint.

Het respecteert de gangbare sleutels:

- **`indent_style`** / **`indent_size`** / **`tab_width`**: Tab en Enter volgen ze, net als nieuwe bestanden uit sjablonen.
- **`end_of_line`** en **`charset`** (utf-8, utf-8-bom, latin1, utf-16le/be), ongewijzigd bewaard bij lezen en opslaan. Een codering die je zelf voor een bestand kiest ([Heropenen of opslaan met codering](/features/file-encodings/)) gaat voor.
- **`max_line_length`**, dat de eerste [liniaal](/features/rulers-indent-guides/) instelt (`off` verbergt ze allemaal).
- Bij opslaan **`trim_trailing_whitespace`** en **`insert_final_newline`**.

Shellscripts houden LF-regeleinden en geen byte-order mark: `end_of_line = crlf` en `charset = utf-8-bom` worden er niet op toegepast, omdat bash zo'n script niet kan uitvoeren.

Zonder `.editorconfig` geldt nog steeds een algemene voorkeur voor **Inspringstijl** (Detecteren / Spaties / Tabs). **Beeld: EditorConfig-ondersteuning in-/uitschakelen** zet EditorConfig vanuit het palet aan of uit.

**Standaard aan.** Zet het uit in **Instellingen → Editor**. Zie de [handleiding EditorConfig](/docs/editorconfig/#supported-keys).
