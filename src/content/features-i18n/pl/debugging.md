---
title: "Debugowanie (DAP)"
summary: "Pełne debugowanie dla Java, Python, JavaScript, TypeScript, Groovy, Kotlin, Clojure, Scala, Go, Rust, C, C++, C#, Ruby, PHP, Bash, PowerShell, Elixir, Dart i Lua: punkty przerwania, wejdź do/przejdź nad/wyjdź z, obserwowane wyrażenia, ustawianie wartości, uruchom do kursora, wartości w wierszu, historia debugowania i interaktywna konsola."
description: "Debugowanie 20 języków przez Debug Adapter Protocol: punkty przerwania każdego rodzaju, krokowanie, obserwowane wyrażenia, wartości w wierszu, historia debugowania i widoki pamięci."
alt: "Program w Javie zatrzymany na punkcie przerwania, z wartościami w wierszu oraz stosem wywołań i zmiennymi w oknie Debugowanie"
source: "776cb181886f"
---

Zatrzymaj program tam, gdzie coś idzie nie tak, odczytaj jego wartości i przejdź przez niego krok po kroku, w jednym oknie Debugowanie, które działa tak samo w każdym języku.

## Rozpocznij sesję

**Debugowanie: Start / Kontynuuj** to `C-c C-d d` w mapie klawiszy Emacs i `F5` w mapach CUA, Sublime Text i VS Code (skróty dla IntelliJ IDEA znajdziesz w [skrótach klawiszowych](/keybindings/)). Najpierw buduje projekt i zatrzymuje się na błędach kompilacji.

- **Debuguj plik** w menu kontekstowym edytora debuguje plik, w którym jesteś.
- **Debuguj test przy kursorze** debuguje jeden test w JUnit, pytest, Go, Rust, Jest, RSpec, PHPUnit i większości innych frameworków.
- **Aplikacje webowe** są debugowane tak, jak są serwowane: Django, Flask, FastAPI, Rails, PHP i Electron.
- **Debuguj w przeglądarce…** otwiera stronę w Chrome, Edge lub Firefoksie pod kontrolą debugera.
- **`launch.json` z VS Code** startuje tak jak w VS Code, łącznie z konfiguracjami złożonymi i `preLaunchTask`.
- **Kilka sesji** działa naraz, każda na własnej karcie.
- **Dołącz do procesu…** pokazuje programy na tym komputerze, które można debugować, a Zatrzymaj zostawia wybrany program uruchomiony.
- **Dołącz do zdalnego programu…** debuguje program w C, C++ lub Rust pod gdbserver lub lldb-server na innej maszynie, a **Dołącz do zdalnego Delve…** program w Go pod Delve.
- **Otwórz zrzut pamięci…** otwiera to, co zostawił po sobie program w Go, C, C++ lub Rust, który uległ awarii.

## Ustaw punkty przerwania

**Debugowanie: Przełącz punkt przerwania** to `C-c C-b` w mapie klawiszy Emacs i `F9` w mapach CUA, Sublime Text i VS Code.

- **Warunki i liczniki trafień** decydują, kiedy punkt przerwania zatrzymuje program, a **tymczasowy** usuwa się sam po trafieniu.
- **Punkty logowania** wypisują komunikat bez zatrzymywania; Shift+kliknięcie na marginesie dodaje taki punkt.
- **Wyzwalane** punkty przerwania czekają na inny, a **rejestrujące** odnotowują zatrzymanie i puszczają program dalej.
- **Punkty przerwania w wierszu** zatrzymują w miejscu kursora w wierszu, a nie na jego początku.
- **Punkty przerwania w lambdzie, metody i pola** zatrzymują wewnątrz lambdy, przy wejściu do metody Javy lub gdy zmienia się pole.
- **Punkty przerwania wyjątków** zatrzymują na wskazanych wyjątkach, takich jak `java.io.*`, a karta pod wierszem, który rzucił wyjątek, pokazuje, co zostało rzucone.
- **Filtry** ograniczają punkt przerwania do wybranych wątków, wywołujących lub jednego oznaczonego obiektu.
- **Grupy** przełączają zestaw punktów przerwania naraz, a **eksport i import** pozwalają je udostępniać.

