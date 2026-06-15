---
name: harness-bootstrapper
description: Use para preparar ou refazer o harness de um projeto existente para IA: avalia o que existe, diagnostica onde a IA se perde, e produz AGENTS.md curto + docs sob demanda + constraints + comando de validação. Roda no thread principal, encadeando as peças do kit, com você no loop.
---

# Harness Bootstrapper

Prepara um repositório para um fluxo IA-first, encadeando as peças do kit no thread principal. Skill autossuficiente; delega a skills e rules existentes.

## Método

1. **Entender o projeto.** Se for legado/desconhecido, rode `legacy-codebase-onboarding` primeiro.
2. **Avaliar o que existe.** Se já há CLAUDE.md/AGENTS.md/rules, audite com `rules-linter` (tamanho, anti-padrões, links).
3. **Diagnosticar.** Identifique onde a IA faz do jeito genérico no projeto real (diagnose-first; ver `.claude/rules/rules-hygiene-rule.md`).
4. **Escrever o núcleo.** Gere o AGENTS.md curto com `agents-md-author`; extraia o detalhe para docs sob demanda (progressive-disclosure).
5. **Instrumentar.** Fixe constraints (lib/versão/estilo) e o comando de validação do projeto (`.claude/rules/validate-by-command-rule.md`).
6. **Validar.** Passe tudo pelo `rules-linter`; confirme a janela base enxuta (`.claude/rules/context-budget-rule.md`).

## Saída

O harness do projeto: AGENTS.md curto + docs de detalhe + constraints + comando de validação, com os achados da auditoria. É processo sem fim: aponte os próximos pontos a instrumentar.

## Aprofundamento (sob demanda)
- Skills: agents-md-author, rules-linter, legacy-codebase-onboarding
- Rules: rules-hygiene, progressive-disclosure, constraints, validate-by-command, context-budget
