// Polish strings for plugins; English source: src/i18n/strings/en/plugins.ts.
import type { Translation } from "../../ui";

export default {
  title: "Rejestr wtyczek — Editora",
  description:
    "Przeglądaj wtyczki Editory, które rozszerzają edytor o polecenia, okna narzędzi i integracje, i instaluj je z wbudowanego rejestru.",
  heading: "Wtyczki",
  lead: "Editorę można rozszerzać. Wtyczki dodają polecenia, skróty klawiszowe, okna narzędzi, pozycje menu edytora i segmenty paska stanu. Pisze się je w Javie albo deklaruje w manifeście. Wtyczki poniżej ({count}) są dostępne w oficjalnym rejestrze; możesz też zainstalować wtyczkę z pliku <code>.zip</code> na dysku.",
  installing: "Instalacja",
  steps: {
    enable:
      "Włącz wtyczki w <strong>Ustawienia → Wtyczki</strong> (domyślnie wyłączone, a w trybie uproszczonego interfejsu niedostępne).",
    browse:
      "Kliknij <strong>Przeglądaj wtyczki…</strong> (albo uruchom z palety {browse}), aby zainstalować wtyczkę z rejestru, lub <strong>Zainstaluj z pliku…</strong>, aby użyć lokalnego pliku <code>.zip</code>.",
    review:
      "Przeczytaj okno <strong>Włączyć <em>nazwa</em> <em>wersja</em>?</strong>, które wymienia, co wtyczka będzie mogła robić, i wybierz <strong>Włącz</strong>. Jeśli anulujesz, nic nie zostanie zainstalowane.",
    restart: "Uruchom ponownie Editorę, aby wczytać nowo zainstalowane wtyczki.",
  },
  trust:
    'Wtyczki działają z pełnym dostępem i nie są izolowane, więc instaluj tylko te, którym ufasz. Zajrzyj do <a href="{docs}">dokumentacji wtyczek</a>, aby napisać własną.',
  catalog: "Katalog",
  viewSource: "Zobacz kod źródłowy →",
  registry: "Pełny rejestr znajdziesz pod adresem {link}.",
} satisfies Translation<"plugins">;
