---
title: "EditorConfig"
summary: "Rispetta il <code>.editorconfig</code> di un progetto: stile/dimensione dell’indentazione, larghezza della tabulazione, fine riga, charset, lunghezza massima della riga e, al salvataggio, rimozione degli spazi finali / newline finale. Attivo per impostazione predefinita."
description: "Editora segue il .editorconfig di un progetto: indentazione, larghezza della tabulazione, fine riga, charset, lunghezza massima della riga, spazi finali e newline finale."
alt: "Un file .editorconfig con sezioni per tutti i file, Java, XML, JSON e YAML"
source: "aa02d7709c80"
---

Editora legge il `.editorconfig` di un progetto, così i tuoi file seguono automaticamente le convenzioni del progetto. All’apertura di un file individua la configurazione più vicina, risalendo l’albero delle cartelle fino a un file con `root = true`, e vince la cartella più vicina.

Rispetta le chiavi più comuni:

- **`indent_style`** / **`indent_size`** / **`tab_width`**: Tab e Invio le seguono, e così i nuovi file creati dai modelli.
- **`end_of_line`** e **`charset`** (utf-8, utf-8-bom, latin1, utf-16le/be), mantenuti tra lettura e salvataggio. Una codifica che scegli tu per un file ([Riapri o Salva con codifica](/features/file-encodings/)) ha la precedenza.
- **`max_line_length`**, che imposta il primo [righello](/features/rulers-indent-guides/) (`off` li nasconde tutti).
- Al salvataggio, **`trim_trailing_whitespace`** e **`insert_final_newline`**.

Gli script di shell mantengono i fine riga LF e nessun byte-order mark: `end_of_line = crlf` e `charset = utf-8-bom` non vengono applicati, perché bash non può eseguire uno script del genere.

Senza un `.editorconfig`, si applica comunque una preferenza globale **Stile di indentazione** (Rileva / Spazi / Tabulazioni). **Vista: Attiva/disattiva supporto EditorConfig** attiva o disattiva EditorConfig dalla palette.

**Attivo per impostazione predefinita.** Disattivalo in **Impostazioni → Editor**. Consulta la [guida a EditorConfig](/docs/editorconfig/#supported-keys).
