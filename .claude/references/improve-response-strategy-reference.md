# Reference: as três alavancas para melhorar a resposta

Quando a resposta da LLM não é boa, há três formas de melhorar. Carregue ao decidir onde investir.

## 1. Fine-tuning (pós-treino)

Ajusta as últimas camadas do modelo com dados próprios. Caro, lento, exige dados e manutenção. Serve para cravar comportamento/estilo que não dá para obter via contexto.

## 2. Contexto / RAG (context engineering)

Dar à LLM a informação certa no contexto: arquivos, schema, docs, ponteiros, busca semântica. É a alavanca dominante e barata para preparar um projeto.

## 3. Prompt

Melhorar a instrução: persona, tarefa, contexto, restrições, formato, exemplos. A mais barata e a primeira a tentar.

## Como decidir

- Comece por prompt; depois contexto/RAG. Juntas resolvem a grande maioria dos casos.
- Fine-tuning só quando você precisa garantir um comportamento/estilo específico de forma estável e o contexto não dá conta. Raramente é a alavanca certa para um projeto de software.

## Resumo acionável

- Três alavancas: prompt, contexto/RAG, fine-tuning.
- Ordem de custo/benefício: prompt → contexto/RAG → fine-tuning.
- Para projeto, contexto + prompt dominam; fine-tuning é exceção.
