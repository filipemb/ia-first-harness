# Plano antes de implementar

Para tarefa não-trivial, gere um plano revisável (arquivos a alterar, abordagem) e pause para ajuste antes de implementar. Use o plan mode nativo do Claude Code. O plano é o checkpoint humano.

**Por quê:** revisar o plano é barato; revisar o código errado é caro. O plano deixa corrigir o rumo antes de qualquer linha escrita e mantém o humano no loop.

**Como aplicar:**
- Entre em plan mode; produza o plano; espere aprovação; só então implemente.
- Separe a janela de planejar da de implementar (ver `.claude/rules/context-budget-rule.md`).
- Planejar e implementar em fases distintas evita misturar contexto.
- Anti-drift: se a mudança altera algo documentado num artefato (rule, skill, AGENTS.md, doc linkado), inclua no plano o passo de atualizar esse artefato — senão ele desatualiza em silêncio.
