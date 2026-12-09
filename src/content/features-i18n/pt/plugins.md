---
title: "Plugins"
summary: "Estenda o editor com comandos, janelas de ferramentas e integrações. Instale do registro assinado embutido ou escreva o seu (em Java ou com um manifesto simples)."
description: "Adicione comandos, atalhos e janelas de ferramentas com plugins escritos em Java ou declarados num manifesto, instalados de um registro assinado com seu consentimento."
alt: "O seletor Explorar plugins listando plugins do registro com suas versões e descrições"
source: "98988844078a"
---

Os plugins estendem o Editora sem precisar de um fork. Um plugin adiciona comandos, atalhos de teclado, janelas de ferramentas, itens no menu do editor e segmentos na barra de status.

- **Escreva um em Java** sobre uma API pequena, ou **declare um** num manifesto `plugin.json` com pastas de trechos e modelos.
- **Instale do registro** com **Plugins: explorar plugins**. O índice do registro é assinado, e cada download é conferido com seu hash SHA-256. Navegue por ele na web no [catálogo de plugins](/plugins/).
- **Instale de um arquivo** com **Plugins: instalar de arquivo…** para um `.zip` local.

## Você continua no controle

Os plugins não rodam isolados, então instale só aqueles em que você confia. O Editora ajuda você a decidir:

- **Ele pergunta antes.** O diálogo de consentimento lista o código do plugin, os comandos externos que ele executa e os atalhos que ele substitui. Nada é instalado até você concordar.
- **Ele pergunta de novo** quando uma atualização muda o código, os comandos ou os atalhos com que você concordou.
- **Os comandos embutidos ficam protegidos.** Os comandos de um plugin vivem no próprio namespace dele, então ele não consegue substituir um comando embutido.
- **É fácil descartar a suspeita.** Inicie com `--disable-plugins` para uma sessão sem nenhum, e o [Doctor](/features/doctor/) lista um plugin que falhou ao carregar ou iniciar, ou que iniciou devagar.

**Desativado por padrão.** Ative em **Configurações → Plugins**. Veja o [guia de plugins](/docs/plugins/#installing).
