---
title: "Mapy klawiszy po Twojemu"
summary: "Wybierz <strong>Emacs</strong>, <strong>CUA</strong>, <strong>Sublime Text</strong>, <strong>VS Code</strong> lub <strong>IntelliJ IDEA</strong>, dodaj na dowolną z nich <strong>tryb Vim</strong> i przypisz na nowo dowolne polecenie w edytorze skrótów (obsługiwane są skróty wieloklawiszowe, takie jak <kbd>C-x C-s</kbd>)."
description: "Pięć kompletnych map klawiszy (Emacs, CUA, Sublime Text, VS Code, IntelliJ IDEA) przełączanych na żywo, tryb Vim na każdej z nich i edytor skrótów wieloklawiszowych."
alt: "Okno wyboru Skróty klawiszowe: Wybierz z opcjami Emacs, CUA, Sublime Text, Visual Studio Code i IntelliJ IDEA"
source: "1ceae838cb2b"
---

Używaj klawiszy, które znają Twoje palce. Editora ma pięć kompletnych map klawiszy: domyślnie Emacs, a także CUA, Sublime Text, VS Code i IntelliJ IDEA, i każda z nich sięga do każdego polecenia.

## Wybierz mapę klawiszy

- **Przełączanie na żywo**: wybierz mapę w **Ustawienia → Mapy klawiszy** lub poleceniem **Skróty klawiszowe: Wybierz…**, bez ponownego uruchamiania.
- **Nic nie zostaje bez skrótu**: każda mapa klawiszy przypisuje te same polecenia, więc przełączenie zmienia klawisze, a nie to, co możesz zrobić.
- **Klawisze debugera wszędzie**: każda mapa klawiszy obsługuje debuger. CUA i Sublime Text używają klawiszy funkcyjnych VS Code, gdzie `F11` wchodzi do funkcji, gdy program jest wstrzymany, a w przeciwnym razie przełącza pełny ekran.
- **Znajome skróty do kodu**: mapa klawiszy VS Code zachowuje skróty samego VS Code, takie jak `Shift+Alt+O` do porządkowania importów i `Ctrl+Shift+Space` do podpowiedzi parametrów.
- **macOS**: mapy klawiszy inne niż Emacs używają ⌘ wszędzie tam, gdzie [lista skrótów klawiszowych](/keybindings/) pokazuje Ctrl.

## Dopasuj do siebie

- **Nagraj dowolny skrót**: edytor skrótów nagrywa skróty wieloklawiszowe, takie jak `C-x C-s`, w notacji aktywnej mapy klawiszy.
- **Przypisz na nowo, usuń lub zresetuj** dowolne polecenie i znajdź polecenie po nazwie albo wpisując skrót w dowolnej notacji.
- **Twoje klawisze idą z Tobą**: skróty makr, narzędzi zewnętrznych i konfiguracji uruchomienia przechodzą z Tobą do innej mapy klawiszy.
- **Tylko to, co zmienisz**: Twoje nadpisania są zapisywane w `settings.json` na wierzchu aktywnej mapy klawiszy.

Po świeżej instalacji strona powitalna pyta, które klawisze znają Twoje palce, z przyciskiem dla każdej mapy klawiszy.

## Tryb Vim (alfa)

- **Tryby Vima na Twojej mapie klawiszy**: tryby normalny, wstawiania, zastępowania i wizualny, operatory z ruchami i obiektami tekstowymi, liczniki, rejestry, `.`, makra, znaczniki i wiersz poleceń `:`. Wszystko, czego Vim nie zajmuje, zachowuje skróty mapy klawiszy.
- **Sprawdzony względem Neovima** na 345 nagranych przypadkach, z własnym cofaniem edytora, automatycznym wcięciem, fragmentami kodu i uzupełnianiem w trybie wstawiania.
- **Twój vimrc**: `~/.editora/vimrc` przyjmuje `set`, rodzinę `map` i klawisz leader, a mapowanie może uruchomić dowolne polecenie Editory.
- **Wbudowane**: vim-surround, sneak i easymotion, wiele kursorów, `j` i `k` w oknach narzędzi oraz tryby Vima w polach tekstowych, takich jak komunikat commitu.

Włącz go w **Ustawienia → Mapy klawiszy → Vim** lub poleceniem **Skróty klawiszowe: Przełącz tryb Vim (alfa)**. Jest nowy i ma jeszcze niedoróbki; [przewodnik po trybie Vim](/docs/vim/) opisuje, co obejmuje.

Zobacz [przewodnik po mapach klawiszy](/docs/keymaps/#the-five-keymaps).
