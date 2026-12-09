// Portuguese strings for map; English source: src/i18n/strings/en/map.ts.
import type { Translation } from "../../ui";

export default {
  eyebrow: "Mapa do projeto",
  heading: "Seu projeto, como um mapa",
  lead: "Uma árvore de arquivos mostra uma pasta por vez. O Mapa do projeto dispõe o caminho inteiro numa tela, em uma janela própria, mantém ao lado o código que você está lendo e mostra como tudo se conecta: quem o chama, o que mudou recentemente e quem é o dono.",
  heroCaption: "As pastas abrem como colunas ao longo do fluxo; a Estrutura de um arquivo abre logo depois dele.",
  viewFull: "Ver em tamanho real",
  points: {
    canvas: {
      title: "Colunas numa tela",
      body: "As pastas abrem no estilo Miller ao longo de um fluxo que você escolhe. Mova a vista, aproxime de 15% a 225%, e o caminho por onde você veio continua na tela.",
    },
    cards: {
      title: "Cartões ao lado do mapa",
      body: "Visualize um arquivo, ou só um método, em um cartão ligado à sua linha. Fixe-o, pesquise nele, percorra as declarações.",
    },
    callers: {
      title: "Chamadores como cartões",
      body: "Mostrar chamadores ou referências como cartões abre cada ponto de chamada em volta da declaração, ligados por arestas com rótulo.",
    },
    search: {
      title: "Pesquise o projeto inteiro",
      body: "Nomes, trechos de caminho, # para arquivos e @ para declarações, ordenados enquanto você digita, com filtros para Git, notas e mais.",
    },
    work: {
      title: "Onde o trabalho acontece",
      body: "O calor das alterações recentes em 90 dias, os donos a partir de arquivos CODEOWNERS ou OWNERS e um cartão de visão geral do projeto.",
    },
    trails: {
      title: "Vistas de trabalho e percursos",
      body: "Salve uma vista para voltar a ela, ou grave um tour guiado pelo código que a equipe pode incluir num commit.",
    },
  },
  explore: "Explore o Mapa do projeto",
  docs: "Leia a documentação do Mapa",
} satisfies Translation<"map">;
