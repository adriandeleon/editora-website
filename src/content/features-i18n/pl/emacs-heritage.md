---
title: "Dziedzictwo Emacsa"
summary: "<em>Model</em> edycji Emacsa, a nie tylko jego skróty: kill ring i mark ring, rejestry, prostokąty <code>C-x r</code>, zawężanie, query-replace, argumenty prefiksowe <kbd>C-u</kbd> i strukturalne poruszanie się po sexpach. Emacs to domyślna mapa klawiszy."
description: "Model edycji Emacsa w Editorze: kill ring, mark ring, rejestry, prostokąty C-x r, zawężanie, query-replace, argumenty prefiksowe C-u i ruch po sexpach."
alt: "Paleta poleceń przefiltrowana po \"kill\", z listą poleceń wycinania Emacsa i ich skrótami"
source: "36c90b904d2c"
---

Wiele edytorów ma „mapę klawiszy Emacs”, która przypisuje garść skrótów do ich własnych poleceń. Editora buduje model, który za tym stoi, więc pojęcia, po które użytkownik Emacsa sięga bez zastanowienia, są prawdziwymi funkcjami, a nie aliasami skrótów. Każdy skrót poniżej działa w mapie klawiszy Emacs, czyli domyślnej; te same polecenia są w palecie i można je przypisać w pozostałych czterech mapach klawiszy.

## Kill i yank

Kill ring przechowuje 120 ostatnich wycięć, kolejne wycięcia łączą się w jeden wpis, a pierścień jest współdzielony ze schowkiem systemowym w obie strony.

- **Wycinanie (kill)**: `C-k` wiersz, `M-d` słowo, `M-backspace` słowo wstecz, `C-S-backspace` cały wiersz, `M-z` do znaku (zap to char), `C-M-k` sexp.
- **Wklejanie (yank)**: `C-y` wkleja, a `M-y` cofa się po pierścieniu.

## Znacznik, prostokąty i rejestry

- **Znacznik (mark)**: `C-space` go ustawia, `C-x C-space` cofa się po pierścieniu znaczników, `C-x h` zaznacza cały bufor. Pierścień jest osobny dla każdego bufora, a znaczniki trzymają się swojego tekstu podczas edycji.
- **Prostokąty**: cała rodzina `C-x r` działa na kolumnach między punktem a znacznikiem: wycinanie, kopiowanie, wklejanie, usuwanie, czyszczenie, otwieranie, string-rectangle i numerowanie wierszy, każde jako jeden krok cofania.
- **Rejestry tekstowe**: `C-x r s` kopiuje region do rejestru o jednoznakowej nazwie, a `C-x r i` go wstawia.
- **Rejestry pozycji**: `C-x r space` zapisuje punkt, a `C-x r j` do niego wraca, otwierając plik, jeśli jest zamknięty. Pozycja podąża za zmianami w swoim pliku.
- **Edycja: Lista rejestrów** pokazuje je wszystkie. Rejestry trwają przez sesję, jeden zestaw na okno.

## Zawężaj, szukaj i poruszaj się

- **Zawężanie**: `C-x n n`, `C-x n d` i `C-x n f` zawężają do regionu, funkcji (defun) lub regionu zwinięcia, a `C-x n w` rozszerza. Wyszukiwanie, zamiana i makra widzą tylko zawężoną część; zapis zapisuje cały plik. Zobacz [Zawężanie do struktury](/features/structure-narrowing/).
- **Wyszukiwanie przyrostowe**: `C-s` i `C-r`, a powtarzanie skrótu przechodzi przez kolejne dopasowania.
- **Query-replace**: `M-S-5` (`M-%` w Emacsie) i `C-M-S-5` w wersji z wyrażeniem regularnym, ze zwykłymi odpowiedziami `y`, `n`, `!`, `.` i `q`.
- **Occur**: `M-s o` pokazuje każdy pasujący wiersz w buforze.
- **Sexpy i defuny**: `C-M-f` i `C-M-b` przesuwają o sexp, `C-M-space` zaznacza jeden, `C-M-a` i `C-M-e` skaczą na początek i koniec defunu.
- **Skok po etykiecie**: `M-g j` i `M-g S-l` skaczą do dowolnego widocznego znaku lub wiersza po wpisaniu jego etykiety, w duchu avy.

## Powtarzaj i nagrywaj

- **Argumenty prefiksowe**: `C-u` powtarza następne polecenie, jak w `C-u 5 C-n`, albo `C-u 40 -` dla rzędu myślników.
- **Makra klawiaturowe**: `F3` nagrywa, `F4` zatrzymuje, `C-x e` odtwarza, a zapisane makro staje się poleceniem, które można przypisać. Zobacz [Makra klawiaturowe](/features/macros/).
- **M-x** znajduje dowolne polecenie po nazwie, z jego opisem i skrótem, a wyszarzony wiersz mówi, dlaczego polecenia nie można uruchomić. Zobacz [rdzeń oparty na poleceniach](/features/command-driven-core/).

## Reszta pamięci mięśniowej

- **Zamiana miejscami**: `C-t`, `M-t` i `C-x C-t`.
- **Ponowne zawijanie**: `M-q` ponownie zawija akapit do kolumny wypełnienia, z opcjonalnym autowypełnianiem.
- **Wielkość liter**: `M-u`, `M-l` i `M-c`.
- **Białe znaki i wiersze**: `M-\`, `M-space`, `C-x C-o`, `C-o` i `M-S-6` (`M-^` w Emacsie).
- **Komentarze i skróty tekstowe**: `M-;` komentuje, `C-x a g` definiuje skrót tekstowy, a `C-x a e` go rozwija.
- **Wycofanie się**: `C-g` anuluje wszystko.

## Co Editora robi inaczej

- **Bez Elispa.** Na pytanie „czy potrafi X?” Editora odpowiada, [uruchamiając zainstalowane przez Ciebie narzędzia](/features/doctor/): Twój `git`, Twój `ripgrep`, Twoje serwery języka. Rozszerzasz ją [wtyczkami](/features/plugins/) i systemem poleceń, więc nie zastąpi dopracowanej konfiguracji Emacsa.
- **Łatwa do odkrycia.** Każda akcja ma tytuł i opis, Ustawienia to prawdziwe okno z polami wyboru, a do znalezienia funkcji nie powinien być potrzebny podręcznik.
- **Domyślna, nie obowiązkowa.** W zestawie są cztery inne kompletne [mapy klawiszy](/features/keymaps/), a każde polecenie można przypisać na nowo.
- **Nowoczesne okna.** Karty, okna narzędzi, drzewo projektu, przeciąganie i upuszczanie oraz działająca mysz zastępują model buforów i okien Emacsa.

## Ograniczenia przeniesienia

- `C-u` powtarza zamiast przekazywać prawdziwy argument liczbowy, więc argument ujemny nie odwraca ruchu.
- Prostokąty liczą kolumny znaków, więc tabulator liczy się jako jedna.
- Rejestry liczbowe, prostokątne i konfiguracji okien, globalny mark ring między buforami oraz dabbrev nie są obsługiwane; `M-/` otwiera zamiast tego uzupełnianie.

Przejrzyj [listę poleceń](/commands/) lub [skróty klawiszowe](/keybindings/). Zobacz [przewodnik po modelu edycji Emacsa](/docs/editing/#the-emacs-editing-model).
