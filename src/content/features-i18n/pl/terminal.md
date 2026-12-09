---
title: "Terminal"
summary: "Powłoki w oknie narzędzi Terminal, na tym komputerze lub tam, gdzie działa projekt: na hoście SSH, w kontenerze albo w WSL. Integracja z powłoką, wyszukiwanie i klikalne ścieżki."
description: "Powłoki w oknie narzędzi Terminal, na tym komputerze, hoście SSH, w kontenerze lub WSL, z integracją z powłoką, wyszukiwaniem i klikalnymi ścieżkami."
alt: "Okno narzędzi Terminal pod plikiem Javy, z kartą lokalnej powłoki pokazującą graf git log w folderze projektu"
source: "30d2eea6d125"
---

---
---
Okno narzędzi **Terminal** uruchamia powłoki wewnątrz Editory, po jednej na kartę, pod edytorem. Otwiera się skrótem `M-0` w mapie klawiszy Emacs, ``Ctrl+` `` w mapach klawiszy CUA, Sublime Text i VS Code oraz `Alt+F12` w mapie IntelliJ IDEA (`Option+F12` na macOS), a **Otwórz terminal tutaj** na karcie, folderze w drzewie Projekt lub w ścieżce nawigacyjnej uruchamia powłokę w tym folderze. Terminal z fokusem przejmuje klawiaturę, więc `Ctrl+C`, `Escape` i skróty twojej powłoki działają jak w każdym terminalu, a `Shift+Escape` wraca do edytora.

- **Tam, gdzie działa projekt.** Terminal [projektu zdalnego](/features/remote-sftp/) to powłoka na jego hoście SSH, a folder, którego narzędzia działają w dev containerze lub dystrybucji WSL, dostaje powłokę w ich wnętrzu. Plakietka każdej karty mówi, gdzie działa jej powłoka. Gdy połączenie zostanie zerwane, wyjście zostaje pod paskiem **Połącz ponownie**.
- **Integracja z powłoką** dla bash i zsh: karta podąża za folderem powłoki, `Ctrl+Shift+Up` i `Ctrl+Shift+Down` przeskakują między znakami zachęty, a **Kopiuj wyjście ostatniego polecenia** kopiuje to, co wypisało ostatnie polecenie. Twoje pliki startowe działają jak zwykle i nigdy nie są zmieniane.
- **Otwieraj to, co wskazuje wyjście.** Kliknij z `Ctrl` (z `Cmd` na macOS) nazwę pliku, `path:line:column` z kompilatora lub śladu stosu, folder albo URL. Hiperłącza wypisywane przez programy (OSC 8) działają tak samo.
- **Wyszukuj** w historii przewijania skrótem `Ctrl+Shift+F` (`Cmd+F` na macOS).
- Programy pełnoekranowe, takie jak vim, htop i less, działają, a programy obsługujące **protokół klawiatury kitty**, takie jak Neovim i Helix, dostają jednoznaczne klawisze.
- **Pisanie z wyprzedzeniem** pokazuje wpisywany tekst od razu przy wolnym połączeniu, zanim host go odeśle.
- Programy mogą wysyłać **powiadomienia na pulpicie** (OSC 9 i OSC 777) i kopiować do schowka (OSC 52), ale nigdy nie mogą go odczytać.
- [Konfiguracja uruchomienia](/features/run-configurations/) może uruchamiać swój program w karcie terminala, dla programów, które rysują na ekranie lub czytają pojedyncze klawisze.

Kolory podążają za motywem edytora albo za stałym schematem terminala, takim jak Solarized, Dracula czy Nord. Czcionka jest ta sama co w edytorze, a ikony `eza` i znaki zachęty powerline wyświetlają się bez instalowania czcionki Nerd Font. **Ustawienia → Terminal** zawierają powłokę, historię przewijania i resztę.

Zobacz [przewodnik po terminalu](/docs/terminal/).
