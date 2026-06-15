# Critérios de decisão — primitivos do harness

Detalhe sob demanda do `harness-primitive-auditor`. A skill carrega o método e as tabelas compactas; isto carrega a mecânica documentada, os exemplos e os escopos. Fonte: docs do Claude Code (sub-agents, skills, rules, hooks) confirmadas; o que for inferência está marcado.

## §escopos — o menu de primitivos

| Primitivo | É | Gatilho |
|---|---|---|
| **rule** | instrução sempre-ligada ou path-scoped (`.claude/rules/`) | path (lazy) ou session start |
| **skill** | procedimento sob demanda (`SKILL.md` + `description`) | o modelo decide (semântico) |
| **subagent** | contexto próprio, system prompt e tools próprios (`.claude/agents/`) | invocado (delega e isola) |
| **hook** | comando shell determinístico por evento | evento do ciclo (SessionStart, UserPromptSubmit, PreToolUse, PostToolUse, Stop) |
| **command** | template de prompt parametrizado (`/x`) | você dispara explícito |
| **mcp / settings** | integração externa / config de máquina | — |

Princípio: cada ensinamento vai para o primitivo certo, não tudo empacotado como skill/agent. Conselho recorrente que não muda = rule/reference, não skill.

## Eixo 1 — disparo vs cumprimento (mecânica)

Dois eixos que as pessoas fundem num só:

**Disparo (o contexto entra na janela?)** — tem graus, system-driven vs model-driven:
- `.claude/rules/` é **nativo**. Rule SEM `paths:` carrega no session start (como CLAUDE.md). Rule COM `paths:` carrega **lazy: quando o Claude usa Read num arquivo que casa o glob** — não a cada turn, não em outra tool. Se nenhum arquivo do path for lido, a rule nunca entra.
- Skill: o harness injeta a LISTA (name+description); o **modelo** decide invocar por relevância semântica. Não há auto-invoke por path/tipo. `/skill` manual é determinístico.
- Hook: dispara num ponto fixo do ciclo, independente do modelo.

Ranking de disparo (mais → menos determinístico): CLAUDE.md / unconditional rule > path-scoped rule (lazy) > skill discovery.

**Cumprimento (o modelo obedece depois de carregado?)** — best-effort em TODO mecanismo de contexto. A doc é explícita: conteúdo de CLAUDE.md/rule é entregue como mensagem, "sem garantia de cumprimento estrito". O **único** enforcement determinístico é hook que bloqueia/rejeita:
- `PreToolUse` com `permissionDecision: deny` (ou exit 2) bloqueia a tool call.
- `UserPromptSubmit` com `decision: block` rejeita o prompt.
- Hook pode também INJETAR contexto (`additionalContext`, ~10k chars) num ponto determinístico — mas o modelo ainda lê como contexto, não como config forçada.

Tabela-resumo:

| Mecanismo | Carrega determinístico? | Modelo obedece determinístico? |
|---|---|---|
| CLAUDE.md / unconditional rule | sim (session start) | não |
| path-scoped rule | sim (no Read que casa) | não |
| skill description | não (model-driven) | não |
| hook + additionalContext | sim (no evento) | não |
| hook + deny/block | sim | **sim** (ação bloqueada) |

Incerto: se o disparo de path-scoped conta um Grep/Glob no arquivo ou só Read direto (docs dizem "reads files matching the pattern").

## Eixo 2 — isolar vs continuar (subagent vs skill, mecânica)

- **Subagent** roda em **janela de contexto própria e isolada**. NÃO vê a conversa principal, nem os arquivos já lidos, nem as skills já invocadas. Carrega: system prompt, task message, CLAUDE.md/memória, git status, skills pré-carregadas. Retorna um **summary**; o raciocínio interno fica na janela dele.
- **Skill** carrega no **mesmo contexto** e persiste pela sessão; o modelo principal vê tudo e julga cada turn (custa tokens recorrentes).
- **`context: fork`** (frontmatter de skill): a skill roda isolada num subagente — o conteúdo dela vira o prompt do subagente. É como uma skill escolhe isolar só quando quer.

