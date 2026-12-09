---
title: "TODO-markering"
summary: "Instelbare regex-patronen (TODO, FIXME en je eigen) worden gemarkeerd in de editor en verzameld in een toolvenster TODO, met streepjes op de schuifbalk en de minimap."
description: "TODO, FIXME en je eigen regex-patronen worden gemarkeerd in de editor, opgesomd in een venster TODO en aangegeven op de schuifbalk en de minimap."
alt: "TODO-opmerkingen gemarkeerd in een Java-bestand, met het venster TODO dat 1.309 treffers in 163 bestanden telt"
source: "167ddd4b700a"
---

---
---
Elke TODO, FIXME en elk eigen patroon valt op waar het geschreven staat en wordt in één lijst verzameld, zodat de notities die je in code achterlaat weer worden opgepakt.

## Zie ze

- **Inline gemarkeerd**, elk patroon in zijn eigen kleur.
- **Streepjes** op de schuifbalk en de rand van de minimap laten zien waar ze staan; klik op een streepje om erheen te springen.
- **Het venster TODO** opent met `M-g o` in het Emacs-sneltoetsenschema, of **Toolvenster: TODO** in het palet, en toont elke treffer in het project, gegroepeerd per bestand.
- **Volgende en vorige** treffer in het bestand met `M-g ]` en `M-g [` in het Emacs-sneltoetsenschema, of **TODO: Volgende overeenkomst** in het palet.

## Orden ze

- **Tags en prioriteiten**: schrijf `TODO [auth] (high) fix token refresh`, en het venster TODO groepeert treffers op bestand, prioriteit, tag of sleutelwoord.
- **Bewerk vanuit de lijst**: klik met rechts op een treffer om hem als afgehandeld te markeren, de prioriteit in te stellen of de tekst te wijzigen, en de bron verandert mee.

## Kies de patronen

**Instellingen → TODO → TODO-markering** stelt voor elk patroon de naam, regex, kleur en hoofdlettergevoeligheid in. Er worden er zes met Editora meegeleverd: TODO, FIXME, HACK, NOTE, XXX en DONE. De regex van een nieuw patroon wordt ingevuld op basis van de naam.

**Standaard aan.** Zet het uit in **Instellingen → TODO → TODO-markering** (**TODO/FIXME-patronen markeren**). Zie de [handleiding TODO-markering](/docs/todo/).
