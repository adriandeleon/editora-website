---
title: "Arquivos remotos (SFTP)"
summary: "Edite arquivos num host remoto via SSH/SFTP, cada pasta remota um projeto em sua própria janela, e rode Git, builds, testes, servidores de linguagem e depuradores no host, num contêiner ou numa distribuição WSL."
description: "Edite uma pasta remota via SSH e SFTP como um projeto, e rode Git, builds, testes, servidores de linguagem e depuradores no host, num contêiner ou no WSL."
alt: "O formulário Conectar ao SFTP com os campos de host, porta, usuário, autenticação, arquivo de chave e caminho"
source: "9136fd8daebf"
---

---
---
Abra uma pasta num servidor e trabalhe nela como se estivesse na sua máquina: o Editora edita os arquivos via SSH e roda suas ferramentas no host, então nada precisa ser copiado de um lado para o outro.

## Conecte

- **Remoto: Conectar ao SFTP…** abre a pasta remota como um [projeto](/features/projects/) em sua própria janela. Ao reabri-la, ele pergunta se deve conectar, e suas abas voltam.
- **Sites salvos** ficam na janela de ferramentas **Sites remotos** (`M-g r` no mapa de teclas do Emacs), em **Configurações → Remoto** e na página de boas-vindas.
- **Faz login como o `ssh`**: primeiro as chaves do seu agente SSH, então chaves de segurança e smartcards funcionam, depois as chaves que o `~/.ssh/config` indica, depois suas chaves padrão. Um arquivo de chave ou uma senha também servem.
- **Lê o `~/.ssh/config`**: os hosts dele são oferecidos no formulário, e ProxyJump e Include são seguidos.
- **Pergunta durante o login** por senha, frase secreta ou código 2FA, e nunca guarda segredos.

## Trabalhe no host

Edição, realce, busca, marcadores, notas e visualização funcionam em arquivos remotos, e Salvar grava direto de volta. Num host em que você permite rodar comandos, o que o Editora pergunta uma vez por host, as ferramentas rodam lá pela mesma conexão:

- **Git e `gh`**, com o repositório do próprio host.
- **Localizar nos arquivos** com o ripgrep do host, num só comando em vez de ler cada arquivo.
- **Execução, builds e testes**, com saída e Parar como num build local.
- **Servidores de linguagem e depuradores** para Python, JavaScript e Java.
- **Um [terminal](/features/terminal/)** no host, na pasta do projeto.
- **Mudanças externas**, como um `git pull` no host, atualizam a árvore, o Git e os arquivos abertos.

## Ferramentas num contêiner ou no WSL

Um projeto nesta máquina pode ter suas ferramentas rodando em outro lugar enquanto você edita os arquivos aqui:

- **Um contêiner**: o contêiner Docker ou Podman em que a pasta está montada por bind mount, encontrado pelo dev container dela ou escolhido com **Contêineres: Executar as ferramentas deste projeto em um contêiner…**.
- **WSL**: no Windows, a distribuição em que fica uma pasta `\\wsl.localhost\…`.

Git, execução, builds, testes, servidores de linguagem e depuradores passam a rodar lá, com o PATH, o ambiente e o usuário de lá. O Editora pergunta uma vez por contêiner ou distribuição, e **Contêineres: Executar as ferramentas deste projeto aqui** volta atrás.

Veja o [guia de arquivos remotos](/docs/remote/).
