---
title: "Versleutelde bestanden"
summary: "Open, bewerk en sla met GnuPG versleutelde <code>.gpg</code>-, <code>.pgp</code>- en <code>.asc</code>-bestanden op als de tekst die erin staat, met je eigen <code>gpg</code> en sleutelbos. De platte tekst komt nooit op schijf."
description: "Bewerk met GnuPG versleutelde .gpg-, .pgp- en .asc-bestanden als platte tekst, met je eigen gpg en sleutelbos. De platte tekst komt nooit op schijf."
alt: "README.md versleutelen: de ontvangerkiezer met twee gekozen personen, een menu Formaat en een knop Versleutelen voor 2 mensen"
source: "98d217b4901c"
---

---
---
Open `notes.md.gpg` en je bewerkt een Markdown-bestand, met Markdown-markering en -voorbeeld. Opslaan versleutelt het opnieuw, voor dezelfde mensen en in hetzelfde formaat, voordat er iets op schijf komt; een opslag die niet versleuteld kan worden, schrijft niets en vertelt waarom. Editora gebruikt de `gpg` die je al hebt, met je sleutelbos, vertrouwensinstellingen, smartcards en wachtwoordzincache, en vraagt je nooit een sleutel te exporteren.

- **Bestand versleutelen…** schrijft het actieve bestand versleuteld naast het origineel (`notes.md` → `notes.md.gpg`, of `.asc` voor ASCII-armor), en Opslaan als met een naam op `.gpg` of `.asc` doet hetzelfde. Het platte origineel blijft staan tot je kiest voor **Origineel naar de prullenbak verplaatsen** of **Behouden**.
- De **ontvangerkiezer** bepaalt wie het bestand kan openen: openbare sleutels van mensen uit je sleutelbos, standaard inclusief je eigen, of een wachtwoordzin. Een sleutel die je niet hebt geverifieerd, toont zijn vingerafdruk, en een `.gpg-id`-bestand in een map, zoals de wachtwoordbeheerder `pass` dat schrijft, bepaalt de standaardontvangers.
- Het tabblad heeft een slotje, en de statusbalk vertelt voor wie het bestand versleuteld is. **Bestand vergrendelen** haalt de tekst uit het geheugen tot je hem weer ontsleutelt, en tabbladen die bij het opstarten worden hersteld, blijven vergrendeld tot je op Enter drukt, zodat het opstarten nooit om een reeks wachtwoordzinnen vraagt.
- **Selectie versleutelen…** en **Blok bij cursor ontsleutelen** verwerken een gepantserd bericht binnen verder platte tekst, en **Tekst met leesbare handtekening ondertekenen**, **Bestand ondertekenen (losse handtekening)** en **Handtekening verifiëren** ondertekenen en controleren tekst en bestanden.

Zolang een versleuteld bestand open is, houdt Editora de tekst ervan buiten crashherstel, Lokale geschiedenis, persoonlijke notities, Git-wijzigingsbalken en blame, het HTML-livevoorbeeld, agents en AI-acties, en taalservers, tenzij je dat toestaat. Exporteren, afdrukken en externe tools vragen het eerst. Bestanden in een [extern project](/features/remote-sftp/) worden ontsleuteld op je eigen computer, waar je sleutels staan.

Zie de [handleiding Versleutelde bestanden](/docs/encrypted-files/).
