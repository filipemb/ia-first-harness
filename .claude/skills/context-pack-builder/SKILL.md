---
name: context-pack-builder
description: Use para montar o pacote de contexto de um pedido antes de pedir a implementação: reúne arquivos relacionados, stack trace completo, schema, versões de lib e respostas de API relevantes, garantindo contexto completo e não truncado.
---

# Context Pack Builder

Monta o contexto certo para a IA decidir bem, em vez de deixá-la adivinhar. Skill autossuficiente.

## Método

1. **Identificar o alvo.** O que vai ser feito e onde no código.
2. **Reunir o necessário e suficiente.** Arquivos relacionados (não só o principal), stack trace COMPLETO (não recortado), schema do banco, versões de lib, contrato/resposta de API relevante.
3. **Ponteiro vs despejo.** Descreva o arquivo e aponte o caminho quando couber; injete inteiro só o que precisa inteiro (ver `.claude/rules/progressive-disclosure-rule.md`).
4. **Checar completude.** Stack trace inteiro? schema presente? versão fixada? Contexto truncado gera decisão errada.
5. **Respeitar o orçamento.** Só o necessário, numa janela dedicada (ver `.claude/rules/context-budget-rule.md`).

## Saída

O pacote de contexto pronto para colar no prompt de implementação, com cada peça rotulada e o input externo isolado.

## Aprofundamento (sob demanda)
- `.claude/rules/context-budget-rule.md` · `.claude/references/three-tier-context-reference.md`
