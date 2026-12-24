---
title: "Serwer MCP"
summary: "Pozwala agentowi AI, takiemu jak Claude Code, czytać to, co jest otwarte w Editorze, proponować edycje, które akceptujesz lub odrzucasz, i brać udział w przeglądzie kodu. Tylko loopback, pyta przed działaniem, domyślnie wyłączony."
description: "Serwer MCP w Editorze, dostępny tylko przez loopback: agenci tacy jak Claude Code czytają stan edytora, proponują edycje, uruchamiają zatwierdzone polecenia i komentują kod."
alt: "Ustawienia → Serwer MCP z włączonym serwerem MCP na loopbacku"
source: "029d5cc9d37d"
---

Serwer MCP pozwala agentowi AI, takiemu jak Claude Code, pracować z edytorem, który masz otwarty. Agent widzi twoje pliki, problemy i stan Git, a działa przez własne polecenia Editory, więc widzisz, co robi, i możesz to cofnąć.

## Konfiguracja raz

- **Jedno polecenie dla Claude Code**: `claude mcp add --scope user editora -- editora mcp`. Samo znajduje działający edytor i działa dalej po ponownym uruchomieniu Editory. **Kopiuj polecenie połączenia** w **Ustawienia → Serwer MCP** kopiuje ten wiersz.
- **Claude Desktop** instaluje narzędzia Editory z rozszerzenia, a wtyczka Claude Code dodaje umiejętności do przeglądu kodu i polecenia z ukośnikiem.

## Co może agent

- **Czytać bieżący stan**: otwarte pliki z niezapisanym tekstem, zaznaczenie, diagnostykę, symbole, definicje, odwołania i dokumentację po najechaniu, stan Git, Historię lokalną, wyniki testów i wstrzymany debugger.
- **Obserwować zasoby**: dostaje informację, gdy plik się otwiera lub zamyka i gdy obserwowany plik się zmienia.
- **Proponować edycje**: edycja otwiera się jako diff z uzasadnieniem agenta, a ty ją akceptujesz, zmieniasz lub odrzucasz.
- **Uruchamiać zatwierdzone polecenia**: o każde uruchamiane polecenie najpierw pyta, z opcją **Zawsze zezwalaj** dla tych, którym ufasz.
- **Brać udział w przeglądzie kodu**: wypisywać wątki przeglądu, zostawiać uwagi przy wierszach, odpowiadać i rozwiązywać to, co naprawił.
- **Refaktoryzacja i debugowanie**: zmiana nazwy symbolu, szybka poprawka lub formatowanie przez serwer językowy oraz uruchomienie nieudanego testu w debugerze.

## Kontrola pozostaje u ciebie

- **Pytanie jest domyślne.** Edycje są proponowane, a o polecenia agent najpierw pyta, także w instalacjach sprzed wprowadzenia tej zmiany. Agent nie może wyłączyć żadnego z tych zabezpieczeń.
- **Cofnij to, co zrobił.** **Agent: Przejrzyj zmiany** pokazuje, co zmieniła seria edycji agenta, a **Cofnij turę** przywraca poprzedni stan.
- **Tylko na tym komputerze.** Serwer nasłuchuje na loopbacku, wymaga tokenu i odrzuca żądania ze stron internetowych.
- **Z dala od miejsc prywatnych.** Edycje omijają folder konfiguracji Editory, własny folder projektu `.editora/` i foldery kontroli wersji, takie jak `.git/`, a żadne narzędzie nie odczytuje zaszyfrowanego pliku.

**Domyślnie wyłączony.** Włączysz go w **Ustawienia → Serwer MCP** lub poleceniem **Widok: Przełącz serwer MCP**, po zaakceptowaniu komunikatu o bezpieczeństwie. Zobacz [przewodnik po serwerze MCP](/docs/mcp/#enabling-and-connecting).
