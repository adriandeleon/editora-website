// Dutch strings for speed; English source: src/i18n/strings/en/speed.ts.
import type { Translation } from "../../ui";

export default {
  asOf: "Gemeten in {month} op Editora {measured}, op een MacBook Pro met M5.",
  asOfStale:
    "Gemeten in {month} op Editora {measured}, op een MacBook Pro met M5; nog niet opnieuw gemeten op {version}.",
  caption: "Tijd vanaf het opstarten tot het editorvenster voor je bestand verschijnt.",
  methodology:
    "Mediaan van vijf getimede runs per editor (met eerst een weggegooide opwarmrun), allemaal op één 14-inch MacBook Pro (Mac17,2): Apple M5, 10 kernen (4 prestatie-, 6 efficiëntiekernen), 16 GB geheugen, de interne SSD van 1 TB van Apple, macOS 27.0 (build 26A428), op netstroom, met beeld op een extern scherm van 5120×2880. Elke run opende hetzelfde Markdown-bestand van 710 regels zonder geladen project of werkruimte. Elke editor werd tussen de runs volledig afgesloten en op dezelfde manier gestart. De klok stopt wanneer een venster van die editor de naam van het bestand als titel heeft, niet wanneer er een opstartscherm verschijnt: IntelliJ toont een opstartscherm en een welkomstvenster ruim voordat de editor bestaat. Dat moment is wanneer het venster verschijnt, en dat komt vóór het tekenen van de tekst van het bestand — volgens Editora's eigen instrumentatie wordt het eerste frame met het bestand getekend na {firstPaint}, tegenover de {window} hier, en de andere twee hebben een eigen tussenpoos die we van buitenaf niet kunnen meten. Dit zijn herstarts met een warme paginacache, geen eerste opstart, en geen ervan meet achtergrondwerk dat daarna doorgaat.",
  more: '<a href="/compare">De volledige methode en een vergelijking met een projectmap</a>.',
} satisfies Translation<"speed">;
