---
title: "Distribuzioni"
summary: "Tieni il progetto qui ed eseguilo su un host SSH. Prima di ogni esecuzione, Editora copia ciò che è cambiato in una cartella sull’host, poi esegue il programma o ne fa il debug in quella copia."
description: "Modifica un progetto in locale ed eseguilo o fanne il debug su un host SSH: prima di ogni esecuzione Editora copia in una cartella sull’host solo ciò che è cambiato."
alt: "La finestra Distribuzioni con una distribuzione di staging: host, utente, autenticazione, cartella sull’host, Escludi e opzioni"
source: "67107d548ac1"
---

---
---
Una **distribuzione** ti permette di modificare un progetto su questa macchina ed eseguirne i programmi su un’altra: un server con il database, una macchina con GPU o una con il sistema operativo giusto. I sorgenti, i language server, Git e la Cronologia locale restano qui. È l’opposto di una [cartella remota](/features/remote-sftp/), dove è il progetto stesso a trovarsi sull’host.

- **Esegui su.** Nella finestra Configurazioni di esecuzione, **Esegui su** sceglie **Questo computer** o una delle distribuzioni del progetto. L’esecuzione salva quindi i file modificati del progetto, copia ciò che è cambiato nella cartella della distribuzione ed esegue lì il programma, con gli interpreti e gli strumenti dell’host, e con output, input e Interrompi sulla stessa connessione.
- **Java** viene compilato sull’host con il suo Maven o Gradle. **Debug** avvia lì il programma e si collega tramite la connessione SSH, così breakpoint ed esecuzione passo passo funzionano sui file locali.
- **Viene inviato solo ciò che è cambiato**, come un unico flusso compresso verso il `tar` dell’host. Cartelle come `.git/`, `target/` e `node_modules/` restano indietro, così come i file che Git ignora (con le opzioni predefinite), e **Escludi** aggiunge pattern tuoi. **Invia al salvataggio** distribuisce dopo ogni salvataggio senza eseguire nulla.
- **Attenzione ai file dell’host.** Una distribuzione rimuove solo i file che ha inviato lei stessa, chiede conferma prima di sostituire un file modificato sull’host, chiede conferma prima di una prima distribuzione in una cartella che contiene già file, e rifiuta `/`, le cartelle di sistema e la cartella home.

**Esegui ▸ Distribuzione** contiene **Distribuisci ora**, **Confronta con la versione distribuita** (il file attivo accanto alla sua copia, nel visualizzatore di diff), **Apri terminale nella distribuzione** e **Modifica distribuzioni…**. Una distribuzione usa gli stessi accessi SSH e le stesse chiavi host di una cartella remota, e lo stesso [permesso di eseguire comandi](/docs/remote/#allowing-a-host-to-run-commands) sull’host. Sull’host non viene installato nulla, e le password non vengono mai memorizzate.

Consulta la [guida alle distribuzioni](/docs/deployments/#setting-one-up).
