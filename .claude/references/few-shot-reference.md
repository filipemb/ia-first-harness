# Reference: few-shot (zero / one / few-shot)

Conhecimento sobre dar exemplos no prompt. Carregue quando decidir se e como usar exemplos.

## O que é

- **Zero-shot:** prompt sem nenhum exemplo do que se espera.
- **One-shot:** prompt com um exemplo.
- **Few-shot:** prompt com N exemplos de pares entrada→saída.

## Por que funciona (o mecanismo)

A LLM prevê o próximo token por probabilidade. Um exemplo concreto ancora a distribuição: ao mostrar "margaridas são amarelas; o céu é ___", o token "azul" passa a ter probabilidade muito maior do que teria sem o exemplo. O exemplo não ensina um fato novo, ele estreita o espaço de respostas para o formato e o estilo demonstrados.

**Consequência:** few-shot ajuda mais em temas complexos e em saídas com formato específico, onde a descrição sozinha deixa margem para o modelo divergir.

## Quando usar

- A saída tem formato/estilo preciso que é mais fácil mostrar do que descrever.
- O tema é complexo ou ambíguo e a descrição não fixa o comportamento.
- Você já corrigiu a mesma divergência mais de uma vez: vire-a em exemplo.

Quando NÃO precisar: tarefa simples e inequívoca, onde o exemplo só gasta contexto.

## Como construir bons exemplos

1. Use pares entrada→saída reais, no formato exato da saída desejada.
2. Cubra o caso comum e pelo menos um caso de borda, se o borda for importante.
3. Mantenha os exemplos curtos e consistentes entre si (mesmo formato, mesmo estilo).
4. Em prompt estruturado, coloque os exemplos numa seção própria, separados da instrução.

```
Complete a frase com a cor correspondente, conforme o exemplo.
Exemplo: margaridas são amarelas.
Entrada: o céu é ___
```

## Resumo acionável

- Exemplo estreita a probabilidade para o formato/estilo certo.
- Use em saída de formato preciso e tema complexo; pule no trivial.
- Pares entrada→saída reais, curtos, consistentes; um caso de borda se importar.
