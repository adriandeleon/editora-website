---
title: "Integração com GitHub"
summary: "Revise pull requests com comentários de linha e arquivos vistos, envie revisões, abra um arquivo no GitHub na linha do cursor e salte de um log de CI com falha até a linha. Usa o seu próprio CLI <code>gh</code>, então o Editora nunca lida com um token."
description: "Revise pull requests com comentários de linha e arquivos vistos, envie revisões, acompanhe as verificações de CI e abra logs de falha na linha, pelo seu próprio CLI gh."
alt: "A janela de ferramentas GitHub listando as pull requests de um repositório, com as abas Issues e Execuções"
source: "0b47aedfe7bb"
---

Revise pull requests, acompanhe a CI e salte para uma linha com falha sem abrir um navegador. O Editora trabalha pelo [CLI `gh`](https://cli.github.com) em que você fez login, então nunca lida com um token, e o GitHub Enterprise funciona sem configuração extra.

## Revise pull requests

- **Leia uma pull request no editor.** **GitHub: Revisar diff da pull request…** abre uma aba de arquivos alterados com a descrição renderizada como Markdown e contagens de `+` e `−` por arquivo. Clique num arquivo para ver o diff dele.
- **Percorra as alterações** com `n` e `p` dentro de qualquer diff somente leitura, e marque cada arquivo como visto conforme avança, com as próprias marcações do GitHub. **Alterações desde a sua última revisão** mostra só o que é novo.
- **Comentários de linha.** O diff de um arquivo mostra as conversas de revisão nas suas linhas: leia, responda, resolva ou reabra-as, e escreva rascunhos dos seus próprios comentários ou alterações sugeridas.
- **Envie uma revisão**, para aprovar, pedir alterações ou comentar, com **GitHub: Enviar a revisão…**. Seus rascunhos vão junto como comentários de linha.
- **Faça checkout de uma pull request** para trabalhar nela localmente.

## Abra e compartilhe

- **Crie uma pull request** a partir dos commits do branch e do modelo do repositório, com um seletor de branch base e a oferta de fazer push do branch antes.
- **Abra o arquivo atual no GitHub** na linha do cursor.

## Encontre o que precisa

- **Uma única janela de ferramentas** para pull requests, issues e execuções do Actions (`M-g p` no mapa de teclas Emacs). Uma única caixa de filtro corresponde a qualquer coisa que uma linha mostre, então `42` e `#42` encontram a PR 42.
- **Restrinja as listas** por estado, como aberta, fechada ou mesclada, ou aos seus próprios itens, e carregue mais sob demanda.

## Acompanhe a CI

- **Verificações de CI na barra de status** para a pull request do branch atual, atualizadas enquanto as verificações rodam, com a lista de verificações e seus logs a um clique.
- **Logs de falha abrem na linha.** O log de uma execução com falha abre no console Saída com frames da pilha clicáveis, mapeados para o seu checkout local.
- **Uma transcrição** dos comandos `gh` que o Editora executou, com códigos de saída e durações, fica na aba GitHub do console.

Nada aparece até o suporte a Git estar ativado, o `gh` estar com login feito e o repositório ter uma pull request, issue ou execução de workflow aberta.

**Ativado por padrão.** Desative em **Configurações → Controlo de versões → GitHub**. Veja o [guia do GitHub](/docs/github/).
