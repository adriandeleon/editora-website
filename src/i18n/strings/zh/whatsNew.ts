// Chinese strings for whatsNew; English source: src/i18n/strings/en/whatsNew.ts.
import type { Translation } from "../../ui";

export default {
  title: "新增功能",
  seriesTitle: "{series}.x 新增功能",
  description: "Editora {series}.x 的发行说明，直接取自更新日志：所有新增、更改和修复的内容。",
  heading: "{series}.x 新增功能",
  lead: '{series}.x 版本系列中发布的所有内容，直接取自更新日志。每个版本的发布公告及其亮点见<a href="/news">新闻</a>。',
  englishNotes: "发行说明即 Editora 的更新日志，为英文。",
  seriesLabel: "版本系列",
  onThisPage: "本页内容",
  announcement: "发布公告",
} satisfies Translation<"whatsNew">;
