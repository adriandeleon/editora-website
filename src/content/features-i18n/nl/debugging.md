---
title: "Debuggen (DAP)"
summary: "Volledig debuggen voor Java, Python, JavaScript, TypeScript, Groovy, Kotlin, Clojure, Scala, Go, Rust, C, C++, C#, Ruby, PHP, Bash, PowerShell, Elixir, Dart en Lua: breakpoints, stap in/over/uit, watches, waarden instellen, uitvoeren tot cursor, inline waarden, Debuggeschiedenis en een interactieve console."
description: "Debug 20 talen via het Debug Adapter Protocol: breakpoints van elke soort, stappen, watches, inline waarden, Debuggeschiedenis en geheugenweergaven."
alt: "Een Java-programma gepauzeerd op een breakpoint, met inline waarden en de call stack en variabelen in het venster Debuggen"
source: "776cb181886f"
---

Stop een programma waar het misgaat, lees de waarden en stap erdoorheen, in één venster Debuggen dat in elke taal op dezelfde manier werkt.

## Een sessie starten

**Debuggen: Starten / Hervatten** is `C-c C-d d` in het Emacs-sneltoetsenschema en `F5` in de sneltoetsenschema's CUA, Sublime Text en VS Code (zie de [sneltoetsen](/keybindings/) voor IntelliJ IDEA). Het bouwt eerst en stopt bij compileerfouten.

- **Bestand debuggen** in het rechtsklikmenu van de editor debugt het bestand waarin je zit.
- **Test bij cursor debuggen** debugt één test, in JUnit, pytest, Go, Rust, Jest, RSpec, PHPUnit en de meeste andere frameworks.
- **Webapps** worden gedebugd terwijl ze geserveerd worden: Django, Flask, FastAPI, Rails, PHP en Electron.
- **Debuggen in browser…** opent een pagina in Chrome, Edge of Firefox onder de debugger.
- **`launch.json` van VS Code** start zoals in VS Code, compounds en `preLaunchTask` inbegrepen.
- **Meerdere sessies** draaien tegelijk, elk in een eigen tabblad.
- **Aan proces koppelen…** toont de programma's op deze machine die je kunt debuggen, en Stoppen laat het gekozen programma doordraaien.
- **Koppelen aan extern programma…** debugt een C-, C++- of Rust-programma onder gdbserver of lldb-server op een andere machine, en **Koppelen aan externe Delve…** een Go-programma onder Delve.
- **Coredump openen…** opent wat een gecrasht Go-, C-, C++- of Rust-programma heeft achtergelaten.

## Breakpoints zetten

**Debuggen: Breakpoint in-/uitschakelen** is `C-c C-b` in het Emacs-sneltoetsenschema en `F9` in de sneltoetsenschema's CUA, Sublime Text en VS Code.

- **Voorwaarden en hit-aantallen** bepalen wanneer een breakpoint stopt, en een **tijdelijk** breakpoint verwijdert zichzelf na een hit.
- **Logpoints** drukken een bericht af zonder te stoppen; Shift+klik in de marge om er een toe te voegen.
- **Getriggerde** breakpoints wachten op een ander breakpoint, en **opnamebreakpoints** noteren de stop en laten het programma doorgaan.
- **Inline breakpoints** stoppen op de plek van de cursor in een regel, niet aan het begin van de regel.
- **Lambda-, methode- en veldbreakpoints** stoppen binnen een lambda, bij het betreden van een Java-methode of wanneer een veld verandert.
- **Exception-breakpoints** stoppen bij de exceptions die je noemt, zoals `java.io.*`, en een kaart onder de regel die de exception gooide, toont wat er gegooid werd.
- **Filters** beperken een breakpoint tot bepaalde threads, aanroepers of één gemarkeerd object.
- **Groepen** schakelen een set breakpoints samen, en met **exporteren en importeren** deel je ze.

## Door de code stappen

- **Stap in, Stap over en Stap uit**, met de tijd die elke stap kostte achter de regel.
- **Uitvoeren tot cursor**, of **Uitvoeren tot cursor forceren** voorbij elk breakpoint.
- **Hier niet in stappen…** laat Stap in over een klasse, package, module of bestand heen gaan.
- **Slim instappen…** kiest de aanroep om in te stappen, en **Stackframe herstarten** voert een functie opnieuw uit.
- **Hot code replace** laadt een opgeslagen Java-wijziging in het draaiende programma.
- **Stap terug** voert C en C++ achteruit uit op GDB zodra **Debuggen: Uitvoering opnemen** aanstaat.
- **Pauzeer of hervat één thread** terwijl de andere doorlopen.

## Waarden bekijken

- **Inline waarden** volgen elke regel tijdens een pauze, en zweven klapt een waarde uit als boom.
- **De boom Variabelen** markeert wat de laatste stap veranderde en bewerkt een waarde ter plekke.
- **Expressie evalueren** voert code uit in het gestopte frame, in een eigen venster of met Alt+klik.
- **De console van Debuggen** klapt de velden van een object ter plekke uit en vouwt `console.group` in.
- **Watches en vastgezette waarden** worden bij elke stop bijgewerkt; een vastgezette waarde staat aan het einde van haar regel.
- **Autos** toont de waarden die de gestopte regel gebruikt, en na een Stap uit staat de returnwaarde erbij waar de debugger die meldt.
- **Waarde tonen als** toont een getal hexadecimaal, binair, octaal of als teken.
- **Typerenderers** tonen een type zoals jij wilt, bijvoorbeeld een `Money` als `12.50 EUR`.
- **Weergeven als tabel** opent een lijst of map als sorteerbare tabel, en een pandas DataFrame of numpy-array als zijn rijen.
- **Object markeren** geeft een object een label, en **Weergeven als JSON of XML** maakt een string overzichtelijk.

## Terugkijken en dieper kijken

- **Debuggeschiedenis** toont een eerdere stop zoals die was, met de stack, waarden en watches.
- **Threaddump** toont de stack van elke thread, zelfs in een programma dat vastloopt, en **Parallelle stacks** tekent ze als één boom.
- **Disassembly- en geheugenweergaven** stappen per instructie en bewerken bytes in C, C++, Rust en Go.
- **Geladen bronnen** opent code zonder bestand, zoals `eval`-code, op de plek waar die stopt.

## Talen en adapters

De debugger van elke taal wordt apart geïnstalleerd: de kaart ervan in **Instellingen → Debugging** vertelt of hij gevonden is en biedt **Installeren…** aan. **Debuggen: Debugadapters bewerken** voegt elke andere debugger toe die het Debug Adapter Protocol spreekt. Elke pagina onder [Talen](/docs/languages/) vertelt wat de debugger van die taal ondersteunt.

**Standaard aan.** Zet het uit in **Instellingen → Debugging**. Zie de [handleiding Debuggen](/docs/debugging/#start-debugging).
