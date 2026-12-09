---
title: "Sola lettura / modalità Visualizzazione"
summary: "Rendi un buffer di sola lettura per consultarlo senza modificarlo, con un banner Modalità Visualizzazione e lo scorrimento a pagine in stile pager con <kbd>Space</kbd>/<kbd>Backspace</kbd>."
description: "Rendi un buffer di sola lettura con un banner e i tasti da pager. File da 200.000 righe o 16 MB, righe lunghissime e codice minificato si aprono in sola visualizzazione."
alt: "Un file Java in modalità Visualizzazione, con un banner ambra e un pulsante Attiva modifica"
source: "c30667f17414"
---

Leggi un file senza il rischio di modificarlo per sbaglio. In modalità Visualizzazione la digitazione e i comandi di modifica sono bloccati, mentre evidenziazione, piegatura, ricerca e copia continuano a funzionare.

- **Attivala e disattivala** con `C-x C-q` nella mappatura Emacs, oppure con **Vista: Attiva/disattiva sola lettura (modalità Vista)** nella palette.
- **Un banner** sopra l’editor indica che il file è in sola visualizzazione, con un pulsante **Attiva modifica** quando il file è scrivibile.
- **Scorri come in un pager**: Spazio va giù di una pagina e Backspace su di una pagina.
- **I file che non puoi scrivere** si aprono in sola lettura, e Salva chiede conferma prima di sostituirne uno.
- **I file enormi si aprono in modalità Visualizzazione**: 200.000 righe o 16 MB o più, una riga di un milione di caratteri, o codice minificato. Il banner dice perché.
- **Ricordata per ogni file**, così un file che hai reso di sola lettura resta tale.

Consulta la [guida alla sola lettura e alla modalità Visualizzazione](/docs/editing/#read-only-and-view-mode).
