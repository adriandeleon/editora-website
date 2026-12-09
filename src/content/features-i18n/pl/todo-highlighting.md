---
title: "Wyróżnianie TODO"
summary: "Konfigurowalne wzorce regex (TODO, FIXME i własne) są wyróżniane w edytorze i zbierane w oknie narzędzi TODO, ze znacznikami na pasku przewijania i minimapie."
description: "TODO, FIXME i własne wzorce regex są wyróżniane w edytorze, wypisywane w oknie TODO i oznaczane na pasku przewijania i minimapie."
alt: "Komentarze TODO wyróżnione w pliku Javy, z oknem TODO liczącym 1309 dopasowań w 163 plikach"
source: "167ddd4b700a"
---

---
---
Każde TODO, FIXME i twój własny wzorzec wyróżnia się tam, gdzie zostało zapisane, i trafia na jedną listę, więc notatki zostawione w kodzie nie giną.

## Zobacz je

- **Wyróżnione w tekście**, każdy wzorzec w swoim kolorze.
- **Znaczniki** na pasku przewijania i krawędzi minimapy pokazują, gdzie są; kliknij jeden, aby tam przejść.
- **Okno TODO** otwiera się skrótem `M-g o` w mapie klawiszy Emacs lub poleceniem **Okno narzędzi: TODO** w palecie i wypisuje każde dopasowanie w projekcie, pogrupowane według plików.
- **Następne i poprzednie** dopasowanie w pliku wybierzesz skrótami `M-g ]` i `M-g [` w mapie klawiszy Emacs lub poleceniem **TODO: Następne dopasowanie** w palecie.

## Uporządkuj je

- **Tagi i priorytety**: napisz `TODO [auth] (high) fix token refresh`, a okno TODO pogrupuje dopasowania według pliku, priorytetu, tagu lub słowa kluczowego.
- **Edytuj z listy**: kliknij dopasowanie prawym przyciskiem, aby oznaczyć je jako zrobione, ustawić priorytet lub zmienić tekst, a źródło zmieni się odpowiednio.

## Wybierz wzorce

**Ustawienia → TODO → Wyróżnianie TODO** ustawia nazwę, wyrażenie regularne, kolor i wielkość liter każdego wzorca. Editora ma sześć wbudowanych: TODO, FIXME, HACK, NOTE, XXX i DONE. Wyrażenie regularne nowego wzorca wypełnia się na podstawie jego nazwy.

**Domyślnie włączone.** Wyłączysz je w **Ustawienia → TODO → Wyróżnianie TODO** (**Wyróżniaj wzorce TODO/FIXME**). Zobacz [przewodnik po wyróżnianiu TODO](/docs/todo/).
