# Subagente vs skill (isolar vs continuar)

Antes de delegar ou paralelizar (fan-out), decida pelo eixo isolar-vs-continuar, não por hábito. Subagente/fan-out quando o ponto é ISOLAR: output verboso descartável, paralelismo, olhar adversarial (contexto fresco é feature, não bug), restrição de tools ou modelo barato. Thread principal (skill ou execução direta) quando o ponto é CONTINUAR: fases que compartilham contexto (plan, implement, test), julgamento e autoridade do modelo principal, iteração com back-and-forth, humano no loop.

**Por quê:** subagente roda em contexto isolado e retorna só um summary, então perde o raciocínio intermediário e a continuidade; para alimentá-lo você re-sintetiza o contexto que o thread principal já tinha de graça (o "re-briefing tax"). Skill mantém tudo vivo no mesmo contexto. E carregar não é obedecer: nenhum mecanismo de contexto garante cumprimento, só hook que bloqueia. Forçar um subagente por passo não dá rigor (o rigor vem dos gates humanos), só dá a ilusão de rigor e custa contexto e julgamento.

**Como aplicar:**
- Por stage ou tarefa, pergunte: isolar (subagente) ou continuar (thread)? Não delegue por reflexo.
- Pipeline sequencial, com gates humanos, cujas fases compartilham contexto vai no thread principal; faça fork só nos stages adversariais (review, challenge, validate), nos verbosos e nos tool-restrito.
- Sintoma de subagente mal-usado: você precisa re-explicar ao subagente algo que o thread principal já sabe. Isso é sinal de que devia rodar no thread.
- Skills mudaram o eixo: um subagent GENÉRICO que descobre skills sob demanda cobre o que antes exigia N agents especializados. Prefira isso a proliferar custom agents (casa com o footprint mínimo de agent do kit).
- Subcaso do primitivo Workflow (fan-out determinístico em JS) vs skill: `.claude/references/workflow-escalation-reference.md`. Esta rule é o princípio guarda-chuva; aquela reference é o caso específico de quando o fan-out vira Workflow.
- Detalhe, mecânica documentada e exemplos: o Eixo 2 do `harness-primitive-auditor` em `.claude/skills/harness-primitive-auditor/references/decision-criteria.md`.
