---
title: "Fragmenten"
summary: "Typ een kort voorvoegsel, druk op <kbd>Tab</kbd> en vul de open plekken in. Sjablonen in de stijl van VS Code en TextMate, meegeleverd voor 35 talen."
description: "Fragmenten in de stijl van VS Code en TextMate met tabstops, spiegels, keuzes en variabelen, meegeleverd voor 35 talen, plus je eigen in Instellingen."
alt: "De kiezer Fragment invoegen met Java-fragmenten zoals main, class, record, enum en method"
source: "8bbeb2e57d01"
---

Standaardcode kost een paar toetsaanslagen: typ een korte trigger zoals `fori` of `main`, druk op **Tab**, en vul de open plekken in die het fragment voor je laat.

## Een fragment gebruiken

- **Vouw** een trigger uit met **Tab**, of kies er een op naam via **Fragment: Invoegen…** (`C-c i` in het Emacs-sneltoetsenschema, `Ctrl+J` in het IntelliJ-sneltoetsenschema, `Cmd+J` op macOS).
- **Vul de velden in.** Plaatshouders zijn geselecteerd zodat je eroverheen kunt typen, **Tab** en **Shift+Tab** gaan van veld naar veld, en herhaalde velden worden samen bijgewerkt.
- **Kies uit een lijst** waar een veld keuzes biedt, en kom op de laatste cursorpositie uit als je klaar bent.
- **Weet waar je bent.** Velden zijn omlijnd, en de statusbalk toont "Fragment 2/3".

## Alleen uitgevouwen waar je het bedoelt

- **Niet in commentaar of strings**, en niet op een membernaam na een `.`, dus daar springt Tab in of vult aan zoals gewoonlijk.
- **Niet midden in een zin in lopende tekst.** In Markdown en platte tekst wordt een trigger die op een woord lijkt alleen uitgevouwen als hij alleen op zijn regel staat; de aanvullingspopup biedt hem nog wel aan.
- **Vóór andere suggesties.** Een volledig getypte trigger wint van een woordenboek- of AI-inlinesuggestie, en staat bovenaan de aanvullingslijst van de taalserver.

## Wat er wordt meegeleverd

Er worden fragmenten meegeleverd voor 35 talen, plus een set voor elk bestand. Ze gebruiken de idiomen van elke taal: shellfragmenten schrijven `[ ]`-tests onder `sh` of `dash` en `[[ ]]` onder bash, en de Java-set dekt declaraties die naar het bestand zijn genoemd, loggers, streams, text blocks en JUnit 5-tests.

## Je eigen fragmenten

- **Voeg fragmenten toe of wijzig ze** voor elke taal in **Instellingen → Fragmenten**, of in `~/.editora/snippets/<language>.json`. Jouw fragment vervangt een meegeleverd fragment met dezelfde trigger.
- **Schakel een meegeleverd fragment uit** dat je nooit wilt.

Zie de [handleiding Fragmenten](/docs/snippets-templates/#snippets).
