---
title: "Debug (DAP)"
summary: "Debug completo per Java, Python, JavaScript, TypeScript, Groovy, Kotlin, Clojure, Scala, Go, Rust, C, C++, C#, Ruby, PHP, Bash, PowerShell, Elixir, Dart e Lua: breakpoint, step into/over/out, espressioni di controllo, modifica dei valori, esecuzione fino al cursore, valori inline, Cronologia di debug e una console interattiva."
description: "Debug di 20 linguaggi tramite il Debug Adapter Protocol: breakpoint di ogni tipo, passo passo, espressioni di controllo, valori inline, Cronologia di debug e memoria."
alt: "Un programma Java in pausa su un breakpoint, con i valori inline e lo stack delle chiamate e le variabili della finestra Debug"
source: "776cb181886f"
---

Ferma un programma nel punto in cui qualcosa va storto, leggine i valori e percorrilo passo passo, in un’unica finestra Debug che funziona allo stesso modo in tutti i linguaggi.

## Avvia una sessione

**Debug: Avvia / Continua** è `C-c C-d d` nella mappatura Emacs e `F5` nelle mappature CUA, Sublime Text e VS Code (consulta le [scorciatoie da tastiera](/keybindings/) per IntelliJ IDEA). Prima compila e si ferma in caso di errori di compilazione.

- **Debug del file** nel menu contestuale dell’editor esegue il debug del file in cui ti trovi.
- **Esegui il debug del test al cursore** esegue il debug di un test, in JUnit, pytest, Go, Rust, Jest, RSpec, PHPUnit e nella maggior parte degli altri framework.
- **Le applicazioni web** si sottopongono a debug mentre vengono servite: Django, Flask, FastAPI, Rails, PHP ed Electron.
- **Esegui il debug nel browser…** apre una pagina in Chrome, Edge o Firefox sotto il debugger.
- **Il `launch.json` di VS Code** si avvia come in VS Code, compresi i composti e `preLaunchTask`.
- **Più sessioni** girano contemporaneamente, ciascuna nella sua scheda.
- **Collega a un processo…** elenca i programmi di questa macchina di cui puoi eseguire il debug, e Interrompi lascia in esecuzione quello che scegli.
- **Collega a un programma remoto…** esegue il debug di un programma C, C++ o Rust sotto gdbserver o lldb-server su un’altra macchina, e **Collega a Delve remoto…** di un programma Go sotto Delve.
- **Apri core dump…** apre ciò che ha lasciato un programma Go, C, C++ o Rust andato in crash.

## Imposta i breakpoint

**Debug: Attiva/disattiva breakpoint** è `C-c C-b` nella mappatura Emacs e `F9` nelle mappature CUA, Sublime Text e VS Code.

- **Condizioni e conteggi** decidono quando un breakpoint si ferma, e uno **temporaneo** si rimuove da solo appena raggiunto.
- **I logpoint** stampano un messaggio senza fermarsi; Maiusc+clic nel margine per aggiungerne uno.
- **I breakpoint attivati** aspettano un altro breakpoint, e **quelli di registrazione** annotano la sosta e lasciano proseguire il programma.
- **I breakpoint inline** si fermano nel punto della riga in cui si trova il cursore, non all’inizio della riga.
- **I breakpoint su lambda, metodi e campi** si fermano dentro una lambda, all’ingresso in un metodo Java o quando un campo cambia.
- **I breakpoint sulle eccezioni** si fermano sulle eccezioni che indichi, come `java.io.*`, e una scheda sotto la riga che l’ha lanciata mostra cosa è stato lanciato.
- **I filtri** limitano un breakpoint ad alcuni thread, chiamanti o a un oggetto contrassegnato.
- **I gruppi** attivano e disattivano insieme un insieme di breakpoint, e **l’esportazione e l’importazione** li condividono.

## Percorri il codice passo passo

- **Entra, Scavalca ed Esci**, con il tempo impiegato da ogni passo mostrato dopo la riga.
- **Esegui fino al cursore**, oppure **Forza esecuzione fino al cursore** oltre ogni breakpoint.
- **Non entrare qui…** fa sì che Entra scavalchi una classe, un pacchetto, un modulo o un file.
- **Entra in modo mirato…** sceglie la chiamata in cui entrare, e **Riavvia il frame** esegue di nuovo una funzione.
- **La sostituzione del codice a caldo** carica una modifica Java salvata nel programma in esecuzione.
- **Passo indietro** esegue C e C++ all’indietro su GDB una volta attivato **Debug: Registra l’esecuzione**.
- **Metti in pausa o riprendi un solo thread** mentre gli altri continuano.

## Esamina i valori

- **I valori inline** seguono ogni riga durante la pausa, e passandoci sopra con il mouse un valore si apre come albero.
- **L’albero Variabili** evidenzia ciò che l’ultimo passo ha cambiato e modifica un valore sul posto.
- **Valuta espressione** esegue codice nel frame fermo, in una finestra tutta sua o con Alt+clic.
- **La console di debug** apre sul posto i campi di un oggetto e raggruppa `console.group`.
- **Le espressioni di controllo e i valori fissati** si aggiornano a ogni sosta; un valore fissato sta in fondo alla sua riga.
- **Automatiche** elenca i valori che usa la riga ferma, e un’uscita da una funzione mostra il valore restituito dove il debugger lo riporta.
- **Mostra valore come** mostra un numero in esadecimale, binario, ottale o come carattere.
- **I renderer dei tipi** mostrano un tipo come vuoi tu, per esempio un `Money` come `12.50 EUR`.
- **Visualizza come tabella** apre una lista o una mappa come tabella ordinabile, e un DataFrame pandas o un array numpy come le sue righe.
- **Contrassegna oggetto** etichetta un oggetto, e **Visualizza come JSON o XML** impagina una stringa.

## Guarda indietro e scava più a fondo

- **Cronologia di debug** mostra una sosta precedente com’era, con stack, valori ed espressioni di controllo.
- **Dump dei thread** mostra lo stack di ogni thread, anche in un programma bloccato, e **Stack paralleli** li disegna come un unico albero.
- **Le viste Disassemblato e Memoria** procedono per istruzione e modificano i byte in C, C++, Rust e Go.
- **Sorgenti caricati** apre il codice che non ha un file, come il codice `eval`, nel punto in cui si ferma.

## Linguaggi e adattatori

Il debugger di ogni linguaggio si installa separatamente: la sua scheda in **Impostazioni → Debug** dice se viene trovato e offre **Installa…**. **Debug: Modifica gli adattatori di debug** aggiunge qualsiasi altro debugger che parli il Debug Adapter Protocol. Ogni pagina sotto [Linguaggi](/docs/languages/) dice cosa supporta il suo debugger.

**Attivo per impostazione predefinita.** Disattivalo in **Impostazioni → Debug**. Consulta la [guida al debug](/docs/debugging/#start-debugging).
