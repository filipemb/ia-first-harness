# Progressive disclosure e carga sob demanda

Estruture todo contexto do projeto como um índice curto que aponta para docs de detalhe, carregados só quando o assunto surge. O arquivo sempre-ligado (CLAUDE.md, rule) descreve a estrutura e diz "detalhe completo em X"; o modelo puxa X quando toca naquele assunto. Nunca inicie a janela já carregando arquivos grandes que não serão usados naquela tarefa.

Segmente os guidelines por tipo e salve no repositório: arquitetura, boas práticas de código, README com o básico, convenções de IDE/Claude. Referencie em vez de injetar: descreva o arquivo e deixe a LLM decidir ler, em vez de forçar com `@`.

**Por quê:** tudo que entra na janela é contexto e custa atenção. Quanto menos carregado por tarefa, menor o risco de estourar/compactar o contexto e maior a chance de a IA seguir um bom fluxo com a informação certa. Carregar tudo sempre é caro, lento e alucina mais.

**Como aplicar:**
- Índice curto sempre-ligado; detalhe em arquivos separados (Architecture, Integration, Refactory Guidelines, etc.).
- No prompt/rule, aponte o caminho do detalhe e descreva quando lê-lo, em vez de colar o conteúdo.
- Em skill: corpo enxuto com o método; profundidade em references/companion files carregados sob demanda. (Mecânica sob o capô — L1 description/gatilho, L2 corpo, L3 arquivos listados-não-carregados — em `.claude/references/agent-context-loading-reference.md`.)
- Convenção de link (Claude Code CLI): `@caminho` no arquivo de entrada (AGENTS.md é o canônico; CLAUDE.md só faz `@AGENTS.md`) para o que é sempre-ligado; caminho relativo simples (`.claude/...`) para ponteiro carregado sob demanda; nunca `[[wikilink]]` no harness (isso é só do sistema de memória). Não use `@` dentro de arquivo já importado, evita carga dupla.
- Sinal de erro: a janela já começa em 30% só de arquivos de abertura. Fatie.
