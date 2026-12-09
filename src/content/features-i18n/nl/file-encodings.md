---
title: "Bestandscoderingen"
summary: "Open een bestand opnieuw in de codering waarin het echt staat, of sla het op in een andere: Shift_JIS, GBK, windows-1251 en elke andere codering die de JDK kent. De keuze wordt per bestand onthouden."
description: "Open een bestand opnieuw in de codering waarin het echt staat, of sla het op in een andere, van Shift_JIS tot windows-1251. De keuze wordt per bestand onthouden."
alt: "Een Shift_JIS-tekstbestand geopend als ISO-8859-1, met de codering in de waarschuwingskleur in de statusbalk en Heropenen met codering gefilterd op Shift_JIS"
source: "a393e3a79d54"
---

---
---
Open een bestand in de codering waarin het echt geschreven is, of sla het op in de codering die een andere tool verwacht, zonder dat er onderweg een byte verloren gaat. Editora leest UTF-8, tenzij een byte-order mark of [`.editorconfig`](/features/editorconfig/) iets anders zegt, en een bestand dat geen geldige UTF-8 is, opent nog steeds met elke byte behouden, met de codering in de waarschuwingskleur in de statusbalk omdat het een gok is.

Klik op de codering in de statusbalk, of gebruik het palet:

- **Buffer: Heropenen met codering…** leest het bestand opnieuw in de codering die je kiest. Zijn de bytes daarin niet geldig, dan verandert er niets en noemt de statusbalk de eerste plek waar het misging.
- **Buffer: Opslaan met codering…** schrijft het bestand vanaf de volgende keer opslaan in een andere codering. Tekst die die codering niet kan bevatten, wordt geweigerd, met het teken en de regel erbij, in plaats van als vraagtekens weggeschreven.
- **Elke codering die de runtime kent**: de gangbare komen eerst, gegroepeerd per schrift, van Shift_JIS en GBK tot windows-1251, en de lijst is op elk systeem hetzelfde.
- **Per bestand onthouden**: de keuze blijft gelden na een herstart en een hernoeming, en werkt op een [externe host](/features/remote-sftp/), waar `.editorconfig` niet wordt gelezen.
- **Veilig**: niet-opgeslagen wijzigingen worden bevestigd voor een heropening, en Lokale geschiedenis bewaart een kopie.

Zie de [handleiding Bestandscoderingen](/docs/workspace/#file-encodings).
