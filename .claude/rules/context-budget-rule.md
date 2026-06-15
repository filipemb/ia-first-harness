# Orçamento de contexto

Mantenha a janela de contexto enxuta e isolada por tarefa. Alvo prático: até ~200k tokens; evite janelas de 1M+. Uma janela para uma coisa específica; não misture tarefas não relacionadas nem planejar com implementar.

**Por quê:** o mecanismo de atenção dilui relevância quando o contexto cresce (context-rot, agulha no palheiro). Janela menor é mais barata, mais rápida e aluciina menos. Janela de 1M aumenta muito a chance de alucinar.

**Como aplicar:**
- Uma task = uma janela dedicada. Abriu assunto novo, abra janela nova.
- Coloque o sinal mais relevante onde a atenção não se dilui (início/fim), não soterrado no meio.
- Carregue só o necessário (ver `.claude/rules/progressive-disclosure-rule.md`); tire da janela o que não usa.
- Janela grande só para caso pontual (ex: passar um PDF grande que precisa inteiro).
- Veja o uso real com `/context` (nativo). Os 200k são recomendação, não limite duro: a auto-compactação só dispara perto do teto da janela do modelo (ex: ~1M), e não há hook que avise no limiar soft.
