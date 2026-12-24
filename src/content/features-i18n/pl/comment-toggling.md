---
title: "Przełączanie komentarzy"
summary: "Jeden klawisz komentuje lub odkomentowuje wiersz albo zaznaczenie w składni danego języka: <code>//</code>, <code>#</code>, <code>&lt;!-- --&gt;</code>, <code>--</code> i tak dalej."
description: "Jeden klawisz komentuje lub odkomentowuje wiersz albo zaznaczenie w składni danego języka, zachowuje wcięcia i nigdy nie rusza wiersza shebang."
alt: "Metoda w Javie zakomentowana jednym komentarzem blokowym, z podświetlonymi wierszami"
source: "ff4ceaa7b5da"
---

Zakomentuj wiersz lub blok jednym klawiszem, w dowolnym języku, a naciśnij go ponownie, aby przywrócić kod.

- **Jeden klawisz** dla wszystkich języków: **Edycja: Przełącz komentarz** to `M-;` w mapie klawiszy Emacs i `Ctrl+/` w pozostałych mapach (`Cmd+/` w macOS).
- **Właściwa składnia**: `//` i `/* */` w Javie i językach podobnych do C, `#` w Pythonie, powłoce i YAML, `<!-- -->` w HTML, XML i Markdownie, `--` w SQL i tak dalej.
- **Wiersze lub bloki.** Pojedynczy wiersz dostaje komentarz wierszowy, a zaznaczenie wielowierszowe komentarz blokowy albo tę formę, którą ma dany język.
- **Porządne znaczniki.** Wcięcia zostają zachowane, a znaczniki kilku wierszy ustawiają się w jednej kolumnie.
- **Skrypty dalej działają.** Wiersz shebang `#!` nigdy nie jest komentowany, a here-document w powłoce zostaje nietknięty, chyba że zaznaczysz wiersz, który go otwiera.
- **Dostosowuje się do pliku.** W pliku INI, takim jak `setup.cfg`, znakiem komentarza jest ten, którego używa plik.

Zobacz [przewodnik po komentarzach](/docs/editing/#comments).