Doc "quando usar qual": subagent para output verboso descartável, restrição de tools, trabalho self-contained que retorna summary, isolamento de contexto, modelo barato. Skill (thread principal) para workflow reutilizável, julgamento/autoridade do modelo, iteração com back-and-forth, fases que compartilham contexto (plan→implement→test).

**Sintoma de subagente mal-usado:** o orquestrador precisa RE-SINTETIZAR para o subagente o contexto que o thread principal já tinha ("brief the implementer with file paths, existing patterns; do NOT delegate understanding"). Esse re-briefing existe só por causa do isolamento; numa skill, some. Se você escreve isso, o stage devia ser skill.

Não documentado (inferência): para pipeline sequencial + gates humanos, subagentes por stage adicionam latência (fresh start), perda de continuidade e re-briefing, sem o ganho de paralelismo. Favorece thread principal com fork só nos adversariais.

## Critério de hook (quando rule → hook)

Vale hook SÓ quando AMBOS: (a) a convenção é **objetivamente verificável por comando** (não julgamento), e (b) há **histórico de violação observado** (diagnose-first; não instrumente preventivamente).
- Cabe: prefixo de ticket no commit, trailer `Co-Authored-By` proibido, naming de branch, validação por teste/lint.
- Não cabe: "fora de escopo", "helper desnecessário", "respeite o pipeline" — semânticos, exit code não decide. Aqui rule é o teto; hook seria teatro.

Exemplo (F2 real): `no-coauthor` existe porque a atribuição de IA já vazou. É um `grep Co-Authored-By` na mensagem de commit. PreToolUse em `git commit`, exit 2 se achar. Enforcement de graça que estava deixado como lembrete.

## Critério rule path-scoped vs unconditional

- Gatilho por **código** (vale ao mexer NESTE arquivo): path-scoped. Ex.: convenção de teste, de constantes, de módulo. Dispara no Read, momento útil.
- Gatilho por **intenção/início de tarefa** (vale quando você DECIDE fazer algo, antes de abrir código): unconditional, ou hook UserPromptSubmit. Ex.: "ao iniciar uma feature, siga o fluxo de implementação" — o modelo decide a abordagem antes de ler qualquer arquivo; uma path-scoped `**/<módulo>/**` dispara tarde demais (F1).

## Exemplos de veredito (ilustrativos)

| Artefato | Atual | Recomendado | Porquê |
|---|---|---|---|
| rule de pipeline/processo (seguir um fluxo ao iniciar a tarefa) | rule path-scoped `**/<módulo>/**` | unconditional rule | F1: gatilho é intenção (iniciar a tarefa), não Read de código |
| `no-coauthor` | rule | rule + hook PreToolUse(git commit) | F2: verificável + violação já ocorreu |
| pipeline sequencial em N subagentes | subagente por stage | skill composta + fork nos adversariais | F3: sequencial, gated, compartilha contexto |
| convenções de teste/constantes/módulo | rule path-scoped | manter | gatilho é código; path-scoped está certo |
| review / challenge / validate | subagente | manter subagente (ou `fork`) | olhar adversarial: isolar é feature |

## Resumo acionável

- Separe disparo de cumprimento. Contexto nunca garante obediência; só hook que bloqueia.
- Ranking de disparo: unconditional > path-scoped (lazy) > skill (semântico).
- Subagent = isolar (verboso, paralelo, adversarial). Skill = continuar (sequencial, julgamento, humano no loop). `fork` isola só onde precisa.
- 3 flags: F1 path-scoped com gatilho de intenção → unconditional; F2 convenção verificável + violação → hook; F3 pipeline sequencial em N subagentes → skill composta, fork nos adversariais.
- A disciplina de um pipeline vem dos gates humanos, não de forçar subagente.
