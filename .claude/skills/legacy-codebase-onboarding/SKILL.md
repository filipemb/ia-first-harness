---
name: legacy-codebase-onboarding
description: Use para fazer a IA entender um projeto legado antes de mexer: mapeia como o sistema realmente é, incluindo débitos técnicos, sem refatorar nada. O entendimento vira base para rules e para um plano de refatoração faseado.
---

# Legacy Codebase Onboarding

Entender primeiro, refatorar depois. Não refatore no dia 1. Skill autossuficiente.

## Método

1. **Mapear o real.** A IA percorre o codebase e descreve como ele de fato é (módulos, fronteiras, fluxos, débito técnico), sem julgar nem reescrever.
2. **Não tocar código.** Esta fase é entendimento, não mudança. Mantenha o codebase como está.
3. **Registrar onde a IA se perde.** Anote os pontos onde o modelo faz do jeito genérico, insumo para rules (ver agents-md-author).
4. **Derivar.** Do entendimento, gere o AGENTS.md inicial e um plano de refatoração FASEADO por partes/módulos, priorizado por débito, para executar depois.

## Saída

O mapa do sistema + os pontos de perda + o AGENTS.md inicial + o plano de refatoração faseado (a executar depois, não agora).

## Aprofundamento (sob demanda)
- agents-md-author (skill) · `.claude/rules/rules-hygiene-rule.md` · `.claude/rules/progressive-disclosure-rule.md`
