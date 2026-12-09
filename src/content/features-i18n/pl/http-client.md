---
title: "Klient HTTP"
summary: "Uruchamiaj żądania <code>.http</code> / <code>.rest</code> przyciskiem ▶ na marginesie lub klawiszem, ze środowiskami, zmiennymi, łańcuchowaniem żądań i widokiem odpowiedzi, który pokazuje dokładnie to, co zostało wysłane. Oparty na kliencie HTTP z JDK."
description: "Uruchamiaj żądania .http i .rest z edytora lub poleceniem editora http w wierszu poleceń, ze środowiskami, zmiennymi, łańcuchowaniem i testami."
alt: "Plik .http z dwoma żądaniami i skryptem testowym obok odpowiedzi JSON z kodem 200 OK"
source: "a5d70c7cdf38"
---

---
---
Wypróbuj API bez opuszczania edytora. Pisz żądania w pliku `.http` lub `.rest`, wysyłaj je zielonym ▶ obok i czytaj odpowiedź tuż przy żądaniu, które ją wywołało. Nic więcej do instalowania.

**HTTP: Uruchom żądanie przy kursorze** to `C-c C-c` w mapie klawiszy Emacs i `Ctrl+Alt+R` w pozostałych mapach (skróty dla macOS znajdziesz w [skrótach klawiszowych](/keybindings/)). **HTTP: Uruchom wszystkie żądania w pliku** to `C-c C-r` w mapie klawiszy Emacs.

## Pisz żądania

- **Format żądań HTTP JetBrains**, z żądaniami oddzielonymi `###`, a także część składni VS Code REST Client.
- **Zmienne i środowiska**: `{{name}}` pochodzi z pliku, ze środowiska `http-client.env.json` wybranego w znaczniku Śr., z pliku `.env` albo z wartości dynamicznej, takiej jak `{{$uuid}}`.
- **Łańcuchowanie**: żądanie odczytuje wartość z wcześniejszej odpowiedzi, więc logowanie przekazuje token do następnego wywołania.
- **Treści i uwierzytelnianie**: treści multipart i z plików oraz skrócony zapis Basic i Digest.
- **Pomoc podczas pisania**: `{{` podpowiada zmienne w zasięgu, a nieznana zmienna jest podkreślona, z poprawką, która przełącza na środowisko, w którym jest zdefiniowana.

## Testuj odpowiedź

- **Wiersze `# @assert`** sprawdzają status, nagłówek lub wartość JSON bez żadnego kodu.
- **Procedury obsługi odpowiedzi w JavaScripcie** uruchamiają skrypty `client.test(…)` w stylu JetBrains na Twoim własnym Node.js.
- **Skrypty przed żądaniem** podpisują żądanie lub ustawiają jego zmienne przed wysłaniem.
- **Zaufane foldery**: skrypty działają, a żądania odczytują Twoje środowisko, tylko w folderach, którym ufasz, albo po Twojej zgodzie.

## Czytaj odpowiedź

- **Obok żądania**: odpowiedź otwiera się jako podgląd pliku `.http`, ze statusem, czasem i rozmiarem w nagłówku.
- **Karty** zawierają treść, sformatowaną i podświetloną, nagłówki, wyniki testów, żądanie dokładnie w postaci, w jakiej zostało wysłane, oraz ostrzeżenia.
- **Wyniki przy każdym wierszu żądania**, takie jak `200 OK · 83 ms · ✗ 1 of 3 tests`, i jasny komunikat, gdy nie było odpowiedzi.
- **Historia**: zachowywanych jest 10 ostatnich odpowiedzi każdego pliku, z zamaskowanymi nagłówkami z danymi logowania.
- **cURL**: **HTTP: Kopiuj żądanie jako cURL** daje polecenie, które można bezpiecznie wkleić, a **HTTP: Importuj cURL ze schowka** przyjmuje kopię z przeglądarki.

## Uruchamiaj z wiersza poleceń

`editora http` (`editora-cli http` w Windows) uruchamia po kolei wszystkie żądania z pliku, z tym samym łańcuchowaniem, asercjami i procedurami obsługi, na potrzeby CI i skryptów. Przyjmuje środowisko i zmienne, z `--report` zapisuje raport JUnit XML i kończy się kodem 1, gdy żądanie lub test zawiedzie. `editora http --help` wymienia wszystkie opcje.

**Domyślnie włączony.** Wyłącz w **Ustawienia → Web**. Zobacz [przewodnik po kliencie HTTP](/docs/http-client/#writing-requests).
