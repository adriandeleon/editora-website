---
title: "Okienka szybkiego skoku"
summary: "Rozmyty skok do ostatnich plików, symboli, otwartych kart i okien narzędzi oraz wyszukiwarka ścieżek w stylu <code>find-file</code> z Emacsa."
description: "Rozmyte okna wyboru ostatnich plików, symboli, otwartych kart, okien narzędzi, zakładek i notatek oraz wyszukiwarka ścieżek w stylu find-file z Emacsa."
alt: "Okno wyboru Struktura: Przejdź z listą klasy Javy i jej metod"
source: "743ba073ba64"
---

Docieraj w dowolne miejsce projektu bez dotykania myszy. Każde okno wyboru otwiera się skrótem, filtruje podczas pisania i pokazuje w stopce legendę swoich klawiszy.

- **Ostatnie pliki: Przejdź…** (`C-x C-r` w mapie klawiszy Emacs) ponownie otwiera plik, który był otwarty.
- **Struktura: Przejdź…** (`M-g i`) wymienia symbole bieżącego pliku.
- **Otwarte pliki: Przejdź…** (`C-x b`) przełącza między otwartymi kartami.
- **Okna narzędzi: Przejdź…** (`M-g t`) otwiera dowolne okno narzędzi po nazwie.
- **Zakładki: Przejdź…** (`M-g b`) i **Przejdź do notatki…** (`M-g n`) sięgają do Twoich zakładek i notatek we wszystkich plikach.
- **Plik: Znajdź plik…** (`C-x C-f`) to wyszukiwarka ścieżek w stylu Emacsa: Tab uzupełnia, Enter wchodzi do folderu lub otwiera plik, w razie potrzeby go tworząc, a `C-d` otwiera folder jako projekt.

**Inteligentny ranking**: każde okno wyboru ocenia wpisany tekst według ciągłości, granic słów i camelCase oraz dokładnej wielkości liter i pogrubia dopasowane znaki, więc `mcon` znajduje `MainController` jako pierwszy.

Pozostałe mapy klawiszy przypisują kilka z nich w stylu swoich edytorów; zobacz [skróty klawiszowe](/keybindings/). Gdy nie wiesz, które okno wyboru zawiera to, czego szukasz, użyj [Szukaj wszędzie](/features/search-everywhere/).

Zobacz [przewodnik po nawigacji](/docs/navigation/#jump-pickers).
