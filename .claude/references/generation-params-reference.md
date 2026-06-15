# Reference: parâmetros de geração (temperatura, top-p)

Como ajustar aleatoriedade da saída e a relação com alucinação. Carregue ao definir parâmetros ou diagnosticar saída instável.

## Temperatura

Controla a aleatoriedade. Alta = mais criativa, vocabulário disperso. Baixa = conservadora, concentra nas opções mais prováveis (mais determinística).

## Top-p (nucleus sampling)

Corte cumulativo de probabilidade. O modelo considera o menor conjunto de tokens cuja probabilidade somada atinge p, e escolhe entre eles. Top-p baixo = só os tokens mais prováveis; alto = admite tokens de baixa probabilidade.

## A ligação com alucinação

Alucinação é, em essência, encadear tokens de baixa probabilidade. Temperatura alta e top-p alto aumentam essa chance. Por isso:

- **Código / determinismo / extração:** temperatura baixa, top-p baixo.
- **Copy / criatividade / brainstorm:** temperatura mais alta, top-p mais alto.

## Cuidado com defaults

"Thinking mode" pode estar ligado sem você perceber e mudar o resultado. Atenção a defaults da ferramenta (ex: AI Studio com thinking mode e safety settings ligados).

## Resumo acionável

- Temperatura = aleatoriedade; top-p = corte cumulativo de probabilidade.
- Tarefa determinística → ambos baixos; tarefa criativa → ambos altos.
- Alucinação cresce com parâmetro alto (tokens improváveis encadeados).
- Cheque defaults escondidos (thinking mode, safety).
