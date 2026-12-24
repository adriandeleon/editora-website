---
title: "Integracja z GitHub"
summary: "Przeglądaj pull requesty z komentarzami do wierszy i obejrzanymi plikami, przesyłaj recenzje, otwieraj plik na GitHub w miejscu kursora i przeskakuj z nieudanego logu CI do wiersza. Korzysta z Twojego <code>gh</code> CLI, więc Editora nigdy nie dotyka tokena."
description: "Przeglądaj pull requesty z komentarzami do wierszy i obejrzanymi plikami, przesyłaj recenzje, śledź testy CI i otwieraj nieudane logi w wierszu, przez Twój gh CLI."
alt: "Okno narzędzi GitHub z listą pull requestów repozytorium oraz kartami Zgłoszenia i Uruchomienia"
source: "0b47aedfe7bb"
---

Przeglądaj pull requesty, śledź CI i przeskakuj do błędnego wiersza bez otwierania przeglądarki. Editora działa przez zalogowany [`gh` CLI](https://cli.github.com), więc nigdy nie dotyka tokena, a GitHub Enterprise działa bez dodatkowej konfiguracji.

## Przeglądaj pull requesty

- **Czytaj pull request w edytorze.** **GitHub: Przejrzyj diff pull requesta…** otwiera kartę zmienionych plików z opisem wyrenderowanym jako Markdown i licznikami `+` i `−` dla każdego pliku. Kliknij plik, aby zobaczyć jego diff.
- **Przechodź przez zmiany** klawiszami `n` i `p` w dowolnym diffie tylko do odczytu i oznaczaj po drodze każdy plik jako obejrzany, tymi samymi znacznikami co GitHub. **Zmiany od Twojego ostatniego przeglądu** pokazują tylko to, co nowe.
- **Komentarze do wierszy.** Diff pliku pokazuje wątki przeglądu przy ich wierszach: czytaj je, odpowiadaj, rozwiązuj lub otwieraj ponownie oraz przygotowuj własne komentarze albo proponowane zmiany.
- **Prześlij recenzję**, aby zatwierdzić, poprosić o zmiany lub skomentować, poleceniem **GitHub: Prześlij przegląd…**. Twoje szkice trafiają razem z nią jako komentarze do wierszy.
- **Przełącz się na pull request**, aby pracować nad nim lokalnie.

## Otwieraj i udostępniaj

- **Utwórz pull request** z commitów gałęzi i szablonu repozytorium, z wyborem gałęzi bazowej i propozycją, by najpierw wypchnąć gałąź.
- **Otwórz bieżący plik na GitHub** w wierszu kursora.

## Znajdź to, czego potrzebujesz

- **Jedno okno narzędzi** dla pull requestów, zgłoszeń i uruchomień Actions (`M-g p` w mapie klawiszy Emacs). Jedno pole filtra dopasowuje wszystko, co pokazuje wiersz, więc zarówno `42`, jak i `#42` znajdują PR 42.
- **Zawężaj listy** według stanu, na przykład otwarte, zamknięte lub scalone, albo do własnych pozycji i doładowuj więcej na żądanie.

## Śledź CI

- **Testy CI na pasku stanu** dla pull requesta bieżącej gałęzi, odświeżane w trakcie ich działania, z listą testów i ich logami w zasięgu jednego kliknięcia.
- **Nieudane logi otwierają się w wierszu.** Log nieudanego uruchomienia otwiera się w konsoli Wyjście z klikalnymi ramkami stosu odwzorowanymi na Twoją lokalną kopię.
- **Zapis** poleceń `gh` uruchomionych przez Editorę, z kodami wyjścia i czasami trwania, znajduje się na karcie GitHub w konsoli.

Nic się nie pojawi, dopóki obsługa Git nie jest włączona, `gh` nie jest zalogowany, a repozytorium nie ma otwartego pull requesta, zgłoszenia lub uruchomienia workflow.

**Domyślnie włączone.** Wyłącz w **Ustawienia → Kontrola wersji → GitHub**. Zobacz [przewodnik po GitHub](/docs/github/).
