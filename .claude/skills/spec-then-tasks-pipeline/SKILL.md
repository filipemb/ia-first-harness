---
name: spec-then-tasks-pipeline
description: Use para transformar uma ideia ou feature grande em especificação e depois em tasks modularizadas, cada uma implementável uma por vez em janela fresca, dimensionada ao tamanho de um PR. Cobre decomposição e spec-first.
---

# Spec → Tasks Pipeline

Da ideia à execução modular, sem estourar contexto nem PR. Skill autossuficiente.

## Método

1. **Spec primeiro.** A partir da ideia, escreva a especificação (o quê, critérios de sucesso) e, se útil, design doc + ADRs resumidos. Capture o contexto antes de codar.
2. **Decompor.** Quebre a feature em unidades implementáveis uma por vez. Código errado vem de falta de contexto, não de excesso de trabalho.
3. **Dimensionar.** Cada task = uma unidade = um PR do tamanho de um dia (ver `.claude/rules/pr-sizing-rule.md`).
4. **Empacotar cada task.** Arquivo executável em janela fresca, referenciando só os docs principais (README, arquitetura, guideline, CLAUDE.md) e o contexto da própria task (ver context-pack-builder).
5. **Ordenar.** Marque o que é sequencial (dependente) vs o que pode ir em paralelo (arquivos disjuntos).

## Saída

A spec + a lista de tasks, cada uma com escopo, contexto e critério de aceite, na ordem de execução.

## Aprofundamento (sob demanda)
- `.claude/rules/plan-before-implement-rule.md` · `.claude/rules/pr-sizing-rule.md` · `.claude/references/three-tier-context-reference.md`
