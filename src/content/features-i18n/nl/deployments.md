---
title: "Deployments"
summary: "Houd het project hier en voer het uit op een SSH-host. Voor elke uitvoering kopieert Editora wat er veranderd is naar een map daar, en voert het programma vervolgens in die kopie uit of debugt het."
description: "Bewerk een project lokaal en voer het uit of debug het op een SSH-host: Editora kopieert voor elke uitvoering alleen wat er veranderd is naar een map daar."
alt: "Het venster Deployments met een staging-deployment: host, gebruiker, authenticatie, map op de host, Weglaten en opties"
source: "67107d548ac1"
---

---
---
Met een **deployment** bewerk je een project op deze machine en voer je de programma's ervan uit op een andere: een server met de database, een machine met een GPU of een machine met het juiste besturingssysteem. De broncode, taalservers, Git en Lokale geschiedenis blijven hier. Het is het omgekeerde van een [externe map](/features/remote-sftp/), waarbij het project zelf op de host staat.

- **Uitvoeren op.** In het venster Uitvoerconfiguraties kiest **Uitvoeren op** tussen **Deze machine** en een van de deployments van het project. Uitvoeren slaat dan de bewerkte bestanden van het project op, kopieert wat er veranderd is naar de map van de deployment en voert het programma daar uit, met de interpreters en tools van de host, en met uitvoer, invoer en Stoppen via dezelfde verbinding.
- **Java** wordt op de host gebouwd met de eigen Maven of Gradle daar. **Debuggen** start het programma daar en koppelt via de SSH-verbinding, zodat breakpoints en stappen werken op de lokale bestanden.
- **Alleen wat er veranderd is, wordt verstuurd**, als één gecomprimeerde stroom naar `tar` op de host. Mappen zoals `.git/`, `target/` en `node_modules/` blijven achter, net als bestanden die Git negeert (met de standaardopties), en **Weglaten** voegt je eigen patronen toe. **Uploaden bij opslaan** rolt na elke keer opslaan uit zonder iets uit te voeren.
- **Voorzichtig met de bestanden op de host.** Een deploy verwijdert alleen bestanden die hij zelf heeft verstuurd, vraagt het voordat hij een bestand vervangt dat op de host is gewijzigd, vraagt het voor een eerste deploy naar een map waarin al bestanden staan, en weigert `/`, systeemmappen en de thuismap.

**Uitvoeren ▸ Deployment** heeft **Nu uitrollen**, **Vergelijken met uitgerold** (het actieve bestand naast zijn kopie, in de diff-viewer), **Terminal openen in deployment** en **Deployments bewerken…**. Een deployment gebruikt dezelfde SSH-logins en hostsleutels als een externe map, en dezelfde [toestemming om opdrachten uit te voeren](/docs/remote/#allowing-a-host-to-run-commands) op de host. Er wordt niets op de host geïnstalleerd, en wachtwoorden worden nooit opgeslagen.

Zie de [handleiding Deployments](/docs/deployments/#setting-one-up).
