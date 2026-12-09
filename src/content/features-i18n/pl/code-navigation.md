---
title: "Nawigacja po kodzie"
summary: "Przejście do symbolu <strong>bez serwera języka</strong>, przypięte przewijanie, podgląd definicji, karty podglądu i skoki do powiązanych plików. Poruszaj się po kodzie, nie tracąc miejsca."
description: "Przejście do symbolu i definicji bez serwera języka, linki po najechaniu z Ctrl lub Cmd, przypięte przewijanie, podgląd definicji, karty podglądu i powiązane pliki."
alt: "Okno wyboru Przejdź do symbolu w projekcie nad plikiem Javy z listą klas, ich plików i wierszy"
source: "fe517bfb8aa8"
---

Nawigacja potrzebuje dwóch rzeczy: symbol musi dać się **znaleźć**, a Ty musisz móc do niego skoczyć, **nie tracąc miejsca**.

## Znajdź

- **Przejdź do symbolu w projekcie** przeszukuje wszystkie deklaracje w projekcie własnym indeksem Editory, więc działa już przy pierwszym uruchomieniu i w 19 językach bez instalowania serwera.
- **Przejdź do definicji** korzysta z tego samego indeksu, gdy żaden serwer nie działa: szuka nazwy spod kursora najpierw w pliku, potem w projekcie.
- **Działający [serwer języka](/features/lsp/)** daje lepsze odpowiedzi i przejmuje pracę, gdy wystartuje.
- **Wiarygodne wyniki**: indeks pomija to, czego nie jest pewien, więc nigdy nie wyśle Cię w miejsce, które nie istnieje.

## Nie trać miejsca

- **Przypięte przewijanie** przypina nad kodem nagłówki obejmujących zakresów, więc głęboko w długiej metodzie nadal widzisz, do czego należy.
- **Najechanie z Ctrl** (Cmd w macOS) podkreśla symbol pod myszą, jeśli Przejdź do definicji potrafi za nim pójść; kliknij, aby tam przejść.
- **LSP: Podejrzyj definicję** pokazuje definicję nad edytorem i zostawia miejsce, przewinięcie i karty bez zmian. Enter wykonuje właściwy skok; wymaga serwera języka.
- **Karty podglądu** używają jednej karty podczas przeglądania, zamiast otwierać osobną dla każdego pliku. Jej tytuł jest kursywą, a edycja pliku lub otwarcie go na dobre zamienia ją w zwykłą kartę.
- **Przejdź: Ostatnie miejsca…** pokazuje ślad bieżącej sesji z wierszem, w którym był kursor, i podgląda każde miejsce, gdy przechodzisz po liście strzałkami.
- **Przejdź: Powiązany plik** (`C-c S-t` w mapie klawiszy Emacs) przeskakuje między testem a testowanym kodem, nagłówkiem a implementacją albo komponentem a jego arkuszem stylów.

Zobacz [przewodnik po nawigacji po kodzie](/docs/code-navigation/#go-to-symbol-in-project).
