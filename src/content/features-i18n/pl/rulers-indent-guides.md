---
title: "Linijki i prowadnice wcięć"
summary: "Linijki w dowolnych kolumnach, z osobnym zestawem dla każdego języka, i delikatne prowadnice na każdym poziomie wcięcia, ciągnące się przez puste wiersze."
description: "Linijki kolumn ustawiane globalnie lub dla języka oraz prowadnice wcięć na każdym poziomie, które biegną przez puste wiersze i trzymają wyrównanie w każdej czcionce."
alt: "Plik Rusta z linijkami w kolumnach 60 i 80 i prowadnicami wcięć wzdłuż każdego zagnieżdżonego bloku"
source: "b69830c7c5cb"
---

Od razu widzisz limit długości wiersza i to, do którego bloku należy wiersz, w każdym pliku, czcionce i przy każdym rozmiarze tabulacji.

## Linijki

- **Dowolne kolumny.** Domyślnie jedna linijka w kolumnie 80, albo tyle, ile chcesz, na przykład `80, 120`, ustawione w **Ustawienia → Edytor → Wyświetlanie** lub poleceniem **Edytor: Ustaw linijki…**.
- **Dla języka.** Nadaj typowi pliku własne kolumny, na przykład `java: 100; python: 79, 88`, poleceniem **Edytor: Ustaw linijki dla tego języka…**. Język bez kolumn nie pokazuje linijek.
- **Z projektu.** `max_line_length` z [`.editorconfig`](/features/editorconfig/) zastępuje pierwszą linijkę, a `off` ukrywa wszystkie.

## Prowadnice wcięć

- **Linia na każdym poziomie** wcięcia, dzięki czemu łatwo śledzić zagnieżdżone bloki. Prowadnice biegną przez puste wiersze wewnątrz bloku, używają kolorów motywu i pomijają zwinięte wiersze.
- **Zawsze w swoich kolumnach**, mierzone na podstawie rozłożonego tekstu, więc pozostają wyrównane przy tabulatorach dowolnej szerokości, w czcionce proporcjonalnej i gdy numery wierszy się poszerzają.
- **Tanie przy każdym rozmiarze.** Ich koszt zależy od wierszy na ekranie, a nie od długości pliku.

Oba elementy chowają się w [trybie Zen](/features/zen-mode/) i [trybie uproszczonego interfejsu](/features/simple-ui-mode/), a zostają w [trybie eksperta](/features/expert-mode/). Pokazuj je i ukrywaj poleceniami **Widok: Przełącz linijki** i **Widok: Przełącz prowadnice wcięć**.

**Domyślnie włączone.** Wyłączysz je w **Ustawienia → Edytor → Wyświetlanie**. Zobacz [przewodnik po linijkach i prowadnicach wcięć](/docs/configuration/#rulers-and-indent-guides).
