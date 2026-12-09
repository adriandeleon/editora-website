---
title: "Polecenia wierszy i narzędzia tekstowe"
summary: "Wstawiaj, usuwaj, zaznaczaj i wcinaj całe wiersze przy każdym kursorze; sortuj, filtruj i usuwaj duplikaty wierszy; koduj, dekoduj i escapuj zaznaczenie; zwiększaj liczbę przy każdym kursorze."
description: "Polecenia wierszy działające przy każdym kursorze oraz sortowanie, filtrowanie, zmiana wielkości liter, kodowanie Base64 i URL i zwiększanie liczb."
alt: "Dwanaście zaznaczonych wierszy Map.entry w pliku Javy z oknem wyboru Operacje na tekście przefiltrowanym do sortowania"
source: "214fafb3a7d8"
---

Drobne zmiany, które robisz przez cały dzień, jako polecenia działające przy **każdym kursorze** i cofane jednym krokiem.

## Polecenia wierszy

- **Wstaw wiersz poniżej** (`Ctrl+Enter`) otwiera nowy, wcięty wiersz pod bieżącym, niezależnie od tego, gdzie w nim stoi kursor; **Wstaw wiersz powyżej** (`Ctrl+Shift+Enter`) otwiera wiersz nad nim.
- **Usuń wiersz** (`Ctrl+Shift+K`, `Ctrl+Y` w mapie klawiszy IntelliJ) usuwa wiersz albo każdy wiersz, którego dotyka zaznaczenie, i zachowuje kolumnę kursora. Nie rusza schowka ani kill ringu.
- **Zaznacz wiersz** (`Ctrl+L`) zaznacza cały wiersz; naciśnij ponownie, aby dołączyć następny.
- **Zwiększ wcięcie wierszy** / **Zmniejsz wcięcie wierszy** (`Ctrl+]` / `Ctrl+[`) przesuwają wiersz o jednostkę wcięcia pliku, niezależnie od położenia kursora.
- **Powiel wiersz** i **Przenieś wiersz w górę / w dół** działają na wierszu lub zaznaczonym bloku.

Zwinięty fragment jest rozwijany, zanim polecenie wiersza go zmieni, a zmieniona lista numerowana Markdown jest ponownie numerowana po kolei. Powyższe skróty pochodzą z mapy klawiszy VS Code (`Cmd` w macOS). Sublime Text używa tych samych, CUA dzieli Wstaw wiersz i Usuń wiersz, a IntelliJ przypisuje tym dwóm własne skróty. W domyślnej mapie klawiszy Emacs te polecenia wierszy uruchamia się z palety; wszystkie skróty są na stronie [skrótów klawiszowych](/keybindings/).

## Operacje na tekście

**Edycja: Operacje na tekście…** (`C-c x` w mapie klawiszy Emacs) to jedno filtrowane okno wyboru obejmujące wszystkie te operacje:

- **Wielkość liter**: camelCase, PascalCase, snake_case, SCREAMING_SNAKE_CASE, kebab-case, dot.case, zamiana wielkości liter i cykliczne przechodzenie przez style.
- **Wiersze**: sortowanie rosnąco lub malejąco w porządku naturalnym (liczby według wartości, bez rozróżniania wielkości liter), sortowanie z rozróżnianiem wielkości liter, sortowanie z zachowaniem po jednym egzemplarzu, sortowanie według długości, odwrócenie, przetasowanie, usunięcie duplikatów lub pustych wierszy, przycięcie końcowych białych znaków oraz **zachowanie** lub **usunięcie wierszy pasujących** do wyrażenia regularnego. Działają na zaznaczonych wierszach, a bez zaznaczenia na całym pliku.
- **Kodowanie i dekodowanie zaznaczenia**: Base64, kodowanie URL, sekwencje ucieczki ciągów JSON, encje HTML i sekwencje `\uXXXX`. Przy kilku zaznaczeniach każde jest konwertowane, w jednym kroku cofania; dekodowanie, które nie potrafi odczytać jednego z nich, nie zmienia żadnego.
- **Zwiększ / Zmniejsz liczbę** zmieniają liczbę przy każdym kursorze albo następną w jego wierszu: liczby ujemne, dopełnienie zerami (`007` → `008`) i zapis szesnastkowy (`0x0f` → `0x10`) zachowują swoją postać. W mapie klawiszy Emacs to `C-c =` i `C-c -`, a `C-u 10` zmienia o dziesięć.

Zobacz [przewodnik po operacjach na tekście](/docs/editing/#string-manipulation).
