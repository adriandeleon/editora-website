---
title: "Synchronizacja ustawień"
summary: "Utrzymuje te same fragmenty kodu, skróty tekstowe, szablony, słownik osobisty i skróty klawiszowe na każdym komputerze dzięki prywatnemu repozytorium Git, które należy do ciebie. Domyślnie wyłączona."
description: "Synchronizuj fragmenty kodu, skróty tekstowe, szablony, słownik i skróty klawiszowe między komputerami przez własne prywatne repozytorium Git. Domyślnie wyłączona."
alt: "Ustawienia → Synchronizacja z adresem URL repozytorium, przyciskami Połącz i Utwórz w GitHubie oraz wyborem, co synchronizować"
source: "1931ab47d173"
---

Utwórz fragment kodu na laptopie i znajdź go na komputerze stacjonarnym. Nie ma konta ani serwera Editory: synchronizacja działa przez prywatne repozytorium Git, które należy do ciebie, i loguje się twoimi własnymi danymi uwierzytelniającymi Git.

## Konfiguracja

- **Połącz** w **Ustawienia → Synchronizacja**, wklejając adres URL repozytorium, albo użyj **Utwórz w GitHubie…**, gdy `gh` jest zalogowany. Połącz najpierw pokazuje, co przyniosłoby repozytorium.
- **Twoje własne dane uwierzytelniające.** Synchronizacja używa twojego pomocnika poświadczeń Git lub klucza SSH, a Editora nigdy nie widzi tokenu. Adres URL repozytorium z hasłem lub tokenem jest odrzucany.
- **Kilka kont GitHub.** Synchronizacja znajduje konto `gh`, które może czytać repozytorium, i używa go nadal po `gh auth switch`.

## Kiedy się synchronizuje

- **Sama** po uruchomieniu, krótko po tym, jak coś zmienisz, i co 15 minut. Automatyczne synchronizacje nigdy o nic nie pytają.
- **Na żądanie** poleceniem **Synchronizacja ustawień: Synchronizuj teraz**. Trwającą synchronizację możesz anulować, dopóki nie zacznie zapisywać plików na tym komputerze.

## Gdy dwa komputery się nie zgadzają

- **Wpis po wpisie.** Gdy oba komputery dodały po fragmencie kodu, zostają oba. Jeśli ten sam wpis zmienił się na obu, ten, który synchronizuje, zachowuje swoją wersję, a druga zostaje w historii repozytorium.
- **Najpierw kopie zapasowe.** Pliki zastępowane przez synchronizację są kopiowane do folderu kopii zapasowych w katalogu konfiguracji.
- **Błędy na widoku.** Nieudana synchronizacja pokazuje „Synchronizacja ⚠” na pasku stanu, a strona Synchronizacja pokazuje plakietkę Połączono, Brak połączenia lub Błąd synchronizacji i wyjaśnia, dlaczego Połącz zostało odrzucone.

## Co zostaje na każdym komputerze

Zmienione skróty klawiszowe synchronizują się dla każdej mapy klawiszy, ale to, której mapy klawiszy używa dany komputer, już nie. Inne preferencje w `settings.json`, makra i motywy pozostają lokalne.

**Domyślnie wyłączona.** Włączysz ją w **Ustawienia → Synchronizacja**, łącząc repozytorium. Zobacz [przewodnik po synchronizacji ustawień](/docs/settings-sync/#setting-it-up).
