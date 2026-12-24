---
title: "Sincronização de configurações"
summary: "Mantém seus trechos, abreviaturas, modelos, dicionário pessoal e atalhos iguais em todos os computadores, por um repositório Git privado que é seu. Desativado por padrão."
description: "Sincronize trechos, abreviaturas, modelos, seu dicionário e atalhos entre computadores por um repositório Git privado que é seu. Desativado por padrão."
alt: "Configurações → Sincronização com a URL de um repositório, os botões Conectar e Criar no GitHub, e o que sincronizar"
source: "1931ab47d173"
---

Crie um trecho no notebook e encontre-o no desktop. Não existe conta nem servidor do Editora: a sincronização passa por um repositório Git privado que é seu e se autentica com suas próprias credenciais do Git.

## Configure

- **Conecte** em **Configurações → Sincronização** colando a URL do repositório, ou use **Criar no GitHub…** quando o `gh` estiver autenticado. Antes, Conectar mostra o que o repositório traria.
- **Suas próprias credenciais.** A sincronização usa seu credential helper do Git ou sua chave SSH, e o Editora nunca vê um token. Uma URL de repositório com uma senha ou um token dentro é recusada.
- **Várias contas do GitHub.** A sincronização encontra a conta do `gh` que consegue ler o repositório e continua usando-a mesmo depois de um `gh auth switch`.

## Quando sincroniza

- **Sozinha** depois da inicialização, pouco depois de você mudar algo e a cada 15 minutos. As sincronizações automáticas nunca fazem perguntas.
- **Sob demanda** com **Sincronização de configurações: Sincronizar agora**. Você pode cancelar uma sincronização em andamento até ela começar a gravar arquivos neste computador.

## Quando dois computadores discordam

- **Entrada por entrada.** Dois computadores que adicionaram um trecho cada ficam com os dois. Se a mesma entrada mudou nos dois, o que sincroniza mantém sua versão e a outra fica no histórico do repositório.
- **Backups primeiro.** Os arquivos que uma sincronização substitui são copiados para uma pasta de backups no diretório de configuração.
- **Falhas à vista.** Uma sincronização com falha mostra "Sinc. ⚠" na barra de status, e a página Sincronização mostra um selo Conectado, Não conectado ou A sincronização está falhando e diz por que Conectar foi recusado.

## O que fica em cada computador

Os atalhos que você alterou sincronizam para todos os mapas de teclas, mas qual mapa de teclas cada computador usa, não. As outras preferências do `settings.json`, as macros e os temas ficam locais.

**Desativado por padrão.** Ative em **Configurações → Sincronização** conectando um repositório. Veja o [guia de sincronização de configurações](/docs/settings-sync/#setting-it-up).
