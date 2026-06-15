---
name: harness-primitive-auditor
description: Use para auditar um harness ou pipeline Claude Code existente (skills, agents, rules, hooks, references) e recomendar o primitivo CERTO de cada artefato, cobrindo rule path-scoped vs unconditional, skill vs subagent, quando uma convenção deve virar hook, e quando um pipeline de subagentes deve colapsar em skill composta. Gatilhos típicos incluem esse é o primitivo certo, isso devia ser hook rule ou skill, agents vs skills, reorganiza meu harness, avalia meu pipeline, o pipeline precisa de subagentes. Decide por dois eixos mecânicos, disparo-vs-cumprimento e isolar-vs-continuar. NÃO use para CRIAR um artefato novo (use artifact-author) nem para auditar tamanho ou estrutura de UMA rule isolada (use rules-linter).
license: CC-BY-4.0
metadata:
  author: Filipe
  version: 1.0.0
---

# Harness Primitive Auditor

Audita um harness existente e diz, por artefato, se ele está no primitivo certo. Decide por mecânica documentada do Claude Code, não por preferência. Roda no thread principal, com você no loop.

Nasce de erros reais e recorrentes: rule path-scoped cujo gatilho é intenção (dispara tarde), convenção verificável deixada como lembrete em vez de hook, e pipeline sequencial empacotado como N subagentes (perde contexto e julgamento). Procure esses três antes de tudo.

## Método

1. **Inventariar.** Liste os artefatos (skills, agents, rules, hooks, references) com o primitivo ATUAL de cada. Para pipeline, liste cada stage e seu mecanismo.
2. **Escopo.** Classifique a INTENÇÃO de cada um pelos escopos do kit (rule / skill / agent / hook / command / mcp / settings / reference). Ver `references/decision-criteria.md` §escopos.
3. **Eixo 1 — disparo vs cumprimento** (tabela abaixo). Separe SEMPRE as duas perguntas: o contexto entra na janela? (disparo) e o modelo obedece? (cumprimento).
4. **Eixo 2 — isolar vs continuar** (tabela abaixo). Decide subagent vs skill.
5. **Os 3 flags** abaixo. São os erros caros; marque cada ocorrência.
6. **Veredito + reorg.** Por artefato: `atual → recomendado + porquê (1 linha)`. Depois um plano de reorg ordenado por impacto.

## Eixo 1 — disparo vs cumprimento (carregar ≠ obedecer)

| Mecanismo | Disparo | Cumprimento |
|---|---|---|
| CLAUDE.md / rule sem `paths:` | garantido (session start) | best-effort |
| rule path-scoped (`paths:`) | determinístico mas LAZY (só quando lê arquivo que casa) | best-effort |
| skill (`description`) | model-driven (semântico, sem garantia) | model-driven |
| hook (PreToolUse/UserPromptSubmit) | determinístico no ciclo | **único enforcement real** (exit 2 / deny) |

Regra: nenhum mecanismo de CONTEXTO garante cumprimento; só hook que bloqueia. Pergunte "isto é contexto (guiar) ou gate (enforçar)?".

## Eixo 2 — isolar vs continuar (subagent vs skill)

| Use SUBAGENT quando | Use SKILL quando |
|---|---|
| output verboso descartável a isolar | fases compartilham muito contexto |
| paralelismo / fan-out | precisa do julgamento do thread principal |
| olhar adversarial (contexto fresco = feature) | iteração / back-and-forth |
| restringir tools / modelo barato | humano no loop entre passos |

Subagent = contexto isolado, retorna só summary (perde raciocínio e continuidade). Skill = mesmo contexto, mantém autoridade. Skill pode `context: fork` para isolar SÓ os stages que pedem olhar fresco.

## Os 3 flags (diagnose-first)

- **F1 — rule path-scoped com gatilho de intenção.** `paths:` casa código, mas a necessidade começa antes de qualquer Read (ex.: "implementa o ticket X"). Dispara tarde. → torne unconditional (sem `paths:`) ou injete via hook UserPromptSubmit.
- **F2 — convenção verificável virou lembrete.** Regra checável por comando (prefixo de commit, trailer proibido, naming) E com violação já observada → candidata a hook PreToolUse (exit 2). Sem histórico de violação, NÃO instrumente (diagnose-first).
- **F3 — pipeline sequencial como N subagentes.** Stages sequenciais, gated por humano, que compartilham contexto, cada um num subagente → colapse em skill composta no thread principal; mantenha `fork`/subagente só nos stages adversariais (review, challenge, validate) e no fan-out. A disciplina vem dos gates humanos, não da delegação.

## Saída

Tabela `artefato | primitivo atual | recomendado | porquê` + plano de reorg ordenado por impacto. Em pipeline, marque cada stage como manter-no-thread / fork-subagente / virar-hook / virar-rule.

## Aprofundamento (sob demanda)
- Mecânica documentada, ranking de determinismo, exemplos e escopos: `references/decision-criteria.md`
- Validar o resultado antes de entregar: `.claude/skills/rules-linter/SKILL.md` (estrutura) · `.claude/skills/ai-review-gate/SKILL.md` (mudança de comportamento)
- Para CRIAR ou mover um artefato após o veredito: `.claude/skills/artifact-author/SKILL.md`
