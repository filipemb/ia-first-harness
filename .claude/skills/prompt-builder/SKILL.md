---
name: prompt-builder
description: Use quando o usuário pede para escrever, montar ou melhorar um prompt, ou entrega um pedido cru/vago que vai virar instrução para uma LLM. Transforma o pedido num prompt estruturado (persona, tarefa, contexto, restrições, saída) de forma autônoma. Para coletar requisitos faltantes via perguntas, use prompt-elicitor.
---

# Prompt Builder

Transforma um pedido cru num prompt forte. Trabalha de forma autônoma: infere o que dá pra inferir com segurança e só recusa a inferir quando o risco de alucinar contexto é alto. Esta skill é autossuficiente; as references no fim são aprofundamento opcional.

## Quando construir vs quando elicitar

- **Construir agora (esta skill):** o pedido tem objetivo claro e o contexto faltante é inferível com segurança.
- **Parar e perguntar (`prompt-elicitor`):** falta informação que, se inventada, leva a saída errada (regra de negócio, stack, formato exigido, dado do domínio). Não chute esses; devolva as lacunas.

Limite prático: prefira perguntar a inventar contexto que o usuário não deu.

## Método

1. **Decidir autonomia.** Liste o que está claro e o que falta. Se o que falta for crítico e não-inferível, devolva as lacunas em vez do prompt.
2. **Montar a anatomia (4+1):**
   - **Persona:** quem o modelo deve ser. Amplifica a probabilidade do output certo.
   - **Tarefa:** o que fazer, em verbo direto e mensurável (verbo direto = clareza, não vantagem sintática provada — ver `.claude/references/prompt-phrasing-sensitivity-reference.md`).
   - **Contexto:** o necessário e suficiente (arquivos, schema, versões, ponteiros). Referencie em vez de despejar.
   - **Restrições:** biblioteca/versão fixas, estilo, o que NÃO fazer.
   - **Saída:** formato exato esperado, com exemplo da estrutura.
3. **Amplificar.** Persona adequada ao domínio; few-shot (pares entrada→saída) em temas complexos.
4. **Higiene.** Troque termo vago por alvo+exemplo+direção. Delimite input não-confiável em tags XML-like para o modelo não tratar como instrução.
5. **Formato.** Markdown hierárquico por padrão. XML-like seccionado quando o alvo é um agente diretivo (coder/tester/reviewer).
6. **Validação.** Se o prompt produz um artefato verificável, anexe o critério objetivo de aceite (comando que roda, teste, exit 0/1) em vez de "ficou bom?".
7. **Entregar.** Prompt final em bloco de código pronto pra colar + 2-3 linhas de justificativa das escolhas.

## Exemplo (antes → depois)

**Antes:** `escreve um prompt pra revisar meu PR`

**Depois:**
```
Você é um revisor sênior de backend Kotlin, rigoroso com SOLID e nulabilidade.
Tarefa: revisar o diff abaixo e listar apenas problemas reais (bug, risco, contrato quebrado).
Contexto: <diff>{cole aqui}</diff>
Restrições: não sugira estilo/preferência; cada achado cita arquivo:linha e o porquê.
Saída: tabela | severidade | arquivo:linha | problema | correção sugerida |. Sem achados, responda "sem achados".
```
Justificativa: persona de revisor concentra o foco em defeito; diff isolado em XML; saída tabular força concisão; a regra "sem achados" evita invenção.

## Saída

O prompt construído + a justificativa. Se faltou contexto crítico, a lista de perguntas a responder (sugira `prompt-elicitor`).

## Aprofundamento (opcional, sob demanda)

Carregue só se precisar de mais profundidade num ponto:
- Persona e amplificação: `.claude/references/persona-design-reference.md`
- Few-shot (zero/one/few-shot e o racional): `.claude/references/few-shot-reference.md`
- Markdown vs XML-like: `.claude/references/prompt-format-reference.md`
- Termos vagos: `.claude/rules/no-vague-terms-rule.md`
