// Spanish strings for whatsNew; English source: src/i18n/strings/en/whatsNew.ts.
import type { Translation } from "../../ui";

export default {
  title: "Novedades",
  seriesTitle: "Novedades de {series}.x",
  description: "Notas de la versión de Editora {series}.x, directamente del registro de cambios: todo lo añadido, cambiado y corregido.",
  heading: "Novedades de {series}.x",
  lead: 'Todo lo publicado en la serie {series}.x, directamente del registro de cambios. El anuncio de cada versión, con lo más destacado, está en <a href="/news">Noticias</a>.',
  englishNotes: "Las notas de la versión son el registro de cambios de Editora, en inglés.",
  seriesLabel: "Serie de versiones",
  onThisPage: "En esta página",
  announcement: "Anuncio",
} satisfies Translation<"whatsNew">;
