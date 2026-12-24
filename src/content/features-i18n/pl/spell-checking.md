---
title: "Sprawdzanie pisowni"
summary: "Czerwone faliste podkreślenia w prozie, komentarzach i ciągach znaków, nigdy w twoich identyfikatorach, z podpowiedziami pod prawym przyciskiem myszy. Angielski, hiszpański i francuski."
description: "Sprawdzanie pisowni prozy, komentarzy i ciągów znaków po angielsku, hiszpańsku i francusku, z podpowiedziami, słownikiem osobistym i słownikiem technicznym."
alt: "Akapit Markdown z czterema błędnie zapisanymi słowami podkreślonymi na czerwono"
source: "569b37f9d45f"
---

Literówki dostają czerwone faliste podkreślenie wszędzie tam, gdzie ludzie będą czytać tekst, a identyfikatory w twoim kodzie są pomijane, więc podkreślenia, które zostają, warto poprawić.

## Co jest sprawdzane

- **Proza** w zwykłym tekście, Markdownie, HTML i Typst jest sprawdzana w całości, z wyjątkiem kodu, celów linków i znaczników.
- **Kod źródłowy** ma sprawdzane tylko komentarze i literały tekstowe.
- **Formaty danych i konfiguracji**, takie jak JSON, YAML i TOML, są domyślnie wyłączone. Włącz lub wyłącz dowolny typ pliku w **Ustawienia → Sprawdzanie pisowni → Typy plików**.

## Popraw słowo

- **Kliknij prawym przyciskiem** oznaczone słowo, aby zobaczyć podpowiedzi, **Dodaj do słownika** lub **Ignoruj**.
- **Pracuj z klawiatury** poleceniami **Sprawdzanie pisowni: Następny błąd** i **Sprawdzanie pisowni: Popraw słowo przy kursorze…** (`M-S-4` w mapie klawiszy Emacs). Polecenia dodawania i ignorowania też są w palecie.

## Słowniki

- **Angielski** (USA i Wielka Brytania), **hiszpański** i **francuski** są dostarczane z aplikacją, bez natywnej biblioteki do instalowania. Wybierz język dla pliku poleceniem **Sprawdzanie pisowni: Ustaw język…** albo ustaw domyślny w **Ustawienia → Sprawdzanie pisowni**.
- **Twoje słowa** są w `dictionary.txt`, zachowywanym między sesjami.
- **Słownik techniczny** z ponad 2000 terminów, takich jak `async`, `kubernetes` i `worktree`, sprawia, że słowa programistyczne nie są oznaczane, łącznie z liczbą mnogą i formami dzierżawczymi.

**Domyślnie włączone.** Wyłączysz je w **Ustawienia → Sprawdzanie pisowni**. Zobacz [przewodnik po sprawdzaniu pisowni](/docs/languages/#spell-checking).
