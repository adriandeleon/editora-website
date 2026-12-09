---
title: "Começar um projeto"
summary: "Comece um projeto sem terminal: um projeto Maven a partir de um arquétipo, um projeto inteiro a partir de um modelo, um repositório Git e qualquer um de cerca de sessenta tipos de arquivo com o pacote certo já escrito."
description: "Comece um projeto Maven a partir de um arquétipo ou um projeto a partir de um modelo, faça git init numa pasta e crie cerca de sessenta tipos de arquivo com o pacote certo."
alt: "O seletor Novo projeto a partir de modelo listando sete modelos incluídos, de HTML Page + CSS e Python Project a GitHub Issue + PR Templates"
source: "d5771f7ca639"
---

O Editora cria projetos além de abri-los, então uma ideia nova vai do zero a um projeto que roda sem passar pelo terminal.

## Novo projeto Maven

**Maven: novo projeto Maven…**, no menu Ficheiro e no submenu **Novo ▸** de uma pasta, monta um projeto a partir de um arquétipo e o abre em sua própria janela.

- **Escolha um arquétipo** entre oito que vêm com o editor e compilam num JDK atual, ou **Carregar o catálogo completo…** para qualquer um do Maven Central.
- **Pronto para rodar**: uma configuração de execução para a classe principal já vem criada e essa classe é aberta, então [Executar](/features/run-files/) funciona logo no primeiro clique.
- **Avançado** define a versão do Java a partir dos JDKs que você tem instalados, e pode atualizar as dependências e os plugins do pom gerado para as versões mais recentes.
- **Dentro da pasta de outro projeto** também funciona: um projeto jar comum ali fica intocado, e um pom agregador ganha o novo projeto como módulo.

## Novo projeto a partir de modelo

**Projeto: novo projeto a partir de modelo…** grava um [modelo](/features/file-templates/) de vários arquivos numa pasta nova e a abre como projeto, no arquivo principal do modelo.

- **Python Project** traz um layout `src`, um teste, um arquivo de build e um README que explica um ambiente virtual e `pip install -e .`.
- **Node.js TypeScript Project** traz um `package.json`, um `tsconfig.json`, um teste e um README.
- **Seus próprios** modelos de vários arquivos aparecem no mesmo seletor.

## Git: inicializar repositório

**Git: inicializar repositório…** coloca uma pasta sob controle de versão, por padrão a raiz do projeto, e a barra de status do [Git](/features/git/), a janela Commit e as barras de alteração aparecem na hora. Um repositório dentro de outro é recusado, já que isso quase sempre é um engano.

## Arquivos novos em qualquer pasta

O submenu **Novo ▸** de uma pasta oferece cerca de sessenta tipos de arquivo, agrupados por família, de Java e web a dados, documentação e arquivos de build.

- **O pacote certo**: **Novo ▸ Java ▸ Classe** em `src/main/java/demo` escreve `package demo;`, e `text.Slug` cria o subpacote.
- **O tipo que você queria**: `notes.json` em Arquivo de texto gera JSON, não `notes.json.txt`.
- **Seguro**: um arquivo existente nunca é sobrescrito.

Veja o [guia do Maven](/docs/maven/#new-maven-project).
