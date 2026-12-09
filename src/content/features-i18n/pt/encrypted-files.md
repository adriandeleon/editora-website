---
title: "Arquivos criptografados"
summary: "Abra, edite e salve arquivos <code>.gpg</code>, <code>.pgp</code> e <code>.asc</code> criptografados com GnuPG como o texto que eles contêm, com o seu próprio <code>gpg</code> e chaveiro. O texto simples nunca chega ao disco."
description: "Edite arquivos .gpg, .pgp e .asc criptografados com GnuPG como texto simples, com o seu próprio gpg e chaveiro. O texto simples nunca chega ao disco."
alt: "Criptografando README.md: o seletor de destinatários com duas pessoas escolhidas, um menu Formato e um botão Criptografar para 2 pessoas"
source: "98d217b4901c"
---

---
---
Abra `notes.md.gpg` e você edita um arquivo Markdown, com realce e visualização de Markdown. Salvar o criptografa de novo, para as mesmas pessoas e no mesmo formato, antes que qualquer coisa chegue ao disco; um salvamento que não pode ser criptografado não grava nada e diz por quê. O Editora usa o `gpg` que você já tem, com seu chaveiro, configurações de confiança, smartcards e cache de senhas, e nunca pede que você exporte uma chave.

- **Criptografar arquivo…** grava o arquivo ativo criptografado ao lado do original (`notes.md` → `notes.md.gpg`, ou `.asc` para ASCII armor), e Salvar como com um nome `.gpg` ou `.asc` faz o mesmo. O original em texto simples fica até você escolher **Mover o original para a lixeira** ou **Manter**.
- O **seletor de destinatários** escolhe quem pode abrir o arquivo: chaves públicas de pessoas do seu chaveiro, a sua incluída por padrão, ou uma senha. Uma chave que você não verificou mostra a impressão digital dela, e o arquivo `.gpg-id` de uma pasta, como o gerenciador de senhas `pass` o grava, define os destinatários padrão.
- A aba tem um cadeado, e a barra de status diz para quem o arquivo está criptografado. **Bloquear arquivo** tira o texto da memória até você descriptografá-lo de novo, e abas restauradas na inicialização ficam bloqueadas até você pressionar Enter, então a inicialização nunca pede uma série de senhas.
- **Criptografar a seleção…** e **Descriptografar o bloco no cursor** tratam uma mensagem armored dentro de um texto que de resto é simples, e **Assinar texto em claro**, **Assinar arquivo (assinatura separada)** e **Verificar a assinatura** assinam e conferem textos e arquivos.

Enquanto um arquivo criptografado está aberto, o Editora mantém o texto dele fora da recuperação após falha, do Histórico local, das notas pessoais, das barras de alterações e do blame do Git, da Pré-visualização HTML ao vivo, dos agentes e ações de IA, e dos servidores de linguagem, a menos que você os permita. Exportar, imprimir e ferramentas externas perguntam antes. Arquivos num [projeto remoto](/features/remote-sftp/) são descriptografados no seu computador, onde estão as suas chaves.

Veja o [guia de arquivos criptografados](/docs/encrypted-files/).
