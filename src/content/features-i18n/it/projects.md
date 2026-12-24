---
title: "Progetti"
summary: "Aree di lavoro a cartella singola, ognuna nella <strong>sua finestra</strong> con la sua sessione salvata, esplorate come albero dei file o nella Mappa del progetto, con impostazioni che il team può mettere nel repository."
description: "Progetti a cartella singola, ognuno nella sua finestra con sessione salvata, albero dei file e Mappa del progetto, e impostazioni da condividere nel repository."
alt: "Un file Java aperto nel progetto Editora, con le cartelle del progetto nell’albero Progetto a destra e il menu Git nella barra dei menu"
source: "86be4cbc982f"
---

Un progetto è una cartella che si apre nella sua finestra e ricorda come l’hai lasciata, così passare da un repository all’altro non mescola mai i loro file, le schede o le impostazioni.

## Una finestra per progetto

- **Apri una cartella** con `C-x C-p` nella mappatura Emacs, oppure **Progetto: Apri cartella…** nella palette; cambia progetto con `C-x p` o **Progetto: Cambia…**.
- **La sua sessione**: i file aperti con i loro cursori e le schede fissate, la scheda attiva, le piegature, la disposizione dei [gruppi di editor](/features/editor-groups/) e le finestre strumenti tornano tutte.
- **Il suo ambito**: tutto ciò che c’è in una finestra agisce sul suo progetto, e segnalibri, note e [configurazioni di esecuzione](/features/run-configurations/) appartengono a esso.
- **Anche le cartelle remote** sono progetti: una [cartella su un server](/features/remote-sftp/) ha la sua finestra, le sue schede e la sua attendibilità.
- **Chiudere** un progetto ti riporta alla sessione globale.

## Albero e mappa

La finestra Progetto mostra la cartella come albero, con selezione multipla, trascinamento per spostare e le azioni sui file che ti aspetti. Il suo pulsante **Mappa** apre lo stesso progetto nella [Mappa del progetto](/features/project-map/), ed entrambi condividono lo stesso menu contestuale, quindi Nuovo, rinomina, Cronologia locale, segnalibri, Git e il resto funzionano in tutti e due.

Per avviare un progetto da un archetipo o da un modello, vedi [Avviare un progetto](/features/starting-a-project/).

## Impostazioni da mettere nel repository

Un progetto può contenere `.editora/settings.json`, i cui valori sostituiscono i tuoi per chiunque lo apra:

- **Modifica**: rientro, larghezza della tabulazione, righelli, a capo automatico, spazi finali, il newline finale e la lingua del controllo ortografico.
- **Strumenti**: il comando eseguito da ogni strumento di build, i programmi di debug per Java, Python e JavaScript, e il JDK e gli strumenti di build usati dal progetto.
- **Language server**: quale viene eseguito per un linguaggio, e se viene eseguito del tutto.

Così un repository può usare un rientro di due spazi e un server con JDK 17 mentre un altro usa le tabulazioni e JDK 25, senza dover cambiare un’impostazione globale. I valori si applicano una volta che la cartella è resa attendibile, e `.editorconfig` ha comunque la precedenza. In una finestra di progetto, in cima alle Impostazioni si passa tra **Tutti i progetti** e **Questo progetto**, e **Progetto: Modifica le impostazioni del progetto…** crea il file con un esempio. Aspetto, mappatura dei tasti e font restano personali.

**Attivi per impostazione predefinita.** Disattivali in **Impostazioni → Area di lavoro** (**Attiva progetti**). Consulta la [guida ai progetti](/docs/workspace/#projects).
