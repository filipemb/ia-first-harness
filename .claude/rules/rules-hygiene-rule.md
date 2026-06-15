# Higiene de rules e arquivos de instrução

Antes de escrever ou editar qualquer rule, AGENTS.md ou arquivo de instrução: diagnostique onde a IA realmente se perde no código/tarefa, e só então documente. Mantenha o arquivo curto e específico. Acima de 100 linhas já começa errado; acima de 500 está totalmente errado: extraia o excesso para um doc carregado sob demanda (ver `.claude/rules/progressive-disclosure-rule.md`).

Conteúdo de uma boa rule: contexto do projeto, arquitetura, convenções claras, exemplos mínimos que só este projeto tem. Anti-conteúdo: teoria, documentação gigante copiada, termo vago (ver `.claude/rules/no-vague-terms-rule.md`), e contagem/inventário mutável hardcoded (totais de rules/skills, métricas que mudam a cada artefato) — prefira qualitativo + ponteiro ao detalhe (ex: um doc de catálogo à parte); número fixo vira manutenção e desatualiza.

**Por quê:** o modelo é um sênior ótimo que acabou de entrar e não conhece o codebase. Documentação às cegas e arquivos enormes poluem o contexto, custam mais, são mais lentos e aumentam a alucinação. O ganho vem de instrumentar exatamente o ponto onde ele erra, não de descrever tudo.

**Como aplicar:**
- Rode a IA na tarefa real primeiro; observe onde ela faz do jeito genérico em vez do jeito do projeto. Esse delta é o que vira rule.
- Um princípio por arquivo. Se passar de 100 linhas, fatie.
- Prefira exemplo concreto a explicação teórica.
- Instrumentar o harness é processo sem fim: ajuste a rule quando observar um novo ponto de erro, não de uma vez só.
