---
title: "Serverlogviewer"
summary: "Open een logbestand, een <code>.gz</code>-log of een live stream van Docker, Kubernetes, journald of SSH voor kleuren per ernstniveau, Volgen, filters op niveau, patroon en tijd, een samenvatting en logs die op tijd worden samengevoegd."
description: "Een logmodus met kleuren per ernstniveau, Volgen, filters op niveau, patroon en tijd, samenvattingen, samengevoegde logs en live streams van Docker, Kubernetes of SSH."
alt: "Een .log-bestand in weergavemodus met gekleurde niveaus, een filterveld en de stacktrace van een fout gemarkeerd"
source: "7fa64aafbb58"
---

---
---
Editora leest serverlogs als records, niet als regels: elk niveau in zijn eigen kleur, nieuwe regels die binnenstromen zodra ze worden geschreven, en filters die een lang log terugbrengen tot het deel dat ertoe doet. `.log`-bestanden openen zo, en ook geroteerde logs, `catalina.out`, `syslog` en bestanden waarvan de inhoud op een log lijkt.

## Lezen

- **Kleuren per ernstniveau** markeren FATAL, ERROR, WARN, INFO, DEBUG en TRACE in de tekst en in een balk langs de linkerrand, voor de gangbare Java-, syslog-, webserver-, .NET- en JSON-formaten.
- **Waarschuwingen en fouten op de schuifbalk**, in oranje en rood; beweeg erboven om er een te lezen, klik om erheen te gaan.
- **Gecomprimeerde logs** zoals `app.log.2.gz` openen direct.

## Live volgen

- **Volgen** streamt nieuwe regels terwijl het bestand groeit, zoals `tail -f`, en gaat door wanneer het log wordt geroteerd. Schakel het in en uit met `C-c C-l t` in het Emacs-sneltoetsenschema, `Ctrl+Alt+Shift+L` in de andere (`Cmd+Option+Shift+L` op macOS).
- **Zeer grote logs** openen aan het einde, zodat de nieuwste regels er meteen staan.
- **Log: Logstream openen…** volgt `docker logs -f`, `kubectl logs -f`, `journalctl -f`, een bestand via SSH of een willekeurige opdracht, met dezelfde filters.

## Inperken

- **Niveau- en patroonfilters** houden alleen over wat je wilt, terwijl je typt. `C-c C-l f` in het Emacs-sneltoetsenschema zet de focus erop, `Ctrl+Alt+Shift+F` in de andere (`Cmd+Option+Shift+F` op macOS).
- **Verbergen** laat records weg die je nooit wilt zien, zoals health checks.
- **Hele records**: een gevonden regel neemt zijn stacktrace mee, regels houden hun echte nummers en de balk telt wat er zichtbaar is.
- **Tijden**: **Log: Ga naar tijdstip…** springt naar een moment, en **Log: Filteren op tijd…** houdt de records tussen twee tijdstippen over.
- **Onthouden filters**: een log opent met de filters die je erop hebt laten staan.

## Er wijs uit worden

- **Log: Samenvatten** rapporteert de niveaus, records in de tijd, de meest voorkomende berichten en de langste stiltes.
- **Log: Logs samenvoegen…** opent meerdere logs als één, in de volgorde waarin hun records zijn geschreven.

Logs openen in de weergavemodus, alleen-lezen met een banner **Bewerken inschakelen**, en Volgen blijft streamen.

**Standaard aan.** Zet het uit in **Instellingen → Editor → Logs**. Zie de [handleiding Serverlogviewer](/docs/log-viewer/).
