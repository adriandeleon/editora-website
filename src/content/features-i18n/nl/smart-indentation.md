---
title: "Slim inspringen"
summary: "<kbd>Enter</kbd> zet de volgende regel waar de taal die verwacht, afsluiters lijnen uit met hun openers, en Backspace wist een inspringing in één keer."
description: "Inspringing per taal bij Enter en bij het typen van een afsluiter, hangende inspringing volgens PEP 8 voor Python, en een Backspace die de inspringing in één keer wist."
alt: "Een Python-bestand waarin de nieuwe regel onder een for-statement automatisch wordt ingesprongen"
source: "f102d5a86747"
---

Je bent minder tijd kwijt aan het rechtzetten van witruimte: elke nieuwe regel begint op de juiste diepte voor de taal waarin je schrijft, en Backspace haalt een inspringing in één keer weg.

- **Enter behoudt de inspringing** van de huidige regel, en voegt een niveau toe na een blokopener zoals `{`, een `:` aan het einde in Python of YAML, `do` of `then` in shell, of een openingstag.
- **Paren worden een blok.** Enter tussen `{` en `}` zet de cursor op een ingesprongen regel, met de afsluiter eronder.
- **Afsluiters lijnen uit.** Het typen van `)`, `]`, `}` of een afsluitend sleutelwoord zoals `end`, `fi` of `done` zet de regel terug naar zijn opener.

## Per taal

- **Python** volgt PEP 8: `else`, `except` en `finally` lijnen uit met hun `if` of `try`, Enter na `return` of `pass` gaat een niveau terug, en een open haakje geeft een hangende inspringing. **Tab** geeft een regel de inspringing die Enter zou geven.
- **Shellscripts** springen in zoals shfmt ze opmaakt: de inhoud van `case` springt in, `fi`, `done` en `esac` lijnen uit, en het afsluitende woord van een here-document blijft aan de kantlijn zodat bash het nog vindt.
- **Accoladetalen** zoals Java, JavaScript en TypeScript laten de inhoud van een `case` inspringen, net als het ene statement onder een `if` zonder accolades, het volgende argument van een open aanroep en een `.`-aanroepketen. Enter binnen `/** … */` zet het voort met ` * `.

## Backspace en inspringstijl

- **Slimme Backspace** wist de hele inspringing van een regel in één keer, en springt op een lege, automatisch ingesprongen regel terug naar het einde van de regel erboven. In Python en YAML, waar inspringing syntaxis is, haalt hij één niveau tegelijk weg.
- **Tabs of spaties** worden uit het bestand gelezen. Een Python-bestand dat ze mengt op een manier die Python afwijst, toont "gemengde inspringing" in de statusbalk.

Zie de [handleiding Bewerken](/docs/editing/#auto-indent).
