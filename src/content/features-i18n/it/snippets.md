---
title: "Snippet"
summary: "Digita un breve prefisso, premi <kbd>Tab</kbd> e riempi gli spazi vuoti. Modelli in stile VS Code e TextMate, inclusi per 35 linguaggi."
description: "Snippet in stile VS Code e TextMate con tab stop, campi speculari, scelte e variabili, inclusi per 35 linguaggi, più i tuoi nelle Impostazioni."
alt: "Il selettore Inserisci snippet con snippet Java come main, class, record, enum e method"
source: "8bbeb2e57d01"
---

Il codice ripetitivo richiede pochi tasti: digita un breve attivatore come `fori` o `main`, premi **Tab** e riempi gli spazi vuoti che lo snippet lascia per te.

## Usare uno snippet

- **Espandi** un attivatore con **Tab**, oppure scegline uno per nome da **Snippet: Inserisci…** (`C-c i` nella mappatura Emacs, `Ctrl+J` nella mappatura IntelliJ, `Cmd+J` su macOS).
- **Compila i campi.** I segnaposto sono selezionati così puoi scriverci sopra, **Tab** e **Shift+Tab** passano da un campo all’altro, e i campi ripetuti si aggiornano insieme.
- **Scegli da un elenco** dove un campo offre delle opzioni, e arriva alla posizione finale del cursore quando hai finito.
- **Sai sempre dove sei.** I campi sono contornati, e la barra di stato mostra "Snippet 2/3".

## Si espande solo dove vuoi tu

- **Non nei commenti o nelle stringhe**, né sul nome di un membro dopo un `.`, così lì Tab rientra o completa come al solito.
- **Non a metà frase nella prosa.** In Markdown e nel testo semplice un attivatore che sembra una parola si espande solo se è da solo sulla sua riga; il popup di completamento lo propone comunque.
- **Prima degli altri suggerimenti.** Un attivatore digitato per intero ha la precedenza su un suggerimento inline del dizionario o dell’IA, e apre l’elenco di completamento del language server.

## Cosa è incluso

Gli snippet sono inclusi per 35 linguaggi, più un set valido per ogni file. Usano gli idiomi di ciascun linguaggio: gli snippet shell scrivono test `[ ]` con `sh` o `dash` e `[[ ]]` con bash, e il set Java copre dichiarazioni con il nome del file, logger, stream, blocchi di testo e test JUnit 5.

## I tuoi snippet

- **Aggiungi o modifica snippet** per qualsiasi linguaggio in **Impostazioni → Snippet**, oppure in `~/.editora/snippets/<language>.json`. Il tuo snippet sostituisce uno incluso con lo stesso attivatore.
- **Disattiva** uno snippet incluso che non vuoi mai.

Consulta la [guida agli snippet](/docs/snippets-templates/#snippets).
