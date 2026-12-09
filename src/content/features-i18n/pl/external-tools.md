---
title: "Narzędzia zewnętrzne"
summary: "Zdefiniuj własne polecenia CLI i uruchamiaj je na bieżącym pliku lub buforze, z makrami <code>$Name$</code>, przekazywaniem na stdin i wyjściem do konsoli lub z powrotem do tekstu."
description: "Uruchamiaj własne narzędzia wiersza poleceń na bieżącym pliku lub zaznaczeniu, z makrami $Name$, przekazywaniem na stdin i wyjściem do konsoli lub z powrotem do tekstu."
alt: "Okno wyboru Narzędzia zewnętrzne: Uruchom z trzema narzędziami i tym, co każde robi ze swoim wyjściem"
source: "a2c480be60ca"
---

Zamień dowolne narzędzie wiersza poleceń w polecenie Editory: uruchom narzędzie sprawdzające na bieżącym pliku albo przepuść zaznaczenie przez `jq`, `sort` lub `sed` i wstaw wynik z powrotem.

- **Zdefiniuj narzędzie** w **Ustawienia → Narzędzia zewnętrzne**, podając jego polecenie, argumenty, wejście i wyjście. Lista na początku jest pusta.
- **Uzupełnij kontekst** makrami takimi jak `$FilePath$`, `$SelectedText$` i `$LineNumber$`, w sumie ośmioma, dla bieżącego pliku, zaznaczenia, kursora i projektu.
- **Przekaż mu tekst.** Narzędzie może dostać zaznaczenie lub cały bufor na standardowe wejście polecenia.
- **Wybierz, dokąd trafi wyjście:** do konsoli tylko do odczytu, w miejsce zaznaczenia, w miejsce całego bufora jako jedna zmiana do cofnięcia albo przy kursorze.
- **Uruchamiaj je jak każde polecenie.** Każde narzędzie jest osobnym poleceniem palety, które możesz przypisać do klawisza, a **Narzędzia zewnętrzne: Uruchom…** i **Narzędzia zewnętrzne: Uruchom ostatnie ponownie** wybierają lub powtarzają jedno z nich.

Narzędzia działają w tle z limitem czasu, więc wolne narzędzie nigdy nie zamrozi edytora. W [trybie uproszczonego interfejsu](/features/simple-ui-mode/) narzędzia zewnętrzne są wyłączone.

Zobacz [przewodnik po narzędziach zewnętrznych](/docs/external-tools/#macros).
