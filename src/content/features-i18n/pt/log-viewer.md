---
title: "Visualizador de logs de servidor"
summary: "Abra um arquivo de log, um log <code>.gz</code> ou um fluxo ao vivo do Docker, Kubernetes, journald ou SSH, com realce por severidade, Seguir, filtros por nível, padrão e hora, um resumo e logs mesclados por hora."
description: "Um modo de log com cores por severidade, Seguir, filtros por nível, padrão e hora, resumos, logs mesclados e fluxos ao vivo do Docker, Kubernetes ou SSH."
alt: "Um arquivo .log no modo Visualização com os níveis coloridos, uma caixa de filtro e o stack trace de um erro realçado"
source: "7fa64aafbb58"
---

---
---
O Editora lê logs de servidor como registros, não como linhas: cada nível com sua cor, as linhas novas chegando à medida que são escritas e filtros que reduzem um log longo à parte que importa. Arquivos `.log` abrem assim, e também logs rotacionados, `catalina.out`, `syslog` e arquivos cujo conteúdo parece um log.

## Leia

- **Cores por severidade** marcam FATAL, ERROR, WARN, INFO, DEBUG e TRACE no texto e numa barra na borda esquerda, nos formatos comuns de Java, syslog, servidores web, .NET e JSON.
- **Avisos e erros na barra de rolagem**, em âmbar e vermelho; passe o mouse para ler um e clique para ir até ele.
- **Logs compactados** como `app.log.2.gz` abrem diretamente.

## Acompanhe ao vivo

- **Seguir** mostra as linhas novas à medida que o arquivo cresce, como `tail -f`, e continua quando o log é rotacionado. Ative ou desative com `C-c C-l t` no mapa de teclas do Emacs e `Ctrl+Alt+Shift+L` nos outros (`Cmd+Option+Shift+L` no macOS).
- **Logs muito grandes** abrem no final, então as linhas mais recentes aparecem na hora.
- **Log: abrir fluxo de log…** acompanha `docker logs -f`, `kubectl logs -f`, `journalctl -f`, um arquivo via SSH ou qualquer comando, com os mesmos filtros.

## Filtre

- **Filtros de nível e padrão** mantêm só o que você quer, enquanto você digita. `C-c C-l f` no mapa de teclas do Emacs leva o foco até eles, `Ctrl+Alt+Shift+F` nos outros (`Cmd+Option+Shift+F` no macOS).
- **Ocultar** descarta registros que você nunca quer ver, como health checks.
- **Registros inteiros**: uma linha encontrada traz junto seu stack trace, as linhas mantêm os números reais e a barra conta o que está sendo exibido.
- **Horários**: **Log: ir para a hora…** salta para um momento, e **Log: filtrar por hora…** mantém os registros entre dois horários.
- **Filtros lembrados**: um log abre com os filtros que você deixou nele.

## Entenda

- **Log: resumir** mostra os níveis, os registros ao longo do tempo, as mensagens mais frequentes e os silêncios mais longos.
- **Log: mesclar logs…** abre vários logs como um só, na ordem em que os registros foram escritos.

Os logs abrem no modo Visualização, somente leitura, com um aviso **Ativar edição**, e Seguir continua transmitindo.

**Ativado por padrão.** Desative em **Configurações → Editor → Logs**. Veja o [guia do visualizador de logs de servidor](/docs/log-viewer/).
