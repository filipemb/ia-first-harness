# IA First Harness

Um harness de **Claude Code** que codifica boas práticas de **prompt e context engineering** como artefatos versionados (rules, references, skills, agent, hooks, workflows). Auto-hospedado: o próprio kit é usado para escrever e validar suas peças.

Derivado dos ensinamentos do curso **IA First** da **[Tech Leads Club](https://www.techleads.club)** (TLC). O conteúdo do curso não é redistribuído aqui — este repositório contém artefatos **originais** que aplicam os princípios. Pensado para ser **portável**: os princípios servem para endurecer qualquer harness (Claude Code, Cursor, etc.); a implementação concreta usa convenções do Claude Code.

> Fonte da verdade do projeto: **`AGENTS.md`** (padrão de indústria). O `CLAUDE.md` é só um ponteiro (`@AGENTS.md`), porque o Claude Code não lê `AGENTS.md` nativamente. **Edite só o `AGENTS.md`.**

---

## Princípios (o "porquê" por trás de tudo)

O harness inteiro deriva destes princípios. Cada artefato existe para instrumentar um deles.

- **In-loop:** a decisão é do humano. Nada de orquestrador-LLM autônomo; fan-out só executa o aprovado ou trabalho read-only.
- **Enxuto / minimal-first:** o que entra na janela custa atenção e dinheiro e aumenta alucinação. Rules curtas, skills enxutas, cortar conceito puro. O limite mais restrito ganha.
- **Progressive disclosure:** índice curto sempre-ligado + detalhe carregado sob demanda. Nunca despejar tudo.
- **Anti-duplicação:** se um artefato já cobre, **funda** nele; não crie um irmão que repete o gatilho.
- **Diagnose-first:** documente onde a IA realmente erra, observando-a na tarefa real — não às cegas, não preventivamente.
- **Validate-by-command:** prova objetiva (teste/lint/build/linter), não "ficou bom" nem o julgamento subjetivo da IA.
- **Fix context, not output:** quando a IA erra, corrija a causa no contexto (faltou arquivo/schema/restrição, ou a janela está poluída), não remende a saída.
- **Plan before implement:** tarefa não-trivial gera plano revisável + pausa antes de executar.
- **Aprendizado durável vira artefato:** decisão/convenção/feedback do projeto vira rule/reference/skill, nunca memória pessoal.

### Os dois eixos para escolher o primitivo

Cada artefato é o primitivo que é por dois eixos mecânicos:

1. **Disparo vs cumprimento.** O conhecimento é *consultado quando relevante* (reference), é *comportamento permanente* (rule), é *processo acionável* (skill), ou precisa de *garantia determinística por evento* (hook)? Carregar não é obedecer: só hook cumpre.
2. **Isolar vs continuar.** A tarefa quer **isolar** (output verboso descartável, paralelismo, olhar adversarial, tools restritas → subagent/workflow) ou **continuar** (fases que compartilham contexto, julgamento, humano no loop → skill/thread principal)?

---

## Estrutura de pastas

```
.
├── AGENTS.md              # Fonte da verdade: índice do harness + rules sempre-ligadas (@import)
├── CLAUDE.md              # Ponteiro: @AGENTS.md (Claude Code lê este; edite o AGENTS.md)
├── README.md              # Este arquivo
├── LICENSE                # CC-BY-4.0
└── .claude/
    ├── rules/             # Comportamento permanente (sempre-ligado ou situacional)
    ├── references/        # Conhecimento de decisão/mecânica, carregado sob demanda
    ├── skills/            # Processos acionáveis (cada um numa pasta com SKILL.md)
    ├── agents/            # Subagentes (contexto isolado, retornam destilado)
    ├── hooks/             # Scripts determinísticos por evento (PowerShell, Windows)
    └── workflows/         # Fan-out determinístico (JS), rodados pela ferramenta Workflow
```

Convenção de carga: `@import` no `AGENTS.md` para o sempre-ligado; caminho relativo (`.claude/...`) para ponteiro sob demanda; nunca `[[wikilink]]` (isso é só do sistema de memória).

---

## Rules — comportamento permanente

Por que rule: princípio sempre-válido (cumprimento), não procedimento nem evento. As **sempre-ligadas** são `@import`adas no `AGENTS.md`; as **situacionais** carregam sob demanda para não pesar a janela.

### Sempre-ligadas

| Rule | O que faz | Princípio |
|---|---|---|
| `rules-hygiene-rule` | Diagnose-first; arquivo curto (>100 linhas já erra); sem teoria/termo vago/contagem mutável hardcoded | Enxuto + diagnose-first |
| `progressive-disclosure-rule` | Índice curto + ponteiros; detalhe sob demanda; convenção de link | Progressive disclosure |
| `no-vague-terms-rule` | Recusa diretiva vaga ("otimize") sem alvo + exemplo + direção mensurável | Especificidade |
| `prompt-builder-mediation-rule` | Intermedia pedido não-trivial e encadeamento de subagente pelo método do prompt-builder | Qualidade do input |
| `validate-by-command-rule` | Toda mudança verificável precisa de comando com exit code; nada de "ficou bom" | Validate-by-command |
| `context-budget-rule` | Janela enxuta e isolada por tarefa; atenção dilui com o tamanho (context-rot) | Context budget |
| `dev-focus-rule` | IA amplifica boas práticas, não vibe coding; qualidade não-negociável | Qualidade |
| `fix-context-not-output-rule` | Errou? Corrija a causa no contexto, não remende a saída | Fix context not output |
| `plan-before-implement-rule` | Plano revisável + pausa antes de implementar; anti-drift de artefato no plano | Plan before implement |
| `pr-sizing-rule` | Task = unidade = PR do tamanho de um dia revisável | PR pequeno |

### Situacionais (sob demanda)

| Rule | O que faz | Princípio |
|---|---|---|
| `constraints-rule` | Fixar lib/versão/estilo/proibições ao escrever prompt/spec | Constraints explícitas |
| `fresh-content-rule` | Injetar doc atual em tarefa sensível a versão (treino tem defasagem) | Conteúdo atualizado |
| `context-handoff-rule` | Handoff por arquivo ao trocar de janela, em vez de `/compact` | Continuidade limpa |
| `model-strategy-rule` | Modelo forte planeja, barato implementa | Custo por fase |
| `subagent-vs-skill-rule` | Decidir isolar (subagente/fan-out) vs continuar (skill/thread) antes de delegar | Isolar vs continuar |

---

## References — conhecimento sob demanda

Por que reference: comparativo/mecânica de **decisão estável**, consultado quando o assunto surge — não comportamento sempre-ligado nem processo. Exceção: `memory-vs-context-reference` é **força-carregada** (guardrail).

| Reference | O que cobre |
|---|---|
| `memory-vs-context-reference` | Memória vs rule vs contexto + **decreto: aprendizado durável vira artefato, não memória** (força-carregada) |
| `prompt-format-reference` | Markdown vs XML-like, segurança de input, meta prompt |
| `persona-design-reference` | Persona como amplificador; persona invertida |
| `prompt-phrasing-sensitivity-reference` | Phrasing muda muito a saída (comportamento), mas sem receita sintática universal — teste variantes |
| `few-shot-reference` | Zero/one/few-shot e o racional de probabilidade |
| `review-guideline-reference` | Critérios do ai-review-gate (arquitetura, severidade) |
| `rag-vs-mcp-reference` | RAG vs MCP; CLI vs MCP vs Skill + segurança; vocabulário MCP + Inspector; plugar um MCP existente |
| `mcp-authoring-reference` | Construir o próprio servidor MCP (3 primitivas, transporte, validar com Inspector) |
| `agent-context-loading-reference` | Como AGENTS.md e Skills carregam sob o capô; skills em 3 camadas; limites kit vs spec |
| `generation-params-reference` | Temperatura/top-p e a ligação com alucinação |
| `improve-response-strategy-reference` | As 3 alavancas: prompt, contexto/RAG, fine-tuning |
| `three-tier-context-reference` | Os 3 graus de contexto (o quê / como / por quê) |
| `llm-fundamentals-reference` | Token/predição/atenção/custo e limitações |
| `tool-selection-reference` | Critérios para escolher ferramenta de IA |
| `hooks-reference` | Templates de hooks (Windows), onde ativar |
| `workflow-escalation-reference` | Quando um fluxo vira Workflow (fan-out) vs skill |

---

## Skills — processos acionáveis

Por que skill: procedimento acionável que **continua** no thread principal (compartilha contexto, julgamento, humano no loop). Cada skill é uma pasta com `SKILL.md` (description = gatilho) + companion sob demanda.

| Skill | O que faz |
|---|---|
| `prompt-builder` | Monta/reescreve um prompt de forma autônoma (anatomia persona/tarefa/contexto/restrições/saída) |
| `prompt-elicitor` | Entrevista (uma pergunta por vez) para montar o prompt quando falta contexto |
| `rules-linter` | Audita/conserta rule/AGENTS.md (tamanho, anti-padrões, progressive disclosure, links) |
| `ai-review-gate` | Revisa uma mudança contra guideline e dá veredito bloqueante antes do review humano |
| `agents-md-author` | Gera AGENTS.md/CLAUDE.md a partir do código (companion `template.md` ponto a ponto) |
| `context-pack-builder` | Monta o pacote de contexto completo de um pedido antes de implementar |
| `spec-then-tasks-pipeline` | Ideia → spec → tasks modularizadas dimensionadas a PR |
| `legacy-codebase-onboarding` | Entender legado antes de mexer; base para rules e refatoração faseada |
| `harness-bootstrapper` | Prepara/refaz o harness de um projeto, encadeando o kit |
| `artifact-author` | Cria um novo artefato do harness seguindo as convenções e validando |
| `harness-primitive-auditor` | Recomenda o primitivo certo de cada artefato pelos dois eixos |
| `skill-architect` | Lente de design de skill — **vendorizada, CC-BY-4.0 de Felipe Rodrigues** |

---

## Agent — contexto isolado

Por que agent: footprint mínimo (um único, por design). Subagente só se justifica para trabalho **isolado/read-only/paralelo** que devolve um resultado — onde estar fora do loop não importa porque não há nada a aprovar no meio.

| Agent | O que faz |
|---|---|
| `subagent-isolation-agent` | Isola tarefa que poluiria o contexto (MCP pesado, log grande, pesquisa read-only) e devolve só o destilado |

---

## Hooks — cumprimento determinístico por evento

Por que hook: carregar uma rule não garante cumprimento; só um gancho de ciclo de vida que **bloqueia/avisa por evento** garante. (Scripts PowerShell, Windows.)

| Hook | Evento | O que faz |
|---|---|---|
| `prompt-mediation-reminder` | UserPromptSubmit | Re-superficializa 3 disciplinas (mediação, plan-before, validar-antes-de-pronto) a cada prompt |
| `harness-lint` | PostToolUse (Edit/Write) | A cada edição, avisa se rule/skill passa de 100 linhas ou se há link relativo quebrado |
| `precompact-handoff` | PreCompact | Gera handover por documento perto do teto da janela |
| `reinject-handoff` | SessionStart (compact) | Reinjeta o handover na sessão pós-compactação |
| `validate.ps1`, `session-start.ps1` | — | Drop-in genéricos para projetos reais (ver `hooks-reference`) |

Ativação: os hooks são registrados em `.claude/settings.json` (versionado neste repo; ver `hooks-reference` para os blocos prontos e adaptação a outro OS).

---

## Workflows — fan-out determinístico

Por que workflow: orquestração com executor determinístico (JS), para isolar/paralelizar. Decisão fica no humano; o workflow executa o aprovado ou trabalho read-only.

| Workflow | O que faz |
|---|---|
| `spec-to-tasks` | Implementa tasks JÁ aprovadas em paralelo, uma por worktree, e valida cada |
| `review` | Revisa por dimensões → verificação adversarial → veredito |
| `legacy-onboarding` | Leitores read-only mapeiam módulos em paralelo → síntese |

---

## Como os artefatos se ligam

- **Autoria mediada:** `prompt-builder-mediation-rule` manda passar pedido não-trivial pelo `prompt-builder` (ou `prompt-elicitor` se falta contexto). O hook `prompt-mediation-reminder` re-lembra isso a cada prompt.
- **Criar peça do harness:** `artifact-author` decide o escopo (apoiado no `harness-primitive-auditor`), escreve seguindo `rules-hygiene` + `progressive-disclosure`, e valida com `rules-linter` (estrutura) + `ai-review-gate` (julgamento); se for skill, também o `skill-architect`. O hook `harness-lint` valida tamanho/links no save.
- **Plano → implementação:** `plan-before-implement-rule` exige plano revisável; `context-pack-builder` monta o contexto; `spec-then-tasks-pipeline` quebra em PRs; `validate-by-command-rule` fecha com prova objetiva.
- **Onboarding/legado:** `legacy-codebase-onboarding` entende antes de mexer e vira base para `agents-md-author` gerar o AGENTS.md; `harness-bootstrapper` encadeia o kit inteiro num projeto novo.
- **Quando isolar:** `subagent-vs-skill-rule` decide; `subagent-isolation-agent` executa o isolamento; `workflow-escalation-reference` diz quando o fan-out vira Workflow.

---

## Diagramas — aplicação dos artefatos

Cinco fluxos. Olhe o desenho e veja onde cada artefato entra.

### 1. Carga de contexto (eixo disparo)

```
Claude Code lê  CLAUDE.md ──(@AGENTS.md)──►  AGENTS.md
                                                │
   ┌── SEMPRE-LIGADO (entra no start) ──────────┴───────────────────┐
   │   @import → 10 rules sempre-ligadas                            │
   │   @import → memory-vs-context-reference  (guardrail)           │
   └────────────────────────────────────────────────────────────────┘
                                                │
   SOB DEMANDA (o modelo puxa quando o assunto surge)
     ├─► references        ex: rag-vs-mcp, agent-context-loading, llm-fundamentals
     ├─► rules situacionais ex: constraints, fresh-content, subagent-vs-skill
     └─► skills            (description = gatilho)  ex: prompt-builder, rules-linter

   POR EVENTO (determinístico, independe do modelo) — hooks
     UserPromptSubmit        ─► prompt-mediation-reminder
     PostToolUse (Edit/Write)─► harness-lint
     PreCompact / SessionStart ─► precompact-handoff / reinject-handoff
```

### 2. Ciclo de um pedido (mediação → plano → implementação → validação)

```
pedido do usuário
   │   [hook] prompt-mediation-reminder  (re-lembra a cada prompt)
   ▼
não-trivial?  ──sim──►  prompt-builder ──(falta contexto?)──►  prompt-elicitor
   │  (restatement: o que entendi + o que vou fazer)               │
   ▼ ◄──────────────────────────────────────────────────────────────┘
plan-before-implement   (plano revisável + PAUSA humana)
   │   apoio: context-pack-builder · constraints · fresh-content · model-strategy
   ▼
implementação   (pr-sizing: 1 task = 1 PR · spec-then-tasks-pipeline se grande)
   │   guarda: no-vague-terms · dev-focus
   ▼
validate-by-command (teste/lint/build) ──► ai-review-gate (veredito bloqueante)
   │   errou? → fix-context-not-output (corrige a CAUSA no contexto, não a saída)
   ▼
pronto (só com prova)
```

### 3. Autoria de um artefato do harness

```
"preciso de um artefato novo"
   ▼
artifact-author
   ├─► harness-primitive-auditor   (qual primitivo? eixos disparo / isolar)
   ├─► anti-duplicação             (já existe? FUNDE, não cria)
   └─► escreve  ◄─ rules-hygiene · progressive-disclosure · (anatomia) prompt-builder
   ▼
VALIDA: rules-linter (estrutura) + ai-review-gate (julgamento)
        + skill-architect  (só se for skill substancial)
   │   [hook] harness-lint no save: avisa >100 linhas / link quebrado
   ▼
indexa no AGENTS.md
```

### 4. Isolar vs continuar (delegar / paralelizar)

```
vai delegar ou paralelizar?
   ▼  subagent-vs-skill-rule   (eixo isolar vs continuar)
   │
   ├─ ISOLAR (output verboso, paralelo, adversarial, read-only, tools restritas)
   │    ├─► subagent-isolation-agent   (1 tarefa isolada → devolve só o destilado)
   │    └─► Workflow (fan-out determinístico):
   │          spec-to-tasks · review · legacy-onboarding
   │          (regra in-loop: executa só o aprovado ou read-only)
   │
   └─ CONTINUAR (fases que compartilham contexto, julgamento, humano no loop)
        └─► skill / thread principal
```

### 5. Onboarding — pôr o harness num projeto

```
projeto novo ou legado SEM harness
   ▼
legacy-codebase-onboarding   (entender ANTES de mexer; mapeia débitos, não refatora)
   ▼
agents-md-author   (gera AGENTS.md: diagnose-first + template ponto-a-ponto)
   │   wiring: AGENTS.md canônico  +  CLAUDE.md = @AGENTS.md
   ▼
harness-bootstrapper   (encadeia o kit inteiro no projeto)
```

---

## Portabilidade — mergear noutro harness

Os **princípios** (acima) são tool-agnósticos: servem para Claude Code, Cursor, Codex, etc. O que é específico do Claude Code:

- `@import` no arquivo de entrada (Cursor/outros: adaptar para o mecanismo de carga deles).
- Hooks como scripts **PowerShell/Windows** (portar para o shell/OS do alvo).
- A pasta `.claude/` e os formatos `AGENTS.md`/`SKILL.md` (estes dois são padrão de indústria — funcionam cross-tool).

Para mergear: traga as **rules** (princípios), as **references** (conhecimento de decisão) e as **skills** (`SKILL.md` é portável por design); reescreva os **hooks** no ambiente alvo; e mantenha a atribuição (CC-BY).

---

## Atribuição e licença

- **Licença:** CC-BY-4.0 (ver `LICENSE`). Reuse/adapte com atribuição.
- **Origem:** princípios do curso **IA First / Tech Leads Club** — o conteúdo do curso não é redistribuído.
- **`skill-architect`:** vendorizado de **Felipe Rodrigues** (github.com/felipfr), CC-BY-4.0; atribuição preservada no `SKILL.md`.
