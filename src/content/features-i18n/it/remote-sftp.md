---
title: "File remoti (SFTP)"
summary: "Modifica file su un host remoto via SSH/SFTP, ogni cartella remota un progetto nella sua finestra, ed esegui Git, build, test, language server e debugger sull’host, in un container o in una distribuzione WSL."
description: "Modifica una cartella remota via SSH e SFTP come progetto, ed esegui Git, build, test, language server e debugger sull’host, in un container o in WSL."
alt: "Il modulo Connetti a SFTP con i campi host, porta, utente, autenticazione, file della chiave e percorso"
source: "9136fd8daebf"
---

---
---
Apri una cartella su un server e lavoraci come se fosse sul tuo computer: Editora modifica i file via SSH ed esegue i tuoi strumenti sull’host, quindi non c’è niente da copiare avanti e indietro.

## Connettiti

- **Remoto: Connetti a SFTP…** apre la cartella remota come [progetto](/features/projects/) nella sua finestra. Quando la riapri ti chiede di connetterti, e le tue schede tornano.
- **I siti salvati** si trovano nel pannello **Siti remoti** (`M-g r` nella mappatura Emacs), in **Impostazioni → Remoto** e nella pagina di Benvenuto.
- **Accede come `ssh`**: prima le chiavi del tuo agente SSH, così funzionano chiavi di sicurezza e smartcard, poi le chiavi indicate da `~/.ssh/config`, poi le tue chiavi predefinite. Funzionano anche un file di chiave o una password.
- **Legge `~/.ssh/config`**: i suoi host vengono proposti nel modulo, e ProxyJump e Include vengono seguiti.
- **Chiede durante l’accesso** password, passphrase o codice 2FA, e non memorizza mai i segreti.

## Lavora sull’host

Modifica, evidenziazione, ricerca, segnalibri, note e anteprima funzionano tutti sui file remoti, e Salva scrive direttamente sull’host. Su un host a cui permetti di eseguire comandi, cosa che Editora chiede una volta per host, gli strumenti vengono eseguiti lì sulla stessa connessione:

- **Git e `gh`**, con il repository dell’host stesso.
- **Trova nei file** con il ripgrep dell’host, in un solo comando invece di leggere ogni file.
- **Esecuzione, build e test**, con output e Arresta come per una build locale.
- **Language server e debugger** per Python, JavaScript e Java.
- **Un [terminale](/features/terminal/)** sull’host, nella cartella del progetto.
- **Le modifiche esterne**, come un `git pull` sull’host, aggiornano l’albero, Git e i file aperti.

## Strumenti in un container o in WSL

Un progetto su questo computer può far eseguire i suoi strumenti altrove mentre modifichi i suoi file qui:

- **Un container**: il container Docker o Podman in cui la cartella è montata con bind mount, trovato dal suo dev container o scelto con **Container: Esegui gli strumenti di questo progetto in un container…**.
- **WSL**: su Windows, la distribuzione in cui si trova una cartella `\\wsl.localhost\…`.

Git, Esecuzione, build, test, language server e debugger vengono allora eseguiti lì, con il suo PATH, il suo ambiente e il suo utente. Editora chiede una volta per container o distribuzione, e **Container: Esegui gli strumenti di questo progetto qui** torna indietro.

Consulta la [guida ai file remoti](/docs/remote/).
