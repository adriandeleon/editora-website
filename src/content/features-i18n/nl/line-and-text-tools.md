---
title: "Regelopdrachten en teksttools"
summary: "Voeg hele regels in, verwijder, selecteer en laat ze inspringen bij elke cursor; sorteer, filter en ontdubbel regels; codeer, decodeer en escape de selectie; verhoog het getal bij elke cursor."
description: "Regelopdrachten die bij elke cursor werken, plus sorteren, filteren, hoofdletterconversie, Base64- en URL-codering en getallen ophogen."
alt: "Twaalf geselecteerde Map.entry-regels in een Java-bestand, met de kiezer Tekenreeksen bewerken gefilterd op sort"
source: "214fafb3a7d8"
---

De kleine bewerkingen die je de hele dag doet, als opdrachten die bij **elke cursor** werken en in één stap ongedaan te maken zijn.

## Regelopdrachten

- **Regel eronder invoegen** (`Ctrl+Enter`) opent een nieuwe, ingesprongen regel onder de huidige, waar de cursor ook op de regel staat; **Regel erboven invoegen** (`Ctrl+Shift+Enter`) opent er een erboven.
- **Regel verwijderen** (`Ctrl+Shift+K`, `Ctrl+Y` in het IntelliJ-sneltoetsenschema) verwijdert de regel, of elke regel die een selectie raakt, en behoudt de kolom van de cursor. Het klembord en de kill-ring blijven ongemoeid.
- **Regel selecteren** (`Ctrl+L`) selecteert de hele regel; druk nog eens om de volgende erbij te nemen.
- **Regels laten inspringen** / **Inspringing van regels verminderen** (`Ctrl+]` / `Ctrl+[`) verschuiven de regel met de inspringeenheid van het bestand, waar de cursor ook staat.
- **Regel dupliceren** en **Regel omhoog / omlaag verplaatsen** werken op de regel of het geselecteerde blok.

Een samengevouwen blok wordt geopend voordat een regelopdracht hem wijzigt, en een genummerde Markdown-lijst die hij wijzigt, wordt opnieuw op volgorde genummerd. De toetscombinaties hierboven zijn die van het VS Code-sneltoetsenschema (`Cmd` op macOS). Sublime Text gebruikt dezelfde, CUA deelt die voor Regel invoegen en Regel verwijderen, en IntelliJ koppelt eigen combinaties voor die twee. In het standaard-Emacs-sneltoetsenschema voer je deze regelopdrachten uit vanuit het palet; elke toetscombinatie staat op de pagina [sneltoetsen](/keybindings/).

## Tekenreeksen bewerken

**Bewerken: Tekenreeksbewerking…** (`C-c x` in het Emacs-sneltoetsenschema) is één filterbare kiezer voor al het volgende:

- **Hoofdletters**: camelCase, PascalCase, snake_case, SCREAMING_SNAKE_CASE, kebab-case, dot.case, hoofdletters omwisselen, en een rondgang door de stijlen.
- **Regels**: oplopend of aflopend sorteren in natuurlijke volgorde (getallen op waarde, hoofdletterongevoelig), hoofdlettergevoelig sorteren, sorteren met van elke regel één exemplaar, sorteren op lengte, omkeren, schudden, dubbele of lege regels verwijderen, witruimte aan het regeleinde weghalen, en de regels die overeenkomen met een reguliere expressie **behouden** of **verwijderen**. Ze werken op de geselecteerde regels, of op het hele bestand als er niets geselecteerd is.
- **De selectie coderen en decoderen**: Base64, URL-codering, JSON-string-escapes, HTML-entiteiten en `\uXXXX`-escapes. Met meerdere selecties wordt elke selectie omgezet, in één stap om ongedaan te maken; een decodering die een ervan niet kan lezen, wijzigt er geen enkele.
- **Getal verhogen / verlagen** wijzigt het getal bij elke cursor, of het volgende op die regel: negatieve getallen, voorloopnullen (`007` → `008`) en hexadecimale getallen (`0x0f` → `0x10`) behouden hun vorm. In het Emacs-sneltoetsenschema zijn dat `C-c =` en `C-c -`, en `C-u 10` verhoogt in stappen van tien.

Zie de [handleiding Tekenreeksen bewerken](/docs/editing/#string-manipulation).
