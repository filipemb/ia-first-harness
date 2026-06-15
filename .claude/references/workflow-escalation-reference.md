# Reference: quando um fluxo escala de skill para Workflow

Carregue ao decidir se um fluxo do harness roda como skill (main-thread) ou como Workflow (orquestração fan-out).

## A regra in-loop

Decisão fica no humano (in-loop): o plano, o veredito, o merge. Execução mecânica de trabalho JÁ APROVADO, ou varredura READ-ONLY, pode ir para Workflow/fan-out, porque não decide nada.

## Fica skill (main-thread) quando

- 1 passo ou poucos, sem paralelismo.
- você quer ver e aprovar cada passo.
- envolve decisão de produto.

## Vira Workflow quando

- fan-out: N itens independentes (tasks, módulos, dimensões de review).
- paralelismo com isolamento (worktree para mutação de arquivos disjuntos).
- verificação adversarial (vários céticos por achado).
- o trabalho já foi aprovado (plano) ou é read-only.

## Worktree

Use `isolation: 'worktree'` só quando agentes MUTAM arquivos em paralelo (ex: implementar tasks disjuntas). Read-only não precisa.

## Mapa dos fluxos

- `spec-then-tasks` → Workflow `pipeline` + worktree por task (depois do plano aprovado).
- `review` / validar-antes-de-pronto pesado → Workflow: dimensões → verificação adversarial → síntese.
- `legacy-onboarding` (codebase grande) → Workflow `parallel` de leitores read-only → síntese.
- mediação de prompt, plan-before, harness-bootstrapper → ficam skill/main-thread (in-loop).

## Não confundir com agente-orquestrador

Workflow é orquestração DETERMINÍSTICA em JS (o "executor dirigido por JSON" do curso), não um LLM-orquestrador autônomo. Por isso é seguro: não decide produto, só coordena trabalho aprovado ou read-only.

## Resumo acionável

- Decisão no humano; execução aprovada ou read-only no Workflow.
- Fan-out / paralelo / adversarial / worktree → Workflow. Um passo / in-loop → skill.
- Templates em `.claude/workflows/`.
