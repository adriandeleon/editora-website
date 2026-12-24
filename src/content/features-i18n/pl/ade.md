---
title: "ADE: sesje agentów"
summary: "Drugi rodzaj okna, zbudowany wokół sesji agentów: kilka naraz w twoich projektach, każda we własnym worktree Git, z planem, diffem, terminalem i testami obok transkrypcji."
description: "Okno zbudowane wokół sesji agentów kodujących: kilka naraz, każda we własnym worktree Git, z planem, diffem, terminalem i testami obok transkrypcji."
alt: "Okno ADE: lista sesji agentów, transkrypcja otwartej sesji i jej plan w panelu bocznym"
source: "f657be100fde"
---

**ADE** (środowisko programistyczne dla agentów) to drugi rodzaj okna Editory, na czas, gdy agent wykonuje pracę, a ty obserwujesz, odpowiadasz i przeglądasz. Uruchamia tych samych agentów co [panel Agent AI](/features/ai/), na tych samych sesjach, więc możesz przechodzić między nimi.

## Kilka sesji naraz

- **Jedna lista dla wszystkich projektów.** Pasek boczny pokazuje, które sesje pracują, czekają na ciebie lub są gotowe.
- **Każda we własnym worktree.** W repozytorium Git nowa sesja domyślnie pracuje na własnej gałęzi, z dala od twoich plików i innych sesji.
- **Zacznij od zgłoszenia.** Wybierz zgłoszenie z GitHuba lub GitLaba, a jego treść trafi do pierwszego promptu.

## Wszystko obok transkrypcji

- **Panele boczne** pokazują plan, diff, terminal, pliki, uruchomienia i testy, problemy, pull request, podgląd przeglądarki, Git i debuger.
- **Sprawdzone albo nie.** Tura, która zmieniła kod, mówi, czy agent coś sprawdził po swojej ostatniej edycji.

## Kontrola zostaje po twojej stronie

- **Najpierw pyta.** W Claude Code i w agencie Editory publikacja pakietu, wdrożenie lub wypchnięcie innej gałęzi niż gałąź sesji czeka na twoją odpowiedź w każdym trybie.
- **Cofnij to.** **Przewiń do tego miejsca…** przywraca pliki do stanu sprzed promptu. W repozytorium Git obejmuje to także pliki zmienione poleceniem powłoki.
- **Przejrzyj przed scaleniem.** **Przegląd AI** uruchamia drugiego agenta, który tylko czyta i komentuje zmiany. **Auto-fix**, gdy go włączysz, reaguje na nieudane testy, konflikty i komentarze przeglądu w pull requeście.

**Wersja alfa, bezczynna, dopóki nie włączysz AI.** Otwórz je poleceniem **Okno: Otwórz ADE** lub `editora --ade`. Zobacz [przewodnik po ADE](/docs/ade/#before-you-start).
