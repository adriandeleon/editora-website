---
title: "Implantações"
summary: "Mantenha o projeto aqui e execute-o num host SSH. Antes de cada execução, o Editora copia o que mudou para uma pasta lá e depois executa ou depura o programa nessa cópia."
description: "Edite um projeto localmente e execute-o ou depure-o num host SSH: o Editora copia só o que mudou para uma pasta lá antes de cada execução."
alt: "A janela Implantações com uma implantação de staging: host, usuário, autenticação, pasta no host, Excluir e opções"
source: "67107d548ac1"
---

---
---
Uma **implantação** permite editar um projeto nesta máquina e executar seus programas em outra: um servidor com o banco de dados, uma máquina com GPU ou uma máquina com o sistema operacional certo. Os fontes, os servidores de linguagem, o Git e o Histórico local ficam aqui. É o inverso de uma [pasta remota](/features/remote-sftp/), em que o próprio projeto fica no host.

- **Executar em.** Na janela Configurações de execução, **Executar em** escolhe **Esta máquina** ou uma das implantações do projeto. Executar então salva os arquivos editados do projeto, copia o que mudou para a pasta da implantação e executa o programa lá, com os interpretadores e ferramentas do host, e com saída, entrada e Parar pela mesma conexão.
- **Java** é compilado no host com o Maven ou Gradle dele. **Depurar** inicia o programa lá e se anexa pela conexão SSH, então pontos de interrupção e execução passo a passo funcionam nos arquivos locais.
- **Só o que mudou é enviado**, como um único fluxo compactado para o `tar` do host. Pastas como `.git/`, `target/` e `node_modules/` ficam de fora, assim como os arquivos que o Git ignora (com as opções padrão), e **Excluir** adiciona padrões seus. **Enviar ao salvar** implanta após cada salvamento sem executar nada.
- **Cuidado com os arquivos do host.** Uma implantação remove só os arquivos que ela mesma enviou, pergunta antes de substituir um arquivo alterado no host, pergunta antes de uma primeira implantação numa pasta que já tem arquivos e recusa `/`, pastas do sistema e a pasta pessoal.

**Executar ▸ Implantação** tem **Implantar agora**, **Comparar com o implantado** (o arquivo ativo ao lado da sua cópia, no visualizador de diff), **Abrir terminal na implantação** e **Editar implantações…**. Uma implantação usa os mesmos logins SSH e chaves de host que uma pasta remota, e a mesma [permissão para executar comandos](/docs/remote/#allowing-a-host-to-run-commands) no host. Nada é instalado no host, e as senhas nunca são guardadas.

Veja o [guia de implantações](/docs/deployments/#setting-one-up).
