// Portuguese strings for toolbelt; English source: src/i18n/strings/en/toolbelt.ts.
import type { Translation } from "../../ui";

export default {
  tools: {
    git: "Controle de versão, blame, diffs",
    gh: "Pull requests, issues, execuções de CI",
    ripgrep: "Localizar em arquivos mais rápido",
    languageServers: "{count} servidores de linguagem",
    languageServersNote: "Preenchimento, diagnósticos",
    debugAdapters: "Adaptadores de depuração",
    debugAdaptersNote: "Java, Python, JS/TS, Go, Rust, C/C++, C# e mais",
    mmdc: "Diagramas Mermaid",
    diagrams: "Graphviz e PlantUML",
    typst: "Documentos Typst",
    builds: "Builds, testes, tarefas",
  },
  reasons: {
    versions: {
      title: "Suas versões, sua configuração",
      body: "O git que você já configurou, o servidor de linguagem que o seu projeto fixa, o wrapper de build que o repositório traz. Nenhuma segunda cópia ficando desatualizada.",
    },
    inTheWay: {
      title: "Nada que você não pode usar fica no caminho",
      body: "Git, Mermaid, as ferramentas de diagramas e o Typst ficam ocultos até que a ferramenta deles seja detectada, então a interface só mostra o que funciona na sua máquina. Servidores de linguagem e depuradores começam a funcionar assim que são instalados, e um aviso oferece os que faltam.",
    },
    smaller: {
      title: "Um aplicativo menor",
      body: "Nenhum conjunto de ferramentas embutido para inchar o download ou ficar desatualizado, e nada a mais em que confiar. As ferramentas são as que você já instalou.",
    },
  },
  doctor: {
    heading: "Doctor",
    health:
      "Como as ferramentas ficam fora do aplicativo, o Editora traz uma tela de diagnóstico que mostra exatamente o que encontrou. Cada integração aparece com a sua versão e o caminho resolvido, avisos para o que está configurado pela metade (um <code>gh</code> sem login, um JDK antigo demais para executar um arquivo) e uma linha vermelha para o que está faltando.",
    install:
      "As ferramentas ausentes que o Editora sabe baixar ganham um botão <strong>Instalar…</strong> ali mesmo, e a tela inteira verifica tudo de novo ao vivo, sem reiniciar.",
    run: 'Execute-o pela paleta: {command} &middot; <a href="/features/doctor">Mais sobre o Doctor</a>',
    alt: "A tela Doctor do Editora na seção Ferramentas de compilação: Maven, npm, Cargo, Go, Clojure CLI, Leiningen e jkit encontrados, e mais cinco não instalados",
  },
} satisfies Translation<"toolbelt">;
