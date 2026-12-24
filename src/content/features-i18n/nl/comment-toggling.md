---
title: "Commentaar in-/uitschakelen"
summary: "Eén toets zet de regel of selectie in of uit commentaar, in de eigen syntaxis van de taal: <code>//</code>, <code>#</code>, <code>&lt;!-- --&gt;</code>, <code>--</code> en de rest."
description: "Eén toets zet de regel of selectie in of uit commentaar in de eigen syntaxis van de taal, behoudt de inspringing en laat een shebangregel altijd met rust."
alt: "Een Java-methode als één blokcommentaar uitgeschakeld, met de regels gemarkeerd"
source: "ff4ceaa7b5da"
---

Zet een regel of blok met één toets in commentaar, in welke taal je ook werkt, en druk er nog eens op om de code terug te halen.

- **Eén toets** voor elke taal: **Bewerken: Commentaar in-/uitschakelen** is `M-;` in het Emacs-sneltoetsenschema en `Ctrl+/` in de andere sneltoetsenschema's (`Cmd+/` op macOS).
- **De juiste syntaxis**: `//` en `/* */` in Java en C-achtige talen, `#` in Python, shell en YAML, `<!-- -->` in HTML, XML en Markdown, `--` in SQL, enzovoort.
- **Regels of blokken.** Eén regel krijgt regelcommentaar en een selectie over meerdere regels blokcommentaar, of welke vorm de taal ook heeft.
- **Nette markeringen.** De inspringing blijft behouden, en de commentaartekens van meerdere regels staan in één kolom.
- **Scripts blijven uitvoerbaar.** Een `#!`-shebangregel wordt nooit in commentaar gezet, en een here-document in shell blijft met rust, tenzij je de regel selecteert die het opent.
- **Volgt het bestand.** In een INI-bestand zoals `setup.cfg` is het commentaarteken het teken dat het bestand zelf gebruikt.

Zie de [handleiding Commentaar](/docs/editing/#comments).
