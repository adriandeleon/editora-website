// Portuguese strings for home; English source: src/i18n/strings/en/home.ts.
import type { Translation } from "../../ui";

export default {
  hero: {
    logoAlt: "Logotipo do Editora",
    title: "O poder de uma IDE na velocidade de um editor de texto",
    tagline:
      "Um editor feito para o teclado, em que cada ação é um comando, a um atalho ou a uma pesquisa aproximada na paleta de comandos de distância. Escolha o seu mapa de teclas (Emacs, VS&nbsp;Code, Sublime, IntelliJ, CUA) ou defina os seus próprios atalhos. Rápido e discreto: sem contas, sem telemetria.",
    download: "Baixar",
    seeIt: "Ver o editor",
    free: 'Gratuito e de código aberto para macOS, Windows e Linux. <a href="#download">Outras plataformas e pacotes</a>',
    mediaCaption: "A paleta de comandos, animada. Cada ação pode ser pesquisada e reassociada.",
  },
  badges: {
    license: "Licença MIT",
    github: "Código aberto no GitHub",
    ci: "build",
    ciPassing: "build aprovado",
    ciFailure: "build com falha",
    ciOther: "build {status}",
  },
  seeIt: {
    heading: "Um olhar sobre o editor",
    lead: "O editor de verdade, não uma maquete: o código, o Mapa do projeto, o Git, o Cliente HTTP e mais. Clique em uma imagem para vê-la em tamanho real.",
  },
  why: {
    heading: "Por que o Editora",
    lead: "Um editor que prioriza o teclado, para quem prefere manter as mãos nas teclas. Gratuito, de código aberto e igual no macOS, no Windows e no Linux.",
    pillars: {
      keyboard: {
        title: "Teclado em primeiro lugar",
        body: "Cada ação é um comando que você pode associar a uma tecla ou encontrar por pesquisa aproximada. Há cinco mapas de teclas reconfiguráveis: Emacs, VS&nbsp;Code, Sublime, IntelliJ e CUA. Macros, múltiplos cursores e argumento de prefixo já vêm embutidos.",
      },
      ide: {
        title: "Uma IDE completa, sem excessos",
        body: "{count} servidores de linguagem e depuração passo a passo (cada um começa a funcionar quando a sua ferramenta está instalada), git e GitHub, execução e testes, tudo em um só aplicativo que continua responsivo em arquivos enormes. Não exige conta nem assinatura e não envia telemetria.",
      },
      previews: {
        title: "Visualiza de tudo",
        body: "Markdown, Mermaid, grades CSV, diagramas, PDFs e mais (mais de 15 formatos no total) são renderizados ao vivo ao lado do código-fonte, sem navegador externo.",
      },
    },
    modes: {
      heading: "Um editor, quatro maneiras de usá-lo",
      lead: "O Editora acompanha a tarefa em vez de pedir que você escolha uma ferramenta. O mesmo aplicativo vai de uma página em branco para escrever até uma IDE completa, e volta, sem reabrir nada.",
    },
    cta: {
      button: "Baixar o Editora",
      text: 'Gratuito e de código aberto, para macOS, Windows e Linux. <a href="/compare">Veja como ele se compara</a>.',
    },
    tools: {
      heading: "Usa as ferramentas que você já tem",
      lead: "O Editora não traz a sua própria cópia do seu conjunto de ferramentas. Ele chama as CLIs que já estão na sua máquina, então você usa as suas versões e a sua configuração. Git, Mermaid, as ferramentas de diagramas, Typst, servidores de linguagem e depuradores ficam fora de vista até que a ferramenta deles seja encontrada.",
    },
  },
  latest: {
    heading: "Últimas notícias",
    all: "Todas as notícias",
    beta: "Beta",
  },
  whatsNew: {
    heading: "Novidades",
    lead: 'Algumas das mudanças mais recentes. Veja <a href="/whats-new">tudo o que já foi lançado</a>.',
    separator: ": ",
    more: "Mostrar mais &rarr;",
    items: {
      "ade-window": {
        title: "O ADE (alfa)",
        detail:
          "Uma segunda janela construída em torno de sessões de agente: várias ao mesmo tempo, cada uma em seu worktree do Git, com plano, diff, terminal e testes ao lado da transcrição.",
      },
      "ade-control": {
        title: "Trabalho de agentes que você pode verificar e desfazer",
        detail:
          "Cada turno diz se o agente verificou suas alterações, um segundo agente pode revisá-las, e Rebobinar também restaura arquivos alterados por um comando do shell.",
      },
      "agents-refactor-debug": {
        title: "Agentes refatoram e depuram",
        detail:
          "Pelo servidor MCP, os agentes renomeiam, corrigem e formatam com o servidor de linguagem, e executam um teste com falha no depurador.",
      },
      "activity": {
        title: "Atividade",
        detail:
          "Uma aba mostra quanto o Editora e cada programa que ele iniciou custam em CPU e memória, e permite pará-los ou reiniciá-los.",
      },
      "ru-zh-hi": {
        title: "Russo, chinês e hindi",
        detail:
          "A interface agora existe em onze idiomas. As novas traduções são automáticas e aguardam a revisão de falantes nativos.",
      },
      "java-memory": {
        title: "Projetos Java mais leves",
        detail:
          "Os projetos Java compartilham um único índice de bibliotecas, então cada projeto ou worktree a mais acrescenta cerca de 18 MB em vez de 153 MB.",
      },
    },
  },
  features: {
    heading: "Recursos",
    all: "Todos os {count} recursos &rarr;",
    lead: 'Alguns destaques. A <a href="/features">página de recursos</a> tem todos eles, agrupados pelo que você está fazendo.',
    areas: "Áreas de recursos",
  },
  languages: {
    heading: "Funciona com o seu stack",
    lead: "Realce de sintaxe para dezenas de linguagens, e preenchimento, ir para a definição e diagnósticos de {count} servidores de linguagem. As visualizações ao vivo cobrem os formatos que você mais lê.",
  },
  keymaps: {
    heading: "Seu mapa de teclas, suas teclas",
    lead: "Traga a memória muscular que você já tem. Escolha um mapa de teclas e todos os atalhos o acompanham, ou reassocie qualquer comando ao que quiser.",
  },
  themes: {
    heading: "Deixe do seu jeito",
    lead: "Vem com mais de 25 temas de editor (e você pode adicionar os seus). Experimente alguns aqui e o site inteiro muda de cor para combinar.",
  },
  performance: {
    heading: "Feito para ser rápido",
    lead: "O Editora mantém a thread da interface livre. O trabalho acontece de forma incremental, fora da thread da interface, e só sobre o que está visível.",
    stats: [
      {
        stat: "Fora da thread da interface",
        body: "Tokenização, análise sintática e pesquisa rodam em segundo plano, então o editor nunca trava enquanto você digita.",
      },
      {
        stat: "Arquivos grandes continuam fluidos",
        body: "A partir de 200.000 linhas ou 16 MB, o realce e o minimapa são desligados; a partir de 50 MB, o arquivo abre somente leitura com carregamento limitado, para que um log de vários GB não esgote a memória.",
      },
      {
        stat: "Tudo incremental",
        body: "As edições refazem a tokenização só a partir da linha alterada; as sobreposições e a margem redesenham apenas as linhas visíveis, reunidas em uma passada por quadro.",
      },
      {
        stat: "Memória limitada",
        body: "Histórico de desfazer e carregamentos com limite mantêm o uso de memória previsível, mesmo em arquivos enormes.",
      },
    ],
  },
  download: {
    heading: "Baixar",
    lead: "Instaladores nativos para macOS, Windows e Linux acompanham cada versão, junto com jars executáveis para Windows e Linux (eles precisam do JDK&nbsp;25).",
    platforms: {
      macos: "Instalador DMG (x64 / arm64), ou Homebrew no Apple Silicon",
      windows: "Instalador MSI (x64)",
      linux: "DEB / RPM / AppImage / tar.gz (x64), tar.gz (arm64), ou apt no Debian e no Ubuntu",
    },
    button: "Baixar",
    buttonFor: "Baixar para {os}",
    buttonForVersion: "Baixar para {os} ({version})",
    toggle: "Mostrar os downloads de todas as plataformas",
    assets: {
      macosArm: "macOS (Apple Silicon)",
      macosIntel: "macOS (Intel)",
      windowsArm: "Windows (ARM64)",
      windowsX64: "Windows (x64)",
      linuxArm: "Linux (ARM64)",
      linuxX64: "Linux (x64)",
    },
    allReleases: "Todas as versões",
    sub: "Instalador nativo (inclui um runtime Java, nada mais para instalar), ou um jar executável para <code>java -jar</code> no JDK&nbsp;25.",
    packages:
      'Em um Mac com Apple Silicon, você também pode instalá-lo com o Homebrew: <code>brew install --cask adriandeleon/tap/editora</code>. No Debian e no Ubuntu, adicione o repositório apt do <a href="https://vitrina-project.dev">Vitrina</a> e execute <code>sudo apt install editora</code>; os dois mantêm o Editora atualizado para você.',
    installSteps:
      '<a href="{docs}">Passos de instalação para cada pacote</a>: qual arquivo escolher, o tarball e o AppImage, como adicionar o repositório apt e como verificar se ele roda.',
    signing:
      'O aplicativo para macOS é assinado e notarizado pela Apple, e os pacotes e jars para Linux (.deb, .rpm, AppImage, tar.gz, .jar) vêm com assinaturas OpenPGP. Cada arquivo está listado em <code>checksums_sha256.txt</code> e tem uma atestação de procedência do build (<a href="{docs}">como verificar um download</a>). O instalador do Windows não é assinado: se o SmartScreen aparecer, escolha <em>Mais informações → Executar assim mesmo</em>.',
  },
  quickstart: {
    heading: "Compilar e executar a partir do código-fonte",
    lead: "Requer JDK&nbsp;25 ou superior. Um Maven wrapper já vem incluído, então não é preciso instalar o Maven localmente.",
    terminal: "terminal",
    builtNote:
      "Desenvolvido de forma aberta com a ajuda de ferramentas de programação com IA. Cada mudança chega como um commit revisado e testado no GitHub.",
  },
} satisfies Translation<"home">;
