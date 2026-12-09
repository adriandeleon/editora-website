---
title: "Externe bestanden (SFTP)"
summary: "Bewerk bestanden op een externe host via SSH/SFTP, elke externe map een project in een eigen venster, en voer Git, builds, tests, taalservers en debuggers uit op de host, in een container of in een WSL-distributie."
description: "Bewerk een externe map via SSH en SFTP als project, en voer Git, builds, tests, taalservers en debuggers uit op de host, in een container of in WSL."
alt: "Het formulier Verbinden met SFTP met velden voor host, poort, gebruiker, authenticatie, sleutelbestand en pad"
source: "9136fd8daebf"
---

---
---
Open een map op een server en werk erin alsof hij op je eigen machine staat: Editora bewerkt de bestanden via SSH en voert je tools uit op de host, dus er hoeft niets heen en weer gekopieerd te worden.

## Verbinden

- **Extern: Verbinden met SFTP…** opent de externe map als [project](/features/projects/) in een eigen venster. Bij opnieuw openen wordt gevraagd om verbinding te maken, en je tabbladen komen terug.
- **Opgeslagen sites** staan in het toolvenster **Externe sites** (`M-g r` in het Emacs-sneltoetsenschema), in **Instellingen → Extern** en op de welkomstpagina.
- **Logt in zoals `ssh`**: eerst de sleutels van je SSH-agent, zodat beveiligingssleutels en smartcards werken, dan de sleutels die `~/.ssh/config` noemt, dan je standaardsleutels. Een sleutelbestand of wachtwoord werkt ook.
- **Leest `~/.ssh/config`**: de hosts daaruit worden in het formulier aangeboden, en ProxyJump en Include worden gevolgd.
- **Vraagt tijdens het inloggen** om een wachtwoord, wachtwoordzin of 2FA-code, en slaat nooit geheimen op.

## Werken op de host

Bewerken, markering, zoeken, bladwijzers, notities en voorbeelden werken allemaal op externe bestanden, en Opslaan schrijft direct terug. Op een host die je toestaat opdrachten uit te voeren, wat Editora één keer per host vraagt, draaien de tools daar via dezelfde verbinding:

- **Git en `gh`**, met de eigen repository van de host.
- **Zoeken in bestanden** met de ripgrep van de host, in één opdracht in plaats van elk bestand te lezen.
- **Uitvoeren, builds en tests**, met uitvoer en Stoppen zoals bij een lokale build.
- **Taalservers en debuggers** voor Python, JavaScript en Java.
- **Een [terminal](/features/terminal/)** op de host, in de projectmap.
- **Wijzigingen van buitenaf**, zoals een `git pull` op de host, werken de boom, Git en geopende bestanden bij.

## Tools in een container of WSL

Een project op deze machine kan zijn tools elders laten draaien terwijl je de bestanden hier bewerkt:

- **Een container**: de Docker- of Podman-container waarin de map met een bind mount is gekoppeld, gevonden via de dev container of gekozen met **Containers: Tools van dit project in een container uitvoeren…**.
- **WSL**: op Windows de distributie waarin een `\\wsl.localhost\…`-map staat.

Git, Uitvoeren, builds, tests, taalservers en debuggers draaien dan daar, met hun eigen PATH, omgeving en gebruiker. Editora vraagt het één keer per container of distributie, en **Containers: Tools van dit project hier uitvoeren** gaat terug.

Zie de [handleiding Externe bestanden](/docs/remote/).
