# Reference: memória vs rule vs contexto

Onde guardar um conhecimento. Carregue ao decidir persistir algo.

## As três opções

- **Contexto de sessão:** vale só nesta janela e some ao fechar. Para o que é específico da tarefa atual.
- **Rule (CLAUDE.md/AGENTS.md):** sempre-ligado no projeto. Para padrão ou comportamento permanente DESTE projeto.
- **Memória persistente:** fato guardado externamente e re-injetado no contexto pelo modelo/ferramenta (não é re-treino). Para preferências e fatos sobre você/seu jeito, transversais a projetos.

## Como decidir

- Comportamento permanente deste projeto? → rule.
- Fato sobre você ou preferência transversal a projetos? → memória.
- Vale só para esta tarefa? → contexto de sessão.

## Decreto: aprendizado durável do projeto vira artefato, nunca memória

Todo aprendizado durável de um projeto (decisão, convenção, feedback de processo) é consolidado como **artefato do próprio projeto** (rule/reference/skill...) via `artifact-author` — **não** num arquivo de memória pessoal. Memória pessoal fica reservada a fato transversal sobre o usuário, fora do escopo do projeto.

**Por quê:** o conhecimento do projeto tem que ser peça revisável, versionada e compartilhável; memória pessoal fica fora do repo, invisível ao time e ao próprio projeto, e fragmenta a fonte de verdade.

Tentou salvar memória sobre o projeto? Pare, classifique o conteúdo (rule/reference/skill) e crie/funda via `artifact-author`.

## Resumo acionável

- Projeto durável → artefato (rule/ref/skill via `artifact-author`), nunca memória pessoal.
- Você/transversal → memória; tarefa atual → contexto.
- Memória é fato re-injetado, não re-treino.
