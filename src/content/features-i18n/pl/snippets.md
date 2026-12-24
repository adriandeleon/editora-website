---
title: "Fragmenty kodu"
summary: "Wpisz krótki przedrostek, naciśnij <kbd>Tab</kbd> i wypełnij luki. Szablony w stylu VS Code i TextMate, dołączone dla 35 języków."
description: "Fragmenty kodu w stylu VS Code i TextMate z punktami tabulacji, lustrami, wyborami i zmiennymi, dołączone dla 35 języków, plus własne w Ustawieniach."
alt: "Lista Wstaw fragment kodu z fragmentami Javy, takimi jak main, class, record, enum i method"
source: "8bbeb2e57d01"
---

Szablonowy kod zajmuje kilka naciśnięć klawiszy: wpisz krótki wyzwalacz, taki jak `fori` lub `main`, naciśnij **Tab** i wypełnij luki, które zostawia fragment.

## Używanie fragmentu

- **Rozwiń** wyzwalacz klawiszem **Tab** albo wybierz fragment po nazwie z **Fragment kodu: Wstaw…** (`C-c i` w mapie klawiszy Emacs, `Ctrl+J` w mapie klawiszy IntelliJ, `Cmd+J` na macOS).
- **Wypełnij pola.** Symbole zastępcze są zaznaczone, więc możesz je nadpisać, **Tab** i **Shift+Tab** przechodzą między polami, a powtórzone pola aktualizują się razem.
- **Wybierz z listy**, gdy pole oferuje wybór, a po zakończeniu trafisz na końcową pozycję kursora.
- **Wiesz, gdzie jesteś.** Pola są obrysowane, a pasek stanu pokazuje „Fragment kodu 2/3”.

## Rozwija się tylko tam, gdzie chcesz

- **Nie w komentarzach ani ciągach znaków** i nie na nazwie składowej po `.`, więc Tab wcina lub uzupełnia tam jak zwykle.
- **Nie w środku zdania w prozie.** W Markdownie i zwykłym tekście wyzwalacz przypominający słowo rozwija się tylko wtedy, gdy stoi sam w wierszu; okienko uzupełniania nadal go proponuje.
- **Przed innymi podpowiedziami.** Wyzwalacz wpisany w całości wygrywa z podpowiedzią ze słownika lub AI w tekście i prowadzi na liście uzupełnień serwera języka.

## Co jest w zestawie

Fragmenty kodu są dostarczane dla 35 języków, plus zestaw dla każdego pliku. Korzystają z idiomów każdego języka: fragmenty powłoki zapisują testy `[ ]` pod `sh` lub `dash` i `[[ ]]` pod bash, a zestaw Javy obejmuje deklaracje nazwane od pliku, loggery, strumienie, bloki tekstowe i testy JUnit 5.

## Własne fragmenty

- **Dodawaj lub zmieniaj fragmenty** dla dowolnego języka w **Ustawienia → Fragmenty kodu** albo w `~/.editora/snippets/<language>.json`. Twój fragment zastępuje dołączony o tym samym wyzwalaczu.
- **Wyłącz** dołączony fragment, którego nigdy nie chcesz.

Zobacz [przewodnik po fragmentach kodu](/docs/snippets-templates/#snippets).
