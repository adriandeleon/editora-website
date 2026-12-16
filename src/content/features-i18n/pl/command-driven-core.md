---
title: "Rdzeń oparty na poleceniach"
summary: "Każda akcja to zarejestrowane polecenie, przypisane do skrótu lub dostępne jednym wyszukaniem <kbd>M-x</kbd>. Ponad 1600 poleceń i żadnych ukrytych akcji."
description: "Każda akcja Editory to zarejestrowane polecenie z identyfikatorem, tytułem i opisem: ponad 1600 poleceń, jedno wyszukanie M-x, przypisywalne do dowolnego klawisza."
alt: "Paleta poleceń przefiltrowana po \"git\", z listą poleceń Git i opisem podświetlonego"
source: "b3c561305a2a"
---

Editora nie ma ukrytych akcji. Każda funkcja (zapis, przełączenie zakładki, uruchomienie debugera, zmiana motywu) to zarejestrowane polecenie z identyfikatorem i tytułem. Na tym rejestrze opierają się cztery rzeczy:

- **Paleta poleceń** (`M-x`) przeszukuje rozmyto wszystkie ponad 1600 poleceń, każde z jednowierszowym opisem. Polecenie da się też znaleźć po pierwszej części identyfikatora, więc „markdown table” znajduje polecenia `Table: …`.
- **Skróty klawiszowe** to mapowanie skrótu na identyfikator polecenia, więc wszystko można przypisać albo przypisać na nowo.
- **Przyciski paska narzędzi** wywołują te same polecenia, więc interfejs i klawiatura nigdy się nie rozjeżdżają.
- **[Pasek menu](/features/menu-bar/)** to starannie dobrany widok tego samego rejestru, więc każda pozycja pokazuje swój aktualny skrót i nigdy nie wskaże akcji, która nie istnieje.

Jeśli potrafisz coś opisać, znajdziesz to, wpisując kilka liter. W palecie klawisz dokumentacji (`C-h` w mapie klawiszy Emacs; w pozostałych podaje go wiersz podpowiedzi) otwiera stronę podświetlonego polecenia w podręczniku użytkownika dołączonym do Editory, tym samym, który otwiera **Pomoc ▸ Dokumentacja**: w wersji zgodnej z Twoim programem i dostępnym offline. Przejrzyj pełną [listę poleceń](/commands/).

Zobacz [przewodnik po nawigacji](/docs/navigation/#command-palette).
