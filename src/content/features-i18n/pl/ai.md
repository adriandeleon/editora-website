---
title: "Wsparcie AI"
summary: "Jednorazowe akcje AI (wyjaśnianie, przepisywanie, komunikat commitu, uzupełnianie w wierszu) i wbudowany agent programistyczny przez ACP. Anthropic, Codex albo lokalny model. Domyślnie wyłączone."
description: "Opcjonalne akcje AI (wyjaśnianie, przepisywanie, komunikaty commitów, uzupełnianie w wierszu) i agent programistyczny ACP na Anthropic, Codex lub lokalnym modelu. Domyślnie wyłączone."
alt: "Ustawienia → Agent AI z włączonym agentem, Claude Code jako aktywnym klientem i kontekstem edytora dołączanym do promptów"
source: "0830f1befd47"
---

AI w Editorze nie wchodzi w drogę, dopóki o nie nie poprosisz: szybkie akcje na kodzie, który masz przed sobą, albo agent programistyczny, którego zmiany czekają na Twój przegląd.

## Szybkie akcje

- **AI: Wygeneruj komunikat commitu** pisze komunikat na podstawie diffu zmian w poczekalni i wstawia go do okna Commit.
- **AI: Wyjaśnij zaznaczenie** objaśnia zaznaczony kod w osobnym buforze Markdown.
- **AI: Przepisz zaznaczenie…** przepisuje zaznaczenie według Twojego polecenia jako jedną zmianę, którą można cofnąć.
- **Uzupełnianie w wierszu** po przerwie w pisaniu pokazuje przy kursorze wyszarzoną, jednowierszową podpowiedź, którą Tab akceptuje. Ma własny przełącznik i własny szybki model.

## Agent programistyczny obok Twojego kodu

- **Agent do wyboru.** Domyślny jest Claude Code; działają też Gemini CLI, GitHub Copilot CLI, Codex, Qwen Code i OpenCode, przez [Agent Client Protocol](https://agentclientprotocol.com). Agenta instalujesz samodzielnie; Editora nigdy go nie dołącza.
- **Widzi to, co Ty.** Agent odczytuje pliki razem z Twoimi niezapisanymi zmianami.
- **Przeglądasz każdą zmianę.** Jego zmiany w otwartych plikach trafiają jako edycje bufora, które można cofnąć i które zapisujesz samodzielnie, a o każdą akcję najpierw pyta Cię o zgodę.
- **Przegląd i cofnięcie tury.** **Agent: Przejrzyj zmiany** pokazuje pliki zapisane w danej turze, stan sprzed i obecny, a **Cofnij turę** przywraca je. Historia plików zachowuje punkt przywracania dla każdej tury.
- **Wskaż mu kod.** **Dodaj do promptu agenta** dodaje do promptu zaznaczenie, zmianę z diffu albo wątek przeglądu, a **Napraw agentem** wysyła mu uwagę z przeglądu.
- **Dostaje narzędzia Editory.** Gdy [serwer MCP](/features/mcp/) jest włączony, agent może przez niego także odczytywać diagnostykę i komentarze przeglądu oraz proponować zmiany.
- **Nie wychodzi poza projekt.** Odczytuje i zapisuje pliki tylko w folderze projektu swojego okna, a przed pierwszym promptem w danym folderze prosi, aby mu zaufać.
- **Własne okno.** Aby uruchomić kilku agentów obok siebie, otwórz [ADE](/features/ade/).

## Twój model, Twoje klucze

- **Anthropic API**, z kluczem z `ANTHROPIC_API_KEY` lub z Ustawień.
- **Lokalny model** przez dowolny serwer zgodny z OpenAI albo przez LM Studio lub Bionic, które mogą też uruchamiać agenta przez OpenCode.
- **Codex**, przez Twoje istniejące logowanie do Codex. Obsługuje szybkie akcje, ale nie uzupełnianie w wierszu.
- **Klucze zostają tam, gdzie powinny.** Każdy dostawca ma własny klucz, punkt końcowy i model, więc zmiana dostawcy nigdy nie wysyła klucza na serwer innego dostawcy. Klucze wpisane w Ustawieniach trafiają do systemowego pęku kluczy, nigdy do `settings.json`.

**Domyślnie wyłączone.** Włącz w **Ustawienia → AI**. Zobacz [przewodnik po AI](/docs/ai/#turning-it-on).
