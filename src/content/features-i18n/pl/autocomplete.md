---
title: "Autouzupełnianie"
summary: "Uzupełnianie podczas pisania: okienko podpowiedzi dla kodu (LSP + fragmenty kodu) i tekst-duch w wierszu dla prozy. Wywołanie: <kbd>C-M-i</kbd> / <kbd>M-/</kbd>."
description: "Okienko uzupełniania łączące wyniki serwera języka i fragmenty kodu oraz podpowiedzi tekstu-ducha w wierszu dla prozy."
alt: "Zastępcza ilustracja edytora z bladymi wierszami kodu i słowem Autocomplete"
source: "7988251ce0fe"
---

Uzupełnianie oszczędza naciśnięć klawiszy i zaglądania do dokumentacji: Editora podpowiada, co będzie dalej, już podczas pisania; w kodzie na podstawie serwera języka i fragmentów kodu, w prozie na podstawie listy słów.

- **Jedno okienko w kodzie** łączy wyniki serwera języka i fragmenty kodu; Enter lub Tab akceptuje.
- **Pełna lista**: wszystko, co proponuje serwer, jest na liście, więc `os.` w Pythonie pokazuje wszystkie składowe modułu.
- **Dokumentacja obok listy** pokazuje sygnaturę i opis podświetlonej pozycji i poszerza się, gdy sygnatura jest długa.
- **Fragmenty kodu** rozpoczynają sesję punktów tabulacji, więc Tab przechodzi przez pola do wypełnienia.
- **Importy dochodzą same**: zaakceptowanie pozycji w Javie dodaje jej import, a jedno cofnięcie wycofuje oba.
- **Wolny serwer daje znać**: wiersz w rodzaju „Oczekiwanie na Pyright…” jest widoczny, dopóki nie nadejdzie odpowiedź.
- **Tekst-duch w prozie** dokańcza pisane słowo w zwykłym tekście i Markdownie jako wyszarzoną końcówkę; Tab ją akceptuje.

Uzupełnianie pojawia się podczas pisania. Aby wywołać je ręcznie, naciśnij `C-M-i` lub `M-/` w mapie klawiszy Emacs albo `Ctrl+Space` w pozostałych.

**Domyślnie włączone.** Wyłącz w **Ustawienia → Uzupełnianie kodu**, gdzie słowa, fragmenty kodu i słowa kluczowe Mermaid mają osobne przełączniki. Zobacz [przewodnik po językach](/docs/languages/#autocomplete).
