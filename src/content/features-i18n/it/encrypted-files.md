---
title: "File cifrati"
summary: "Apri, modifica e salva file <code>.gpg</code>, <code>.pgp</code> e <code>.asc</code> cifrati con GnuPG come il testo che contengono, con il tuo <code>gpg</code> e il tuo portachiavi. Il testo in chiaro non arriva mai sul disco."
description: "Modifica file .gpg, .pgp e .asc cifrati con GnuPG come testo in chiaro, con il tuo gpg e il tuo portachiavi. Il testo in chiaro non arriva mai sul disco."
alt: "Cifratura di README.md: il selettore dei destinatari con due persone scelte, un menu Formato e un pulsante Cifra per 2 persone"
source: "98d217b4901c"
---

---
---
Apri `notes.md.gpg` e modifichi un file Markdown, con evidenziazione e anteprima Markdown. Salva lo cifra di nuovo, per le stesse persone e nello stesso formato, prima che qualcosa arrivi sul disco; un salvataggio che non si può cifrare non scrive nulla e ne spiega il motivo. Editora usa il `gpg` che hai già, con il tuo portachiavi, le impostazioni di fiducia, le smartcard e la cache delle passphrase, e non ti chiede mai di esportare una chiave.

- **Cifra file…** scrive il file attivo cifrato accanto all’originale (`notes.md` → `notes.md.gpg`, o `.asc` per l’armatura ASCII), e Salva con nome verso un nome `.gpg` o `.asc` fa lo stesso. L’originale in chiaro resta finché non scegli **Sposta l’originale nel cestino** o **Tienilo**.
- Il **selettore dei destinatari** sceglie chi può aprire il file: le chiavi pubbliche delle persone nel tuo portachiavi, la tua inclusa per impostazione predefinita, oppure una passphrase. Una chiave che non hai verificato mostra la sua impronta, e il file `.gpg-id` di una cartella, come lo scrive il gestore di password `pass`, imposta i destinatari predefiniti.
- La scheda ha un lucchetto, e la barra di stato dice per chi è cifrato il file. **Blocca il file** toglie il testo dalla memoria finché non lo decifri di nuovo, e le schede ripristinate all’avvio restano bloccate finché non premi Invio, così l’avvio non ti chiede mai una serie di passphrase.
- **Cifra la selezione…** e **Decifra il blocco al cursore** gestiscono un messaggio con armatura dentro un testo per il resto in chiaro, e **Firma il testo in chiaro**, **Firma il file (firma separata)** e **Verifica la firma** firmano e verificano testo e file.

Mentre un file cifrato è aperto, Editora tiene il suo testo fuori dal recupero dopo arresto anomalo, dalla Cronologia locale, dalle note personali, dalle barre delle modifiche Git e dal blame, dall’anteprima HTML live, dagli agenti e dalle azioni IA, e dai language server a meno che tu non lo consenta. Esportazione, stampa e strumenti esterni chiedono prima. I file in un [progetto remoto](/features/remote-sftp/) vengono decifrati sul tuo computer, dove si trovano le tue chiavi.

Consulta la [guida ai file cifrati](/docs/encrypted-files/).
