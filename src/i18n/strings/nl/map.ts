// Dutch strings for map; English source: src/i18n/strings/en/map.ts.
import type { Translation } from "../../ui";

export default {
  eyebrow: "Projectkaart",
  heading: "Je project als kaart",
  lead: "Een bestandsboom toont één map tegelijk. De Projectkaart legt het hele pad uit op een canvas in een eigen venster, houdt de code die je leest ernaast en laat zien hoe alles samenhangt: wie het aanroept, wat er onlangs is gewijzigd en wie de eigenaar is.",
  heroCaption: "Mappen openen als kolommen in de richting van de stroom; de Structuur van een bestand opent daarachter.",
  viewFull: "Op volledige grootte bekijken",
  points: {
    canvas: {
      title: "Kolommen op een canvas",
      body: "Mappen openen in Miller-stijl in een richting die je zelf kiest. Verschuif, zoom van 15% tot 225%, en het pad waarlangs je kwam blijft in beeld.",
    },
    cards: {
      title: "Kaarten naast de kaart",
      body: "Bekijk een bestand of één enkele methode in een kaart die aan de rij vastzit. Zet hem vast, doorzoek hem, stap door de declaraties.",
    },
    callers: {
      title: "Aanroepers als kaarten",
      body: "Aanroepers als kaarten tonen of Verwijzingen als kaarten tonen opent elke aanroeplocatie rond de declaratie, verbonden met gelabelde lijnen.",
    },
    search: {
      title: "Zoek door het hele project",
      body: "Namen, stukjes van paden, # voor bestanden en @ voor declaraties, gerangschikt terwijl je typt, met filters voor Git, notities en meer.",
    },
    work: {
      title: "Waar het werk gebeurt",
      body: "Een warmtekaart van recente wijzigingen over 90 dagen, eigenaars uit CODEOWNERS- of OWNERS-bestanden en een overzichtskaart van het project.",
    },
    trails: {
      title: "Worksets en routes",
      body: "Sla een weergave op om naar terug te keren, of neem een rondleiding door de code op die het team kan committen.",
    },
  },
  explore: "Verken de Projectkaart",
  docs: "Lees de documentatie over de kaart",
} satisfies Translation<"map">;
