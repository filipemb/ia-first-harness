# Reference: Autoria de servidor MCP

Como CONSTRUIR e expor o seu próprio servidor MCP (seu serviço/tooling para um host como Claude Code). Carregue ao escrever um servidor MCP. Para DECIDIR entre RAG e MCP ou consumir um já pronto, veja `.claude/references/rag-vs-mcp-reference.md` (vocabulário Host/Client/Server, transportes, MCP Inspector, custo de MCP pesado).

## Escolher a primitiva certa

O servidor expõe 3 primitivas. Escolha por intenção:

- **tool** — ação/função que o modelo executa (cálculo, chamada de API que retorna dado pro contexto). Use quando a LLM precisa AGIR.
- **resource** — arquivo/dado estático que você expõe pro contexto. Use quando a LLM só precisa LER.
- **prompt** — template de ação reutilizável (ex: "gerar relatório de X", "refatorar"). Use pra padronizar um pedido recorrente.

A `description` da tool é o que faz a LLM decidir QUANDO chamá-la — escreva-a com cuidado (detalhe em `.claude/references/rag-vs-mcp-reference.md`).

## Escolher o transporte do seu servidor

- **STDIO** — servidor roda local, como processo na máquina do host. Default pra tooling pessoal/local.
- **HTTP/SSE** — servidor remoto, fora do ambiente do host. Use quando vários hosts/usuários consomem, ou o serviço já roda como serviço.

## Fluxo de construção

1. Scaffold com FastMCP (Python): defina tools/resources/prompts como funções decoradas.
2. Rode o servidor.
3. **Valide isolado com o MCP Inspector ANTES de plugar no host** (comando e detalhe em `.claude/references/rag-vs-mcp-reference.md`; princípio em `.claude/rules/validate-by-command-rule.md`). Liste as primitivas e dispare uma chamada pra ver o retorno cru que iria pro contexto.
4. Só então registre no host (Claude Code/Desktop). In-loop: o host pede confirmação antes de executar a tool — não habilite auto-exec à toa.

Servidor pesado (registro grande de APIs consome contexto): não deixe na thread principal, isole num agente dedicado (`.claude/agents/subagent-isolation-agent.md`).

## Resumo acionável

- 3 primitivas por intenção: tool = agir, resource = ler, prompt = template recorrente.
- Transporte: STDIO local, HTTP/SSE remoto.
- Build: FastMCP → rodar → validar com Inspector isolado → registrar no host.
- Descrição boa = acionamento certo; servidor pesado vai pro agent, não pra thread principal.
