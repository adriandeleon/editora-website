---
title: "Histórico de desfazer"
summary: "Uma linha do tempo do arquivo enquanto você o edita, um ponto de restauração por rajada de digitação. Volte a qualquer estado recente num popup filtrável, sem apertar desfazer quarenta vezes."
description: "Uma linha do tempo de pontos de restauração da sessão, um por rajada de digitação. Volte a qualquer estado anterior do buffer por um popup ou uma janela de ferramentas."
alt: "A janela Histórico de desfazer ao lado de um arquivo Python, listando cada edição com seu horário"
source: "534a7379d336"
---

Volte a como o arquivo estava alguns minutos atrás sem apertar desfazer várias e várias vezes. O Editora guarda um ponto de restauração para cada rajada de digitação, então você escolhe numa lista o estado que quer.

- **Escolha um ponto** com **Histórico de desfazer: escolher ponto…** (`M-g v` no mapa de teclas do Emacs). Cada entrada mostra a linha do cursor e o horário, e a lista filtra enquanto você digita.
- **Desfaça o salto** se escolheu o ponto errado: restaurar um ponto é um único passo que pode ser desfeito.
- **Deixe-o acoplado** na janela de ferramentas **Histórico de desfazer** (`M-g u` no mapa de teclas do Emacs), onde um clique duplo ou Enter volta ao ponto. O botão dela na faixa lateral fica desligado até você ativá-lo em **Configurações → Painéis**.
- **Até 50 pontos** por arquivo, dentro de um orçamento de memória compartilhado, guardados durante a sessão.

O Histórico de desfazer é mais detalhado que o [Histórico local](/features/local-file-history/), que guarda versões salvas entre sessões. Ele fica desligado para arquivos muito grandes. Os outros mapas de teclas executam os dois comandos pela paleta.

Veja o [guia do Histórico de desfazer](/docs/undo-history/#the-popup-recommended).
