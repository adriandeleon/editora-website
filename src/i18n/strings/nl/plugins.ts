// Dutch strings for plugins; English source: src/i18n/strings/en/plugins.ts.
import type { Translation } from "../../ui";

export default {
  title: "Plug-inregistry — Editora",
  description:
    "Blader door de plug-ins van Editora, die de editor uitbreiden met opdrachten, toolvensters en integraties, en die je installeert vanuit de ingebouwde registry.",
  heading: "Plug-ins",
  lead: "Editora is uitbreidbaar. Plug-ins voegen opdrachten, sneltoetsen, toolvensters, items in het editormenu en segmenten in de statusbalk toe. Ze worden in Java geschreven of in een manifest gedeclareerd. De {count} plug-ins hieronder staan in de officiële registry; je kunt er ook een installeren vanuit een <code>.zip</code> op schijf.",
  installing: "Installeren",
  steps: {
    enable:
      "Schakel plug-ins in via <strong>Instellingen → Plug-ins</strong> (standaard uit, en uit in de Eenvoudige UI-modus).",
    browse:
      "Klik op <strong>Plug-ins zoeken…</strong> (of voer {browse} uit vanuit het palet) om vanuit de registry te installeren, of op <strong>Installeren vanuit bestand…</strong> voor een lokale <code>.zip</code>.",
    review:
      "Lees de dialoog <strong><em>naam</em> <em>versie</em> inschakelen?</strong>, die opsomt wat de plug-in zal kunnen doen, en kies <strong>Inschakelen</strong>. Als je annuleert, wordt er niets geïnstalleerd.",
    restart: "Start Editora opnieuw om nieuw geïnstalleerde plug-ins te laden.",
  },
  trust:
    'Plug-ins draaien met volledige toegang en zonder sandbox, dus installeer alleen plug-ins die je vertrouwt. Zie de <a href="{docs}">documentatie over plug-ins</a> om er zelf een te schrijven.',
  catalog: "Catalogus",
  viewSource: "Broncode bekijken →",
  registry: "De volledige registry staat op {link}.",
} satisfies Translation<"plugins">;
