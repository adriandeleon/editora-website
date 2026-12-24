---
title: "Wiele kursorów"
summary: "Dodaj kursor przy następnym wystąpieniu, powyżej lub poniżej, przy każdym wystąpieniu albo na końcu każdego zaznaczonego wiersza, podziel zaznaczenie na wiersze lub przeciągnij z <kbd>Alt</kbd>, aby zaznaczyć kolumnę lub prostokąt i edytować wiele miejsc naraz."
description: "Dodawaj kursory przy następnym lub każdym wystąpieniu, powyżej, poniżej lub na końcach wierszy, dziel zaznaczenie na wiersze albo zaznaczaj kolumnę, przeciągając z Alt."
alt: "Pięć kursorów w kolumnie wierszy Javy, przy każdym wpisane to samo słowo"
source: "e4f81e44b9f5"
---

Zmień dziesięć miejsc naraz, zamiast robić tę samą edycję dziesięć razy. Postaw kursor wszędzie tam, gdzie ma trafić zmiana, wpisz raz, a edycja pojawi się przy każdym kursorze; `Esc` wraca do jednego.

## Dodawanie kursorów

- **Przeciąganie z Alt** rysuje zaznaczenie kolumnowe lub prostokątne z kursorem w każdym wierszu, w każdej mapie klawiszy.
- **Edycja: Dodaj kursor przy następnym wystąpieniu** dodaje kursor przy następnym dopasowaniu zaznaczenia.
- **Edycja: Dodaj kursor powyżej** i **Edycja: Dodaj kursor poniżej** układają kursory w sąsiednich wierszach.
- **Edycja: Zaznacz wszystkie wystąpienia** stawia kursor przy każdym wystąpieniu zaznaczenia lub słowa pod kursorem.
- **Alt+Enter na pasku wyszukiwania** stawia kursor przy każdym dopasowaniu, więc to przełączniki wielkości liter, wyrażeń regularnych i całych słów decydują, gdzie się pojawi.
- **Edycja: Dodaj kursory na końcach wierszy** stawia kursor na końcu każdego zaznaczonego wiersza.
- **Edycja: Podziel zaznaczenie na wiersze** zamienia zaznaczenie w osobne zaznaczenie dla każdego objętego wiersza.

## Kształtowanie zestawu

- **Edycja: Pomiń wystąpienie** przesuwa najnowsze zaznaczenie do następnego dopasowania, zamiast dodawać kolejne.
- **Edycja: Usuń ostatnio dodany kursor** cofa najnowszy kursor, po jednym.

## Edycja przy każdym kursorze

- **Pisanie, Tab i Shift+Tab** działają przy każdym kursorze, a [polecenia wierszy](/features/line-and-text-tools/) wykonują się przy każdym z nich jako jeden krok cofania.
- **Ruch się rozchodzi**: klawisze strzałek oraz `C-f`, `C-b`, `C-n`, `C-p`, `C-a`, `C-e`, `M-f` i `M-b` przesuwają każdy kursor. Ruchy o stronę i po dokumencie przesuwają tylko kursor główny.

W mapie klawiszy Emacs polecenia kursorów są w palecie. Mapy klawiszy VS Code, Sublime Text i IntelliJ IDEA przypisują je tak jak te edytory, na przykład `Ctrl+D` dla następnego wystąpienia w VS Code i Sublime Text (`Cmd+D` na macOS); zobacz [skróty klawiszowe](/keybindings/).

**Domyślnie włączone.** Wyłączysz je w **Ustawienia → Edytor**. Zobacz [przewodnik po edycji](/docs/editing/#multiple-cursors).
