// Polish strings for toolbelt; English source: src/i18n/strings/en/toolbelt.ts.
import type { Translation } from "../../ui";

export default {
  tools: {
    git: "Kontrola wersji, blame, diffy",
    gh: "Pull requesty, zgłoszenia, przebiegi CI",
    ripgrep: "Szybsze Znajdź w plikach",
    languageServers: "{count, plural, one {# serwer języka} few {# serwery języka} many {# serwerów języka} other {# serwera języka}}",
    languageServersNote: "Uzupełnianie, diagnostyka",
    debugAdapters: "Adaptery debugowania",
    debugAdaptersNote: "Java, Python, JS/TS, Go, Rust, C/C++, C# i inne",
    mmdc: "Diagramy Mermaid",
    diagrams: "Graphviz i PlantUML",
    typst: "Dokumenty Typst",
    builds: "Budowanie, testy, zadania",
  },
  reasons: {
    versions: {
      title: "Twoje wersje, twoja konfiguracja",
      body: "Git, którego już skonfigurowałeś, serwer języka przypięty w projekcie, wrapper budowania dostarczany z repozytorium. Żadnej drugiej kopii, która się dezaktualizuje.",
    },
    inTheWay: {
      title: "Nic, czego nie możesz użyć, nie przeszkadza",
      body: "Git, Mermaid, narzędzia do diagramów i Typst pozostają ukryte, dopóki ich narzędzie nie zostanie wykryte, więc interfejs pokazuje tylko to, co działa na twoim komputerze. Serwery języka i debugery startują, gdy tylko zostaną zainstalowane, a baner proponuje instalację brakujących.",
    },
    smaller: {
      title: "Mniejsza aplikacja",
      body: "Żadnych dołączonych narzędzi, które powiększają plik do pobrania albo się starzeją, i nic dodatkowego, czemu trzeba ufać. Narzędzia to te, które już zainstalowałeś.",
    },
  },
  doctor: {
    heading: "Doctor",
    health:
      "Ponieważ narzędzia działają poza aplikacją, Editora ma ekran kontrolny, który pokazuje dokładnie, co znalazła. Każda integracja jest wymieniona z wersją i rozpoznaną ścieżką, z ostrzeżeniami dla wszystkiego, co jest skonfigurowane tylko w połowie (<code>gh</code> bez zalogowania, JDK zbyt stare, by uruchomić plik), i czerwonym wierszem dla tego, czego brakuje.",
    install:
      "Brakujące narzędzia, które Editora potrafi pobrać, dostają przycisk <strong>Zainstaluj…</strong> w tym samym miejscu, a cały ekran sprawdza wszystko ponownie na bieżąco, bez restartu.",
    run: 'Uruchom go z palety: {command} &middot; <a href="/features/doctor">Więcej o Doctorze</a>',
    alt: "Ekran Doctor Editory w sekcji Narzędzia budowania: znalezione Maven, npm, Cargo, Go, Clojure CLI, Leiningen i jkit, pięć kolejnych niezainstalowanych",
  },
} satisfies Translation<"toolbelt">;
