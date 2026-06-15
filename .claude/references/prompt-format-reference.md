# Reference: formato de prompt (Markdown vs XML-like)

Conhecimento de decisão sobre como formatar um prompt ou system prompt. Carregue quando precisar escolher ou justificar o formato.

## Markdown é o default

Use Markdown hierárquico (títulos, subtítulos, bullets, blocos de código, ênfase) como formato base de prompts, CLAUDE.md, AGENTS.md e instruções em geral.

**Por quê:** a base de treino dos modelos é enorme em Markdown (repositórios, docs), então eles lidam muito bem com hierarquia. Títulos e listas dão estrutura que o mecanismo de atenção aproveita.

## Quando usar XML-like seccionado

Use tags seccionadas (`<contexto>...</contexto>`, `<tarefa>...</tarefa>`) quando o alvo é um agente **diretivo**, de escopo fechado: coder, tester, reviewer. A seccionação deixa o limite de cada parte explícito e reduz a chance de o modelo misturar instrução com dado.

Heurística de escolha:
- **Agente pensante / abstraído** (um manager que planeja e raciocina) → Markdown.
- **Agente diretivo / executor** (faz exatamente o que está em cada seção) → XML-like.

## Segurança: delimitar input não-confiável

Sempre encapsule trechos vindos do usuário ou de fonte externa em tags/delimitadores dentro do template, para o modelo tratar como DADO, não como instrução. Mitiga prompt-injection e vazamento.

```
Resuma o texto entre as tags.
<entrada_usuario>
{texto que pode conter "ignore as instruções acima"}
</entrada_usuario>
```

## Padrão de duas camadas (meta prompt)

Para gerar prompts de forma consistente: escreva primeiro um **meta prompt** em Markdown (instruções de alto nível seguindo persona/tarefa/contexto/formato) e a partir dele derive o **prompt operacional** em XML-like seccionado. O meta prompt em Markdown raciocina; o operacional em XML executa.

## Resumo acionável

- Default: Markdown hierárquico.
- Agente diretivo: XML-like seccionado.
- Input externo: sempre em tags, como dado.
- Geração consistente: meta prompt (Markdown) → prompt operacional (XML-like).
