---
title: "Spellingcontrole"
summary: "Rode golflijnen in lopende tekst, commentaar en strings, nooit in je identifiers, met suggesties onder de rechtermuisknop. Engels, Spaans en Frans."
description: "Spellingcontrole voor lopende tekst, commentaar en strings in het Engels, Spaans en Frans, met suggesties, een persoonlijk woordenboek en een technisch woordenboek."
alt: "Een Markdown-alinea met vier verkeerd gespelde woorden rood onderstreept"
source: "569b37f9d45f"
---

Typfouten krijgen een rode golflijn overal waar mensen de tekst zullen lezen, en de identifiers in je code blijven met rust, dus de onderstrepingen die overblijven zijn het verbeteren waard.

## Wat wordt gecontroleerd

- **Lopende tekst** in platte tekst, Markdown, HTML en Typst wordt volledig gecontroleerd, behalve code, linkdoelen en opmaak.
- **Broncode**: alleen commentaar en stringliterals worden gecontroleerd.
- **Data- en configuratieformaten** zoals JSON, YAML en TOML staan standaard uit. Vink elk bestandstype aan of uit in **Instellingen → Spellingcontrole → Bestandstypen**.

## Een woord verbeteren

- **Klik met rechts** op een gemarkeerd woord voor suggesties, **Aan woordenboek toevoegen** of **Negeren**.
- **Werk vanaf het toetsenbord** met **Spellingcontrole: Volgende spelfout** en **Spellingcontrole: Woord bij cursor corrigeren…** (`M-S-4` in het Emacs-sneltoetsenschema). De opdrachten voor toevoegen en negeren staan ook in het palet.

## Woordenboeken

- **Engels** (VS en VK), **Spaans** en **Frans** worden met de app meegeleverd, zonder native bibliotheek om te installeren. Kies er een per bestand met **Spellingcontrole: Taal instellen…**, of stel de standaard in bij **Instellingen → Spellingcontrole**.
- **Jouw woorden** staan in `dictionary.txt` en blijven bewaard tussen sessies.
- **Een technisch woordenboek** van meer dan 2.000 termen, zoals `async`, `kubernetes` en `worktree`, voorkomt dat programmeerwoorden worden gemarkeerd, inclusief meervouden en bezitsvormen.

**Standaard aan.** Zet het uit in **Instellingen → Spellingcontrole**. Zie de [handleiding Spellingcontrole](/docs/languages/#spell-checking).
