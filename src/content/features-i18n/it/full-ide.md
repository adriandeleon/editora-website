---
title: "IDE completo"
summary: "La disposizione predefinita: barra dei menu, barra degli strumenti, schede, finestre strumenti, margine, minimappa e barra di stato, con ogni funzione disponibile."
description: "La disposizione predefinita di Editora: barra dei menu, barra degli strumenti, schede, finestre strumenti, margine, minimappa e barra di stato, con ogni funzione disponibile."
alt: "L’IDE completo: un file Java con l’albero Progetto a destra e la finestra Cronologia Git in basso, con il grafo dei commit che ha in cima v0.29.0 su master"
source: "ed9313d292e7"
---

L’IDE completo è la disposizione con cui Editora si avvia. Non c’è nulla di nascosto: barra dei menu, barra degli strumenti, barra delle schede, breadcrumb, margine, minimappa e barra di stato sono tutti sullo schermo, e finestre strumenti come Progetto, Cronologia Git, TODO e Output sono agganciate attorno all’editor.

Alcune funzioni sono attive appena apri una cartella, altre aspettano il loro strumento o che tu consideri attendibile la cartella:

- **Disponibili da subito:** [strumenti di build](/features/build-tools/), [anteprime](/features/previews/), [progetti](/features/projects/) e [Cronologia locale](/features/local-file-history/).
- **Una volta installato il loro strumento:** [Git](/features/git/) e [GitHub](/features/github/), che usano `git` e `gh`, i [language server](/features/lsp/) e il [debug](/features/debugging/). Un file il cui server manca propone di installarlo, e i server che eseguirebbero la build di un progetto aspettano che tu consideri attendibile la cartella.

Ogni parte dell’interfaccia si può mostrare o nascondere singolarmente dal menu **Visualizza** o da **Impostazioni → Interfaccia**. Per cambiare l’intera finestra, usa uno degli altri tre modi di usare l’editor: la [modalità Zen](/features/zen-mode/) e la [modalità Expert](/features/expert-mode/) nascondono parti dell’interfaccia e lasciano attiva ogni funzione, mentre la [modalità UI semplice](/features/simple-ui-mode/) nasconde di più e disattiva anche le funzioni più pesanti.

Consulta la [guida alla cornice della finestra](/docs/workspace-layout/#window-chrome).
