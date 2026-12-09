---
title: "Terminal"
summary: "Shells in een toolvenster Terminal, op deze machine of waar het project draait: een SSH-host, een container of WSL. Shellintegratie, zoeken en klikbare paden."
description: "Shells in een toolvenster Terminal, op deze machine, een SSH-host, een container of WSL, met shellintegratie, zoeken en klikbare paden."
alt: "Het toolvenster Terminal onder een Java-bestand, met een lokaal shelltabblad dat een git log-grafiek in de projectmap toont"
source: "30d2eea6d125"
---

---
---
Het toolvenster **Terminal** draait shells binnen Editora, één per tabblad, onder de editor. Het opent met `M-0` in het Emacs-sneltoetsenschema, ``Ctrl+` `` in de sneltoetsenschema's CUA, Sublime Text en VS Code, en `Alt+F12` in dat van IntelliJ IDEA (`Option+F12` op macOS), en **Terminal hier openen** op een tabblad, een map in de Project-boom of het kruimelpad start een shell in die map. Een terminal met focus krijgt het toetsenbord, dus `Ctrl+C`, `Escape` en de eigen sneltoetsen van je shell werken zoals in elke terminal, en `Shift+Escape` gaat terug naar de editor.

- **Waar het project draait.** De terminal van een [extern project](/features/remote-sftp/) is een shell op de SSH-host ervan, en een map waarvan de tools in een dev container of een WSL-distributie draaien, krijgt een shell daarbinnen. Het label van elk tabblad noemt waar de shell draait. Als een verbinding wegvalt, blijft de uitvoer staan onder een banner **Opnieuw verbinden**.
- **Shellintegratie** voor bash en zsh: het tabblad volgt de map van de shell, `Ctrl+Shift+Up` en `Ctrl+Shift+Down` springen tussen prompts, en **Uitvoer van laatste opdracht kopiëren** kopieert wat de laatste opdracht afdrukte. Je eigen opstartbestanden draaien zoals gewoonlijk en worden nooit gewijzigd.
- **Open wat de uitvoer noemt.** Klik met `Ctrl` (`Cmd` op macOS) op een bestandsnaam, een `path:line:column` van een compiler of een stacktrace, een map of een URL. Hyperlinks die programma's afdrukken (OSC 8) werken op dezelfde manier.
- **Zoek** in de scrollback met `Ctrl+Shift+F` (`Cmd+F` op macOS).
- Programma's op volledig scherm zoals vim, htop en less werken, en programma's die het **kitty keyboard protocol** spreken, zoals Neovim en Helix, krijgen ondubbelzinnige toetsen.
- **Vooruit typen** toont bij een trage verbinding meteen wat je typt, voordat de host het terugstuurt.
- Programma's kunnen **bureaubladmeldingen** sturen (OSC 9 en OSC 777) en naar het klembord kopiëren (OSC 52), maar kunnen het nooit lezen.
- Een [uitvoerconfiguratie](/features/run-configurations/) kan haar programma in een terminaltabblad draaien, voor programma's die op het scherm tekenen of losse toetsen lezen.

De kleuren volgen het editorthema, of een vast terminalschema zoals Solarized, Dracula of Nord. Het lettertype is dat van de editor, en de pictogrammen van `eza` en powerline-prompts verschijnen zonder dat je een Nerd Font hoeft te installeren. **Instellingen → Terminal** bevat de shell, de scrollback en de rest.

Zie de [handleiding Terminal](/docs/terminal/).
