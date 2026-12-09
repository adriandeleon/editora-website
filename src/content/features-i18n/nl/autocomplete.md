---
title: "Automatisch aanvullen"
summary: "Aanvulling terwijl je typt: een pop-up voor code (LSP + fragmenten) en inline ghosttekst voor lopende tekst. Oproepen met <kbd>C-M-i</kbd> / <kbd>M-/</kbd>."
description: "Een aanvullingspop-up die resultaten van de taalserver en fragmenten combineert voor code, en inline ghosttekst-suggesties voor lopende tekst."
alt: "Een vervangende illustratie van een editor, met vage regels code en het woord Autocomplete"
source: "7988251ce0fe"
---

Aanvulling bespaart toetsaanslagen en een uitstapje naar de documentatie: Editora stelt voor wat er volgt terwijl je typt, in code vanuit je taalserver en fragmenten, en in lopende tekst vanuit een woordenlijst.

- **Eén pop-up in code** combineert resultaten van de taalserver en fragmenten; Enter of Tab neemt over.
- **De hele lijst**: alles wat de server aanbiedt, wordt getoond, dus `os.` in Python laat alle leden van de module zien.
- **Documentatie naast de lijst** toont de signatuur en documentatie van het gemarkeerde item, en wordt breder om een lange signatuur te laten passen.
- **Fragmenten** starten een tabstop-sessie, zodat Tab door de in te vullen velden gaat.
- **Imports komen mee**: een Java-item overnemen voegt de import toe, en één keer ongedaan maken draait beide terug.
- **Een trage server laat het weten**: een regel zoals "Wachten op Pyright…" blijft staan tot het antwoord binnen is.
- **Ghosttekst in lopende tekst** maakt het woord dat je typt af in platte tekst en Markdown, als gedempt achtervoegsel; Tab neemt het over.

Aanvulling verschijnt terwijl je typt. Om er zelf om te vragen druk je op `C-M-i` of `M-/` in het Emacs-sneltoetsenschema, of op `Ctrl+Space` in de andere.

**Standaard aan.** Zet het uit in **Instellingen → Code-aanvulling**, waar woorden, fragmenten en Mermaid-sleutelwoorden elk een eigen schakelaar hebben. Zie de [handleiding Talen](/docs/languages/#autocomplete).
