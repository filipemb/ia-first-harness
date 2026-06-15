# Intermediar prompts pelo prompt-builder

Neste workspace, use o método do `prompt-builder` (`.claude/skills/prompt-builder/SKILL.md`) como filtro nos dois limites de instrução.

**1. Pedidos do usuário (só os não-triviais).** Antes de agir num pedido vago, multi-parte, ambíguo ou que abre uma nova tarefa, passe-o pelo método: anatomia (persona/tarefa/contexto/restrições/saída), higiene de termos vagos, critério de aceite. Se o refino preenche lacunas ou desfaz ambiguidade, exponha um restatement compacto (2-4 linhas: o que entendi + o que vou fazer) antes de executar e siga, salvo correção. Se o pedido já está claro depois do refino, só execute, sem cerimônia.

**Pular (trivial):** confirmações (sim/segue/ok), diretivas curtas que continuam o trabalho atual, e pedidos já precisos. Não rode o builder à toa.

**2. Encadeamento de subagente.** Quando pegar a saída de um subagente e montar a próxima instrução (pra outro subagente ou pro próximo passo), construa essa instrução pelo método do prompt-builder: isole o resultado como dado, defina a tarefa seguinte com persona/restrições/saída, em vez de repassar o texto cru.

**Por quê:** a qualidade do output é função da qualidade do input. Estruturar o pedido na entrada e a instrução no encadeamento reduz retrabalho e alucinação, e mantém consistência. O custo só se justifica quando há ambiguidade ou risco; por isso o escopo é não-trivial.

Reforço: o hook `prompt-mediation-reminder` (UserPromptSubmit) re-superficializa esta rule a cada prompt, porque rule sempre-ligada sozinha é abafada na sessão longa. O hook lembra; quem aplica e mostra o restatement é o modelo.

**Como aplicar:**
- Não despeje um prompt XML completo a cada turno; o restatement compacto basta como evidência da intermediação.
- Exemplo de restatement compacto: "Entendi: auditar o Tier 1 e aplicar só melhorias baratas antes do Tier 2, sem gold-plating. Vou checar os artefatos contra hygiene/no-vague/progressive-disclosure e aplicar o que se pagar."
- Quando faltar contexto crítico não-inferível, use `prompt-elicitor` em vez de chutar.
- Refino de qualidade do *resultado* de um subagente (não do próximo prompt) é papel de validador/reviewer, não desta rule.
