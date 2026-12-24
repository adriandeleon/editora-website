---
title: "Integracja z Git"
summary: "Natywny Git: gałąź na pasku stanu, paski zmian względem HEAD na marginesie, okno narzędzi Commit, scalanie i rebase z rozwiązywaniem konfliktów, gałęzie, zdalne repozytoria, tagi, schowki i łatki, stronicowany dziennik z grafem commitów oraz blame."
description: "Git przez Twój własny git: gałąź na pasku stanu, paski zmian na marginesie, okno Commit, rozwiązywanie konfliktów, stronicowany dziennik z grafem i blame."
alt: "Okno Commit obok pliku Javy: jeden zmieniony plik, dwa nieśledzone i wpisany komunikat commitu"
source: "3e97b8416730"
---

Wykonuj codzienną pracę z Git bez opuszczania edytora. Editora uruchamia zainstalowany przez Ciebie `git`, więc zachowuje się dokładnie jak wiersz poleceń, z Twoją konfiguracją i danymi logowania.

## Zobacz, co się zmieniło

- **Gałąź na pasku stanu**, z liczbą commitów do przodu i do tyłu oraz menu do przełączania i tworzenia gałęzi, pull, fetch i push.
- **Paski zmian na marginesie** oznaczają dodane, zmienione i usunięte wiersze. Kliknij jeden, aby zobaczyć stare wiersze i cofnąć ten blok zmian lub dodać go do poczekalni.
- **Drzewo Projekt jest kolorowane według stanu**: pliki dodane, zmodyfikowane, usunięte, o zmienionej nazwie i nieśledzone, z zabarwionymi folderami, w których są zmiany.

## Commit

- **Okno Commit** (`M-4` w mapie klawiszy Emacs) grupuje pliki w poczekalni, zmienione i nieśledzone, z dodawaniem do poczekalni, usuwaniem z niej, odrzucaniem zmian i polem komunikatu.
- **Opcje commitu**: Zmień, Commit i Push, Sign off oraz Cofnij ostatni commit.

## Scalanie, rebase i synchronizacja

- **Operacje w toku**, takie jak merge, rebase, cherry-pick czy revert, są widoczne na pasku stanu i w oknie Commit z przyciskami Kontynuuj, Pomiń i Przerwij.
- **Konflikty** mają własną grupę i otwierają się w [trójstronnym rozwiązywaniu konfliktów](/features/diff-merge/). Zakończenie rozwiązywania dodaje plik do poczekalni.
- **Pull po Twojemu**: tylko fast-forward, rebase lub merge, a push z lease albo do innego zdalnego repozytorium.
- **Zarządzaj gałęziami** z menu na pasku stanu: zmiana nazwy, merge, rebase na, ustawienie upstream, porównanie i usunięcie.
- **Zdalne repozytoria, drzewa robocze, tagi, schowki i łatki** mają własne polecenia.

## Przegląd kodu

- **Komentarze przeglądu**: **Dodaj komentarz przeglądu** do wierszy pliku albo **Zaproponuj zmianę** z nowym tekstem. Wątek otwiera kartę, w której można odpowiedzieć, rozwiązać, odrzucić z podaniem powodu lub zastosować sugestię.
- **Wątki podążają za swoimi wierszami** podczas edycji i stają się nieaktualne, gdy ich wierszy już nie ma. **Komentarze przeglądu** pokazują je wszystkie, łącznie z uwagami agentów.
- **Przechowywane prywatnie** w folderze konfiguracji albo w pliku `.editora/reviews.json` w repozytorium, aby udostępnić je zespołowi.

## Przeglądaj historię

- **Dziennik Git** (`C-x v S-l` w mapie klawiszy Emacs) stronicuje całą historię z grafem commitów. Szukaj według komunikatu, autora, treści, daty lub ścieżki i naciśnij Enter na commicie, aby przejrzeć wszystko, co zmienił.
- **Blame** (`C-x v g` w mapie klawiszy Emacs) pokazuje, kto ostatnio zmienił każdy wiersz. Potrafi ignorować białe znaki, śledzić przeniesione wiersze i cofać się z wierszem przez wcześniejsze rewizje.

## Wiedz, co zostało uruchomione

- **Zapis poleceń Git** w konsoli Wyjście wymienia każde polecenie uruchomione na Twoje żądanie, z jego wyjściem, kodem wyjścia i czasem trwania. Clone, fetch, pull i push pokazują tam postęp, z przyciskiem Zatrzymaj.
- **Zdalne foldery też działają.** W [zdalnym folderze](/features/remote-sftp/) `git` hosta działa przez to samo połączenie SSH.

Nic się nie pojawi, dopóki `git` nie zostanie znaleziony. Skróty pozostałych map klawiszy są na stronie [skrótów klawiszowych](/keybindings/).

**Domyślnie włączone.** Wyłącz w **Ustawienia → Kontrola wersji → Git**. Zobacz [przewodnik po Git](/docs/git/#git-integration).
