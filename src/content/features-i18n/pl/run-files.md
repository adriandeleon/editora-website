---
title: "Uruchamianie plików i klas głównych"
summary: "Uruchom oglądany plik przyciskiem ▶ na marginesie: skrypt, program lub klasę <code>main</code> projektu, w większości języków obsługiwanych przez Editorę. Wyjście, wejście i klikalne ślady stosu są w konsoli Uruchamianie."
description: "Uruchamiaj pliki Javy, Pythona, Node.js, powłoki, Kotlina, Ruby, PHP, Go, Rusta i wielu innych przyciskiem na marginesie, z wejściem i klikalnymi śladami stosu."
alt: "Skrypt Pythona z przyciskiem ▶ na marginesie i jego wyjściem w oknie Uruchamianie poniżej"
source: "676aadc310cb"
---

---
---
Zielony ▶ na marginesie uruchamia plik, który oglądasz, bez żadnej wcześniejszej konfiguracji. Wybiera środowisko uruchomieniowe, którego wymaga projekt, na przykład jego `.venv`, `.nvmrc` lub JDK, i działa także przy wyłączonych usługach językowych.

## Co uruchamia ▶

- **Skrypty**: Python, Node.js i TypeScript, powłoka, Ruby, PHP, Deno, Elixir i PowerShell.
- **Pliki JVM**: jednoplikowy lub kompaktowy program Javy, Groovy, Kotlin, Scala i Clojure, każdy przez własne budowanie, jeśli je ma.
- **Programy kompilowane**: C, C++, Go, Rust i Dart, budowane tak, jak buduje je Debugowanie, a następnie uruchamiane.
- **Testy**: plik testów uruchamia się we własnym narzędziu, takim jak pytest, Jest, Vitest, RSpec, PHPUnit czy GoogleTest, a każdy test jest wymieniony w Wynikach testów.
- **Aplikacje webowe**: Django, Flask, FastAPI, Rails, PHP i Electron uruchamiają swój serwer.

Strona każdego języka w sekcji [Języki](/docs/languages/) mówi dokładnie, co uruchamia jego ▶.

**Plik: Uruchom** to `C-c r` w mapie klawiszy Emacs i `Ctrl+Shift+B` w mapie klawiszy VS Code (`Cmd+Shift+B` na macOS). **Uruchamianie: Uruchom ponownie ostatnie** uruchamia ostatni plik jeszcze raz z tymi samymi argumentami.

## Klasa główna projektu

W projekcie Maven lub Gradle ▶ stoi przy każdym `public static void main`, a **Uruchamianie: Uruchom klasę główną…** pozwala wybrać dowolną z nich. Ścieżka klas pochodzi z serwera języka Javy albo z narzędzia budowania, gdy serwer nie jest skonfigurowany.

## Konsola Uruchamianie

- **Wejście**: konsola przyjmuje `stdin`, więc programy, które czytają wejście, działają, a **Uruchamianie: Zakończ wejście programu** je kończy.
- **Klikalne ślady stosu**: ramki Javy, Pythona i Node.js, błędy powłoki i lokalizacje pytest otwierają plik w danym wierszu.
- **Kolory i paski postępu** wyświetlają się tak, jak program je wypisuje.
- **Argumenty programu** są zachowywane dla każdego pliku między uruchomieniami.
- **Środowisko uruchomieniowe**, w którym działa program, jest podane obok konsoli, na przykład *Python 3.13.5*, odczytane z programu, który się uruchomił.
- **Zatrzymaj** daje programowi w Pythonie szansę wykonania bloków `finally` na macOS i Linuksie.

## Śledzenie, uruchamianie zdalne i zapisane konfiguracje

- **Uruchamianie: Uruchom ze śledzeniem** uruchamia skrypt powłoki przez `bash -x`, a każdy śledzony wiersz prowadzi do swojego źródła.
- Plik w [zdalnym folderze](/features/remote-sftp/) uruchamia się na swoim hoście, z tym samym wyjściem, wejściem i przyciskiem Zatrzymaj.
- Dla wszystkiego, co uruchamiasz więcej niż raz, zapisz [konfigurację uruchomienia](/features/run-configurations/).

Zobacz [przewodnik po uruchamianiu programów](/docs/run-debug/#running-files).
