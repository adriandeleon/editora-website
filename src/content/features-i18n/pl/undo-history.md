---
title: "Historia cofania"
summary: "Oś czasu pliku podczas edycji, z jednym punktem kontrolnym na każdą serię pisania. Wróć do dowolnego niedawnego stanu z filtrowanego okienka, bez naciskania cofnij czterdzieści razy."
description: "Oś czasu punktów kontrolnych w bieżącej sesji, po jednym na serię pisania. Wróć do dowolnego wcześniejszego stanu bufora z okienka lub okna narzędzi."
alt: "Okno Historia cofania obok pliku Pythona, z listą wszystkich edycji i ich czasem"
source: "534a7379d336"
---

Wróć do tego, jak plik wyglądał kilka minut temu, bez wielokrotnego naciskania cofnij. Editora zapisuje punkt kontrolny dla każdej serii pisania, więc możesz wybrać potrzebny stan z listy.

- **Wybierz punkt kontrolny** poleceniem **Historia cofania: Wybierz punkt kontrolny…** (`M-g v` w mapie klawiszy Emacs). Każdy wpis pokazuje wiersz kursora i czas, a lista filtruje się podczas pisania.
- **Cofnij skok**, jeśli wybrałeś zły punkt: przywrócenie punktu kontrolnego to jeden krok, który można cofnąć.
- **Trzymaj ją zadokowaną** w oknie narzędzi **Historia cofania** (`M-g u` w mapie klawiszy Emacs), gdzie dwuklik lub Enter przenosi z powrotem. Jego przycisk na pasku bocznym jest wyłączony, dopóki nie włączysz go w **Ustawienia → Okna narzędzi**.
- **Do 50 punktów kontrolnych** na plik, we wspólnym limicie pamięci, przechowywanych przez czas sesji.

Historia cofania jest dokładniejsza niż [Historia lokalna](/features/local-file-history/), która przechowuje zapisane wersje między sesjami. Jest wyłączona dla bardzo dużych plików. Pozostałe mapy klawiszy uruchamiają oba polecenia z palety.

Zobacz [przewodnik po historii cofania](/docs/undo-history/#the-popup-recommended).
