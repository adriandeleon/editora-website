---
title: "Serwery języka (LSP)"
summary: "Przejście do definicji, akcje kodu, zmiana nazwy, podpowiedzi w tekście, podpowiedzi inlay, próbnik kolorów, hierarchie, diagnostyka i uzupełnianie dzięki 29 serwerom języka (Java, Astro, TypeScript, Python, Go, Rust, C/C++ i inne), wykrywanym automatycznie, nigdy nie dołączanym."
description: "Definicje, odwołania, zmiana nazwy, akcje kodu, dokumentacja po najechaniu, podpowiedzi inlay i diagnostyka z 29 serwerów języka, które Editora znajduje w PATH lub instaluje."
alt: "Szybkie poprawki dla nierozpoznanego ArrayList w pliku Javy, nad oknem Problemy z dwoma błędami"
source: "8cd97907273a"
---

Serwer języka to własny silnik analizy danego języka, utrzymywany przez jego społeczność. Editora współpracuje z 29 takimi serwerami, więc definicje, poprawki, refaktoryzacje i błędy pochodzą z tych samych narzędzi, których używasz w wierszu poleceń, w każdym języku, w którym piszesz.

## Czytaj kod

- **Przejdź do definicji** (`M-.` w mapie klawiszy Emacs albo Ctrl+klik, Cmd+klik na macOS) skacze do definicji symbolu, także z otwartej karty ze źródłami JDK lub biblioteki.
- **Znajdź odwołania** (`M-S-/`) wypisuje każde użycie w oknie narzędzi **Odwołania**, każdy wiersz z podświetlaniem składni.
- **Przejście do implementacji, definicji typu i deklaracji** pojawia się wszędzie tam, gdzie serwer je obsługuje.
- **Hierarchia wywołań i typów** otwiera się jako drzewo w oknie narzędzi **Hierarchia**, a każdy poziom jest pobierany przy rozwijaniu.
- **Przejdź do symbolu w obszarze roboczym** (`M-g s`) przeszukuje wszystkie symbole projektu i do nich skacze.
- **Dokumentacja po najechaniu** (`C-c h`), **pomoc dotycząca sygnatury** podczas wpisywania `(` lub `,`, wyróżnianie wystąpień i podpowiedzi inlay objaśniają kod, który masz przed sobą. Najedź na podpowiedź inlay, aby dowiedzieć się więcej, albo kliknij dwukrotnie tę, którą serwer oferuje jako kod, aby ją wstawić.
- **Źródła bibliotek** otwierają się z prawdziwym kodem źródłowym, gdy ma go repozytorium Maven, albo w postaci zdekompilowanej, z przyciskiem **Pobierz źródła** na karcie.

## Zmieniaj kod

- **Akcje kodu i szybkie poprawki** (`C-c l a` albo `Ctrl+.` w pozostałych mapach klawiszy, `Cmd+.` na macOS) otwierają się przy kursorze, z preferowaną poprawką serwera na pierwszym miejscu.
- **Porządkowanie importów, wyodrębnianie i wstawianie w miejscu użycia** są w tym samym menu. Dla Pythona Editora dodaje poprawki, których brakuje w Pyright: import brakującej nazwy, usunięcie nieużywanego importu, ignorowanie w tym wierszu.
- **Zmień nazwę symbolu** (`C-c l r`, `F2` w większości pozostałych map klawiszy) zmienia nazwę w całym obszarze roboczym i najpierw wypisuje każdy objęty plik, więc możesz odznaczyć dowolny.
- **Formatuj dokument** przeformatowuje plik przez serwer i zachowuje wcięcia samego pliku. Pliki Pythona używają Ruff lub Black, także przy wyłączonych serwerach języka.
- **Generowanie kodu Javy** tworzy toString, equals i hashCode, konstruktory, gettery i settery, delegacje i przesłonięcia, każde z listy z polami wyboru.
- **Refaktoryzacje Javy**, które wymagają odpowiedzi, pytają o nią: Przenieś, Wyodrębnij interfejs i Zmień sygnaturę.
- **Wklejony kod Javy sam dodaje importy**, a `;` wpisany w środku wyrażenia przenosi się na koniec instrukcji.
- **Podpowiedzi w tekście** z serwera, który oferuje tekst-widmo (ghost text), jak serwer języka Copilot: Tab akceptuje, Escape odrzuca.
- **Sparowane znaczniki zmieniają nazwę razem** na podstawie odpowiedzi serwera w HTML, XML, Astro, JSX i TSX, a **próbnik kolorów** przy próbkach kolorów CSS zapisuje kolor w dowolnej postaci oferowanej przez serwer.

## Zobacz problemy

- **Diagnostyka w tekście** podkreśla błędy, wygasza nieużywany kod i przekreśla przestarzałe wywołania, ze znacznikami na pasku przewijania i minimapie.
- **Okno narzędzi Problemy** pokazuje kod reguły każdego problemu, na przykład `[SC2086]`, i otwiera dokumentację tej reguły. **LSP: Zbuduj projekt (odśwież wszystkie problemy)** sprawdza cały projekt.
- **Soczewki kodu** pokazują liczbę odwołań i implementacji za deklaracją; kliknij jedną, aby otworzyć to, co liczy.
- **Narzędzia projektu dołączają się**: własny ESLint, Prettier lub Biome zaufanego projektu JavaScript lub TypeScript sprawdzają i formatują jego pliki, a skrypty powłoki dostają ShellCheck i shfmt.

## Serwery

Editora obsługuje serwery dla języków Java, Astro, TypeScript i JavaScript, Python, Go, Rust, C i C++, C#, Ruby, PHP, Kotlin, Groovy, Clojure, Scala, HTML, CSS, XML, YAML, JSON, Bash, Lua, SQL, Terraform, TOML, Dockerfile, Typst, PowerShell, Elixir i Dart.

- **Wykrywane, nigdy nie dołączane**: Editora używa serwera z twojego PATH, a karta każdego serwera w **Ustawienia → LSP** pokazuje, czy jego program został znaleziony.
- **Instalacja jednym kliknięciem**: przycisk **Zainstaluj…** przy każdym serwerze, pasek, gdy brakuje serwera dla pliku, lub **Instalacja: Serwer języka…** pobiera go, a serwer startuje bez ponownego uruchamiania.
- **Python** używa Pyright z interpreterem samego projektu, widocznym na pasku stanu i zmienianym przez **Python: Wybierz interpreter**.
- **Zdalne foldery** uruchamiają serwer na hoście, znaleziony w PATH hosta lub ustawiony osobno dla każdego hosta.
- **Dla projektu**: [projekt](/features/projects/) może zatwierdzić w repozytorium, którego serwera używa i czy ten ma działać.
- **Bezpieczne w folderze, któremu nie ufasz**: serwer, który uruchomiłby budowanie projektu, czeka, aż wybierzesz **Zaufaj folderowi**.
- **Jeden serwer dla kilku katalogów głównych**: Pyright, gopls, rust-analyzer i yaml-language-server obsługują drugi katalog główny okna, na przykład podprojekt z własnym `.venv`, bez ponownego uruchamiania.
- **Dba o siebie**: serwer, który uległ awarii, uruchamia się ponownie, a bezczynny wyłącza się kilka minut po zamknięciu ostatniego pliku.

**Domyślnie włączone.** Wyłączysz to w **Ustawienia → LSP**; każdy serwer startuje, gdy tylko zostanie zainstalowany. Zobacz [przewodnik po serwerach języka](/docs/lsp/#servers-are-auto-detected-never-bundled).
