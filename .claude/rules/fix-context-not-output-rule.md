# Corrija o contexto, não a saída

Quando a IA erra, corrija a causa no contexto (faltou arquivo, schema, restrição, ou a janela está poluída) em vez de remendar o output repetidas vezes. Código errado costuma ser falta de contexto, não falta de trabalho.

**Por quê:** remendar a saída trata o sintoma e repete o erro na próxima rodada. Corrigir o contexto na origem resolve a classe do problema. Misturar planejar+implementar ou tarefas não relacionadas na mesma janela é causa comum.

**Como aplicar:**
- Errou? Pergunte o que faltou no contexto antes de pedir de novo.
- Janela misturando assuntos: abra uma nova e isole (ver `.claude/rules/context-budget-rule.md`).
- Vire a correção recorrente em rule/exemplo (ver `.claude/rules/rules-hygiene-rule.md`), não em remendo manual.
