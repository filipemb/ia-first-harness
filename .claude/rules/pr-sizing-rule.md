# Dimensão de PR

Dimensione cada mudança ao equivalente a um dia de trabalho humano revisável. Quebre o desenvolvimento em task = unidade = PR. Uma unidade por vez.

**Por quê:** o gargalo é o review humano. PR grande trava a revisão e esconde defeito. Unidade pequena com contexto completo é mais fácil de validar e de acertar.

**Como aplicar:**
- Uma feature grande vira várias tasks, cada uma um PR do tamanho de um dia.
- O contexto reside na própria task/ticket.
- Se o plano passa de ~1 dia, fatie antes de implementar (ver `.claude/rules/plan-before-implement-rule.md`).
