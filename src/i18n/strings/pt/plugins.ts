// Portuguese strings for plugins; English source: src/i18n/strings/en/plugins.ts.
import type { Translation } from "../../ui";

export default {
  title: "Registro de plugins — Editora",
  description:
    "Navegue pelos plugins do Editora, que ampliam o editor com comandos, janelas de ferramentas e integrações, e se instalam pelo registro embutido.",
  heading: "Plugins",
  lead: "O Editora é extensível. Os plugins adicionam comandos, atalhos de teclado, janelas de ferramentas, itens no menu do editor e segmentos na barra de status. Eles são escritos em Java ou declarados em um manifesto. Os {count} plugins abaixo estão no registro oficial; você também pode instalar um a partir de um <code>.zip</code> no disco.",
  installing: "Instalação",
  steps: {
    enable:
      "Ative os plugins em <strong>Configurações → Plugins</strong> (desativados por padrão, e desativados no modo de interface simples).",
    browse:
      "Clique em <strong>Explorar plugins…</strong> (ou execute {browse} pela paleta) para instalar pelo registro, ou em <strong>Instalar de arquivo…</strong> para um <code>.zip</code> local.",
    review:
      "Leia o diálogo <strong>Ativar <em>nome</em> <em>versão</em>?</strong>, que lista o que o plugin poderá fazer, e escolha <strong>Ativar</strong>. Se você cancelar, nada é instalado.",
    restart: "Reinicie o Editora para carregar os plugins recém-instalados.",
  },
  trust:
    'Os plugins rodam com acesso total e sem sandbox, então instale apenas os que você confia. Veja a <a href="{docs}">documentação de plugins</a> para escrever os seus.',
  catalog: "Catálogo",
  viewSource: "Ver código-fonte →",
  registry: "O registro completo fica em {link}.",
} satisfies Translation<"plugins">;
