---
title: "Scorciatoie a modo tuo"
summary: "Scegli <strong>Emacs</strong>, <strong>CUA</strong>, <strong>Sublime Text</strong>, <strong>VS Code</strong> o <strong>IntelliJ IDEA</strong>, aggiungi la <strong>modalità Vim</strong> sopra una qualsiasi di esse e riassocia qualsiasi comando nell’editor delle scorciatoie (con supporto per combinazioni a più tasti come <kbd>C-x C-s</kbd>)."
description: "Cinque mappature complete (Emacs, CUA, Sublime Text, VS Code, IntelliJ IDEA) che si cambiano al volo, la modalità Vim sopra ciascuna e un editor delle scorciatoie a più tasti."
alt: "Il selettore Mappatura tasti: Seleziona che propone Emacs, CUA, Sublime Text, Visual Studio Code e IntelliJ IDEA"
source: "1ceae838cb2b"
---

Porta con te i tasti che le tue mani conoscono. Editora include cinque mappature complete, Emacs come predefinita, più CUA, Sublime Text, VS Code e IntelliJ IDEA, e ognuna raggiunge ogni comando.

## Scegli una mappatura

- **Cambiala al volo**: scegline una in **Impostazioni → Mappature tasti** o con **Mappatura tasti: Seleziona…**, senza riavviare.
- **Niente resta indietro**: ogni mappatura associa gli stessi comandi, quindi cambiarla cambia i tasti, non ciò che puoi fare.
- **Tasti del debugger ovunque**: ogni mappatura associa il debugger. CUA e Sublime Text usano i tasti funzione di VS Code, dove `F11` entra in una funzione quando un programma è in pausa e altrimenti attiva lo schermo intero.
- **Combinazioni familiari per il codice**: la mappatura VS Code mantiene quelle di VS Code, come `Shift+Alt+O` per organizzare gli import e `Ctrl+Shift+Space` per i suggerimenti sui parametri.
- **macOS**: le mappature diverse da Emacs usano ⌘ ovunque il [riferimento delle scorciatoie](/keybindings/) mostra Ctrl.

## Personalizzala

- **Registra qualsiasi combinazione**: l’editor delle scorciatoie registra combinazioni a più tasti come `C-x C-s` nella notazione della mappatura attiva.
- **Riassocia, rimuovi o ripristina** qualsiasi comando, e trova un comando per nome o digitando una combinazione in qualsiasi notazione.
- **I tuoi tasti viaggiano con te**: le scorciatoie per macro, strumenti esterni e configurazioni di esecuzione ti seguono in un’altra mappatura.
- **Solo ciò che cambi**: le tue personalizzazioni vengono salvate in `settings.json` sopra la mappatura attiva.

Dopo una nuova installazione, la pagina di benvenuto ti chiede quali tasti conoscono le tue dita, con un pulsante per ogni mappatura.

## Modalità Vim (alfa)

- **Le modalità di Vim sopra la tua mappatura**: modalità normale, inserimento, sostituzione e visuale, operatori con movimenti e oggetti di testo, conteggi, registri, `.`, macro, mark e la riga di comando `:`. Tutto ciò che Vim non usa mantiene le combinazioni della mappatura.
- **Verificata rispetto a Neovim** su 345 casi registrati, con l’annullamento, l’indentazione automatica, gli snippet e il completamento dell’editor in modalità inserimento.
- **Il tuo vimrc**: `~/.editora/vimrc` accetta `set`, la famiglia `map` e un leader, e una mappatura può eseguire qualsiasi comando di Editora.
- **Integrati**: vim-surround, sneak ed easymotion, più cursori, `j` e `k` nelle finestre strumenti e le modalità di Vim nelle aree di testo come il messaggio di commit.

Attivala in **Impostazioni → Mappature tasti → Vim** o con **Mappatura tasti: Attiva/disattiva la modalità Vim (Alfa)**. È nuova e ha ancora qualche spigolo; la [guida alla modalità Vim](/docs/vim/) elenca cosa copre.

Consulta la [guida alle mappature dei tasti](/docs/keymaps/#the-five-keymaps).
