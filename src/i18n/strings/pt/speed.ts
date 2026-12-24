// Portuguese strings for speed; English source: src/i18n/strings/en/speed.ts.
import type { Translation } from "../../ui";

export default {
  asOf: "Medido em {month} no Editora {measured}, em um MacBook Pro M5.",
  asOfStale: "Medido em {month} no Editora {measured}, em um MacBook Pro M5; ainda não refeito na versão {version}.",
  caption: "Tempo entre a inicialização e o aparecimento da janela do editor com o seu arquivo.",
  methodology:
    "Mediana de cinco execuções cronometradas por editor (com uma de aquecimento descartada antes), todas em um mesmo MacBook Pro de 14 polegadas (Mac17,2): Apple M5, 10 núcleos (4 de desempenho, 6 de eficiência), 16 GB de memória, o SSD interno de 1 TB da Apple, macOS 27.0 (build 26A428), ligado na tomada e desenhando em uma tela externa de 5120×2880. Cada execução abriu o mesmo arquivo Markdown de 710 linhas, sem nenhum projeto ou espaço de trabalho carregado. Cada editor foi completamente encerrado entre as execuções e iniciado da mesma maneira. O relógio para quando uma janela daquele editor recebe como título o nome do arquivo, não quando aparece uma tela de abertura: o IntelliJ mostra uma tela de abertura e uma janela de boas-vindas bem antes de o editor existir. Esse momento é a chegada da janela, que acontece antes de o texto do arquivo ser pintado — a instrumentação do próprio Editora registra o primeiro quadro com o arquivo em {firstPaint}, contra os {window} daqui, e os outros dois têm um intervalo próprio que não conseguimos medir de fora. São reinicializações com o cache de páginas aquecido, não uma primeira inicialização, e nenhuma delas mede o trabalho em segundo plano que continua depois.",
  more: '<a href="/compare">O método completo e uma comparação com uma pasta de projeto</a>.',
} satisfies Translation<"speed">;
