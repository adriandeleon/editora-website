---
title: "Pasek menu nad tymi samymi poleceniami"
summary: "Menu <strong>Plik / Edycja / Znajdź / Widok / Nawigacja / Kod / Uruchom / Git / Narzędzia / Okno / Pomoc</strong> zbudowane na rejestrze poleceń, więc każda pozycja pokazuje swój aktualny skrót. Ukryjesz je jednym naciśnięciem klawisza."
description: "Menu od Plik do Pomoc zbudowane na rejestrze poleceń, każda pozycja z aktualnym skrótem. W Windows i Linuksie pasek menu domyślnie dzieli miejsce z paskiem tytułu."
alt: "Otwarte menu Git z poleceniami, ich skrótami i podmenu, takimi jak Gałęzie i Stash"
source: "91a3a1831655"
---

Paleta poleceń znajdzie wszystko, co potrafisz nazwać, ale trudno ją przeglądać. Pasek menu służy do oglądania tego, co potrafi edytor: jedenaście menu, od **Plik** do **Pomoc**, a każda pozycja to zarejestrowane [polecenie](/features/command-driven-core/), więc menu nigdy nie wskazuje akcji, która nie istnieje.

## Przeglądaj możliwości Editory

- **Aktualne skróty**: każda pozycja pokazuje swój bieżący skrót klawiszowy i aktualizuje go, gdy [zmienisz mapę klawiszy](/features/keymaps/).
- **Stały układ**: polecenie, którego funkcja jest wyłączona, jest wyszarzone, a nie usuwane, więc menu nigdy nie zmieniają układu.
- **Wszędzie te same ikony**: pozycja ma ten sam symbol, co dana akcja w menu kontekstowych, więc Zapisz wygląda tak samo, skądkolwiek po nie sięgasz.
- **Krótkie menu**: codzienne pozycje są na górze, a reszta poziom niżej. Git grupuje polecenia według tego, na czym działają, Uruchom trzyma debugger w czterech podmenu, a **Plik ▸ Eksportuj** zawiera formaty eksportu.
- **Wybrany podzbiór**: Editora ma ponad 1600 poleceń, więc menu zawierają te przydatne, a paleta pozostaje pełnym spisem.

## Niech nie przeszkadza

- **Z klawiatury**: **Widok: Przenieś fokus na pasek menu** (`F10` w mapie klawiszy Emacs, `Ctrl+Shift+F10` w CUA, VS Code i Sublime Text) otwiera pierwsze menu.
- **Jeden wiersz obramowania**: w Linuksie i Windows menu dzielą pasek tytułu okna, oddając edytorowi cały wiersz. Wyłącz **Scal pasek menu z paskiem tytułu** w **Ustawienia → Interfejs**, aby mieć systemowy pasek tytułu; zmiana działa po ponownym uruchomieniu.
- **Na macOS** menu znajdują się na systemowym pasku menu.
- **Ukryj go** poleceniem **Widok: Przełącz pasek menu**. Chowa się sam w trybach Zen i eksperta, a [tryb uproszczonego interfejsu](/features/simple-ui-mode/) zachowuje okrojony pasek menu, bo to nowy użytkownik najczęściej przegląda menu.

**Domyślnie włączony.** Wyłączysz go w **Ustawienia → Interfejs → Obramowanie okna**. Zobacz [przewodnik po obszarze roboczym](/docs/workspace-layout/#window-chrome).
