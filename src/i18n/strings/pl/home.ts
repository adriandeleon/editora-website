// Polish strings for home; English source: src/i18n/strings/en/home.ts.
import type { Translation } from "../../ui";

export default {
  hero: {
    logoAlt: "Logo Editory",
    title: "Moc IDE w tempie edytora tekstu",
    tagline:
      "Sterowany klawiaturą edytor, w którym każda akcja to polecenie, dostępne skrótem klawiszowym albo rozmytym wyszukiwaniem w palecie poleceń. Wybierz mapę klawiszy (Emacs, VS&nbsp;Code, Sublime, IntelliJ, CUA) lub przypisz własne skróty. Szybki i dyskretny: bez kont, bez telemetrii.",
    download: "Pobierz",
    seeIt: "Zobacz edytor",
    free: 'Darmowy i otwarty, na macOS, Windows i Linuksa. <a href="#download">Inne platformy i pakiety</a>',
    mediaCaption: "Paleta poleceń w akcji. Każdą akcję można wyszukać i przypisać do innego skrótu.",
  },
  badges: {
    license: "Licencja MIT",
    github: "Open source na GitHubie",
    ci: "build",
    ciPassing: "build przechodzi",
    ciFailure: "build nie przechodzi",
    ciOther: "build: {status}",
  },
  seeIt: {
    heading: "Rzut oka na edytor",
    lead: "Prawdziwy edytor, nie makieta: kod, Mapa projektu, Git, Klient HTTP i więcej. Kliknij obraz, aby zobaczyć go w pełnym rozmiarze.",
  },
  why: {
    heading: "Dlaczego Editora",
    lead: "Edytor stworzony z myślą o klawiaturze, dla tych, którzy wolą nie odrywać rąk od klawiszy. Darmowy, otwarty i taki sam na macOS, Windows i Linuksie.",
    pillars: {
      keyboard: {
        title: "Klawiatura przede wszystkim",
        body: "Każda akcja to polecenie, które możesz przypisać do skrótu albo znaleźć rozmytym wyszukiwaniem. Do wyboru jest pięć map klawiszy z możliwością zmiany skrótów: Emacs, VS&nbsp;Code, Sublime, IntelliJ i CUA. Makra, wiele kursorów i argument prefiksowy są wbudowane.",
      },
      ide: {
        title: "Pełne IDE bez balastu",
        body: "{count, plural, one {# serwer języka} few {# serwery języka} many {# serwerów języka} other {# serwera języka}} i debugowanie krokowe (każde startuje, gdy tylko zainstalujesz jego narzędzie), git i GitHub, uruchamianie i testy, wszystko w jednej aplikacji, która pozostaje responsywna nawet przy ogromnych plikach. Nie wymaga konta ani subskrypcji i nie wysyła telemetrii.",
      },
      previews: {
        title: "Podgląd wszystkiego",
        body: "Markdown, Mermaid, siatki CSV, diagramy, pliki PDF i więcej (łącznie ponad 15 formatów) renderują się na żywo obok źródła, bez zewnętrznej przeglądarki.",
      },
    },
    modes: {
      heading: "Jeden edytor, cztery sposoby pracy",
      lead: "Editora dopasowuje się do zadania, zamiast kazać ci wybierać narzędzie. Ta sama aplikacja przechodzi od pustej kartki do pisania do pełnego IDE i z powrotem, bez ponownego otwierania czegokolwiek.",
    },
    cta: {
      button: "Pobierz Editorę",
      text: 'Darmowa i otwarta, na macOS, Windows i Linuksa. <a href="/compare">Zobacz, jak wypada na tle innych</a>.',
    },
    tools: {
      heading: "Korzysta z narzędzi, które już masz",
      lead: "Editora nie dołącza własnej kopii twoich narzędzi. Wywołuje programy wiersza poleceń, które już masz na komputerze, więc dostajesz swoje wersje i swoją konfigurację. Git, Mermaid, narzędzia do diagramów, Typst, serwery języka i debugery pozostają ukryte, dopóki ich narzędzie nie zostanie znalezione.",
    },
  },
  latest: {
    heading: "Najnowsze aktualności",
    all: "Wszystkie aktualności",
    beta: "Beta",
  },
  whatsNew: {
    heading: "Co nowego",
    lead: 'Kilka najnowszych zmian. Zobacz <a href="/whats-new">wszystko, co zostało wydane</a>.',
    separator: ": ",
    more: "Pokaż więcej &rarr;",
    items: {
      agent: {
        title: "Agent Editora",
        detail: "Wbudowany agent programistyczny: czyta kod przez serwer języka, uruchamia i debuguje testy, pyta, zanim cokolwiek uruchomi, i nigdy nie wysyła twoich sekretów do modelu.",
      },
      "agent-panel": {
        title: "Pełnoprawny panel Agenta AI",
        detail: "Kroki jako karty, zmiany agenta na marginesie z opcjami Zachowaj i Cofnij, czaty we własnych drzewach roboczych i układ agenta, który oddaje okno rozmowie.",
      },
      "spring-boot": {
        title: "Spring Boot",
        detail: "Nowe projekty i startery z Initializr, konfiguracje uruchamiania i debugowania, okno narzędzi Spring Boot, pomoc w plikach konfiguracyjnych i beany na Mapie projektu.",
      },
      "live-collab": {
        title: "Live Collab (beta)",
        detail: "Edytujcie jeden projekt razem, każdy w swojej Editorze, z serwerem języka gospodarza dla wszystkich. Bez konta i bez naszego serwera.",
      },
      coverage: {
        title: "Pokrycie kodu",
        detail: "Raporty LCOV, Cobertura, JaCoCo lub Go z twoich narzędzi na marginesie, w pasku stanu i na Mapie projektu, a także Uruchom testy z pokryciem.",
      },
      "gitlab-rebase-plugins": {
        title: "GitLab, rebase i wtyczki",
        detail: "GitLab (alfa) przez glab, interaktywny rebase, powiadomienia GitHuba i wtyczki (teraz w wersji beta), które dodają języki i dekorują pliki.",
      },
    },
  },
  features: {
    heading: "Funkcje",
    all: "Wszystkie funkcje ({count}) &rarr;",
    lead: 'Kilka wyróżnionych. <a href="/features">Strona funkcji</a> zawiera wszystkie, pogrupowane według tego, czym się zajmujesz.',
    areas: "Obszary funkcji",
  },
  languages: {
    heading: "Działa z twoim stosem",
    lead: "Podświetlanie składni dla dziesiątek języków oraz uzupełnianie, przechodzenie do definicji i diagnostyka dzięki {count, plural, one {# serwerowi języka} few {# serwerom języka} many {# serwerom języka} other {# serwera języka}}. Podglądy na żywo obejmują formaty, które czytasz najczęściej.",
  },
  keymaps: {
    heading: "Twoja mapa klawiszy, twoje skróty",
    lead: "Zabierz ze sobą pamięć mięśniową, którą już masz. Wybierz mapę klawiszy, a wszystkie skróty się dostosują, albo przypisz dowolne polecenie do czegokolwiek zechcesz.",
  },
  themes: {
    heading: "Dopasuj do siebie",
    lead: "Ponad 25 motywów edytora w zestawie (możesz też dodać własne). Wypróbuj kilka tutaj, a cała witryna zmieni kolory.",
  },
  performance: {
    heading: "Stworzony z myślą o szybkości",
    lead: "Editora nie blokuje wątku interfejsu. Praca odbywa się przyrostowo, poza wątkiem interfejsu i tylko na tym, co widać.",
    stats: [
      {
        stat: "Poza wątkiem interfejsu",
        body: "Tokenizacja, parsowanie i wyszukiwanie działają w tle, więc edytor nigdy się nie zacina podczas pisania.",
      },
      {
        stat: "Duże pliki bez zacięć",
        body: "Od 200 000 wierszy lub 16 MB wyłączane są podświetlanie i minimapa; pliki od 50 MB otwierają się tylko do odczytu z ograniczonym wczytywaniem, więc wielogigabajtowy dziennik nie wyczerpie pamięci.",
      },
      {
        stat: "Wszystko przyrostowo",
        body: "Po edycji tokenizacja rusza dopiero od zmienionego wiersza; nakładki i margines odświeżają tylko widoczne wiersze, scalone w jedno przejście na klatkę.",
      },
      {
        stat: "Ograniczona pamięć",
        body: "Ograniczona historia cofania i ograniczone wczytywanie utrzymują zużycie pamięci w przewidywalnych granicach, nawet przy ogromnych plikach.",
      },
    ],
  },
  download: {
    heading: "Pobieranie",
    lead: "Do każdego wydania dołączone są natywne instalatory dla macOS, Windows i Linuksa oraz uruchamialne pliki jar dla Windows i Linuksa (wymagają JDK&nbsp;25).",
    platforms: {
      macos: "Instalator DMG (x64 / arm64) albo Homebrew na Apple Silicon",
      windows: "Instalator MSI (x64)",
      linux: "DEB / RPM / AppImage / tar.gz (x64), tar.gz (arm64) albo apt na Debianie i Ubuntu",
    },
    button: "Pobierz",
    buttonFor: "Pobierz dla {os}",
    buttonForVersion: "Pobierz dla {os} ({version})",
    toggle: "Pokaż pliki do pobrania dla wszystkich platform",
    assets: {
      macosArm: "macOS (Apple Silicon)",
      macosIntel: "macOS (Intel)",
      windowsArm: "Windows (ARM64)",
      windowsX64: "Windows (x64)",
      linuxArm: "Linux (ARM64)",
      linuxX64: "Linux (x64)",
    },
    allReleases: "Wszystkie wydania",
    sub: "Natywny instalator (zawiera środowisko Java, nic więcej nie trzeba instalować) albo uruchamialny jar dla <code>java -jar</code> na JDK&nbsp;25.",
    packages:
      'Na Macu z Apple Silicon możesz też zainstalować ją przez Homebrew: <code>brew install --cask adriandeleon/tap/editora</code>. Na Debianie i Ubuntu dodaj repozytorium apt <a href="https://vitrina-project.dev">Vitrina</a> i uruchom <code>sudo apt install editora</code>; w obu przypadkach Editora będzie aktualizowana automatycznie.',
    installSteps:
      '<a href="{docs}">Instrukcje instalacji dla każdego pakietu</a>: który plik wybrać, archiwum tar i AppImage, dodawanie repozytorium apt i sprawdzanie, czy wszystko działa.',
    signing:
      'Aplikacja na macOS jest podpisana i notaryzowana przez Apple, a pakiety i pliki jar dla Linuksa (.deb, .rpm, AppImage, tar.gz, .jar) mają podpisy OpenPGP. Każdy plik jest wymieniony w <code>checksums_sha256.txt</code> i ma poświadczenie pochodzenia kompilacji (<a href="{docs}">sprawdzanie pobranego pliku</a>). Instalator dla Windows nie jest podpisany: jeśli pojawi się SmartScreen, wybierz <em>Więcej informacji → Uruchom mimo to</em>.',
  },
  quickstart: {
    heading: "Budowanie i uruchamianie ze źródeł",
    lead: "Wymaga JDK&nbsp;25+. Wrapper Mavena jest dołączony, więc nie trzeba instalować Mavena lokalnie.",
    terminal: "terminal",
    builtNote:
      "Tworzona otwarcie, z pomocą narzędzi AI do programowania. Każda zmiana trafia na GitHuba jako przejrzany i przetestowany commit.",
  },
} satisfies Translation<"home">;
