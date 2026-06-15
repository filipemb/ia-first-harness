# Template: anatomia de um AGENTS.md/CLAUDE.md

Esqueleto ponto-a-ponto pra produzir o arquivo de instrução do projeto. Preencha só o NÃO-óbvio; corte seção que não se aplica. Curto (o agente navega a estrutura sozinho). Validado contra exemplo real (tech-leads-club/fakeflix).

## Antes de escrever: análise profunda do projeto

Não gere o arquivo no chute. Primeiro entenda o projeto pra mapear cada seção ao que ele REALMENTE tem (stack, como sobe, onde a IA alucina). Use `.claude/skills/legacy-codebase-onboarding/SKILL.md` (entender antes de documentar) + o diagnose-first do método. Só o delta "IA faz genérico vs jeito do projeto" vira conteúdo.

## Baseline mínimo (ponto de partida)

O AGENTS.md mais enxuto válido cobre 4 seções (modelo do blog tech-leads.club): só comandos e regras executáveis, nada de filosofia.
```
# AGENTS.md
## Build & Test   → Build / Test all / Test single / Lint (comandos exatos)
## Code Style     → regras curtas e específicas ("use ruff", não "formate bem")
## Architecture   → onde fica o quê; o que evitar (ex: deps circulares)
## Testing        → ex: evite mocks; teste a implementação real
```
Comece por aqui em projeto simples ou com pouca doc. Suba pra anatomia completa abaixo quando houver setup não-óbvio, arquitetura custom e docs específicos.

## Esqueleto (seções)

A spec do AGENTS.md NÃO exige campos — é só Markdown, qualquer heading vale. A anatomia abaixo é GUIA, não schema obrigatório: use só as seções que se aplicam, corte o resto.

### 1. Setup específico (não-óbvio)
Stack/infra que o agente não adivinha: como subir (comandos exatos), portas, serviços (DB/cache), env auto-carregado, e GOTCHAS reais.
> Ex (fakeflix): "Start monolith: `npx nx start monolith` (porta 3000)"; "Known issue: webpack bundle quebra metadata do TypeORM"; "CI usa Node 20, `.nvmrc` pede 22".

### 2. Architecture Principles (alto nível)
Estrutura em alto nível, SEM detalhar a árvore de arquivos. Convenção de organização. Aponta pra skill/doc de teoria, não embute.
> Ex (fakeflix): "Apps = bootstrap; Packages = lógica; Modules = domínio"; "flat-by-aggregate: `package/<module>/<aggregate>/`"; teoria → skill `modular-architecture`.

#### Árvore de decisão "o que ler" (progressive loading)
CRITICAL: só carregar doc relevante à tarefa. Mapa condição→doc (+ tabela opcional Quick Reference by Task Type):
> Ex (fakeflix):
> - controller/service/repository → `docs/coding-patterns.md`
> - API externa/third-party/observability → `docs/integration-patterns.md`
> - criar/avaliar módulo, arquitetura → skill `modular-architecture`

### 3. General Rules (pequenas, diretas, sempre)
> Ex (fakeflix):
> - Fresh docs: "Always use Context7 (MCP) for code generation, setup, library/API docs."
> - Implementation plans: "sempre build + lint + e2e — `nx build/lint:check`, `yarn test:e2e`."
> - Implementation & testing: "always e2e cobrindo happy paths + edge cases."
> - Guardrail anti-alucinação: "Never create migrations manually — use `nx db:generate`."

### 4. Integrations Config (se houver)
IDs/URLs de integração (ex: Confluence Cloud ID). SEGREDO não aqui — credencial via MCP(OAuth)/env, ver `.claude/references/rag-vs-mcp-reference.md` (CLI vs MCP vs Skill + segurança).

### 5. Docs específicos (sob demanda, referenciados não embutidos)
Só o ESPECÍFICO do projeto, em docs separados que o AGENTS.md aponta.
> Ex (fakeflix): `docs/coding-patterns.md` (lean controller, transaction management, entity naming), `docs/integration-patterns.md` (client encapsulation, circuit breakers).

## Como construir (loop, não de uma vez)
- Diagnose-first incremental: trabalhe, veja onde a IA alucina, adicione "só o suficiente". NÃO peça pra IA gerar o arquivo inteiro (gera lixo; tamanho impacta custo + performance).
- Só o não-óbvio: modelos novos são bons; instrua o específico do projeto.
- Evidência (ETH Zurich, AGENT BENCH): AGENTS.md gerado por LLM PIORA o desempenho (-3%, +20% custo); à mão ajuda marginal. Confirma: escreva à mão, mínimo. Mecânica e fontes em `.claude/references/agent-context-loading-reference.md`.

## AGENTS.md canônico + CLAUDE.md ponteiro (editar só o AGENTS.md)
AGENTS.md é o padrão de indústria (agents.md / Linux Foundation), lido por Codex, Cursor, Copilot, Gemini, etc. Claude Code NÃO lê AGENTS.md nativamente — lê CLAUDE.md. Logo:
- Fonte da verdade = **AGENTS.md**. Edite SÓ ele.
- CLAUDE.md aponta pro AGENTS.md. Método oficial Anthropic:
  - **Import (preferido, multiplataforma):** topo do CLAUDE.md = `@AGENTS.md` (pode anexar instrução Claude-specific abaixo).
  - **Symlink (Unix, sem conteúdo Claude-specific):** `ln -s AGENTS.md CLAUDE.md`.
- **Windows:** symlink exige Admin/Developer Mode — use o import `@AGENTS.md` (recomendação oficial).

## Multi-nível por pasta: com cautela, não como padrão
- AGENTS.md por pasta/módulo: o MECANISMO é são — o agente carrega o AGENTS.md do subdir sob demanda (lazy-load, sem poluir o contexto; ver `.claude/references/agent-context-loading-reference.md`). O problema é MANUTENÇÃO: desatualiza fácil. Use com cautela (ex: divergência de legado), não como padrão.
