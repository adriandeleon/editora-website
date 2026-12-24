---
title: "Una barra dei menu, sopra gli stessi comandi"
summary: "Menu <strong>File / Modifica / Trova / Visualizza / Naviga / Codice / Esegui / Git / Strumenti / Finestra / Aiuto</strong>, costruiti sul registro dei comandi, così ogni voce mostra la sua scorciatoia attuale. Nascondila con un tasto."
description: "Menu da File ad Aiuto costruiti sul registro dei comandi, ogni voce con la sua scorciatoia attuale. Su Windows e Linux la barra dei menu condivide la barra del titolo."
alt: "Il menu Git aperto, con i suoi comandi, le loro scorciatoie e sottomenu come Rami e Stash"
source: "91a3a1831655"
---

La palette dei comandi trova tutto ciò che sai nominare, ma è difficile da sfogliare. La barra dei menu serve a vedere cosa sa fare l’editor: undici menu, da **File** ad **Aiuto**, ogni voce un [comando](/features/command-driven-core/) registrato, quindi un menu non nomina mai un’azione che non esiste.

## Sfoglia ciò che Editora sa fare

- **Tasti aggiornati**: ogni voce mostra la sua scorciatoia attuale e si aggiorna quando [cambi mappatura dei tasti](/features/keymaps/).
- **Una mappa stabile**: un comando la cui funzione è disattivata appare in grigio invece di sparire, così i menu non si riorganizzano mai da soli.
- **Le stesse icone ovunque**: una voce porta il simbolo che quell’azione ha nei menu contestuali, così Salva ha lo stesso aspetto ovunque lo raggiungi.
- **Menu brevi**: le voci di uso quotidiano restano in alto e le altre stanno un livello più sotto. Git raggruppa i suoi comandi in base a ciò su cui agiscono, Esegui tiene il debugger in quattro sottomenu e **File ▸ Esporta** contiene i formati di esportazione.
- **Una selezione curata**: Editora ha oltre 1.600 comandi, quindi i menu contengono quelli utili e la palette resta l’indice completo.

## Tienila fuori dai piedi

- **Dalla tastiera**: **Vista: attiva la barra dei menu** (`F10` nella mappatura Emacs, `Ctrl+Shift+F10` in CUA, VS Code e Sublime Text) apre il primo menu.
- **Una sola riga di cornice**: su Linux e Windows i menu condividono la barra del titolo della finestra, restituendo all’editor una riga intera. Disattiva **Unisci la barra dei menu alla barra del titolo** in **Impostazioni → Interfaccia** per usare la barra del titolo di sistema; si applica dopo un riavvio.
- **Su macOS** i menu stanno nella barra dei menu di sistema.
- **Nascondila** con **Vista: mostra/nascondi la barra dei menu**. Si nasconde da sola nelle modalità Zen ed Expert, e la [modalità Semplice](/features/simple-ui-mode/) mantiene una barra dei menu ridotta, perché chi usa l’editor per la prima volta è proprio chi è più propenso a sfogliare.

**Attiva per impostazione predefinita.** Disattivala in **Impostazioni → Interfaccia → Elementi della finestra**. Consulta la [guida all’area di lavoro](/docs/workspace-layout/#window-chrome).
