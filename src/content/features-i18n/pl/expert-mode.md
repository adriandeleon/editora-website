---
title: "Tryb eksperta"
summary: "Lżejszy tryb skupienia niż Zen: znikają pasek menu, pasek narzędzi, karty, ścieżka nawigacyjna i paski okien narzędzi, a numery wierszy, minimapa i pasek stanu zostają."
description: "Lżejszy tryb skupienia: znikają pasek menu, pasek narzędzi, karty, ścieżka nawigacyjna i paski okien, a numery wierszy, minimapa i pasek stanu zostają."
alt: "Tryb eksperta: plik Javy otoczony tylko numerami wierszy, minimapą i paskiem stanu oraz przycisk E, który wyłącza tryb"
source: "de3f0b061651"
---

Tryb eksperta usuwa elementy okna wokół edytora, a sam edytor zostawia kompletny. [Pasek menu](/features/menu-bar/), pasek narzędzi, pasek kart, ścieżka nawigacyjna, paski okien narzędzi i prowadnice białych znaków są ukryte; tam, gdzie menu dzielą pasek tytułu, tytuł i przyciski okna zostają. Numery wierszy, minimapa, linijki, prowadnice wcięć, podświetlenie bieżącego wiersza i pasek stanu zostają.

Pasuje osobom, które obsługują edytor z klawiatury i chcą odzyskać miejsce, nie tracąc orientacji w pliku. Nic nie zostaje wyłączone, więc serwery języka, Git i wszystkie polecenia działają dalej.

- Przełączysz go skrótem `C-c C-e` w mapie klawiszy Emacs, poleceniem **Widok: Przełącz tryb eksperta** z palety, w **Ustawienia → Interfejs → Tryby** albo uruchomisz w nim edytor z flagą `--expert`.
- Mały pływający przycisk **E** w rogu z powrotem go wyłącza.
- Działa w jednym oknie i nigdy nie zmienia zapisanych ustawień.
- Tryb eksperta i [tryb Zen](/features/zen-mode/) wykluczają się nawzajem: włączenie jednego wyłącza drugi.

Pozostałe trzy sposoby pracy z edytorem to [tryb Zen](/features/zen-mode/), [tryb uproszczonego interfejsu](/features/simple-ui-mode/) i [pełne IDE](/features/full-ide/).

Zobacz [przewodnik po trybach skupienia](/docs/workspace-layout/#focus-modes).
