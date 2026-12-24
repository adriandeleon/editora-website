---
title: "Visualizações inteligentes de arquivos"
summary: "Abra um arquivo de dados ou de configuração e entenda-o num relance: JSON, YAML, TOML e XML como árvores, poms do Maven como resumos, OpenAPI como documentação de API, Markwhen como linhas do tempo, e crontab, systemd ou Dockerfile em linguagem simples."
description: "Visualizações legíveis de árvores JSON, YAML, TOML e XML, poms do Maven, documentação OpenAPI, linhas do tempo Markwhen, e crontab, systemd ou Dockerfile explicados."
alt: "Um arquivo de configuração YAML na visão Dividido: o código-fonte à esquerda e sua árvore de dados à direita, com as chaves name, version, features e authors e seus valores tipados"
source: "1fcf5bd519ea"
---

Arquivos de dados e de configuração crus são difíceis de ler. O Editora dá a cada um uma visualização que mostra o que o arquivo significa, nas mesmas visões Editor, Dividido e Visualização do Markdown.

## Dados e especificações

- **Árvores de dados** para JSON, YAML e TOML, recolhíveis e coloridas por tipo, e uma árvore de elementos para XML.
- **Poms do Maven como resumo**: coordenadas, dependências, plugins, propriedades e perfis em colunas alinhadas, em vez da árvore XML genérica. **Maven: alternar resumo do POM / visão XML** volta atrás.
- **Documentação de API** para um arquivo OpenAPI 3 ou Swagger 2: endpoints, selos de método, parâmetros, respostas e schemas, com um botão para voltar à árvore.
- **Linhas do tempo Markwhen** para arquivos `.mw` e `.markwhen`, com uma visão de calendário mensal e exportação para JSON.

## Arquivos de configuração em linguagem simples

- **crontab**: `30 2 * * 1-5` vira "Às 02:30, de segunda a sexta", com os próximos horários de execução.
- **Units do systemd**, com os próximos disparos de um timer `OnCalendar=`.
- **Configuração de SSH**, um resumo de conexão por host, e montagens do **fstab**.
- **Dockerfile**, um resumo por estágio de build, e workflows do **GitHub Actions**, com seus gatilhos e jobs.
- **Linhas malformadas são sinalizadas**, então a visualização também pega erros.

## Visualizadores

- **Arquivos PDF** abrem num visualizador de páginas somente leitura.
- **Arquivos SVG** continuam editáveis e ganham uma visualização renderizada ao vivo.
- **Arquivos binários** abrem como um dump hexadecimal.

**Ativado por padrão.** Desative uma a uma as visualizações de dados, pom, SVG e configuração em **Configurações → Editor → Pré-visualizações de ficheiros**. Veja o [guia de visualizações](/docs/previews/).
