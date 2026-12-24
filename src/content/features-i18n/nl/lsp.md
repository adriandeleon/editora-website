---
title: "Taalservers (LSP)"
summary: "Ga naar definitie, codeacties, hernoemen, inline suggesties, inlay hints, een kleurkiezer, hiërarchie, diagnostiek en aanvullingen via 29 taalservers (Java, Astro, TypeScript, Python, Go, Rust, C/C++ en meer), automatisch gedetecteerd, nooit meegeleverd."
description: "Definities, verwijzingen, hernoemen, codeacties, hover, inlay hints en diagnostiek van 29 taalservers die Editora op je PATH vindt of installeert."
alt: "Snelle oplossingen voor een onopgeloste ArrayList in een Java-bestand, boven het venster Problemen met twee fouten"
source: "8cd97907273a"
---

Een taalserver is de eigen analyse-engine van een taal, de engine die de community van die taal onderhoudt. Editora werkt met 29 ervan, dus definities, oplossingen, refactorings en fouten komen van dezelfde tools die je op de opdrachtregel zou draaien, in elke taal die je gebruikt.

## Code lezen

- **Ga naar definitie** (`M-.` in het Emacs-sneltoetsenschema, of Ctrl-klik, Cmd-klik op macOS) springt naar de definitie van een symbool, ook vanuit een geopend tabblad met JDK- of bibliotheekbroncode.
- **Verwijzingen zoeken** (`M-S-/`) toont elk gebruik in het toolvenster **Verwijzingen**, elke regel met syntaxiskleuring.
- **Ga naar implementatie, typedefinitie en declaratie** verschijnen overal waar de server ze ondersteunt.
- **Aanroep- en typehiërarchie** opent als boom in het toolvenster **Hiërarchie**, waarbij elk niveau wordt opgehaald wanneer je het uitklapt.
- **Ga naar symbool in werkruimte** (`M-g s`) doorzoekt elk symbool in het project en springt ernaartoe.
- **Hover-documentatie** (`C-c h`), **signatuurhulp** terwijl je `(` of `,` typt, markering van voorkomens en inlay hints verklaren de code voor je neus. Beweeg boven een inlay hint voor meer, of dubbelklik op een hint die de server als code aanbiedt om hem in te voegen.
- **Bibliotheekbroncode** opent met de echte broncode als een Maven-repository die heeft, of gedecompileerd, met **Bronnen downloaden** in het tabblad.

## Code wijzigen

- **Codeacties en snelle oplossingen** (`C-c l a`, of `Ctrl+.` in de andere sneltoetsenschema's, `Cmd+.` op macOS) openen bij de cursor met de voorkeursoplossing van de server bovenaan.
- **Imports ordenen, extraheren en inline maken** komen uit hetzelfde menu. Voor Python voegt Editora oplossingen toe die Pyright mist: een ontbrekende naam importeren, een ongebruikte import verwijderen, negeren op deze regel.
- **Symbool hernoemen** (`C-c l r`, `F2` in de meeste andere sneltoetsenschema's) hernoemt in de hele werkruimte en toont eerst elk betrokken bestand, zodat je er een kunt uitvinken.
- **Document opmaken** maakt het bestand opnieuw op via de server en behoudt de eigen inspringing van het bestand. Python-bestanden gebruiken Ruff of Black, ook als taalservers uit staan.
- **Codegeneratie voor Java** vult toString, equals en hashCode, constructors, getters en setters, delegates en overrides in, elk via een keuzelijst met selectievakjes.
- **Java-refactorings** die een antwoord nodig hebben, vragen erom: Move, Extract Interface en Change Signature.
- **Geplakte Java-code importeert zichzelf**, en een `;` die midden in een expressie wordt getypt, gaat naar het einde van het statement.
- **Inline suggesties** van een server die ghost text aanbiedt, zoals de Copilot-taalserver: Tab accepteert, Escape negeert.
- **Gekoppelde tags hernoemen samen** op basis van het antwoord van de server in HTML, XML, Astro, JSX en TSX, en een **kleurkiezer** op CSS-kleurstalen schrijft de kleur in elke vorm die de server aanbiedt.

## Problemen zien

- **Inline diagnostiek** onderstreept fouten, vervaagt ongebruikte code en streept verouderde aanroepen door, met markeringen op de schuifbalk en de minimap.
- **Het toolvenster Problemen** toont de regelcode van elk probleem, zoals `[SC2086]`, en opent de documentatie van die regel. **LSP: Project bouwen (alle problemen vernieuwen)** controleert het hele project.
- **Code lenses** tonen het aantal verwijzingen en implementaties na een declaratie; klik erop om te openen wat er geteld wordt.
- **Projecttools doen mee**: de eigen ESLint, Prettier of Biome van een vertrouwd JavaScript- of TypeScript-project controleert en formatteert de bestanden ervan, en shellscripts krijgen ShellCheck en shfmt.

## Servers

Editora ondersteunt servers voor Java, Astro, TypeScript en JavaScript, Python, Go, Rust, C en C++, C#, Ruby, PHP, Kotlin, Groovy, Clojure, Scala, HTML, CSS, XML, YAML, JSON, Bash, Lua, SQL, Terraform, TOML, Dockerfile, Typst, PowerShell, Elixir en Dart.

- **Gevonden, nooit meegeleverd**: Editora gebruikt de server op je PATH, en de kaart van elke server in **Instellingen → LSP** laat zien of het programma gevonden is.
- **Installeren met één klik**: een knop **Installeren…** per server, een banner wanneer de server voor een bestand ontbreekt, of **Installeren: Taalserver…** haalt hem op, en hij start zonder herstart.
- **Python** gebruikt Pyright met de eigen interpreter van het project, getoond in de statusbalk en gewijzigd met **Python: Interpreter selecteren**.
- **Externe mappen** draaien de server op de host, gevonden op de PATH van de host of per host ingesteld.
- **Per project**: een [project](/features/projects/) kan vastleggen welke server het gebruikt en of die draait.
- **Veilig in een map die je niet vertrouwt**: een server die de build van het project zou uitvoeren, wacht tot je **Map vertrouwen** kiest.
- **Eén server voor meerdere roots**: Pyright, gopls, rust-analyzer en yaml-language-server bedienen een tweede root van het venster, zoals een subproject met een eigen `.venv`, zonder opnieuw te starten.
- **Zorgt voor zichzelf**: een gecrashte server start opnieuw, en een inactieve server sluit af een paar minuten nadat zijn laatste bestand is gesloten.

**Standaard aan.** Zet het uit in **Instellingen → LSP**; elke server start zodra hij is geïnstalleerd. Zie de [handleiding Taalservers](/docs/lsp/#servers-are-auto-detected-never-bundled).
