---
title: "Modelli di file"
summary: "Nuovo file da modello: strutture di partenza a file singolo o multiplo che compilano per te autore, data, nome del file e pacchetto, con 37 modelli inclusi e spazio per i tuoi."
description: "Nuovo file da modello: 37 modelli inclusi, a file singolo o multiplo, che chiedono le loro variabili, più i modelli che crei tu."
alt: "Il selettore Nuovo file da modello con l’elenco dei modelli Java, HTML, Markdown, Python e shell"
source: "0c04bb1b1332"
---

Inizia un file da un modello invece che da una pagina bianca o da una copia dell’ultimo. **Modello: Nuovo file da modello…**, `C-c C-n` nella mappatura Emacs o il pulsante della barra degli strumenti, chiede solo ciò che non può compilare da solo, e ogni campo parte già compilato, quindi basta **Crea** per ottenere un file funzionante.

## Cosa è incluso

Editora include 37 modelli:

- **Codice**: una classe Java, un test JUnit 5, script Python, Node.js, shell e Zsh, una pagina HTML e un `pom.xml` di Maven.
- **XML**: uno schema, un foglio di stile XSLT e un file XML legato a uno schema, così è valido fin dall’inizio.
- **File che Editora mostra in anteprima o esegue**: Markdown, Typst, Mermaid, Markwhen e richieste HTTP con file di ambiente.
- **Scrittura**: un README, un changelog, un registro delle decisioni, un post di blog e i verbali di una riunione.
- **File di progetto**: licenze MIT e Apache 2.0, `.gitignore`, `.editorconfig`, modelli di issue e PR per GitHub e un Dockerfile per Java.
- **Progetti interi**: i modelli a più file avviano un progetto; consulta [Avviare un progetto](/features/starting-a-project/).

## Come si compila

- **Le variabili** come autore, data, nome del file e pacchetto vengono compilate per te, e il cursore finisce dove dice il modello.
- **Nulla viene sovrascritto**: prima di scrivere, un modello elenca gli eventuali file che esistono già.
- **Si adatta al progetto**: i file seguono il suo `.editorconfig`, e uno script che inizia con `#!` viene reso eseguibile.

## I tuoi modelli

Aggiungi i modelli in `~/.editora/templates/`, oppure usa **Modello: Modifica modelli utente…** per copiarne uno incluso e modificarlo.

Consulta la [guida ai modelli di file](/docs/snippets-templates/#file-templates).
