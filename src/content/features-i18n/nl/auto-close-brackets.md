---
title: "Automatisch sluiten en haakjes matchen"
summary: "Typ je <code>([{</code> of aanhalingstekens, dan verschijnt het sluitteken; typ eroverheen om het over te slaan, omsluit een selectie, en Backspace wist een leeg paar. Het haakje naast de cursor wordt samen met zijn tegenhanger gemarkeerd."
description: "Haakjes en aanhalingstekens sluiten terwijl je typt, je typt over het sluitteken heen, ze omsluiten een selectie en verdwijnen als paar. Het haakje bij de cursor toont zijn tegenhanger."
alt: "Een Python-script waarvan de laatste regel automatisch gesloten haakjes en aanhalingstekens rond de cursor heeft"
source: "db57c8bfcc00"
---

Haakjes en aanhalingstekens regelen zichzelf: het sluitteken verschijnt zodra je het openingsteken typt, en je houdt nooit een verdwaald of ontbrekend exemplaar over.

- **Sluit terwijl je typt.** Typ je `(`, `[`, `{`, `"`, `'` of `` ` ``, dan wordt het sluitteken toegevoegd en blijft de cursor ertussen staan.
- **Typt over het sluitteken heen** als dat naast de cursor staat, dus het zelf typen kan geen kwaad.
- **Omsluit een selectie** als je een openingsteken typt terwijl er tekst geselecteerd is.
- **Verwijdert als paar.** Backspace in een leeg paar verwijdert beide helften.
- **Loopt niet in de weg.** Een haakje krijgt alleen een partner waar een sluitteken kan staan, dus `(` getypt vóór `foo` geeft `(foo`, en de apostrof in `don't` blijft met rust.
- **Kent Python-strings.** Een aanhalingsteken na een prefix zoals `f` of `rb` krijgt een partner, en het derde aanhalingsteken van `"""` voegt de sluitende drievoudige aanhalingstekens toe.
- **Toont de tegenhanger.** Staat de cursor naast een haakje, dan worden het haakje en zijn partner gemarkeerd.

Zie de [handleiding over haakjes en aanhalingstekens](/docs/editing/#brackets-and-quotes).
