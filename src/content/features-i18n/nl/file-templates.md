---
title: "Bestandssjablonen"
summary: "Nieuw bestand uit sjabloon: opzetten van één of meer bestanden die de auteur, datum, bestandsnaam en package voor je invullen, met 37 meegeleverde sjablonen en ruimte voor je eigen."
description: "Nieuw bestand uit sjabloon: 37 meegeleverde sjablonen voor één of meer bestanden die om hun variabelen vragen, plus je eigen sjablonen."
alt: "De kiezer Nieuw bestand uit sjabloon met sjablonen voor Java, HTML, Markdown, Python en shell"
source: "0c04bb1b1332"
---

Begin een bestand vanuit een sjabloon in plaats van een lege pagina of een kopie van het vorige. **Sjabloon: Nieuw bestand uit sjabloon…**, `C-c C-n` in het Emacs-sneltoetsenschema of de werkbalkknop, vraagt alleen naar wat het niet zelf kan invullen, en elk veld begint ingevuld, dus alleen **Aanmaken** levert al een werkend bestand op.

## Wat er meegeleverd wordt

Editora levert 37 sjablonen mee:

- **Code**: een Java-klasse, een JUnit 5-test, Python-, Node.js-, shell- en Zsh-scripts, een HTML-pagina en een Maven-`pom.xml`.
- **XML**: een schema, een XSLT-stylesheet, en een XML-bestand dat aan een schema gekoppeld is, zodat het vanaf het begin gevalideerd wordt.
- **Bestanden die Editora als voorbeeld toont of uitvoert**: Markdown, Typst, Mermaid, Markwhen en HTTP-verzoeken met omgevingsbestanden.
- **Schrijven**: een README, een changelog, een beslisdocument, een blogpost en vergadernotities.
- **Projectbestanden**: MIT- en Apache 2.0-licenties, `.gitignore`, `.editorconfig`, GitHub-sjablonen voor issues en PR's, en een Java-Dockerfile.
- **Hele projecten**: sjablonen met meerdere bestanden starten een project; zie [Een project starten](/features/starting-a-project/).

## Hoe het wordt ingevuld

- **Variabelen** zoals de auteur, de datum, de bestandsnaam en de package worden voor je ingevuld, en de cursor komt terecht waar het sjabloon dat aangeeft.
- **Niets overschreven**: voordat het schrijft, somt een sjabloon de bestanden op die al bestaan.
- **Past bij het project**: bestanden volgen de `.editorconfig` ervan, en een script dat begint met `#!` wordt uitvoerbaar gemaakt.

## Je eigen sjablonen

Voeg sjablonen toe onder `~/.editora/templates/`, of gebruik **Sjabloon: Gebruikerssjablonen bewerken…** om een meegeleverd sjabloon te kopiëren en aan te passen.

Zie de [handleiding Bestandssjablonen](/docs/snippets-templates/#file-templates).
