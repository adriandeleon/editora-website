---
title: "Szablony plików"
summary: "Nowy plik z szablonu: szkielety jedno- i wieloplikowe, które same wypełniają autora, datę, nazwę pliku i pakiet, 37 dołączonych i miejsce na własne."
description: "Nowy plik z szablonu: 37 dołączonych szablonów jedno- i wieloplikowych, które pytają o swoje zmienne, oraz Twoje własne szablony."
alt: "Okno wyboru Nowy plik z szablonu z listą szablonów Java, HTML, Markdown, Python i powłoki"
source: "0c04bb1b1332"
---

Zaczynaj plik od szablonu zamiast od pustej strony lub kopii poprzedniego. **Szablon: Nowy plik z szablonu…**, `C-c C-n` w mapie klawiszy Emacs lub przycisk na pasku narzędzi, pyta tylko o to, czego nie potrafi uzupełnić sam, a każde pole jest wstępnie wypełnione, więc samo **Utwórz** daje działający plik.

## Co jest w zestawie

Editora ma 37 szablonów:

- **Kod**: klasa Javy, test JUnit 5, skrypty Python, Node.js, powłoki i Zsh, strona HTML oraz `pom.xml` Mavena.
- **XML**: schemat, arkusz stylów XSLT i plik XML powiązany ze schematem, dzięki czemu waliduje się od samego początku.
- **Pliki, które Editora podgląda lub uruchamia**: Markdown, Typst, Mermaid, Markwhen i żądania HTTP z plikami środowisk.
- **Teksty**: README, dziennik zmian, rejestr decyzji, wpis na blog i notatki ze spotkania.
- **Pliki projektu**: licencje MIT i Apache 2.0, `.gitignore`, `.editorconfig`, szablony zgłoszeń i PR dla GitHub oraz Dockerfile dla Javy.
- **Całe projekty**: szablony wieloplikowe zakładają projekt; zobacz [Zakładanie projektu](/features/starting-a-project/).

## Jak się wypełnia

- **Zmienne** takie jak autor, data, nazwa pliku i pakiet są wypełniane za Ciebie, a kursor ląduje tam, gdzie wskazuje szablon.
- **Nic nie zostaje nadpisane**: przed zapisem szablon wymienia pliki, które już istnieją.
- **Pasuje do projektu**: pliki stosują się do jego `.editorconfig`, a skrypt zaczynający się od `#!` dostaje prawo wykonywania.

## Twoje własne szablony

Dodawaj szablony w `~/.editora/templates/` albo użyj **Szablon: Edytuj szablony użytkownika…**, aby skopiować dołączony szablon i go zmienić.

Zobacz [przewodnik po szablonach plików](/docs/snippets-templates/#file-templates).
