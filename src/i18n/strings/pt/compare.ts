// Portuguese strings for compare; English source: src/i18n/strings/en/compare.ts.
import type { Translation } from "../../ui";

export default {
  title: "Como o Editora se compara — Editora",
  description:
    "Como o Editora se compara ao VS Code, ao IntelliJ IDEA e ao Emacs, incluindo medições de inicialização que fizemos nós mesmos e o método por trás delas.",
  heading: "Como o Editora se compara",
  lead: "O Editora não tenta substituir todos os editores para todas as pessoas. Esta página mostra onde ele é diferente, onde não é, e o que medimos.",

  startup: {
    heading: "Inicialização, medida",
    intro:
      "Estas medições foram feitas em {month} no Editora&nbsp;{version}.{rerun} As duas tabelas mostram a mediana de execuções cronometradas na única máquina abaixo, com cada editor completamente encerrado entre as execuções e iniciado da mesma maneira. O relógio começa na inicialização e para quando uma janela daquele editor exibe no título o nome do arquivo ou do projeto.",
    rerun: "Elas ainda não foram refeitas no Editora&nbsp;{version}.",
    others:
      "O Sublime Text e o Zed também são editores rápidos; eles não fizeram parte deste benchmark, então estes números não dizem nada sobre eles.",
    machine: {
      Model: "Modelo",
      Chip: "Chip",
      Memory: "Memória",
      Storage: "Armazenamento",
      OS: "Sistema",
      Displays: "Telas",
      Power: "Energia",
    },
    oneMachine:
      "Uma única máquina é o objetivo: cada número aqui é comparável com todos os outros números daqui, e com nada mais. Um Mac diferente, um macOS diferente, um notebook na bateria ou ligado a uma tela externa vão dar números diferentes.",
    replaced:
      "Elas substituem um conjunto feito em julho de&nbsp;2026 com um método bem mais grosseiro, e os dois conjuntos não são comparáveis.",
  },

  table: {
    editor: "Editor",
    median: "Mediana",
    range: "Intervalo",
    span: "{lo} a {hi}",
    seconds: "{n} s",
  },

  file: {
    heading: "Abrindo um único arquivo",
    note: "Cinco execuções cada, abrindo um arquivo Markdown de 710 linhas sem nenhum projeto carregado. O Editora fica à frente do VS Code por {lead}&nbsp;ms, e as duas faixas não se sobrepõem, então a ordem é real — mas é um dezesseis avos de segundo, que ninguém vai sentir. O que isto não mostra é a chegada do texto do arquivo: a instrumentação do próprio Editora registra a janela em {window}&nbsp;ms e o primeiro quadro pintado em {paint}&nbsp;ms neste caso de teste, e o VS Code e o IntelliJ têm um intervalo próprio que não conseguimos ver de fora.",
  },

  project: {
    heading: "Abrindo uma pasta de projeto",
    note: "Três execuções cada, abrindo um repositório de código-fonte de 117&nbsp;MB com 3.680 arquivos (um clone limpo do próprio Editora). Trate o número do IntelliJ como o mais impreciso dos seis: as três execuções dele deram {hi}, {median} e {lo}, uma variação muito maior do que a precisão da sua mediana. As execuções de aquecimento descartadas ilustram isso ainda melhor — a do {warmupEditor} foi de {warmup}, contra os {settled} em que ele depois se estabilizou, então uma primeira abertura a frio de um projeto é uma medição diferente de todas estas.",
  },

  method: {
    heading: "Como a medição funciona",
    watcher:
      "Cada editor é encerrado, a máquina é deixada em repouso e então o binário do aplicativo é iniciado com o arquivo ou a pasta como argumento. Um observador consulta o servidor de janelas a cada 5&nbsp;ms até que aquele editor tenha uma janela visível cujo título cite o arquivo ou o projeto, e esse é o momento registrado. Uma execução de aquecimento descartada antecede as cronometradas, então cada editor é medido com o cache de páginas já aquecido.",
    anyWindow:
      "Esperar por <em>qualquer</em> janela seria mais fácil, mas daria a resposta errada. O IntelliJ mostra uma janela de abertura e depois uma janela de boas-vindas com o título apenas <code>IntelliJ IDEA</code> bem antes de o editor existir, e cronometrar qualquer uma delas o subestimaria em segundos. Comparar pelo título da janela é a única definição que significa a mesma coisa em um aplicativo Electron, em uma IDE da JetBrains e em um aplicativo JavaFX.",
    flags:
      "Cada editor precisa de uma opção para abrir só o que está sendo testado e não restaurar mais nada: o Editora recebe <code>--no-session --new-instance</code>, e na execução do projeto também <code>--project</code>, porque um argumento de pasta sozinho deixa o título como apenas <code>Editora</code>, sem nome de projeto para comparar. O VS Code recebe <code>-n --disable-workspace-trust</code>. O IntelliJ não aceita uma opção assim, então a pasta do projeto foi adicionada antes aos caminhos confiáveis dele, para que um diálogo de confiança não bloqueasse a execução.",
    limits:
      "Uma janela aparecer não é o mesmo que o arquivo estar legível nela, e isto mede a primeira coisa. Para o Editora, a diferença é de cerca de {gap}&nbsp;ms; para os outros dois, não dá para medir de fora, então os números são um limite inicial para os três, e não uma comparação justa de quando você pode começar a ler. Também não são uma inicialização a frio, uma medida de quando a indexação termina, nem uma afirmação sobre o seu hardware: são reinicializações em uma máquina, e os três editores continuam trabalhando em segundo plano depois que a janela aparece.",
  },

  strengths: {
    heading: "Onde cada um é forte",
    rows: {
      keybindings: {
        what: "Atalhos de teclado",
        editora:
          "Cinco mapas de teclas completos (Emacs, CUA, Sublime, VS Code, IntelliJ), todos os comandos reassociáveis e um modo Vim embutido (alfa) sobre qualquer um deles",
        others:
          "O VS Code e o IntelliJ podem instalar o mapa de teclas um do outro, ou a emulação do Vim, como extensão ou plugin; o Emacs é um mundo à parte, com o Evil para as teclas do Vim",
      },
      commands: {
        what: "Chegar a um comando",
        editora:
          "Tudo é um comando registrado com um id, ao alcance de um atalho ou de uma pesquisa aproximada com M-x. Nenhuma ação oculta",
        others:
          "O M-x do Emacs é de onde vem a ideia. A Command Palette do VS Code e o Find Action do IntelliJ têm um espírito parecido",
      },
      modes: {
        what: "Alcance da interface",
        editora:
          "Quatro modos em um aplicativo, do Zen (só o texto) a uma IDE completa, cada um a um comando da paleta de distância (o Zen e o Expert também têm atalho no mapa de teclas Emacs)",
        others:
          "O VS Code tem um modo Zen, o IntelliJ tem os modos Zen e Distraction-free, e o Emacs pode ser configurado até ficar só com o texto",
      },
      languages: {
        what: "Suporte a linguagens",
        editora: "{count} servidores de linguagem, encontrados no seu PATH ou instalados pelo Editora a partir das Configurações",
        others:
          "O marketplace de extensões do VS Code é muito maior. As ferramentas de Java e Kotlin do IntelliJ são mais profundas do que qualquer coisa aqui",
      },
      debugging: {
        what: "Depuração",
        editora:
          "Depuração passo a passo para Java, Python, JavaScript e TypeScript, Go, Rust, C e C++, C#, Ruby, PHP e mais, pelo Debug Adapter Protocol. Groovy, Kotlin e Clojure usam o depurador JVM do próprio Editora, e a maioria dos outros adaptadores se instala em Configurações → Depuração",
        others:
          "O VS Code depura a maioria das linguagens por meio de extensões. O IntelliJ IDEA depura Java e Kotlin nativamente, e a edição paga Ultimate e os plugins vão além. O Emacs usa o dap-mode ou o dape",
      },
      account: {
        what: "Conta e telemetria",
        editora: "Nenhuma. Sem login, sem relatórios de uso, sem assinatura",
        others:
          "O VS Code coleta telemetria por padrão (ela pode ser desligada). O núcleo do IntelliJ IDEA é gratuito, e os recursos Ultimate exigem uma assinatura paga",
      },
      extensibility: {
        what: "Extensibilidade",
        editora: "Uma API de plugins e um registro assinado, pequeno em comparação",
        others: "Dezenas de milhares de extensões para o VS Code, um mercado de plugins maduro para o IntelliJ",
      },
    },
  },

  wrongChoice: {
    heading: "Quando o Editora provavelmente não é a escolha certa",
    extension:
      "Você quer uma extensão específica. O registro de plugins do Editora é pequeno, e o VS Code quase certamente tem o que você procura.",
    refactoring:
      "Você faz refatorações pesadas em Java ou Kotlin. A análise estática e as ferramentas de refatoração do IntelliJ vão bem além do que um servidor de linguagem oferece.",
    emacs:
      "Você já tem uma configuração do Emacs bem ajustada. O Editora empresta o modelo de edição, não a extensibilidade; nada aqui substitui o Elisp.",
  },

  fits: {
    heading: "Quando ele é a escolha certa",
    text: "Você mantém as mãos nas teclas e quer que cada ação seja um comando que você possa encontrar ou reassociar. Você quer servidores de linguagem, um depurador, git e visualizações ao vivo sem conta nem assinatura. E quer um editor que possa ser uma página em branco para escrever e, dez segundos depois, uma IDE completa para o mesmo projeto.",
    links: '<a href="/#download">Baixe o Editora</a> ou <a href="{repo}">leia o código-fonte</a>.',
  },
} satisfies Translation<"compare">;
