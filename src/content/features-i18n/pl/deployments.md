---
title: "Wdrożenia"
summary: "Trzymaj projekt tutaj, a uruchamiaj go na hoście SSH. Przed każdym uruchomieniem Editora kopiuje zmiany do folderu na hoście, a potem uruchamia lub debuguje program w tej kopii."
description: "Edytuj projekt lokalnie, a uruchamiaj lub debuguj go na hoście SSH: przed każdym uruchomieniem Editora kopiuje tam do folderu tylko to, co się zmieniło."
alt: "Okno Wdrożenia z wdrożeniem staging: host, użytkownik, uwierzytelnianie, folder na hoście, Pomiń i opcje"
source: "67107d548ac1"
---

---
---
**Wdrożenie** pozwala edytować projekt na tym komputerze, a uruchamiać jego programy na innym: na serwerze z bazą danych, maszynie z GPU albo komputerze z właściwym systemem operacyjnym. Źródła, serwery języka, Git i Historia lokalna zostają tutaj. To odwrotność [zdalnego folderu](/features/remote-sftp/), w którym sam projekt mieszka na hoście.

- **Uruchom na.** W oknie Konfiguracje uruchomienia pole **Uruchom na** wybiera **Ta maszyna** albo jedno z wdrożeń projektu. Uruchomienie zapisuje wtedy edytowane pliki projektu, kopiuje zmiany do folderu wdrożenia i uruchamia tam program, z interpreterami i narzędziami hosta, a wyjście, wejście i Zatrzymaj działają przez to samo połączenie.
- **Java** jest budowana na hoście jego własnym Maven lub Gradle. **Debugowanie** uruchamia tam program i dołącza się przez połączenie SSH, więc punkty przerwania i krokowanie działają na plikach lokalnych.
- **Wysyłane jest tylko to, co się zmieniło**, jako jeden skompresowany strumień do `tar` na hoście. Foldery takie jak `.git/`, `target/` i `node_modules/` zostają na miejscu, podobnie pliki ignorowane przez Git (przy domyślnych opcjach), a **Pomiń** dodaje własne wzorce. **Wysyłaj przy zapisie** wdraża po każdym zapisie, niczego nie uruchamiając.
- **Ostrożnie z plikami hosta.** Wdrożenie usuwa tylko pliki, które samo wysłało, pyta przed zastąpieniem pliku zmienionego na hoście, pyta przed pierwszym wdrożeniem do folderu, w którym już są pliki, i odmawia dla `/`, folderów systemowych i folderu domowego.

**Uruchom ▸ Wdrażanie** zawiera **Wdróż teraz**, **Porównaj z wdrożonym** (aktywny plik obok jego kopii, w przeglądarce różnic), **Otwórz terminal we wdrożeniu** i **Edytuj wdrożenia…**. Wdrożenie korzysta z tych samych loginów SSH i kluczy hostów co zdalny folder oraz z tego samego [pozwolenia na uruchamianie poleceń](/docs/remote/#allowing-a-host-to-run-commands) na hoście. Na hoście nic nie jest instalowane, a hasła nigdy nie są przechowywane.

Zobacz [przewodnik po wdrożeniach](/docs/deployments/#setting-one-up).
