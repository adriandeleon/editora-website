// Chinese strings for languages; English source: src/i18n/strings/en/languages.ts.
import type { Translation } from "../../ui";

export default {
  languages: "语言",
  note: "由 {count} 个语言服务器提供支持，另有 TextMate 语法高亮覆盖更多语言。",
  previews: {
    heading: "实时预览",
    csv: "CSV 表格",
    dataTree: "JSON / YAML / TOML 树",
    xmlTree: "XML 树",
    images: "图片",
    hex: "十六进制",
  },
} satisfies Translation<"languages">;
