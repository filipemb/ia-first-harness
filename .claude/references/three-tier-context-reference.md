# Reference: os três graus de contexto (o quê / como / por quê)

Framework para decidir o que entra no contexto/AGENTS.md e onde cada parte vive. Carregue ao estruturar o harness de um projeto ou montar o contexto de uma tarefa.

## O QUÊ

A tarefa em si: especificação, critérios de sucesso, o resultado esperado. Vive na própria task/ticket.

## COMO

As convenções de execução: gerar teste, gerar doc, formato de commit, tratamento de erro, estilo. Vive no AGENTS.md/CLAUDE.md e nos guidelines (arquitetura, boas práticas).

## POR QUÊ

O propósito: missão, OKR, domínio do negócio. Vive em doc de contexto de alto nível, puxado quando a decisão depende do porquê.

## Como usar

- Toda tarefa precisa do O QUÊ; a maioria precisa do COMO; o POR QUÊ entra quando a decisão é de direção/trade-off.
- Separe por grau para não despejar tudo sempre: o COMO permanente fica no harness; o POR QUÊ carrega sob demanda; o O QUÊ mora na task.

## Resumo acionável

- O QUÊ = tarefa/critérios (na task).
- COMO = convenções (no AGENTS.md/guidelines).
- POR QUÊ = missão/domínio (sob demanda).
- Separar por grau evita carregar contexto irrelevante por tarefa.
