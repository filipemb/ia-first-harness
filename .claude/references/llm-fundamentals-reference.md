# Reference: fundamentos de LLM

O mínimo de como uma LLM funciona, o suficiente para justificar as decisões práticas. Carregue ao explicar limitações ou estimar custo.

## Máquina de predição de token

A LLM prevê a próxima palavra/token num loop: recebe input, calcula o token mais provável, anexa, recalcula. Tudo que você faz é dar bom input para ela calcular bom output.

## Tokens e custo

A frase é quebrada em tokens (IDs com peso). Custo é calculado por token. Estime antes de enviar quando o input é grande (um tokenizer visual ajuda a inspecionar). Menos tokens = mais barato e mais rápido.

## Transformer e atenção

Tokens entram iguais; o modelo calcula posição e relação entre eles via mecanismo de atenção; os mais conectados ganham destaque implícito. Em contexto grande, partes irrelevantes se diluem ou se perdem (context-rot). Daí trabalhar em contexto isolado e enxuto.

## Janela de contexto

Tudo que entra na janela é contexto: prompt, tools, MCPs, skills, docs, arquivos. Todos seguem a mesma regra do loop de atenção.

## Limitações (modelo é não determinístico)

- Alucina conforme o tamanho da janela e as decisões que toma.
- Conhecimento desatualizado (treino com defasagem) → precisa de contexto atual.
- Sensível ao prompt: fraseado muda muito a saída (efeito real de comportamento), mas sem receita sintática universal — ver `.claude/references/prompt-phrasing-sensitivity-reference.md`.
- Sofre com excesso de contexto (esquece, precisa reforçar).

## Resumo acionável

- LLM = predição de próximo token em loop; bom input → bom output.
- Custo por token; contexto menor é mais barato/rápido/menos alucinado.
- Atenção dilui relevância em contexto grande → isole e enxugue.
- Modelo é não determinístico, desatualizado e sensível ao prompt.
