---
title: "Inteligentne wcięcia"
summary: "<kbd>Enter</kbd> stawia następny wiersz tam, gdzie oczekuje go język, nawiasy zamykające wyrównują się z otwierającymi, a Backspace usuwa wcięcie jednym naciśnięciem."
description: "Wcięcia zależne od języka po Enter i po wpisaniu zamknięcia, wiszące wcięcia PEP 8 w Pythonie oraz Backspace, który usuwa wcięcie jednym naciśnięciem."
alt: "Plik Pythona, w którym nowy wiersz pod instrukcją for jest automatycznie wcięty"
source: "f102d5a86747"
---

Spędzasz mniej czasu na poprawianiu białych znaków: każdy nowy wiersz zaczyna się na właściwej głębokości dla języka, w którym piszesz, a Backspace usuwa wcięcie jednym naciśnięciem.

- **Enter zachowuje wcięcie** bieżącego wiersza i dodaje poziom po otwarciu bloku, takim jak `{`, końcowy `:` w Pythonie lub YAML, `do` lub `then` w powłoce albo otwarty znacznik.
- **Pary rozdzielają się w blok.** Enter między `{` a `}` stawia kursor we wciętym wierszu, a zamknięcie przesuwa się niżej.
- **Zamknięcia się wyrównują.** Wpisanie `)`, `]`, `}` lub słowa zamykającego, takiego jak `end`, `fi` czy `done`, cofa wiersz do poziomu jego otwarcia.

## W poszczególnych językach

- **Python** stosuje PEP 8: `else`, `except` i `finally` wyrównują się z `if` lub `try`, Enter po `return` lub `pass` cofa o poziom, a otwarty nawias daje wiszące wcięcie. **Tab** nadaje wierszowi wcięcie, jakie dałby Enter.
- **Skrypty powłoki** są wcinane tak, jak układa je shfmt: treść `case` jest wcięta, `fi`, `done` i `esac` się wyrównują, a słowo zamykające here-document zostaje przy marginesie, żeby bash nadal je znalazł.
- **Języki z nawiasami klamrowymi**, takie jak Java, JavaScript i TypeScript, wcinają treść `case`, pojedynczą instrukcję pod `if` bez klamer, kolejny argument otwartego wywołania i łańcuch wywołań `.`. Enter wewnątrz `/** … */` kontynuuje komentarz z ` * `.

## Backspace i styl wcięć

- **Inteligentny Backspace** usuwa całe wcięcie wiersza jednym naciśnięciem, a w pustym, automatycznie wciętym wierszu wraca na koniec wiersza powyżej. W Pythonie i YAML, gdzie wcięcie jest składnią, usuwa po jednym poziomie.
- **Tabulatory lub spacje** są odczytywane z pliku. Plik Pythona, który miesza je w sposób odrzucany przez Pythona, pokazuje „mieszane wcięcia” na pasku stanu.

Zobacz [przewodnik po edycji](/docs/editing/#auto-indent).
