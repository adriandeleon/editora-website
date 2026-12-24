// Portuguese strings for modes; English source: src/i18n/strings/en/modes.ts.
import type { Translation } from "../../ui";

export default {
  zen: {
    name: "Zen",
    tag: "Foco",
    blurb:
      "Só o texto. Todas as barras, a margem e o minimapa ficam ocultos. O que você deixou ligado continua funcionando por trás.",
    shows: ["Nada além do seu arquivo"],
  },
  expert: {
    name: "Expert",
    tag: "Foco",
    blurb:
      "A moldura da janela some, o editor fica inteiro: números de linha, minimapa, barra de status, destaque da linha atual.",
    shows: ["Números de linha", "Minimapa", "Barra de status"],
  },
  simple: {
    name: "Interface simples",
    tag: "Simples",
    blurb:
      "Um editor de texto comum. Barra de ferramentas e abas familiares, sem margem, e o maquinário pesado totalmente desligado.",
    shows: ["Barra de ferramentas + abas", "Sem LSP, git nem depuração"],
  },
  full: {
    name: "IDE completa",
    how: "Layout padrão",
    tag: "Tudo",
    blurb:
      "A interface inteira: git e GitHub, ferramentas de compilação e visualizações ao vivo de imediato, além de {count} servidores de linguagem e depuração passo a passo assim que as ferramentas deles estiverem instaladas.",
    shows: ["Janelas de ferramentas", "Margem + minimapa", "Todos os recursos disponíveis"],
  },
  detail: "{name}: veja o modo em detalhes",
  note: "O Zen e o Expert só <em>ocultam</em> a interface; tudo continua funcionando por baixo. A Interface simples é a que desliga os recursos pesados. Cada um está a um comando da paleta de distância (o Zen e o Expert também têm um atalho no mapa de teclas Emacs, mostrado acima), e o Editora pode iniciar direto em qualquer um deles (<code>--zen</code>, <code>--expert</code>, <code>--simple</code>).",
} satisfies Translation<"modes">;
