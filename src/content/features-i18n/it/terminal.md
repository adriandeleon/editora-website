---
title: "Terminale"
summary: "Shell in un pannello Terminale, su questo computer o dove viene eseguito il progetto: un host SSH, un container o WSL. Integrazione con la shell, ricerca e percorsi cliccabili."
description: "Shell in un pannello Terminale, su questo computer, un host SSH, un container o WSL, con integrazione con la shell, ricerca e percorsi cliccabili."
alt: "Il pannello Terminale sotto un file Java, con una scheda di shell locale che mostra un grafo di git log nella cartella del progetto"
source: "30d2eea6d125"
---

---
---
Il pannello **Terminale** esegue shell dentro Editora, una per scheda, sotto l’editor. Si apre con `M-0` nella mappatura Emacs, ``Ctrl+` `` nelle mappature CUA, Sublime Text e VS Code e `Alt+F12` in quella di IntelliJ IDEA (`Option+F12` su macOS), e **Apri terminale qui** su una scheda, su una cartella nell’albero Progetto o nel percorso di navigazione avvia una shell in quella cartella. Un terminale con il focus si prende la tastiera, così `Ctrl+C`, `Escape` e le scorciatoie della tua shell funzionano come in qualsiasi terminale, e `Shift+Escape` torna all’editor.

- **Dove viene eseguito il progetto.** Il terminale di un [progetto remoto](/features/remote-sftp/) è una shell sul suo host SSH, e una cartella i cui strumenti vengono eseguiti in un dev container o in una distribuzione WSL ottiene una shell lì dentro. L’etichetta di ogni scheda indica dove viene eseguita la sua shell. Quando una connessione cade, l’output resta sotto un banner **Riconnetti**.
- **Integrazione con la shell** per bash e zsh: la scheda segue la cartella della shell, `Ctrl+Shift+Up` e `Ctrl+Shift+Down` saltano da un prompt all’altro, e **Copia l'output dell'ultimo comando** copia ciò che ha stampato l’ultimo comando. I tuoi file di avvio vengono eseguiti come al solito e non vengono mai modificati.
- **Apri ciò che l’output nomina.** Fai `Ctrl`-clic (`Cmd`-clic su macOS) su un nome di file, su un `path:line:column` di un compilatore o di uno stack trace, su una cartella o su un URL. I collegamenti ipertestuali stampati dai programmi (OSC 8) funzionano allo stesso modo.
- **Trova** nella cronologia di scorrimento con `Ctrl+Shift+F` (`Cmd+F` su macOS).
- I programmi a schermo intero come vim, htop e less funzionano, e i programmi che parlano il **protocollo da tastiera di kitty**, come Neovim e Helix, ricevono tasti senza ambiguità.
- **La digitazione anticipata** mostra subito ciò che scrivi su una connessione lenta, prima che l’host lo restituisca.
- I programmi possono inviare **notifiche desktop** (OSC 9 e OSC 777) e copiare negli appunti (OSC 52), ma non possono mai leggerli.
- Una [configurazione di esecuzione](/features/run-configurations/) può eseguire il suo programma in una scheda del terminale, per i programmi che disegnano sullo schermo o leggono singoli tasti.

I colori seguono il tema dell’editor, oppure uno schema fisso per il terminale come Solarized, Dracula o Nord. Il font è quello dell’editor, e le icone di `eza` e dei prompt powerline si vedono senza installare un Nerd Font. **Impostazioni → Terminale** contiene la shell, la cronologia di scorrimento e il resto.

Consulta la [guida al terminale](/docs/terminal/).
