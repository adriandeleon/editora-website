---
title: "Typst"
summary: "Un’anteprima a 3 modalità per i file <code>.typ</code> resa dalla CLI di Typst, il language server tinymist, modifica in stile Markdown ed esportazione in PDF / PNG / SVG."
description: "Un’anteprima multipagina per i file .typ resa dalla CLI di Typst, il language server tinymist, aiuti per elenchi e formattazione ed esportazione in PDF, PNG o SVG."
alt: "Un documento Typst in vista Diviso, con la pagina composta, i titoli e le formule accanto al sorgente"
source: "06c24a1f8fd7"
---

Scrivi documenti Typst con le pagine composte accanto al sorgente, e le comodità di modifica del Markdown. L’anteprima mantiene l’ultimo rendering riuscito mentre digiti, così non sfarfalla mai, e un errore di compilazione compare come un piccolo banner sopra pagine che restano visibili.

- **Vedi ogni pagina.** I file `.typ` hanno le viste Editor, Diviso e Anteprima, rese dalla CLI `typst` come una pila di pagine.
- **Modifica come in Markdown.** Invio continua un elenco, e selezionare del testo fa comparire una barra di formattazione per grassetto, enfasi, raw, link, elenco puntato e titolo, presente anche nel menu contestuale.
- **Inserisci i blocchi soliti**: tabelle, immagini e un indice, più snippet inclusi per figure e altro.
- **Naviga per sezione.** I titoli guidano lo schema e la piegatura, e i binding `#let` e `#show` compaiono nella finestra Struttura sotto la loro sezione.
- **L’intelligenza del codice** arriva dal language server tinymist, che Editora può installare per te.
- **Esporta** in PDF, PNG o SVG con **Typst: Esporta (PDF/PNG/SVG)**, oppure stampa le pagine.

Non compare nulla finché `typst` non viene trovato. Installalo con il tuo package manager, ad esempio `brew install typst` o `cargo install typst-cli`, oppure con il pulsante **Installa…** in **Impostazioni → Typst**.

**Attivo per impostazione predefinita.** Disattivalo in **Impostazioni → Typst**. Consulta la [guida a Typst](/docs/typst/).
