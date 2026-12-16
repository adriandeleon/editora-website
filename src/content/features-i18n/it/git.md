---
title: "Integrazione con Git"
summary: "Git nativo: branch nella barra di stato, barre delle modifiche nel margine rispetto a HEAD, una finestra strumenti Commit, merge e rebase con un risolutore di conflitti, branch, remote, tag, stash e patch, un log paginato con il grafo dei commit e blame."
description: "Git tramite il tuo git: branch nella barra di stato, barre delle modifiche nel margine, finestra Commit, risolutore dei conflitti di merge, log paginato con grafo e blame."
alt: "La finestra Commit accanto a un file Java: un file modificato, due non tracciati e un messaggio di commit digitato"
source: "3e97b8416730"
---

Fai il tuo lavoro quotidiano con Git senza uscire dall’editor. Editora esegue il `git` che hai installato, quindi si comporta esattamente come la riga di comando, con la tua configurazione e le tue credenziali.

## Guarda cosa è cambiato

- **Il branch nella barra di stato**, con i conteggi dei commit avanti e indietro e un menu per cambiare o creare branch, fare pull, fetch e push.
- **Le barre delle modifiche nel margine** segnano le righe aggiunte, modificate ed eliminate. Fai clic su una per vedere le vecchie righe e ripristinare o mettere in stage quel blocco.
- **L’albero Progetto è colorato in base allo stato**: file aggiunti, modificati, eliminati, rinominati e non tracciati, con le cartelle modificate colorate.

## Commit

- **La finestra Commit** (`M-4` nella mappatura Emacs) raggruppa i file in stage, modificati e non tracciati, con le azioni per mettere in stage, togliere dallo stage e scartare, e una casella per il messaggio.
- **Opzioni di commit**: Amend, Conferma e invia, Sign-off e Annulla l’ultimo commit.

## Merge, rebase e sincronizzazione

- **Le operazioni in corso**, come un merge, un rebase, un cherry-pick o un revert, compaiono nella barra di stato e nella finestra Commit con Continua, Salta e Annulla.
- **I conflitti** hanno un gruppo tutto loro e si aprono nel [risolutore a tre vie](/features/diff-merge/). Completare una risoluzione mette il file in stage.
- **Fai pull come preferisci**, solo fast-forward, rebase o merge, e fai push con lease o verso un altro remote.
- **Gestisci i branch** dal menu della barra di stato: rinomina, merge, rebase su, imposta upstream, confronta ed elimina.
- **Remote, worktree, tag, stash e patch** hanno ciascuno i propri comandi.

## Rivedi il codice

- **Commenti di revisione**: **Aggiungi commento di revisione** sulle righe di un file, oppure **Suggerisci modifica** con un nuovo testo. Un thread apre una scheda per rispondere, risolvere, archiviare con un motivo o applicare il suggerimento.
- **I thread seguono le loro righe** mentre modifichi, e diventano obsoleti quando le righe non ci sono più. **Commenti di revisione** li elenca tutti, compresi i rilievi degli agenti.
- **Conservati in privato** nella tua cartella di configurazione, oppure nel `.editora/reviews.json` del repository per condividerli con il team.

## Esplora la cronologia

- **La Cronologia Git** (`C-x v S-l` nella mappatura Emacs) scorre l’intera cronologia pagina per pagina con il grafo dei commit. Cerca per messaggio, autore, contenuto, data o percorso, e premi Invio su un commit per rivedere tutto ciò che ha cambiato.
- **Blame** (`C-x v g` nella mappatura Emacs) mostra chi ha modificato per ultimo ogni riga. Può ignorare gli spazi, seguire le righe spostate e ripercorrere una riga attraverso le revisioni precedenti.

## Sappi cosa ha eseguito

- **Una trascrizione Git** nella console Output elenca ogni comando che hai chiesto, con output, codice di uscita e durata. Clone, fetch, pull e push mostrano lì il loro avanzamento, con un pulsante Interrompi.
- **Funzionano anche le cartelle remote.** In una [cartella remota](/features/remote-sftp/), il `git` dell’host viene eseguito sulla stessa connessione SSH.

Non compare nulla finché `git` non viene trovato. Le combinazioni delle altre mappature sono nella pagina delle [scorciatoie da tastiera](/keybindings/).

**Attiva per impostazione predefinita.** Disattivala in **Impostazioni → Controllo versione → Git**. Consulta la [guida a Git](/docs/git/#git-integration).
