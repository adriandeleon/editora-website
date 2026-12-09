---
title: "Plug-ins"
summary: "Erweitern Sie den Editor um Befehle, Werkzeugfenster und Integrationen. Installieren Sie aus der eingebauten signierten Registry oder schreiben Sie eigene (in Java oder als einfaches Manifest)."
description: "Befehle, Tastenkürzel und Werkzeugfenster über Plug-ins in Java oder als Manifest hinzufügen, installiert aus einer signierten Registry nach Ihrer Zustimmung."
alt: "Die Auswahl Plug-ins durchsuchen mit Plug-ins aus der Registry samt Versionen und Beschreibungen"
source: "98988844078a"
---

Plug-ins erweitern Editora, ohne es zu forken. Ein Plug-in fügt Befehle, Tastenkürzel, Werkzeugfenster, Einträge im Editormenü und Segmente in der Statusleiste hinzu.

- **Schreiben Sie eines in Java** gegen eine kleine API, oder **deklarieren Sie eines** in einem `plugin.json`-Manifest mit Ordnern voller Snippets und Vorlagen.
- **Aus der Registry installieren** mit **Plug-ins: Plug-ins durchsuchen**. Der Registry-Index ist signiert, und jeder Download wird gegen seinen SHA-256-Hash geprüft. Im Web durchsuchen Sie ihn im [Plug-in-Katalog](/plugins/).
- **Aus einer Datei installieren** mit **Plug-ins: aus Datei installieren…** für eine lokale `.zip`.

## Sie behalten die Kontrolle

Plug-ins laufen nicht in einer Sandbox, installieren Sie also nur solche, denen Sie vertrauen. Editora hilft Ihnen bei der Entscheidung:

- **Es fragt zuerst.** Der Zustimmungsdialog listet den Code eines Plug-ins, die externen Befehle, die es ausführt, und die Tastenkombinationen, die es ersetzt. Nichts wird installiert, bevor Sie zustimmen.
- **Es fragt erneut**, wenn ein Update den Code, die Befehle oder die Tastenkombinationen ändert, denen Sie zugestimmt haben.
- **Eingebautes bleibt sicher.** Die Befehle eines Plug-ins leben in einem eigenen Namensraum, daher kann es keinen eingebauten Befehl ersetzen.
- **Probleme lassen sich leicht ausschließen.** Starten Sie mit `--disable-plugins` für eine Sitzung ohne Plug-ins, und [Doctor](/features/doctor/) listet ein Plug-in, das nicht geladen oder gestartet werden konnte oder langsam gestartet ist.

**Standardmäßig aus.** Schalten Sie es unter **Einstellungen → Plug-ins** ein. Siehe den [Plug-in-Leitfaden](/docs/plugins/#installing).
