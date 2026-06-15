# Reference: guideline de code review (gate)

Critérios que o `ai-review-gate` usa para reprovar ou aprovar uma mudança antes do review humano. Um guideline escrito por quem entende a arquitetura é o que transforma a IA num gate de qualidade e ensino. Carregue ao rodar o gate ou ao escrever o guideline de um projeto.

## O que um bom guideline contém

- **Arquitetura e fronteiras:** o que cada módulo pode e não pode conhecer; dependências permitidas; onde a lógica deve viver.
- **Convenções do projeto:** nomes, estrutura de teste, formato de commit, tratamento de erro, logging.
- **Princípios:** SOLID, KISS, YAGNI, fail-fast, sem dead code, sem código fora de escopo.
- **Anti-padrões proibidos:** os erros recorrentes específicos do projeto (é aqui que mora o valor, não na teoria genérica).
- **Exemplos mínimos:** um certo e um errado, do próprio projeto.

## Como o gate usa

1. Carrega o guideline do projeto (ou esta base) + o diff/artefato.
2. Revisa critério a critério.
3. Classifica cada achado por severidade.
4. Reprova com explicação do que corrigir **e por quê** (função dupla: barra defeito e ensina o autor).
5. Só segue pro humano o que sobreviveu ao gate.

## Severidade

- **Bloqueante:** bug, contrato quebrado, viola arquitetura, fora de escopo, risco de segurança.
- **Não-bloqueante:** estilo, preferência. Aponta, mas não reprova.

## Resumo acionável

- Guideline = critérios de arquitetura + convenção escritos por sênior, com anti-padrões do projeto.
- Gate reprova bloqueante com explicação; ignora preferência.
- Objetivo duplo: qualidade e ensino. Cada reprova diz o quê e o porquê.
