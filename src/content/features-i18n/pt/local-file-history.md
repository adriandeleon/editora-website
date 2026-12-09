---
title: "Histórico local"
summary: "Instantâneos dos seus arquivos ao longo do tempo, feitos ao salvar, no salvamento automático e antes de um recarregamento externo, para comparar ou restaurar uma versão anterior sem precisar do Git."
description: "Instantâneos dos seus arquivos ao salvar, no salvamento automático e em recarregamentos externos, para comparar ou restaurar versões, com rótulos e recuperação de excluídos. Sem Git."
alt: "A janela Histórico local: as versões salvas de um arquivo Java, com uma delas comparada ao texto atual"
source: "f29229a993b6"
---

---
---
O Editora guarda versões anteriores dos seus arquivos nesta máquina, então uma edição ruim, uma tarde perdida ou uma exclusão acidental podem ser desfeitas mesmo numa pasta que não está no Git.

## O que ele guarda

- **Cada salvamento e salvamento automático** vira uma revisão, e a versão com que você começou a sessão também é guardada.
- **Antes que algo substitua seu texto**: uma alteração externa, uma reversão, Substituir nos arquivos, uma gravação de um agente de IA ou um descarte do Git guardam uma cópia antes.
- **Arquivos excluídos**: excluir um arquivo no Editora tira um instantâneo dele antes, para que ele possa voltar.

## Olhe para trás e restaure

- **A janela Histórico local** abre com `M-g l` no mapa de teclas Emacs, `Alt+Shift+H` nos outros (`Ctrl+Cmd+H` no macOS), e lista as revisões do arquivo com quando e por que cada uma foi registrada.
- **Compare** qualquer revisão com o arquivo atual lado a lado, e o diff acompanha suas edições.
- **Restaure** a revisão inteira, ou traga de volta alterações individuais com as setas do diff. Ambos podem ser desfeitos, e nada é gravado até você salvar.
- **Rótulos**: **Histórico local: definir rótulo…** dá nome a um momento, como "antes da refatoração", e as versões com rótulo são guardadas por mais tempo.
- **Histórico local: alterações recentes…** lista as revisões mais recentes do projeto em todos os arquivos.
- **O histórico de uma pasta**: clique com o botão direito numa pasta na árvore Projeto para ver todos os arquivos dentro dela, com os excluídos riscados, e trazer um de volta.

O histórico acompanha um arquivo quando você o renomeia ou move, e revisões antigas são descartadas conforme os limites que você define.

**Ativado por padrão.** Desative em **Configurações → Espaço de trabalho → Histórico local**. Veja o [guia do Histórico local](/docs/local-history/).
