---
title: "Entfernte Dateien (SFTP)"
summary: "Bearbeiten Sie Dateien auf einem entfernten Host über SSH/SFTP, jeder entfernte Ordner ein Projekt in einem eigenen Fenster, und führen Sie Git, Builds, Tests, Sprachserver und Debugger auf dem Host, in einem Container oder in einer WSL-Distribution aus."
description: "Einen entfernten Ordner über SSH und SFTP als Projekt bearbeiten und Git, Builds, Tests, Sprachserver und Debugger auf dem Host, in einem Container oder in WSL ausführen."
alt: "Das Formular Mit SFTP verbinden mit Feldern für Host, Port, Benutzer, Authentifizierung, Schlüsseldatei und Pfad"
source: "9136fd8daebf"
---

---
---
Öffnen Sie einen Ordner auf einem Server und arbeiten Sie darin, als läge er auf Ihrem Rechner: Editora bearbeitet die Dateien über SSH und führt Ihre Werkzeuge auf dem Host aus, sodass nichts hin- und herkopiert werden muss.

## Verbinden

- **Remote: Mit SFTP verbinden…** öffnet den entfernten Ordner als [Projekt](/features/projects/) in einem eigenen Fenster. Beim erneuten Öffnen fragt es nach der Verbindung, und Ihre Tabs kommen zurück.
- **Gespeicherte Sites** liegen im Werkzeugfenster **Remote-Sites** (`M-g r` in der Emacs-Tastenbelegung), unter **Einstellungen → Remote** und auf der Willkommensseite.
- **Meldet sich an wie `ssh`**: zuerst mit den Schlüsseln Ihres SSH-Agenten, sodass Sicherheitsschlüssel und Smartcards funktionieren, dann mit den Schlüsseln, die `~/.ssh/config` nennt, dann mit Ihren Standardschlüsseln. Eine Schlüsseldatei oder ein Passwort funktioniert ebenfalls.
- **Liest `~/.ssh/config`**: Dessen Hosts werden im Formular angeboten, und ProxyJump und Include werden befolgt.
- **Fragt bei der Anmeldung** nach Passwort, Passphrase oder 2FA-Code und speichert nie Geheimnisse.

## Auf dem Host arbeiten

Bearbeiten, Hervorhebung, Suche, Lesezeichen, Notizen und Vorschau funktionieren alle mit entfernten Dateien, und Speichern schreibt direkt zurück. Auf einem Host, auf dem Sie das Ausführen von Befehlen erlauben (Editora fragt einmal pro Host), laufen die Werkzeuge dort über dieselbe Verbindung:

- **Git und `gh`**, mit dem eigenen Repository des Hosts.
- **In Dateien suchen** mit dem ripgrep des Hosts, in einem Befehl statt durch Lesen jeder einzelnen Datei.
- **Ausführen, Builds und Tests**, mit Ausgabe und Stoppen wie bei einem lokalen Build.
- **Sprachserver und Debugger** für Python, JavaScript und Java.
- **Ein [Terminal](/features/terminal/)** auf dem Host, im Projektordner.
- **Änderungen von außen**, etwa ein `git pull` auf dem Host, aktualisieren den Baum, Git und geöffnete Dateien.

## Werkzeuge in einem Container oder in WSL

Ein Projekt auf diesem Rechner kann seine Werkzeuge woanders ausführen lassen, während Sie seine Dateien hier bearbeiten:

- **Ein Container**: der Docker- oder Podman-Container, in den der Ordner per Bind-Mount eingebunden ist, gefunden über seinen Dev-Container oder ausgewählt mit **Container: Werkzeuge dieses Projekts in einem Container ausführen…**.
- **WSL**: unter Windows die Distribution, in der ein `\\wsl.localhost\…`-Ordner liegt.

Git, Ausführen, Builds, Tests, Sprachserver und Debugger laufen dann dort, mit deren eigenem PATH, eigener Umgebung und eigenem Benutzer. Editora fragt einmal pro Container oder Distribution, und **Container: Werkzeuge dieses Projekts hier ausführen** kehrt zurück.

Siehe den [Leitfaden zu entfernten Dateien](/docs/remote/).
