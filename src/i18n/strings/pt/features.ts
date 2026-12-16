// Portuguese strings for features; English source: src/i18n/strings/en/features.ts.
import type { Translation } from "../../ui";

export default {
  index: {
    title: "Recursos — Editora",
    description:
      "Todos os {total} recursos do Editora, o editor feito para o teclado: comandos e mapas de teclas, edição, servidores de linguagem, execução e depuração, Git, visualizações e o Mapa do projeto.",
    heading: "Recursos",
    lead: 'Tudo o que o Editora faz, em {total} recursos distribuídos em {groups} áreas. Cada cartão abre uma página com os detalhes e links para a <a href="{docs}">documentação</a>, ou veja todos eles na <a href="/screenshots">galeria de capturas de tela</a>.',
    jumpLabel: "Áreas de recursos",
    projectMap: "Mapa do projeto",
  },
  page: {
    title: "{title} — Editora",
    allFeatures: "← Todos os recursos",
    openShot: "Abrir a captura de tela em tamanho real",
    shotSoon: "Captura de tela em breve",
    moreIn: "Mais em {group}",
  },
  shotAlt: "{title} no Editora",
  groups: {
    "Keyboard & commands": "Teclado e comandos",
    Editing: "Edição",
    "Code intelligence": "Inteligência de código",
    "Run & debug": "Execução e depuração",
    "Git & diff": "Git e diff",
    "Docs & diagrams": "Documentos e diagramas",
    "Workspace & files": "Espaço de trabalho e arquivos",
    "Customization & extensibility": "Personalização e extensibilidade",
  },
} satisfies Translation<"features">;
