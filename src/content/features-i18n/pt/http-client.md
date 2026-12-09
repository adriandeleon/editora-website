---
title: "Cliente HTTP"
summary: "Execute requisições <code>.http</code> / <code>.rest</code> com um ▶ na margem ou uma tecla, com ambientes, variáveis, encadeamento de requisições e uma vista da resposta que mostra exatamente o que foi enviado. Construído sobre o cliente HTTP do JDK."
description: "Execute requisições .http e .rest no editor ou com editora http na linha de comando, com ambientes, variáveis, encadeamento e testes."
alt: "Um arquivo .http com duas requisições e um script de teste, ao lado da resposta JSON de um 200 OK"
source: "a5d70c7cdf38"
---

---
---
Experimente uma API sem sair do editor. Escreva requisições num arquivo `.http` ou `.rest`, envie uma com o ▶ verde ao lado dela e leia a resposta junto da requisição que a gerou. Nada mais para instalar.

**HTTP: Executar a requisição no cursor** é `C-c C-c` no mapa de teclas Emacs e `Ctrl+Alt+R` nos outros mapas de teclas (veja os [atalhos de teclado](/keybindings/) para o macOS). **HTTP: Executar todas as requisições do arquivo** é `C-c C-r` no mapa de teclas Emacs.

## Escreva requisições

- **O formato de requisições HTTP da JetBrains**, com requisições separadas por `###`, e também parte da sintaxe do VS Code REST Client.
- **Variáveis e ambientes**: `{{name}}` vem do arquivo, de um ambiente `http-client.env.json` escolhido no seletor Env, de um arquivo `.env` ou de um valor dinâmico como `{{$uuid}}`.
- **Encadeamento**: uma requisição lê um valor de uma resposta anterior, então um login passa o token para a chamada seguinte.
- **Corpos e autenticação**: corpos multipart e de arquivo, e atalhos para Basic e Digest.
- **Ajuda enquanto você digita**: `{{` oferece as variáveis no escopo, e uma variável desconhecida fica sublinhada, com uma correção que muda para um ambiente que a define.

## Teste a resposta

- **Linhas `# @assert`** verificam o status, um cabeçalho ou um valor JSON sem nenhum código.
- **Handlers de resposta em JavaScript** executam scripts `client.test(…)` no estilo da JetBrains com o seu próprio Node.js.
- **Scripts pré-requisição** assinam uma requisição ou definem suas variáveis antes que ela seja enviada.
- **Pastas confiáveis**: os scripts rodam, e as requisições leem seu ambiente, só em pastas em que você confia, ou depois que você concorda.

## Leia a resposta

- **Ao lado da requisição**: a resposta abre como a visualização do arquivo `.http`, com o status, o tempo e o tamanho no cabeçalho.
- **Abas** com o corpo, formatado e realçado, os cabeçalhos, os resultados dos testes, a requisição exatamente como foi enviada e os avisos.
- **Resultados em cada linha de requisição**, como `200 OK · 83 ms · ✗ 1 of 3 tests`, e uma mensagem clara quando não houve resposta.
- **Histórico**: as últimas 10 respostas de cada arquivo são guardadas, com os cabeçalhos de credenciais mascarados.
- **cURL**: **HTTP: Copiar a requisição como cURL** gera um comando seguro para colar, e **HTTP: Importar cURL da área de transferência** aceita o que um navegador copiou.

## Execute pela linha de comando

`editora http` (`editora-cli http` no Windows) executa todas as requisições de um arquivo em ordem, com o mesmo encadeamento, verificações e handlers, para CI e scripts. Ele aceita um ambiente e variáveis, grava um relatório JUnit XML com `--report` e sai com código 1 quando uma requisição ou um teste falha. `editora http --help` lista todas as opções.

**Ativado por padrão.** Desative em **Configurações → Web**. Veja o [guia do cliente HTTP](/docs/http-client/#writing-requests).
