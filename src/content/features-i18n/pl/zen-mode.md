---
title: "Tryb Zen"
summary: "Ukrywa wszystkie paski, numery wierszy i minimapę, zostawiając tylko tekst. Wszystko, co masz włączone, działa dalej."
description: "Tryb Zen ukrywa wszystkie paski, numery wierszy i minimapę, zostawiając tylko tekst, a każda funkcja i skrót klawiszowy nadal działa."
alt: "Tryb Zen: plik Javy bez menu, kart, pasków narzędzi i paska stanu wokół"
source: "a5de59ba5161"
---

Tryb Zen zostawia tylko tekst pliku. Ukrywa pasek menu, pasek narzędzi, pasek kart, ścieżkę nawigacyjną, paski okien narzędzi i pasek stanu, a także numery wierszy, minimapę, linijki i prowadnice wcięć. Znaczniki zwijania zostają na marginesie.

Nic nie jest wyłączane. Serwery języka, Git oraz każde polecenie i skrót działają dalej, więc paleta (`M-x` w mapie klawiszy Emacs) i twoje skróty nadal sięgają wszystkiego, gdy interfejs jest ukryty.

- Przełączasz go skrótem `C-c z` w mapie klawiszy Emacs, poleceniem **Widok: Przełącz tryb Zen** z palety, w **Ustawienia → Interfejs → Tryby** albo uruchamiasz w nim edytor z flagą `--zen`.
- Mały pływający przycisk **Z** w rogu wyłącza go ponownie.
- Dotyczy jednego okna i nigdy nie zmienia zapisanych ustawień, więc interfejs wraca taki, jakim go zostawiłeś.
- Tryb Zen i [tryb eksperta](/features/expert-mode/) wykluczają się wzajemnie: włączenie jednego wyłącza drugi.

Pozostałe trzy sposoby pracy z edytorem to [tryb eksperta](/features/expert-mode/), [tryb uproszczonego interfejsu](/features/simple-ui-mode/) i [pełne IDE](/features/full-ide/).

Zobacz [przewodnik po trybach skupienia](/docs/workspace-layout/#focus-modes).
