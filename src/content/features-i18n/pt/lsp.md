---
title: "Servidores de linguagem (LSP)"
summary: "Ir para a definição, ações de código, renomear, sugestões inline, inlay hints, seletor de cores, hierarquia, diagnósticos e conclusões via 29 servidores de linguagem (Java, Astro, TypeScript, Python, Go, Rust, C/C++ e mais), detectados automaticamente, nunca embutidos."
description: "Definições, referências, renomear, ações de código, hover, inlay hints e diagnósticos de 29 servidores de linguagem que o Editora encontra no seu PATH ou instala."
alt: "Correções rápidas para um ArrayList não resolvido num arquivo Java, acima da janela Problemas listando dois erros"
source: "8cd97907273a"
---

Um servidor de linguagem é o motor de análise da própria linguagem, mantido pela comunidade dela. O Editora trabalha com 29 deles, então definições, correções, refatorações e erros vêm das mesmas ferramentas que você rodaria na linha de comando, em todas as linguagens que você usa.

## Leia código

- **Ir para a definição** (`M-.` no mapa de teclas do Emacs, ou Ctrl-clique, Cmd-clique no macOS) salta para a definição de um símbolo, também de dentro de uma aba com o código-fonte do JDK ou de uma biblioteca.
- **Localizar referências** (`M-S-/`) lista cada uso na janela de ferramentas **Referências**, cada linha com seu realce de sintaxe.
- **Ir para a implementação, a definição do tipo e a declaração** aparecem sempre que o servidor oferece suporte.
- **Hierarquia de chamadas e de tipos** abre como uma árvore na janela de ferramentas **Hierarquia**, e cada nível é buscado quando você o expande.
- **Ir para símbolo no espaço de trabalho** (`M-g s`) procura todos os símbolos do projeto e salta para eles.
- **Documentação no hover** (`C-c h`), **ajuda de assinatura** quando você digita `(` ou `,`, realce de ocorrências e inlay hints explicam o código à sua frente. Passe o mouse sobre um inlay hint para ver mais, ou dê um clique duplo num que o servidor oferece como código para escrevê-lo.
- **Código-fonte de bibliotecas** abre com o código real quando um repositório Maven o tem, ou descompilado, com **Transferir fontes** na aba.

## Altere código

- **Ações de código e correções rápidas** (`C-c l a`, ou `Ctrl+.` nos outros mapas de teclas, `Cmd+.` no macOS) abrem no cursor com a correção preferida do servidor primeiro.
- **Organizar imports, extrair e embutir** vêm do mesmo menu. Para Python, o Editora acrescenta correções que faltam ao Pyright: importar um nome ausente, remover um import não usado, ignorar nesta linha.
- **Renomear símbolo** (`C-c l r`, `F2` na maioria dos outros mapas de teclas) renomeia em todo o espaço de trabalho e lista antes cada arquivo afetado, para você desmarcar qualquer um.
- **Formatar documento** reformata o arquivo pelo servidor e mantém a indentação do próprio arquivo. Arquivos Python usam Ruff ou Black, também com os servidores de linguagem desativados.
- **Geração de código Java** preenche toString, equals e hashCode, construtores, getters e setters, delegações e sobrescritas, cada um a partir de um seletor com caixas de seleção.
- **Refatorações Java** que precisam de uma resposta pedem por ela: Mover, Extrair interface e Alterar assinatura.
- **Código Java colado importa o que precisa**, e um `;` digitado no meio de uma expressão vai para o fim da instrução.
- **Sugestões inline** de um servidor que oferece ghost text, como o servidor de linguagem do Copilot: Tab aceita, Escape descarta.
- **Tags em par são renomeadas juntas** pela resposta do servidor em HTML, XML, Astro, JSX e TSX, e um **seletor de cores** nas amostras de cor do CSS escreve a cor em qualquer formato que o servidor ofereça.

## Veja os problemas

- **Diagnósticos inline** sublinham erros, esmaecem código não usado e riscam chamadas obsoletas, com marcas na barra de rolagem e no minimapa.
- **A janela de ferramentas Problemas** mostra o código da regra de cada problema, como `[SC2086]`, e abre a documentação dessa regra. **LSP: compilar projeto (atualizar todos os problemas)** verifica o projeto inteiro.
- **Code lenses** mostram contagens de referências e implementações depois de uma declaração; clique numa para abrir o que ela conta.
- **As ferramentas do projeto participam**: o ESLint, Prettier ou Biome de um projeto JavaScript ou TypeScript confiável verificam e formatam seus arquivos, e scripts de shell ganham ShellCheck e shfmt.

## Servidores

O Editora oferece suporte a servidores para Java, Astro, TypeScript e JavaScript, Python, Go, Rust, C e C++, C#, Ruby, PHP, Kotlin, Groovy, Clojure, Scala, HTML, CSS, XML, YAML, JSON, Bash, Lua, SQL, Terraform, TOML, Dockerfile, Typst, PowerShell, Elixir e Dart.

- **Encontrados, nunca embutidos**: o Editora usa o servidor que está no seu PATH, e o cartão de cada servidor em **Configurações → LSP** mostra se o programa dele foi encontrado.
- **Instalação com um clique**: um botão **Instalar…** por servidor, um aviso quando falta o servidor de um arquivo, ou **Instalar: servidor de linguagem…** o baixam, e ele inicia sem reiniciar.
- **Python** usa o Pyright com o interpretador do próprio projeto, mostrado na barra de status e trocado com **Python: Selecionar interpretador**.
- **Pastas remotas** rodam o servidor no host, encontrado no PATH do host ou definido por host.
- **Por projeto**: um [projeto](/features/projects/) pode versionar qual servidor usa e se ele roda.
- **Seguro numa pasta em que você não confiou**: um servidor que executaria o build do projeto espera até você escolher **Confiar na pasta**.
- **Um servidor para várias raízes**: Pyright, gopls, rust-analyzer e yaml-language-server atendem uma segunda raiz da janela, como um subprojeto com seu próprio `.venv`, sem reiniciar.
- **Cuida de si mesmo**: um servidor que travou reinicia, e um ocioso é encerrado alguns minutos depois que seu último arquivo é fechado.

**Ativado por padrão.** Desative em **Configurações → LSP**; cada servidor inicia assim que é instalado. Veja o [guia de servidores de linguagem](/docs/lsp/#servers-are-auto-detected-never-bundled).
