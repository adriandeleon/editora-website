---
title: "Verschlüsselte Dateien"
summary: "Öffnen, bearbeiten und speichern Sie mit GnuPG verschlüsselte <code>.gpg</code>-, <code>.pgp</code>- und <code>.asc</code>-Dateien als den Text darin, mit Ihrem eigenen <code>gpg</code> und Schlüsselbund. Der Klartext landet nie auf der Festplatte."
description: "Bearbeiten Sie mit GnuPG verschlüsselte .gpg-, .pgp- und .asc-Dateien als Klartext, mit Ihrem eigenen gpg und Schlüsselbund. Der Klartext landet nie auf der Festplatte."
alt: "README.md verschlüsseln: die Empfängerauswahl mit zwei gewählten Personen, ein Menü Format und eine Schaltfläche Für 2 Personen verschlüsseln"
source: "98d217b4901c"
---

---
---
Öffnen Sie `notes.md.gpg`, und Sie bearbeiten eine Markdown-Datei, mit Markdown-Hervorhebung und Vorschau. Speichern verschlüsselt sie wieder, für dieselben Personen und im selben Format, bevor irgendetwas die Festplatte erreicht; ein Speichern, das nicht verschlüsselt werden kann, schreibt nichts und nennt den Grund. Editora verwendet das `gpg`, das Sie schon haben, mit Ihrem Schlüsselbund, Ihren Vertrauenseinstellungen, Smartcards und dem Passphrase-Cache, und verlangt nie, dass Sie einen Schlüssel exportieren.

- **Datei verschlüsseln…** schreibt die aktive Datei verschlüsselt neben das Original (`notes.md` → `notes.md.gpg`, oder `.asc` für ASCII-Armor), und Speichern unter mit einem `.gpg`- oder `.asc`-Namen tut dasselbe. Das unverschlüsselte Original bleibt, bis Sie **Original in den Papierkorb** oder **Behalten** wählen.
- Die **Empfängerauswahl** legt fest, wer die Datei öffnen kann: öffentliche Schlüssel von Personen aus Ihrem Schlüsselbund, standardmäßig auch Ihr eigener, oder eine Passphrase. Ein Schlüssel, den Sie nicht verifiziert haben, zeigt seinen Fingerabdruck, und die `.gpg-id`-Datei eines Ordners, wie sie der Passwortmanager `pass` schreibt, legt die Standardempfänger fest.
- Der Tab trägt ein Schloss, und die Statusleiste zeigt, für wen die Datei verschlüsselt ist. **Datei sperren** entfernt den Text aus dem Speicher, bis Sie sie wieder entschlüsseln, und beim Start wiederhergestellte Tabs bleiben gesperrt, bis Sie Enter drücken, sodass der Start nie eine Reihe von Passphrasen abfragt.
- **Auswahl verschlüsseln…** und **Block an der Einfügemarke entschlüsseln** behandeln eine ASCII-Armor-Nachricht inmitten von sonst unverschlüsseltem Text, und **Text klarsignieren**, **Datei signieren (separat)** und **Signatur prüfen** signieren und prüfen Text und Dateien.

Solange eine verschlüsselte Datei geöffnet ist, hält Editora ihren Text aus der Absturz-Wiederherstellung, dem lokalen Verlauf, persönlichen Notizen, Git-Änderungsbalken und Blame, der HTML-Live-Vorschau, Agenten und KI-Aktionen heraus, und aus Sprachservern, sofern Sie es nicht erlauben. Export, Drucken und externe Werkzeuge fragen vorher nach. Dateien in einem [entfernten Projekt](/features/remote-sftp/) werden auf Ihrem Computer entschlüsselt, wo Ihre Schlüssel sind.

Siehe den [Leitfaden zu verschlüsselten Dateien](/docs/encrypted-files/).
