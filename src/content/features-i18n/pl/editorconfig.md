---
title: "EditorConfig"
summary: "Respektuje <code>.editorconfig</code> projektu: styl i rozmiar wcięć, szerokość tabulatora, znaki końca wiersza, kodowanie, maksymalną długość wiersza oraz przycinanie i końcowy znak nowego wiersza przy zapisie. Domyślnie włączone."
description: "Editora stosuje się do .editorconfig projektu: styl i rozmiar wcięć, szerokość tabulatora, końce wierszy, kodowanie, maksymalna długość wiersza, przycinanie i końcowy znak nowego wiersza."
alt: "Plik .editorconfig z sekcjami dla wszystkich plików, Javy, XML, JSON i YAML"
source: "aa02d7709c80"
---

Editora odczytuje `.editorconfig` projektu, więc Twoje pliki automatycznie trzymają się konwencji projektu. Przy otwieraniu pliku ustala najbliższą konfigurację, idąc w górę drzewa katalogów aż do pliku z `root = true`, przy czym wygrywa najbliższy katalog.

Obsługuje typowe klucze:

- **`indent_style`** / **`indent_size`** / **`tab_width`**: stosują się do nich Tab i Enter, a także nowe pliki z szablonów.
- **`end_of_line`** i **`charset`** (utf-8, utf-8-bom, latin1, utf-16le/be), zachowywane przy odczycie i zapisie. Kodowanie, które samodzielnie wybierzesz dla pliku ([Otwórz ponownie lub zapisz z kodowaniem](/features/file-encodings/)), ma pierwszeństwo.
- **`max_line_length`**, który ustawia pierwszą [linijkę](/features/rulers-indent-guides/) (`off` ukrywa wszystkie).
- Przy zapisie **`trim_trailing_whitespace`** i **`insert_final_newline`**.

Skrypty powłoki zachowują końce wierszy LF i nie dostają znacznika kolejności bajtów: `end_of_line = crlf` i `charset = utf-8-bom` nie są do nich stosowane, bo bash nie uruchomi takiego skryptu.

Bez `.editorconfig` nadal obowiązuje globalna preferencja **Styl wcięć** (Wykryj z pliku / Spacje / Tabulatory). **Widok: Przełącz obsługę EditorConfig** włącza lub wyłącza EditorConfig z palety.

**Domyślnie włączone.** Wyłącz w **Ustawienia → Edytor**. Zobacz [przewodnik po EditorConfig](/docs/editorconfig/#supported-keys).
