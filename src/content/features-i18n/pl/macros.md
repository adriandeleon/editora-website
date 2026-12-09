---
title: "Makra klawiaturowe"
summary: "Nagraj sekwencję edycji i odtwórz ją: w mapie klawiszy Emacs <kbd>F3</kbd> rozpoczyna, <kbd>F4</kbd> kończy, a <kbd>C-x e</kbd> odtwarza. Nadawaj makrom nazwy, zapisuj je i przypisuj im skróty."
description: "Nagrywaj makra klawiaturowe z poleceń i wpisanego tekstu, odtwarzaj je jako jeden krok cofania i zapisuj nazwane makra, które stają się poleceniami ze skrótami."
alt: "Paleta poleceń przefiltrowana po \"macro\", z poleceniami makr i skrótami F3, F4 i C-x e"
source: "4420260b2637"
---

Gdy tę samą edycję trzeba wykonać czterdzieści razy, zrób ją raz i pozwól Editorze ją powtórzyć. Makro nagrywa uruchamiane polecenia i wpisywany tekst, a potem odtwarza je dokładnie, łącznie z automatycznym wcięciem i automatycznym zamykaniem nawiasów.

## Nagrywanie i odtwarzanie

- **Nagrywanie**: w mapie klawiszy Emacs `F3` rozpoczyna nagrywanie, a `F4` je kończy; `Esc` anuluje i zachowuje poprzednie makro.
- **Odtwarzanie**: `C-x e` odtwarza ostatnie makro, a **Makro: Odtwórz ostatnie N razy** powtarza je tyle razy, ile chcesz.
- **Liczy się wszystko, co robisz**: tekst wpisany w pasek wyszukiwania, monit lub listę wyboru też jest nagrywany, więc wyszukiwanie odtwarza się jako wyszukiwanie.
- **Jeden krok cofania**: całe odtworzenie cofa się za jednym razem.

## Zachowaj udane

- **Makro: Nazwij i zapisz ostatnie** zachowuje makro między sesjami.
- **Każde zapisane makro jest osobnym poleceniem**, więc pojawia się w palecie i można mu przypisać skrót w **Ustawienia → Mapy klawiszy**.
- **Makro: Uruchom zapisane** i **Makro: Usuń zapisane** pozwalają wybrać spośród zapisanych makr.

W mapach klawiszy CUA i Sublime Text `F3` to Znajdź, więc w CUA nagrywanie rozpoczyna i kończy `Ctrl+Shift+R` (`Cmd+Shift+R` na macOS), a w Sublime Text odtwarza `Ctrl+Shift+Q`. W każdej mapie klawiszy polecenia makr są w palecie.

Zobacz [przewodnik po makrach](/docs/macros/#record-and-replay).
