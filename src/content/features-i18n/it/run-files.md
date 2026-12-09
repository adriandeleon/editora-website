---
title: "Eseguire file e classi main"
summary: "Esegui il file che stai guardando da un ▶ nel margine: uno script, un programma o la classe <code>main</code> di un progetto, nella maggior parte dei linguaggi supportati da Editora. Output, input e stack trace cliccabili sono nella console di esecuzione."
description: "Esegui un file Java, Python, Node.js, shell, Kotlin, Ruby, PHP, Go o Rust, e molti altri, da un pulsante nel margine, con input e stack trace cliccabili."
alt: "Uno script Python con un ▶ nel margine, e il suo output nella finestra Esecuzione sotto"
source: "676aadc310cb"
---

---
---
Un ▶ verde nel margine esegue il file che stai guardando, senza niente da configurare prima. Sceglie il runtime richiesto dal progetto, come il suo `.venv`, il suo `.nvmrc` o il suo JDK, e funziona anche con i servizi di linguaggio disattivati.

## Cosa esegue il ▶

- **Script**: Python, Node.js e TypeScript, shell, Ruby, PHP, Deno, Elixir e PowerShell.
- **File JVM**: un programma Java a file singolo o compatto, Groovy, Kotlin, Scala e Clojure, ognuno tramite la sua build quando ne ha una.
- **Programmi compilati**: C, C++, Go, Rust e Dart, compilati come li compila Debug, poi eseguiti.
- **Test**: un file di test viene eseguito con il suo runner, come pytest, Jest, Vitest, RSpec, PHPUnit o GoogleTest, con ogni test elencato in Risultati dei test.
- **App web**: Django, Flask, FastAPI, Rails, PHP ed Electron avviano il loro server.

La pagina di ogni linguaggio sotto [Linguaggi](/docs/languages/) dice esattamente cosa esegue il suo ▶.

**File: Esegui** è `C-c r` nella mappatura Emacs e `Ctrl+Shift+B` nella mappatura VS Code (`Cmd+Shift+B` su macOS). **Esegui: ripeti ultima** esegue di nuovo l’ultimo file con gli stessi argomenti.

## La classe main di un progetto

In un progetto Maven o Gradle, un ▶ compare accanto a ogni `public static void main`, e **Esegui: Esegui la classe principale…** ne sceglie una qualsiasi. Il classpath arriva dal language server Java, oppure dallo strumento di build quando il server non è configurato.

## La console di esecuzione

- **Input**: la console accetta `stdin`, quindi i programmi che leggono input funzionano, e **Esegui: termina l’input del programma** lo chiude.
- **Stack trace cliccabili**: i frame di Java, Python e Node.js, gli errori della shell e le posizioni di pytest aprono il file a quella riga.
- **Colori e barre di avanzamento** appaiono come il programma li stampa.
- **Gli argomenti del programma** vengono conservati per ogni file tra un’esecuzione e l’altra.
- **Il runtime** con cui gira il programma è indicato accanto alla console, ad esempio *Python 3.13.5*, letto dal programma che è stato eseguito.
- **Arresta** dà a un programma Python la possibilità di eseguire i suoi blocchi `finally` su macOS e Linux.

## Esecuzioni con traccia, remote e salvate

- **Esegui: esegui con traccia** esegue uno script shell con `bash -x`, e ogni riga tracciata rimanda al suo sorgente.
- Un file in una [cartella remota](/features/remote-sftp/) viene eseguito sul suo host, con gli stessi output, input e Arresta.
- Per tutto ciò che esegui più di una volta, salva una [configurazione di esecuzione](/features/run-configurations/).

Consulta la [guida all’esecuzione dei programmi](/docs/run-debug/#running-files).
