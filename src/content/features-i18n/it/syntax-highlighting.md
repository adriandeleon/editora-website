---
title: "Evidenziazione della sintassi"
summary: "Grammatiche TextMate per decine di linguaggi, da Java, Python, Rust e Go ad Astro, SQL e Markdown, con colori per le coppie di parentesi e rilevamento del linguaggio dallo shebang."
description: "Evidenziazione accurata per decine di linguaggi che non rallenta mai la digitazione, con il linguaggio ricavato da shebang o modeline, e colori per le coppie di parentesi."
alt: "Una classe Java nel tema Editora Light, con parole chiave, tipi, stringhe e commenti nei loro colori"
source: "b256002271b7"
---

Colori accurati rendono il codice più veloce da leggere e gli errori più facili da notare. Editora evidenzia decine di linguaggi con le grammatiche TextMate, il formato usato da VS Code e Sublime Text, e tiene l’evidenziazione al passo con ogni tasto senza rallentare la digitazione.

## Il linguaggio giusto per ogni file

- **Decine di linguaggi**: Java, Python, Rust, Go, C e C++, C#, Kotlin, Ruby, PHP, TypeScript, Elixir, Dart, SQL, Markdown e molti altri, più formati di configurazione come YAML, TOML, INI e Dockerfile.
- **I file misti** evidenziano ogni parte nel suo linguaggio: il frontmatter, l’HTML e il CSS di Astro usano la grammatica Astro ufficiale.
- **Un file dal nome poco eloquente** ricava il linguaggio da uno shebang come `#!/usr/bin/env bash` o da una modeline di vim o Emacs.
- **Il selettore del linguaggio nella barra di stato** lo imposta a mano, e il language server, Esegui e l’icona della scheda si adeguano.
- **I nomi di file noti** si aprono nel linguaggio giusto anche senza estensione, come `.bashrc`, `.envrc`, `requirements.txt` e i file `BUILD` di Bazel.

## Corretta e veloce

- **Con stato**: lo stato della grammatica passa da una riga all’altra, così commenti a blocchi, heredoc e stringhe multiriga vengono colorati correttamente.
- **Incrementale**: una modifica ri-tokenizza solo a partire dalla riga cambiata, in background, così anche un file grande resta reattivo.
- **Legata al tema**: i colori dei token seguono il tema dell’editor che scegli.

## Colori per le coppie di parentesi

Ogni `()`, `[]` e `{}` è colorata in base a quanto è annidata, così "quanto sono in profondità?" si legge senza contare. L’evidenziazione della parentesi corrispondente risponde a "dove si chiude *questa*?", e le due si combinano sullo stesso carattere. Le parentesi dentro stringhe e commenti vengono saltate, così una `{` vagante in una stringa non sposta il colore di tutte le parentesi sotto.

**Attiva per impostazione predefinita.** Disattiva i colori per le coppie di parentesi in **Impostazioni → Editor**. Consulta la [guida ai linguaggi](/docs/languages/#syntax-highlighting).
