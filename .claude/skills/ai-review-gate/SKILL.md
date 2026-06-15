---
name: ai-review-gate
description: Use antes de finalizar uma mudança ou artefato para revisá-lo contra o guideline de arquitetura e dar um veredito bloqueante (reprova com explicação do que corrigir e por quê) antes do review humano. Roda no thread principal, com você no loop.
---

# AI Review Gate

Gate de qualidade que reprova uma mudança antes do humano. Roda no thread principal (visível e aprovável), não como subagente autônomo. Função dupla: barra defeito e ensina o autor.

Escopo: mudança de código ou comportamento contra o guideline de arquitetura. Auditoria de estrutura de arquivo de instrução (rule, CLAUDE.md, AGENTS.md) é com o `rules-linter`, não aqui.

## Método

1. **Carregar critérios.** Use o guideline de arquitetura do projeto; na falta, use `.claude/references/review-guideline-reference.md` como base.
2. **Revisar.** Confira o diff/artefato critério a critério (arquitetura, convenções, princípios, anti-padrões, escopo).
3. **Classificar achados:**
   - **Bloqueante:** bug, contrato quebrado, viola arquitetura, fora de escopo, risco de segurança.
   - **Não-bloqueante:** estilo/preferência. Aponta, não reprova.
4. **Veredito:**
   - **REPROVADO** se há bloqueante: liste cada um como `arquivo:linha → problema → correção → por quê`.
   - **APROVADO** se só restam não-bloqueantes (ou nada).
5. **Encaminhar.** Reprovado volta ao autor com o que corrigir e aprender; só o aprovado segue pro humano.

## Saída

O veredito (REPROVADO/APROVADO) + os achados bloqueantes com correção e justificativa + os não-bloqueantes à parte. Sem reprovar por preferência.

## Aprofundamento (sob demanda)
- Critérios e severidade: `.claude/references/review-guideline-reference.md`
