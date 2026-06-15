# Reference: como AGENTS.md e Skills carregam (sob o capô)

Mecânica de carregamento que sustenta as convenções do kit (AGENTS.md canônico, description como gatilho, companion sob demanda). Carregue ao decidir COMO estruturar AGENTS.md/skills ou ao explicar por que as convenções existem. Base: dissecação do OpenCode (open source) + paper ETH Zurich.

## AGENTS.md: descoberta, precedência, injeção

- **Descoberta em duas frentes:** global do usuário (`~/.config/<tool>/AGENTS.md`, e `~/.claude/CLAUDE.md` por compat) + projeto (sobe a árvore de diretórios via `findUp`, coletando todo AGENTS.md até a raiz do worktree).
- **Precedência:** `AGENTS.md` > `CLAUDE.md` > `CONTEXT.md`; em conflito, o **mais próximo (específico) vence**. O prompt do usuário no chat sobrepõe os arquivos.
- **Injeção:** lido e colado no **system prompt**, prefixado `Instructions from: <path>`. Sempre-ligado: paga token em TODA mensagem. Por isso "curto" não é estética, é custo.
- **Lazy-load aninhado:** quando o agente lê um arquivo num subdir, o AGENTS.md daquele subdir é injetado **sob demanda** (com dedup). O mecanismo é são (não polui o contexto); o custo real é manutenção/desatualização.

## Skills: progressive disclosure em 3 camadas

A skill é exposta como uma tool. As 3 camadas (nomes oficiais da spec: **Discovery / Activation / Execution**):
- **L1 (índice/gatilho):** `name`+`description` de cada skill entram na **description da própria tool** — custa só os metadados (~100-1000 tokens por skill/MCP instalada). Com muitas, isso soma e é gasto à toa: habilite só o que vai usar (heurística: ~20 skills como teto prático; onde os tools são deferred/ToolSearch o custo upfront some e o teto afrouxa). A `description` é o que o modelo lê pra decidir carregar. Por isso ela tem que ser cirúrgica.
- **L2 (corpo):** ao chamar `skill({name})`, retorna o corpo do SKILL.md. Por isso o corpo é enxuto.
- **L3 (arquivos):** companion files (reference, examples) são **listados, não carregados**; o modelo lê sob demanda. Scripts são executados, não carregados.

## Descoberta de skills + cross-tool

- Diretórios: `.claude/skills`, `.agents/skills` (+ config/remoto); **projeto sobrescreve global**. Skill de Claude Code funciona cross-tool (OpenCode, etc).
- Registries remotos (`index.json`) → marketplaces e compartilhamento entre times.

## Limites de skill: kit (oficial) vs spec (menos restritivo)

Minimal-first: vale o limite do **kit** (mais estrito). O da spec (agentskills.io) é o **teto absoluto**, não o alvo — **o mais restrito ganha**.

- **Corpo SKILL.md:** kit ≤70 linhas (alvo; o hook avisa >100). Spec: <500 linhas / <5000 tokens (menos restritivo).
- **`description`:** kit ≤512 chars (só o-quê + quando + keywords). Spec: ≤1024 (menos restritivo).
- **`compatibility`:** kit ≤256 chars (use raramente). Spec: ≤500 (menos restritivo).
- **`name`** (formato da spec, o kit não afrouxa): ≤64, minúsculas/dígitos/hífen, sem hífen no início/fim/duplo, **bate com o nome da pasta**.
- Opcionais: `license`, `metadata` (k-v), `allowed-tools` (experimental).
- **Bloco crescendo além do limite do kit?** Mova o detalhe pra uma **reference (companion file)** — corpo enxuto + arquivo sob demanda (refs um nível, sem cadeia aninhada).
- Validar por comando: `skills-ref validate ./my-skill` (frontmatter + naming).
- **Explosão de tools** (vários MCPs/skills) → o host pode ter um **tool-search intermediário** (full-text/regex sobre as tools) que carrega só as relevantes em vez de registrar todas no contexto (é o ToolSearch/deferred-tools do Claude Code).

## Evidência: menos é mais (ETH Zurich, AGENT BENCH, fev/2026)

- Context file **gerado por LLM piora** (-3% sucesso, +20% custo); **escrito por humano** ajuda marginal (+4%, +20% custo). Útil sobretudo em repo com **pouca doc**.
- Causa: mais exploração + 14-22% mais tokens de raciocínio; arquivo gerado é redundante com a doc existente.
- Recomendação dos autores: **omitir context file gerado por LLM; incluir só o mínimo** (ex: tooling específico). Valida o diagnose-first e o "não peça pra IA gerar" (ver `.claude/rules/rules-hygiene-rule.md`, `.claude/skills/agents-md-author/`).

## Resumo acionável

- AGENTS.md curto porque paga token em toda msg; o mais próximo vence; subdir é lazy-load (são, mas desatualiza).
- Skill: description = gatilho (L1, cirúrgica), corpo enxuto (L2), companion listado-não-carregado (L3).
- Escreva à mão, mínimo: gerado por LLM piora (ETH Zurich, arXiv 2602.11988).
- Base: código do OpenCode (`instruction.ts`/`prompt.ts`/`skill.ts`/`tool/skill.ts`).
