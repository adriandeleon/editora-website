---
title: "Autovervollständigung"
summary: "Vervollständigung beim Tippen: ein Popup für Code (LSP + Snippets) und Inline-Geistertext für Fließtext. Auslösen mit <kbd>C-M-i</kbd> / <kbd>M-/</kbd>."
description: "Ein Vervollständigungs-Popup, das für Code Ergebnisse des Sprachservers und Snippets zusammenführt, und Inline-Geistertext-Vorschläge für Fließtext."
alt: "Eine Platzhalterillustration eines Editors mit blassen Codezeilen und dem Wort Autocomplete"
source: "7988251ce0fe"
---

Vervollständigung spart Tastenanschläge und den Weg in die Dokumentation: Editora schlägt beim Tippen vor, was als Nächstes kommt, im Code aus Ihrem Sprachserver und Ihren Snippets, im Fließtext aus einer Wortliste.

- **Ein Popup im Code** führt Ergebnisse des Sprachservers und Snippets zusammen; Enter oder Tab übernimmt.
- **Die ganze Liste**: Alles, was der Server anbietet, wird aufgeführt, sodass `os.` in Python alle Elemente des Moduls zeigt.
- **Dokumentation neben der Liste** zeigt Signatur und Dokumentation des markierten Eintrags und wird bei einer langen Signatur breiter.
- **Snippets** starten eine Tabstopp-Sitzung, sodass Tab durch die auszufüllenden Felder springt.
- **Importe kommen mit**: Wenn Sie einen Java-Eintrag übernehmen, wird sein Import hinzugefügt, und ein einziges Rückgängig nimmt beides zurück.
- **Ein langsamer Server sagt Bescheid**: Eine Zeile wie „Warte auf Pyright …“ steht da, bis seine Antwort eintrifft.
- **Geistertext im Fließtext** vervollständigt das Wort, das Sie gerade tippen, in reinem Text und Markdown als gedämpftes Suffix; Tab übernimmt es.

Die Vervollständigung erscheint beim Tippen. Um sie anzufordern, drücken Sie `C-M-i` oder `M-/` in der Emacs-Tastenbelegung oder `Ctrl+Space` in den anderen.

**Standardmäßig an.** Schalten Sie sie unter **Einstellungen → Code-Vervollständigung** aus, wo Wörter, Snippets und Mermaid-Schlüsselwörter jeweils einen eigenen Schalter haben. Siehe den [Sprachen-Leitfaden](/docs/languages/#autocomplete).
