---
title: "Przeglądarka dzienników serwera"
summary: "Otwórz plik dziennika, dziennik <code>.gz</code> albo strumień na żywo z Dockera, Kubernetesa, journald lub SSH: kolory poziomów, Śledź, filtry według poziomu, wzorca i czasu, podsumowanie oraz dzienniki scalone według czasu."
description: "Tryb dzienników z kolorami poziomów, śledzeniem na żywo, filtrami według poziomu, wzorca i czasu, podsumowaniami, scalaniem i strumieniami z Dockera, Kubernetesa lub SSH."
alt: "Plik .log w trybie podglądu z kolorowymi poziomami, polem filtra i wyróżnionym śladem stosu błędu"
source: "7fa64aafbb58"
---

---
---
Editora czyta dzienniki serwera jako rekordy, a nie wiersze: każdy poziom w swoim kolorze, nowe wiersze napływają w miarę zapisywania, a filtry skracają długi dziennik do tego, co ważne. W ten sposób otwierają się pliki `.log`, a także dzienniki rotowane, `catalina.out`, `syslog` i pliki, których zawartość wygląda jak dziennik.

## Czytaj

- **Kolory poziomów** oznaczają FATAL, ERROR, WARN, INFO, DEBUG i TRACE w tekście i na pasku wzdłuż lewej krawędzi, dla popularnych formatów Javy, syslog, serwerów WWW, .NET i JSON.
- **Ostrzeżenia i błędy na pasku przewijania**, w kolorze bursztynowym i czerwonym; najedź, aby je przeczytać, kliknij, aby tam przejść.
- **Skompresowane dzienniki**, takie jak `app.log.2.gz`, otwierają się bezpośrednio.

## Śledź na żywo

- **Śledź** wyświetla nowe wiersze w miarę przyrostu pliku, jak `tail -f`, i działa dalej po rotacji dziennika. Przełączasz je skrótem `C-c C-l t` w mapie klawiszy Emacs, `Ctrl+Alt+Shift+L` w pozostałych (`Cmd+Option+Shift+L` na macOS).
- **Bardzo duże dzienniki** otwierają się na końcu, więc najnowsze wiersze są od razu widoczne.
- **Dziennik: Otwórz strumień dziennika…** śledzi `docker logs -f`, `kubectl logs -f`, `journalctl -f`, plik przez SSH lub dowolne polecenie, z tymi samymi filtrami.

## Zawęź

- **Filtry poziomu i wzorca** zostawiają tylko to, czego szukasz, już podczas pisania. `C-c C-l f` w mapie klawiszy Emacs przenosi do nich fokus, `Ctrl+Alt+Shift+F` w pozostałych (`Cmd+Option+Shift+F` na macOS).
- **Ukryj** usuwa rekordy, których nigdy nie chcesz oglądać, na przykład kontrole stanu (health checks).
- **Całe rekordy**: dopasowany wiersz przynosi ze sobą swój ślad stosu, wiersze zachowują prawdziwe numery, a pasek liczy to, co widać.
- **Czas**: **Dziennik: Przejdź do czasu…** skacze do danej chwili, a **Dziennik: Filtruj według czasu…** zostawia rekordy między dwoma momentami.
- **Zapamiętane filtry**: dziennik otwiera się z filtrami, które na nim zostawiłeś.

## Zrozum

- **Dziennik: Podsumuj** pokazuje poziomy, rekordy w czasie, najczęstsze komunikaty i najdłuższe okresy ciszy.
- **Dziennik: Scal dzienniki…** otwiera kilka dzienników jako jeden, w kolejności zapisu rekordów.

Dzienniki otwierają się w trybie podglądu, tylko do odczytu, z paskiem **Włącz edycję**, a Śledź nadal przesyła nowe wiersze.

**Domyślnie włączone.** Wyłączysz to w **Ustawienia → Edytor → Dzienniki**. Zobacz [przewodnik po przeglądarce dzienników serwera](/docs/log-viewer/).
