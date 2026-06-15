# Reference: RAG vs MCP

Como dar contexto externo a um agente. Carregue ao decidir entre RAG e MCP ou ao configurar integração de conhecimento.

## RAG (Retrieval Augmented Generation)

Banco de vetores com busca semântica. A LLM manda um contexto curto (ex: "liderança técnica"), o banco retorna o relacionado, mas resumido e otimizado para a LLM continuar, não o corpo inteiro.

- **Use para:** conhecimento interno/documentação, dados estáveis, contexto limitado e direto.
- Cresce com empresas integrando conhecimento interno a agentes.

## MCP (Model Context Protocol)

Protocolo (como uma API) com coisas específicas para LLM. Cada tool/MCP tem título e descrição; o agente passa isso para a LLM, que decide QUANDO chamar com base na descrição. É function calling.

- **Use para:** ação, API, function calling.
- **Custo:** registrar todas as funções do MCP consome contexto (ex: Playwright ~30k tokens só no registro). Habilite só quando precisar, ou isole num agente dedicado.

### Vocabulário (ao tocar/configurar um servidor MCP)

- **Host** = a ferramenta com a LLM (Claude Code, Claude Desktop, IDE). **Client** = a conexão que o host abre por servidor; faz discover das capacidades e gerencia a execução das tools. **Server** = o que expõe a funcionalidade.
- Servidor expõe 3 primitivas: **tools** (funções/ações, podem chamar API), **resources** (arquivos/dados estáticos pro contexto), **prompts** (templates de ação reutilizáveis).
- Transporte: **STDIO** para servidor local, **HTTP/SSE** para servidor remoto.
- In-loop: o host pede confirmação antes de executar a tool (não habilite auto-exec à toa).

### Validar um servidor MCP por comando

Antes de plugar no host, teste o servidor isolado com o Inspector (casa com `.claude/rules/validate-by-command-rule.md`):

```
npx @modelcontextprotocol/inspector <comando-que-sobe-o-servidor>
```

Lista tools/resources/prompts e deixa disparar uma chamada e ver o retorno cru que iria pro contexto da LLM.

## Quando cada um (e quando nenhum)

- Conhecimento estável e textual → RAG.
- Ação/integração externa → MCP, isolado se pesado.
- Arquivo/documento que cabe na janela → passe direto (ex: PDF), sem indexação local. Modelos com janela grande tornaram o MCP/RAG local de indexação de arquivos desnecessário.

### Integração externa: CLI vs MCP vs Skill

Antes de plugar um MCP, veja se algo mais leve resolve (MCP registrado custa contexto):

- **CLI** — só bater numa API/comando, sem auth complexa (ex: `gh` pra ler comentários do PR). Mais leve; sem registro de tool na janela.
- **MCP** — integração externa que precisa de **busca semântica** ou de **auth/refresh seguro**. O MCP tem fluxo OAuth e guarda a credencial fora do repo.
- **Skill** — procedimento/conhecimento seu, sem segredo. **Nunca** ponha credencial dentro de skill ou no repo: a request pode vazar no agente. Segredo → MCP (OAuth) ou variável de ambiente, nunca versionado.

### Plugar um MCP existente (exemplos)

Servidor MCP do projeto vai num `.mcp.json` na raiz:

```json
{ "mcpServers": {
  "context7":   { "command": "npx", "args": ["-y", "@upstash/context7-mcp"] },
  "playwright": { "command": "npx", "args": ["@playwright/mcp@latest"] }
}}
```

- **Context7** — doc atualizada de libs/APIs; é o MCP concreto pro `.claude/rules/fresh-content-rule.md`. Roda sem chave (key opcional sobe o rate limit); segredo via env, nunca no repo.
- **Playwright** — pesado (~30k tokens só pra registrar). Habilite só quando for usar / isole num agente. Onde os tools são **deferred** (carregados via ToolSearch sob demanda), o custo upfront some — ver `.claude/references/agent-context-loading-reference.md`.

## Resumo acionável

- RAG: conhecimento estável, retorno resumido, contexto limitado.
- MCP: ação/API; pesado custa contexto, isole num agente.
- Cabe na janela? Passe direto, sem indexar.
