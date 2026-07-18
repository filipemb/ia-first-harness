# Harness IA First

Harness de Claude Code com boas práticas de prompt e context engineering, codificadas como artefatos (rules, references, skills, agent, hooks, workflows). Derivado do curso **IA First** da Tech Leads Club. Auto-hospedado: o kit escreve e valida as próprias peças. Visão geral, princípios, workflows de ligação e licença no `README.md`.

Fonte da verdade: este `AGENTS.md` (padrão de indústria). O `CLAUDE.md` é só `@AGENTS.md` — **edite só o `AGENTS.md`**.

## Rules sempre-ligadas

@.claude/rules/rules-hygiene-rule.md
@.claude/rules/progressive-disclosure-rule.md
@.claude/rules/no-vague-terms-rule.md
@.claude/rules/prompt-builder-mediation-rule.md
@.claude/rules/validate-by-command-rule.md
@.claude/rules/context-budget-rule.md
@.claude/rules/dev-focus-rule.md
@.claude/rules/fix-context-not-output-rule.md
@.claude/rules/plan-before-implement-rule.md
@.claude/rules/pr-sizing-rule.md

## Reference sempre-ligada (exceção: guardrail força-carregado)

Aprendizado durável vira artefato, não memória pessoal. Por ser guardrail, esta reference é carregada sempre (não sob demanda):

@.claude/references/memory-vs-context-reference.md

## Rules situacionais (sob demanda, não @import para não pesar a janela)

- `.claude/rules/constraints-rule.md` — fixar lib/versão/estilo ao escrever prompt/spec.
- `.claude/rules/fresh-content-rule.md` — injetar doc atual em tarefa sensível a versão.
- `.claude/rules/context-handoff-rule.md` — handoff por arquivo ao trocar de janela.
- `.claude/rules/model-strategy-rule.md` — modelo forte planeja, barato implementa; tier por papel de subagente; escalar não corrige lacuna de spec (`needs-spec` vs `needs-stronger-model`).
- `.claude/rules/subagent-vs-skill-rule.md` — isolar (subagente/fan-out) vs continuar (skill/thread) ao delegar ou paralelizar.

## Skills

- `prompt-builder` — monta/reescreve um prompt de forma autônoma (`.claude/skills/prompt-builder/`). Por `prompt-builder-mediation-rule`, intermedeia pedidos não-triviais e o encadeamento de saídas de subagente.
- `prompt-elicitor` — entrevista para montar o prompt quando falta contexto (`.claude/skills/prompt-elicitor/`).
- `rules-linter` — audita e conserta rule/CLAUDE.md/AGENTS.md; converte CLAUDE.md em AGENTS.md (`.claude/skills/rules-linter/`).
- `ai-review-gate` — gate de review contra guideline, veredito bloqueante no thread principal (`.claude/skills/ai-review-gate/`).
- `agents-md-author` — gera AGENTS.md/CLAUDE.md a partir do código, diagnóstico antes (`.claude/skills/agents-md-author/`).
- `context-pack-builder` — monta o pacote de contexto completo de um pedido (`.claude/skills/context-pack-builder/`).
- `spec-then-tasks-pipeline` — ideia → spec → tasks modularizadas dimensionadas a PR (`.claude/skills/spec-then-tasks-pipeline/`).
- `legacy-codebase-onboarding` — entender legado antes de mexer; base para rules e refatoração faseada (`.claude/skills/legacy-codebase-onboarding/`).
- `harness-bootstrapper` — prepara/refaz o harness de um projeto, encadeando o kit (`.claude/skills/harness-bootstrapper/`).
- `artifact-author` — cria um novo artefato do próprio harness (rule/ref/skill/agent/hook/workflow) seguindo as convenções e validando (`.claude/skills/artifact-author/`).
- `harness-primitive-auditor` — audita um harness existente e recomenda o primitivo certo por artefato, pelos eixos disparo-vs-cumprimento e isolar-vs-continuar (`.claude/skills/harness-primitive-auditor/`).
- `skill-architect` — lente de design de skill (vendorizada, CC-BY-4.0 de Felipe Rodrigues); usada pelo `artifact-author` ao criar/reestruturar skill (`.claude/skills/skill-architect/`).

## References (sob demanda)

- `.claude/references/prompt-format-reference.md` — Markdown vs XML-like, segurança de input, meta prompt.
- `.claude/references/persona-design-reference.md` — persona como amplificador; persona invertida.
- `.claude/references/prompt-phrasing-sensitivity-reference.md` — phrasing muda muito a saída (comportamento), mas sem receita sintática universal; teste variantes.
- `.claude/references/few-shot-reference.md` — zero/one/few-shot e o racional de probabilidade.
- `.claude/references/review-guideline-reference.md` — critérios do ai-review-gate (arquitetura, severidade).
- `.claude/references/rag-vs-mcp-reference.md` — RAG vs MCP, custo de MCP pesado, quando passar direto.
- `.claude/references/mcp-authoring-reference.md` — construir o próprio servidor MCP: 3 primitivas, transporte, build+validar com Inspector.
- `.claude/references/agent-context-loading-reference.md` — como AGENTS.md e Skills carregam sob o capô (precedência/injeção/lazy-load; skills em 3 camadas; evidência ETH "menos é mais").
- `.claude/references/generation-params-reference.md` — temperatura/top-p e a ligação com alucinação.
- `.claude/references/improve-response-strategy-reference.md` — as 3 alavancas: prompt, contexto/RAG, fine-tuning.
- `.claude/references/three-tier-context-reference.md` — os 3 graus de contexto (o quê/como/por quê).
- `.claude/references/llm-fundamentals-reference.md` — token/predição/atenção/custo e limitações.
- `.claude/references/tool-selection-reference.md` — critérios para escolher ferramenta de IA.
- `.claude/references/hooks-reference.md` — templates de hooks (Windows), onde ativar.
- `.claude/references/workflow-escalation-reference.md` — quando um fluxo vira Workflow (fan-out) vs skill.

## Workflows (orquestração fan-out, executor determinístico)

Templates em `.claude/workflows/`, rodados pela ferramenta Workflow. Regra in-loop: decisão no humano; execução aprovada ou read-only no Workflow.

- `spec-to-tasks` — implementa tasks JÁ aprovadas em paralelo, uma por worktree, e valida cada.
- `review` — revisa por dimensões → verificação adversarial → veredito.
- `legacy-onboarding` — leitores read-only mapeiam módulos em paralelo → síntese.

## Agents

- `subagent-isolation-agent` — isola tarefa que poluiria o contexto (MCP pesado, log grande, pesquisa read-only) e devolve só o destilado (`.claude/agents/`).

## Hooks

- `prompt-mediation-reminder` (UserPromptSubmit) ativo: a cada prompt, lembra de 3 disciplinas que sozinhas abafam — mediação de prompt (`prompt-builder-mediation-rule`), planejar antes (`plan-before-implement-rule`) e validar antes de "pronto" (`validate-by-command-rule`). Hook lembra, modelo age.
- `harness-lint` (PostToolUse) ativo: a cada edição, avisa se um rule/skill passa de 100 linhas ou se há link relativo quebrado.
- `precompact-handoff` (PreCompact) + `reinject-handoff` (SessionStart compact) ativos: handover via documento na auto-compactação (perto do teto da janela, não em 200k). Uso de contexto soft: use `/context` (não é hookável).
- Scripts em `.claude/hooks/`; `validate.ps1` e `session-start.ps1` são drop-in para projetos reais (ver `hooks-reference`).