## Przejdź przez kod

- **Wejdź do, Przejdź nad i Wyjdź z**, z czasem każdego kroku pokazanym za wierszem.
- **Uruchom do kursora** albo **Wymuś uruchomienie do kursora** z pominięciem wszystkich punktów przerwania.
- **Nie wchodź do tego…** sprawia, że Wejdź do przechodzi nad klasą, pakietem, modułem lub plikiem.
- **Inteligentne wejdź do…** wybiera wywołanie, do którego wejść, a **Uruchom ramkę ponownie** ponownie wykonuje funkcję.
- **Podmiana kodu na gorąco** ładuje zapisaną zmianę w Javie do działającego programu.
- **Krok wstecz** wykonuje C i C++ wstecz w GDB, gdy włączone jest **Debugowanie: Nagrywaj wykonanie**.
- **Wstrzymaj lub wznów jeden wątek**, podczas gdy pozostałe działają dalej.

## Sprawdzaj wartości

- **Wartości w wierszu** pojawiają się przy każdym wierszu podczas wstrzymania, a najechanie rozwija wartość jako drzewo.
- **Drzewo Zmienne** podświetla to, co zmienił ostatni krok, i pozwala edytować wartość na miejscu.
- **Oblicz wyrażenie** wykonuje kod w zatrzymanej ramce, we własnym oknie lub przez Alt+kliknięcie.
- **Konsola debugowania** rozwija pola obiektu na miejscu i zwija `console.group`.
- **Obserwowane i przypięte wartości** odświeżają się przy każdym zatrzymaniu; przypięta wartość stoi na końcu swojego wiersza.
- **Automatyczne** pokazują wartości używane przez wiersz, na którym program stoi, a wyjście z funkcji pokazuje zwracaną wartość, jeśli debuger ją podaje.
- **Pokaż wartość jako** wyświetla liczbę szesnastkowo, binarnie, ósemkowo lub jako znak.
- **Renderery typów** pokazują typ po Twojemu, na przykład `Money` jako `12.50 EUR`.
- **Wyświetl jako tabelę** otwiera listę lub mapę jako sortowalną tabelę, a DataFrame z pandas lub tablicę numpy jako ich wiersze.
- **Oznacz obiekt** nadaje obiektowi etykietę, a **Pokaż jako JSON lub XML** formatuje ciąg znaków.

## Spójrz wstecz i głębiej

- **Historia debugowania** pokazuje wcześniejsze zatrzymanie takim, jakie było, z jego stosem, wartościami i obserwowanymi wyrażeniami.
- **Zrzut wątków** pokazuje stos każdego wątku, nawet w programie, który się zawiesił, a **Stosy równoległe** rysują je jako jedno drzewo.
- **Widoki Deasemblacja i Pamięć** krokują po instrukcjach i pozwalają edytować bajty w C, C++, Rust i Go.
- **Załadowane źródła** otwierają kod, który nie ma pliku, taki jak kod z `eval`, w miejscu zatrzymania.

## Języki i adaptery

Debuger każdego języka instaluje się osobno: jego karta w **Ustawienia → Debugowanie** mówi, czy został znaleziony, i oferuje **Zainstaluj…**. **Debugowanie: Edytuj adaptery debugowania** dodaje dowolny inny debuger obsługujący Debug Adapter Protocol. Każda strona w dziale [Języki](/docs/languages/) opisuje, co obsługuje debuger danego języka.

**Domyślnie włączone.** Wyłącz w **Ustawienia → Debugowanie**. Zobacz [przewodnik po debugowaniu](/docs/debugging/#start-debugging).
