// Russian strings for whatsNew; English source: src/i18n/strings/en/whatsNew.ts.
import type { Translation } from "../../ui";

export default {
  title: "Что нового",
  seriesTitle: "Что нового в {series}.x",
  description: "Примечания к выпускам Editora {series}.x прямо из списка изменений: всё добавленное, изменённое и исправленное.",
  heading: "Что нового в {series}.x",
  lead: 'Всё, что вышло в серии выпусков {series}.x, прямо из списка изменений. Анонс каждого выпуска с главным — в разделе <a href="/news">Новости</a>.',
  englishNotes: "Примечания к выпускам — это список изменений Editora на английском.",
  seriesLabel: "Серия выпусков",
  onThisPage: "На этой странице",
  announcement: "Анонс",
} satisfies Translation<"whatsNew">;
