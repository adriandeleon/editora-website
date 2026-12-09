---
title: "Pliki zdalne (SFTP)"
summary: "Edytuj pliki na zdalnym hoście przez SSH/SFTP, każdy zdalny folder jako projekt we własnym oknie, i uruchamiaj Git, budowanie, testy, serwery języka i debuggery na hoście, w kontenerze lub w dystrybucji WSL."
description: "Edytuj zdalny folder przez SSH i SFTP jako projekt i uruchamiaj Git, budowanie, testy, serwery języka i debuggery na hoście, w kontenerze lub w WSL."
alt: "Formularz Połącz z SFTP z polami hosta, portu, użytkownika, uwierzytelniania, pliku klucza i ścieżki"
source: "9136fd8daebf"
---

---
---
Otwórz folder na serwerze i pracuj w nim tak, jakby był na twoim komputerze: Editora edytuje pliki przez SSH i uruchamia twoje narzędzia na hoście, więc niczego nie trzeba kopiować tam i z powrotem.

## Połącz się

- **Zdalne: Połącz z SFTP…** otwiera zdalny folder jako [projekt](/features/projects/) we własnym oknie. Ponowne otwarcie pyta o połączenie, a twoje karty wracają.
- **Zapisane witryny** są w oknie narzędzi **Witryny zdalne** (`M-g r` w mapie klawiszy Emacs), w **Ustawienia → Zdalne** i na stronie powitalnej.
- **Loguje się jak `ssh`**: najpierw kluczami z twojego agenta SSH, więc działają klucze sprzętowe i karty inteligentne, potem kluczami wskazanymi w `~/.ssh/config`, a na końcu twoimi domyślnymi kluczami. Działa też plik klucza lub hasło.
- **Czyta `~/.ssh/config`**: jego hosty są proponowane w formularzu, a ProxyJump i Include są uwzględniane.
- **Pyta podczas logowania** o hasło, frazę hasła lub kod 2FA i nigdy nie przechowuje sekretów.

## Pracuj na hoście

Edycja, podświetlanie, wyszukiwanie, zakładki, notatki i podgląd działają na plikach zdalnych, a Zapisz zapisuje od razu na serwer. Na hoście, któremu pozwolisz uruchamiać polecenia (Editora pyta o to raz dla każdego hosta), narzędzia działają tam przez to samo połączenie:

- **Git i `gh`**, z repozytorium samego hosta.
- **Znajdź w plikach** z ripgrepem hosta, jednym poleceniem zamiast czytania każdego pliku.
- **Uruchamianie, budowanie i testy**, z wyjściem i przyciskiem Zatrzymaj jak przy lokalnym budowaniu.
- **Serwery języka i debuggery** dla Pythona, JavaScriptu i Javy.
- **[Terminal](/features/terminal/)** na hoście, w folderze projektu.
- **Zmiany z zewnątrz**, takie jak `git pull` na hoście, aktualizują drzewo, Git i otwarte pliki.

## Narzędzia w kontenerze lub WSL

Projekt na tym komputerze może uruchamiać swoje narzędzia gdzie indziej, podczas gdy jego pliki edytujesz tutaj:

- **Kontener**: kontener Dockera lub Podmana, do którego folder jest zamontowany (bind mount), znaleziony na podstawie jego dev containera lub wybrany poleceniem **Kontenery: Uruchamiaj narzędzia tego projektu w kontenerze…**.
- **WSL**: w Windows dystrybucja, w której znajduje się folder `\\wsl.localhost\…`.

Git, Uruchamianie, budowanie, testy, serwery języka i debuggery działają wtedy tam, z ich własnym PATH, środowiskiem i użytkownikiem. Editora pyta raz dla każdego kontenera lub dystrybucji, a **Kontenery: Uruchamiaj narzędzia tego projektu tutaj** przywraca poprzedni stan.

Zobacz [przewodnik po plikach zdalnych](/docs/remote/).
