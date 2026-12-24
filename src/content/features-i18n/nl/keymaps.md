---
title: "Sneltoetsen zoals jij wilt"
summary: "Kies <strong>Emacs</strong>, <strong>CUA</strong>, <strong>Sublime Text</strong>, <strong>VS Code</strong> of <strong>IntelliJ IDEA</strong>, voeg <strong>Vim-modus</strong> toe bovenop elk ervan, en koppel elke opdracht opnieuw in de sneltoetseneditor (toetscombinaties met meerdere toetsen zoals <kbd>C-x C-s</kbd> worden ondersteund)."
description: "Vijf complete sneltoetsenschema's (Emacs, CUA, Sublime Text, VS Code, IntelliJ IDEA), live te wisselen, Vim-modus bovenop elk ervan, en een sneltoetseneditor."
alt: "De kiezer Sneltoetsenschema: Selecteren met Emacs, CUA, Sublime Text, Visual Studio Code en IntelliJ IDEA"
source: "1ceae838cb2b"
---

Gebruik de toetsen die je handen kennen. Editora levert vijf complete sneltoetsenschema's mee, standaard Emacs, plus CUA, Sublime Text, VS Code en IntelliJ IDEA, en elk ervan bereikt elke opdracht.

## Kies een sneltoetsenschema

- **Live wisselen**: kies er een in **Instellingen → Sneltoetsenschema's** of met **Sneltoetsenschema: Selecteren…**, zonder herstart.
- **Niets blijft achter**: elk sneltoetsenschema koppelt dezelfde opdrachten, dus wisselen verandert de toetsen, niet wat je kunt doen.
- **Debuggertoetsen overal**: elk sneltoetsenschema koppelt de debugger. CUA en Sublime Text gebruiken de functietoetsen van VS Code, waarbij `F11` instapt terwijl een programma gepauzeerd is en anders naar volledig scherm schakelt.
- **Vertrouwde codecombinaties**: het VS Code-sneltoetsenschema houdt die van VS Code zelf aan, zoals `Shift+Alt+O` om imports te ordenen en `Ctrl+Shift+Space` voor parameterhints.
- **macOS**: de sneltoetsenschema's behalve Emacs gebruiken ⌘ overal waar het [sneltoetsenoverzicht](/keybindings/) Ctrl toont.

## Maak het je eigen

- **Neem elke toetscombinatie op**: de sneltoetseneditor neemt combinaties met meerdere toetsen zoals `C-x C-s` op in de notatie van het actieve sneltoetsenschema.
- **Koppel opnieuw, verwijder of herstel** elke opdracht, en vind een opdracht op naam of door een toetscombinatie in welke notatie dan ook te typen.
- **Je toetsen reizen mee**: sneltoetsen voor macro's, externe tools en uitvoerconfiguraties volgen je naar een ander sneltoetsenschema.
- **Alleen wat je wijzigt**: je aanpassingen worden in `settings.json` opgeslagen, bovenop het actieve sneltoetsenschema.

Na een verse installatie vraagt de welkomstpagina welke toetsen je vingers kennen, met een knop voor elk sneltoetsenschema.

## Vim-modus (alfa)

- **De modi van Vim bovenop je sneltoetsenschema**: normal-, insert-, replace- en visual-modus, operators met bewegingen en tekstobjecten, aantallen, registers, `.`, macro's, marks en de `:`-opdrachtregel. Alles wat Vim niet overneemt, houdt de toetscombinaties van het sneltoetsenschema.
- **Getoetst aan Neovim** op 345 opgenomen gevallen, met het eigen ongedaan maken, automatisch inspringen, fragmenten en aanvulling van de editor in insert-modus.
- **Je vimrc**: `~/.editora/vimrc` accepteert `set`, de `map`-familie en een leader, en een mapping kan elke opdracht van Editora uitvoeren.
- **Ingebouwd**: vim-surround, sneak en easymotion, meerdere cursors, `j` en `k` in toolvensters, en de modi van Vim in tekstvelden zoals het commitbericht.

Zet het aan in **Instellingen → Sneltoetsenschema's → Vim** of met **Sneltoetsenschema: Vim-modus in-/uitschakelen (alfa)**. Het is nieuw en heeft nog ruwe kantjes; de [handleiding Vim-modus](/docs/vim/) somt op wat het afdekt.

Zie de [handleiding Sneltoetsen](/docs/keymaps/#the-five-keymaps).
