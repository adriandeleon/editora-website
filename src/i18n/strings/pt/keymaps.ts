// Portuguese strings for keymaps; English source: src/i18n/strings/en/keymaps.ts.
import type { Translation } from "../../ui";

export default {
  highlight: "Destacar um mapa de teclas",
  default: "(padrão)",
  action: "Ação",
  notBound: "sem atalho",
  actions: {
    palette: "Paleta de comandos",
    save: "Salvar",
    goToFile: "Ir para arquivo",
    findInFile: "Localizar no arquivo",
    findInFiles: "Localizar nos arquivos",
    replace: "Substituir",
    toggleComment: "Alternar comentário",
    duplicateLine: "Duplicar linha",
    moveLineUp: "Mover linha para cima",
    undo: "Desfazer",
    goToDefinition: "Ir para a definição",
    goToLine: "Ir para a linha",
  },
  note: "São mostrados os atalhos do Windows/Linux; o macOS geralmente usa <kbd>&#8984;</kbd> no lugar. O Emacs é o mapa de teclas padrão e mantém a sua própria notação: <kbd>C-</kbd> é Ctrl e <kbd>M-</kbd> é Alt (Option no macOS). Todos os atalhos podem ser editados nas Configurações, e uma célula vazia só quer dizer que aquele mapa de teclas deixa a ação para a paleta.",
} satisfies Translation<"keymaps">;
