---
title: "HTTP-client"
summary: "Voer <code>.http</code>- / <code>.rest</code>-verzoeken uit met een ▶ in de marge of een toets, met omgevingen, variabelen, gekoppelde verzoeken en een antwoordweergave die precies toont wat er verstuurd is. Gebouwd op de HTTP-client van de JDK."
description: "Voer .http- en .rest-verzoeken uit vanuit de editor of met editora http op de opdrachtregel, met omgevingen, variabelen, koppeling en tests."
alt: "Een .http-bestand met twee verzoeken en een testscript, naast het JSON-antwoord van een 200 OK"
source: "a5d70c7cdf38"
---

---
---
Probeer een API uit zonder de editor te verlaten. Schrijf verzoeken in een `.http`- of `.rest`-bestand, verstuur er een met de groene ▶ ernaast, en lees het antwoord naast het verzoek dat het opleverde. Verder niets te installeren.

**HTTP: Verzoek bij cursor uitvoeren** is `C-c C-c` in het Emacs-sneltoetsenschema en `Ctrl+Alt+R` in de andere sneltoetsenschema's (zie de [sneltoetsen](/keybindings/) voor macOS). **HTTP: Alle verzoeken in bestand uitvoeren** is `C-c C-r` in het Emacs-sneltoetsenschema.

## Verzoeken schrijven

- **Het HTTP-verzoekformaat van JetBrains**, met verzoeken gescheiden door `###`, en ook een deel van de syntaxis van VS Code REST Client.
- **Variabelen en omgevingen**: `{{name}}` komt uit het bestand, uit een `http-client.env.json`-omgeving gekozen in het Env-label, uit een `.env`-bestand of uit een dynamische waarde zoals `{{$uuid}}`.
- **Koppelen**: een verzoek leest een waarde uit een eerder antwoord, zodat een aanmelding het token doorgeeft aan de volgende aanroep.
- **Bodies en authenticatie**: multipart- en bestandsbodies, en verkorte notatie voor Basic en Digest.
- **Hulp terwijl je typt**: `{{` biedt de variabelen aan die beschikbaar zijn, en een onbekende variabele wordt onderstreept, met een oplossing die overschakelt naar een omgeving die hem definieert.

## Het antwoord testen

- **`# @assert`-regels** controleren de status, een header of een JSON-waarde zonder enige code.
- **JavaScript-antwoordhandlers** voeren `client.test(…)`-scripts in JetBrains-stijl uit op je eigen Node.js.
- **Pre-request-scripts** ondertekenen een verzoek of stellen de variabelen ervan in voordat het verstuurd wordt.
- **Vertrouwde mappen**: scripts draaien, en verzoeken lezen je omgeving, alleen in mappen die je vertrouwt, of nadat je ermee instemt.

## Het antwoord lezen

- **Naast het verzoek**: het antwoord opent als voorbeeld van het `.http`-bestand, met de status, tijd en grootte in de kop.
- **Tabbladen** bevatten de body, netjes opgemaakt en gemarkeerd, de headers, de testresultaten, het verzoek precies zoals het verstuurd is, en waarschuwingen.
- **Resultaten op elke verzoekregel**, zoals `200 OK · 83 ms · ✗ 1 of 3 tests`, en een duidelijke melding als er geen antwoord kwam.
- **Geschiedenis**: de laatste 10 antwoorden van elk bestand worden bewaard, met headers met inloggegevens gemaskeerd.
- **cURL**: **HTTP: Verzoek kopiëren als cURL** geeft een commando dat veilig te plakken is, en **HTTP: cURL importeren van klembord** neemt een kopie uit een browser over.

## Uitvoeren vanaf de opdrachtregel

`editora http` (`editora-cli http` op Windows) voert elk verzoek van een bestand op volgorde uit, met dezelfde koppeling, controles en handlers, voor CI en scripts. Het accepteert een omgeving en variabelen, schrijft met `--report` een JUnit XML-rapport, en sluit af met 1 als een verzoek of test mislukt. `editora http --help` somt elke optie op.

**Standaard aan.** Zet het uit in **Instellingen → Web**. Zie de [handleiding HTTP-client](/docs/http-client/#writing-requests).
