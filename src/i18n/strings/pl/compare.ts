// Polish strings for compare; English source: src/i18n/strings/en/compare.ts.
import type { Translation } from "../../ui";

export default {
  title: "Jak Editora wypada na tle innych — Editora",
  description:
    "Jak Editora wypada na tle VS Code, IntelliJ IDEA i Emacsa, w tym pomiary czasu uruchamiania, które wykonaliśmy sami, i metoda, którą je zebraliśmy.",
  heading: "Jak Editora wypada na tle innych",
  lead: "Editora nie próbuje zastąpić każdego edytora każdemu. Ta strona pokazuje, czym się różni, czym nie, i co zmierzyliśmy.",

  startup: {
    heading: "Czas uruchamiania, zmierzony",
    intro:
      "Pomiary wykonano na Editorze&nbsp;{version} ({month}).{rerun} Obie tabele to mediana mierzonych uruchomień na jednym komputerze opisanym poniżej; każdy edytor był całkowicie zamykany między uruchomieniami i uruchamiany w ten sam sposób. Zegar rusza w chwili uruchomienia i staje, gdy okno należące do danego edytora ma w tytule nazwę pliku lub projektu.",
    rerun: "Nie powtórzono ich jeszcze na Editorze&nbsp;{version}.",
    others:
      "Sublime Text i Zed też są szybkimi edytorami; nie brały udziału w tym teście, więc te liczby nic o nich nie mówią.",
    machine: {
      Model: "Model",
      Chip: "Procesor",
      Memory: "Pamięć",
      Storage: "Dysk",
      OS: "System",
      Displays: "Monitory",
      Power: "Zasilanie",
    },
    oneMachine:
      "Właśnie o jeden komputer chodzi — każdą liczbę na tej stronie można porównać z każdą inną liczbą na tej stronie i z niczym więcej. Inny Mac, inna wersja macOS, laptop na baterii albo podłączony do zewnętrznego monitora dadzą inne wyniki.",
    replaced:
      "Zastępują one zestaw z lipca&nbsp;2026, zebrany znacznie mniej dokładną metodą; obu zestawów nie da się porównać.",
  },

  table: {
    editor: "Edytor",
    median: "Mediana",
    range: "Zakres",
    span: "od {lo} do {hi}",
    seconds: "{n} s",
  },

  file: {
    heading: "Otwieranie pojedynczego pliku",
    note: "Po pięć uruchomień, otwierając 710-wierszowy plik Markdown bez wczytanego projektu. Editora wyprzedza VS Code o {lead}&nbsp;ms, a rozrzuty obu wyników się nie pokrywają, więc kolejność jest prawdziwa — ale to jedna szesnasta sekundy, której nikt nie odczuje. Nie widać tu natomiast chwili, w której pojawia się tekst pliku: według pomiarów samej Editory na tym pliku jej okno pojawia się po {window}&nbsp;ms, a pierwsza narysowana klatka po {paint}&nbsp;ms; VS Code i IntelliJ mają własną taką lukę, której nie da się zobaczyć z zewnątrz.",
  },

  project: {
    heading: "Otwieranie folderu projektu",
    note: "Po trzy uruchomienia, otwierając repozytorium źródeł o rozmiarze 117&nbsp;MB i 3680 plikach (czysty klon samej Editory). Wynik IntelliJ traktuj jako najmniej dokładny z sześciu: jego trzy uruchomienia trwały {hi}, {median} i {lo}, a taki rozrzut jest znacznie większy niż dokładność mediany. Jeszcze lepiej widać to w odrzuconych uruchomieniach rozgrzewkowych — w przypadku {warmupEditor} trwało ono {warmup}, a potem czas ustabilizował się na {settled}, więc pierwsze otwarcie projektu „na zimno” to zupełnie inny pomiar niż którykolwiek z tych.",
  },

  method: {
    heading: "Jak działa pomiar",
    watcher:
      "Każdy edytor jest zamykany, komputer dostaje chwilę na uspokojenie, a potem plik binarny aplikacji jest uruchamiany z plikiem lub folderem jako argumentem. Obserwator co 5&nbsp;ms odpytuje serwer okien, aż ten edytor będzie miał na ekranie okno z nazwą pliku lub projektu w tytule, i ta chwila jest zapisywana. Mierzone uruchomienia poprzedza odrzucane uruchomienie rozgrzewkowe, więc każdy edytor jest mierzony z rozgrzaną pamięcią podręczną stron.",
    anyWindow:
      "Czekanie na <em>dowolne</em> okno byłoby prostsze, ale dałoby błędny wynik. IntelliJ wyświetla ekran powitalny, a potem okno powitalne zatytułowane tylko <code>IntelliJ IDEA</code>, na długo zanim powstanie jego edytor, więc mierzenie któregokolwiek z nich zaniżyłoby wynik o całe sekundy. Dopasowanie po tytule okna to jedyna definicja, która znaczy to samo dla aplikacji Electron, IDE JetBrains i aplikacji JavaFX.",
    flags:
      "Każdy edytor potrzebuje jednej flagi, aby otworzyć tylko to, co jest testowane, i nie przywracać niczego innego: Editora dostaje <code>--no-session --new-instance</code>, a przy projekcie także <code>--project</code>, bo przy samym argumencie z folderem tytuł okna to po prostu <code>Editora</code>, bez nazwy projektu do dopasowania. VS Code dostaje <code>-n --disable-workspace-trust</code>. IntelliJ nie ma takiej flagi, więc folder projektu został wcześniej dodany do jego zaufanych ścieżek, żeby okno z pytaniem o zaufanie nie blokowało pomiaru.",
    limits:
      "Pojawienie się okna to nie to samo co możliwość przeczytania w nim pliku, a mierzone jest to pierwsze. W Editorze różnica wynosi około {gap}&nbsp;ms; w dwóch pozostałych nie da się jej zmierzyć z zewnątrz, więc liczby są wczesnym ograniczeniem dla wszystkich trzech, a nie porównaniem jeden do jednego chwili, od której można zacząć czytać. Nie są też zimnym startem, miarą zakończenia indeksowania ani twierdzeniem o twoim sprzęcie: to ponowne uruchomienia na jednym komputerze, a wszystkie trzy edytory dalej pracują w tle po pojawieniu się okna.",
  },

  strengths: {
    heading: "W czym każdy jest mocny",
    rows: {
      keybindings: {
        what: "Skróty klawiszowe",
        editora:
          "Pięć kompletnych map klawiszy (Emacs, CUA, Sublime, VS Code, IntelliJ), każde polecenie do przypisania na nowo i wbudowany tryb Vim (alfa) działający z każdą z nich",
        others:
          "VS Code i IntelliJ mogą zainstalować mapę klawiszy drugiego albo emulację Vima jako rozszerzenie lub wtyczkę; Emacs to zupełnie osobny świat, z Evil dla klawiszy Vima",
      },
      commands: {
        what: "Dostęp do poleceń",
        editora:
          "Wszystko jest zarejestrowanym poleceniem z identyfikatorem, dostępnym przez skrót lub rozmyte wyszukiwanie M-x. Żadnych ukrytych akcji",
        others:
          "Pomysł pochodzi z M-x w Emacsie. Command Palette w VS Code i Find Action w IntelliJ są podobne w duchu",
      },
      modes: {
        what: "Zakres interfejsu",
        editora:
          "Cztery tryby w jednej aplikacji, od Zen (sam tekst) po pełne IDE, każdy o jedno polecenie z palety (Zen i Ekspert mają też skrót w mapie klawiszy Emacs)",
        others:
          "VS Code ma tryb Zen, IntelliJ tryby Zen i Distraction-free, a Emacsa można skonfigurować aż do samego tekstu",
      },
      languages: {
        what: "Obsługa języków",
        editora: "{count, plural, one {# serwer języka} few {# serwery języka} many {# serwerów języka} other {# serwera języka}}: wykrywanie w PATH lub instalacja przez Editorę z Ustawień",
        others:
          "Sklep z rozszerzeniami VS Code jest dużo większy. Narzędzia IntelliJ dla Javy i Kotlina sięgają głębiej niż cokolwiek tutaj",
      },
      debugging: {
        what: "Debugowanie",
        editora:
          "Debugowanie krokowe dla Javy, Pythona, JavaScriptu i TypeScriptu, Go, Rusta, C i C++, C#, Ruby, PHP i innych przez Debug Adapter Protocol. Groovy, Kotlin i Clojure korzystają z własnego debugera JVM Editory, a większość pozostałych adapterów instaluje się z Ustawienia → Debugowanie",
        others:
          "VS Code debuguje większość języków dzięki rozszerzeniom. IntelliJ IDEA ma wbudowane debugowanie Javy i Kotlina, a płatna edycja Ultimate i wtyczki sięgają dalej. Emacs używa dap-mode lub dape",
      },
      account: {
        what: "Konto i telemetria",
        editora: "Brak. Bez logowania, bez raportowania użycia, bez subskrypcji",
        others:
          "VS Code domyślnie zbiera telemetrię (można ją wyłączyć). Rdzeń IntelliJ IDEA jest darmowy, a funkcje Ultimate wymagają płatnej subskrypcji",
      },
      extensibility: {
        what: "Rozszerzalność",
        editora: "API wtyczek i podpisany rejestr, w porównaniu niewielki",
        others: "Dziesiątki tysięcy rozszerzeń dla VS Code, dojrzały rynek wtyczek dla IntelliJ",
      },
    },
  },

  wrongChoice: {
    heading: "Kiedy Editora to raczej zły wybór",
    extension:
      "Potrzebujesz konkretnego rozszerzenia. Rejestr wtyczek Editory jest niewielki, a VS Code niemal na pewno ma to, czego szukasz.",
    refactoring:
      "Dużo refaktoryzujesz w Javie lub Kotlinie. Analiza statyczna i narzędzia refaktoryzacji IntelliJ idą znacznie dalej niż to, co udostępnia serwer języka.",
    emacs:
      "Masz już dopracowaną konfigurację Emacsa. Editora zapożycza model edycji, nie rozszerzalność; nic tutaj nie zastąpi Elispa.",
  },

  fits: {
    heading: "Kiedy pasuje",
    text: "Trzymasz ręce na klawiaturze i chcesz, żeby każda akcja była poleceniem, które możesz znaleźć lub przypisać do innego skrótu. Chcesz serwerów języka, debugera, gita i podglądów na żywo bez konta i subskrypcji. I chcesz edytora, który może być pustą kartką do pisania, a dziesięć sekund później pełnym IDE dla tego samego projektu.",
    links: '<a href="/#download">Pobierz Editorę</a> albo <a href="{repo}">przeczytaj kod źródłowy</a>.',
  },
} satisfies Translation<"compare">;
