---
title: "Erfenis van Emacs"
summary: "Het bewerkings<em>model</em> van Emacs, niet alleen de sneltoetsen: een kill-ring en een mark-ring, registers, <code>C-x r</code>-rechthoeken, narrowing, query-replace, <kbd>C-u</kbd>-prefixargumenten en structurele beweging per sexp. Emacs is het standaardsneltoetsenschema."
description: "Het bewerkingsmodel van Emacs in Editora: kill-ring, mark-ring, registers, C-x r-rechthoeken, narrowing, query-replace, C-u-prefixargumenten en beweging per sexp."
alt: "Het opdrachtpalet gefilterd op \"kill\", met de kill-opdrachten van Emacs en hun toetscombinaties"
source: "36c90b904d2c"
---

Veel editors leveren een "Emacs-sneltoetsenschema" dat een handvol toetscombinaties op hun eigen opdrachten afbeeldt. Editora bouwt het model eronder, zodat de concepten waar een Emacs-gebruiker zonder nadenken naar grijpt echte functies zijn, geen sneltoetsaliassen. Elke toetscombinatie hieronder zit in het Emacs-sneltoetsenschema, de standaard; dezelfde opdrachten staan in het palet en zijn te koppelen in de andere vier sneltoetsenschema's.

## Kill en yank

De kill-ring bewaart de laatste 120 kills, opeenvolgende kills worden samengevoegd tot één item, en de ring wordt in beide richtingen gedeeld met het systeemklembord.

- **Kill**: `C-k` regel, `M-d` woord, `M-backspace` woord achterwaarts, `C-S-backspace` hele regel, `M-z` tot aan teken (zap to char), `C-M-k` sexp.
- **Yank**: `C-y` plakt (yank), en `M-y` gaat terug door de ring.

## Mark, rechthoeken en registers

- **De mark**: `C-space` zet hem, `C-x C-space` gaat terug door de ring, `C-x h` markeert de hele buffer. De ring is per buffer, en marks blijven bij hun tekst terwijl je bewerkt.
- **Rechthoeken**: de volledige `C-x r`-familie werkt op de kolommen tussen point en mark: knippen (kill), kopiëren, plakken (yank), verwijderen, leegmaken, openen, string-rectangle en number-lines, elk als één stap om ongedaan te maken.
- **Tekstregisters**: `C-x r s` kopieert het gebied naar een register van één teken, en `C-x r i` voegt het in.
- **Positieregisters**: `C-x r space` bewaart point, en `C-x r j` springt terug en opent het bestand als het gesloten is. De positie volgt de bewerkingen in het bestand.
- **Bewerken: Registers tonen** laat ze allemaal zien. Registers blijven de hele sessie bestaan, één set per venster.

## Beperken, zoeken en bewegen

- **Narrowing**: `C-x n n`, `C-x n d` en `C-x n f` beperken tot het gebied, de defun of een vouwgebied, en `C-x n w` heft de beperking op. Zoeken, vervangen en macro's zien alleen het beperkte deel; opslaan schrijft het hele bestand. Zie [Structuur beperken](/features/structure-narrowing/).
- **Incrementeel zoeken**: `C-s` en `C-r`, waarbij je de toetscombinatie herhaalt om door de treffers te stappen.
- **Query-replace**: `M-S-5` (`M-%` in Emacs) en `C-M-S-5` voor de vorm met reguliere expressies, met de gebruikelijke antwoorden `y`, `n`, `!`, `.` en `q`.
- **Occur**: `M-s o` toont elke overeenkomende regel in de buffer.
- **Sexps en defuns**: `C-M-f` en `C-M-b` bewegen per sexp, `C-M-space` markeert er een, `C-M-a` en `C-M-e` springen naar het begin en einde van een defun.
- **Springen via label**: `M-g j` en `M-g S-l` springen naar elk zichtbaar teken of elke zichtbare regel door het label ervan te typen, in de geest van avy.

## Herhalen en opnemen

- **Prefixargumenten**: `C-u` herhaalt de volgende opdracht, zoals in `C-u 5 C-n`, of `C-u 40 -` voor een rij streepjes.
- **Toetsenbordmacro's**: `F3` neemt op, `F4` stopt, `C-x e` speelt af, en een opgeslagen macro wordt een opdracht die je kunt koppelen. Zie [Toetsenbordmacro's](/features/macros/).
- **M-x** vindt elke opdracht op naam, met de beschrijving en toets erbij, en een grijze regel vertelt waarom een opdracht niet kan worden uitgevoerd. Zie [opgebouwd rond opdrachten](/features/command-driven-core/).

## De rest van het spiergeheugen

- **Verwisselen**: `C-t`, `M-t` en `C-x C-t`.
- **Vullen**: `M-q` vult een alinea tot de vulkolom, met optioneel auto-fill.
- **Hoofdletters**: `M-u`, `M-l` en `M-c`.
- **Witruimte en regels**: `M-\`, `M-space`, `C-x C-o`, `C-o` en `M-S-6` (`M-^` in Emacs).
- **Commentaar en afkortingen**: `M-;` zet commentaar, `C-x a g` definieert een afkorting en `C-x a e` vouwt haar uit.
- **Terugkrabbelen**: `C-g` annuleert alles.

## Wat Editora anders doet

- **Geen Elisp.** Editora beantwoordt "kan het X?" door [de tools te gebruiken die je hebt geïnstalleerd](/features/doctor/): je eigen `git`, je eigen `ripgrep`, je eigen taalservers. Je breidt het uit met [plug-ins](/features/plugins/) en het opdrachtensysteem, dus het vervangt geen tot in de puntjes afgestelde Emacs-configuratie.
- **Standaard vindbaar.** Elke actie heeft een titel en een beschrijving, Instellingen is een echt venster met selectievakjes, en je zou de handleiding niet nodig moeten hebben om een functie te vinden.
- **Een standaard, geen verplichting.** Er worden vier andere complete [sneltoetsenschema's](/features/keymaps/) meegeleverd, en elke opdracht kan opnieuw gekoppeld worden.
- **Moderne vensters.** Tabbladen, toolvensters, een projectboom, slepen en neerzetten en een werkende muis vervangen het buffer- en venstermodel van Emacs.

## Grenzen van de overzetting

- `C-u` herhaalt in plaats van een echt numeriek argument door te geven, dus een negatief argument keert een beweging niet om.
- Rechthoeken tellen tekenkolommen, dus een tab telt als één.
- Registers voor getallen, rechthoeken en vensterconfiguraties, een globale mark-ring over buffers heen en dabbrev worden niet ondersteund; `M-/` opent in plaats daarvan de aanvulling.

Blader door de [lijst met opdrachten](/commands/) of de [sneltoetsen](/keybindings/). Zie de [handleiding Het bewerkingsmodel van Emacs](/docs/editing/#the-emacs-editing-model).
