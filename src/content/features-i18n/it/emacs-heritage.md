---
title: "L’eredità di Emacs"
summary: "Il <em>modello</em> di editing di Emacs, non solo le sue scorciatoie: un kill ring e un mark ring, i registri, i rettangoli <code>C-x r</code>, il narrowing, query-replace, gli argomenti prefisso <kbd>C-u</kbd> e il movimento strutturale per sexp. Emacs è la mappatura predefinita."
description: "Il modello di editing di Emacs in Editora: kill ring, mark ring, registri, rettangoli C-x r, narrowing, query-replace, argomenti prefisso C-u e movimento per sexp."
alt: "La palette dei comandi filtrata per \"kill\", con l’elenco dei comandi kill di Emacs e le loro combinazioni di tasti"
source: "36c90b904d2c"
---

Molti editor offrono una «mappatura Emacs» che associa una manciata di combinazioni ai propri comandi. Editora costruisce il modello sottostante, così i concetti a cui un utente Emacs ricorre senza pensarci sono funzioni vere, non alias di scorciatoie. Tutte le combinazioni qui sotto sono nella mappatura Emacs, quella predefinita; gli stessi comandi sono nella palette e si possono associare a tasti nelle altre quattro mappature.

## Kill e yank

Il kill ring conserva gli ultimi 120 kill, i kill consecutivi si uniscono in un’unica voce, e il ring è condiviso con gli appunti di sistema in entrambe le direzioni.

- **Kill**: `C-k` riga, `M-d` parola, `M-backspace` parola all’indietro, `C-S-backspace` riga intera, `M-z` fino al carattere, `C-M-k` sexp.
- **Yank**: `C-y` esegue lo yank, e `M-y` scorre all’indietro nel ring.

## Mark, rettangoli e registri

- **Il mark**: `C-space` lo imposta, `C-x C-space` torna indietro nel ring, `C-x h` seleziona l’intero buffer. Il ring è per buffer, e i mark restano sul loro testo mentre modifichi.
- **Rettangoli**: l’intera famiglia `C-x r` lavora sulle colonne tra point e mark: kill, copia, yank, eliminazione, svuotamento, apertura, string-rectangle e numerazione delle righe, ciascuna un unico passo di annullamento.
- **Registri di testo**: `C-x r s` copia la regione in un registro di un carattere, e `C-x r i` lo inserisce.
- **Registri di posizione**: `C-x r space` salva point, e `C-x r j` ci torna, aprendo il file se è chiuso. La posizione segue le modifiche al suo file.
- **Modifica: Elenca registri** li mostra tutti. I registri durano per la sessione, un insieme per finestra.

## Restringi, cerca e muoviti

- **Narrowing**: `C-x n n`, `C-x n d` e `C-x n f` restringono alla regione, al defun o a una regione di folding, e `C-x n w` allarga. Ricerca, sostituzione e macro vedono solo la parte ristretta; il salvataggio scrive l’intero file. Consulta [Narrowing strutturale](/features/structure-narrowing/).
- **Ricerca incrementale**: `C-s` e `C-r`, ripetendo la combinazione per passare da una corrispondenza all’altra.
- **Query-replace**: `M-S-5` (il `M-%` di Emacs) e `C-M-S-5` per la forma con regexp, con le solite risposte `y`, `n`, `!`, `.` e `q`.
- **Occur**: `M-s o` elenca ogni riga corrispondente nel buffer.
- **Sexp e defun**: `C-M-f` e `C-M-b` si muovono per sexp, `C-M-space` ne seleziona una, `C-M-a` e `C-M-e` saltano all’inizio e alla fine di un defun.
- **Salto per etichetta**: `M-g j` e `M-g S-l` saltano a qualsiasi carattere o riga visibile digitandone l’etichetta, nello spirito di avy.

## Ripeti e registra

- **Argomenti prefisso**: `C-u` ripete il comando successivo, come in `C-u 5 C-n`, oppure `C-u 40 -` per una fila di trattini.
- **Macro da tastiera**: `F3` registra, `F4` si ferma, `C-x e` riproduce, e una macro salvata diventa un comando che puoi associare a un tasto. Consulta [Macro da tastiera](/features/macros/).
- **M-x** trova qualsiasi comando per nome, con la sua descrizione e il suo tasto, e una riga in grigio spiega perché un comando non può essere eseguito. Consulta il [nucleo basato sui comandi](/features/command-driven-core/).

## Il resto della memoria muscolare

- **Trasposizione**: `C-t`, `M-t` e `C-x C-t`.
- **Riempimento**: `M-q` riempie un paragrafo fino alla colonna di riempimento, con auto-fill facoltativo.
- **Maiuscole e minuscole**: `M-u`, `M-l` e `M-c`.
- **Spazi e righe**: `M-\`, `M-space`, `C-x C-o`, `C-o` e `M-S-6` (il `M-^` di Emacs).
- **Commenti e abbreviazioni**: `M-;` commenta, `C-x a g` definisce un’abbreviazione e `C-x a e` la espande.
- **Tirarsi indietro**: `C-g` annulla qualsiasi cosa.

## Cosa fa Editora in modo diverso

- **Niente Elisp.** Editora risponde a «sa fare X?» [eseguendo gli strumenti che hai installato](/features/doctor/): il tuo `git`, il tuo `ripgrep`, i tuoi language server. Lo estendi con i [plugin](/features/plugins/) e il sistema dei comandi, quindi non sostituisce una configurazione Emacs messa a punto.
- **Scopribile per impostazione predefinita.** Ogni azione ha un titolo e una descrizione, le Impostazioni sono una vera finestra con caselle di controllo, e non dovrebbe servirti il manuale per trovare una funzione.
- **Una scelta predefinita, non un obbligo.** Sono incluse altre quattro [mappature](/features/keymaps/) complete, e qualsiasi comando può essere riassociato.
- **Finestre moderne.** Schede, finestre strumenti, un albero del progetto, il trascinamento e un mouse che funziona sostituiscono il modello di buffer e finestre di Emacs.

## Limiti del porting

- `C-u` ripete invece di passare un vero argomento numerico, quindi un argomento negativo non inverte un movimento.
- I rettangoli contano le colonne in caratteri, quindi una tabulazione conta come una.
- I registri numerici, di rettangolo e di configurazione delle finestre, un mark ring globale tra buffer e dabbrev non sono supportati; `M-/` apre invece il completamento.

Sfoglia l’[elenco dei comandi](/commands/) o le [scorciatoie da tastiera](/keybindings/). Consulta la [guida al modello di editing di Emacs](/docs/editing/#the-emacs-editing-model).
