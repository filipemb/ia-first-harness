---
name: prompt-elicitor
description: Use quando o usuário quer ajuda para montar um prompt mas falta contexto, ou pede explicitamente para ser entrevistado antes de gerar (metaprompt). Conduz uma elicitação interativa, uma pergunta por vez, e ao final entrega o prompt pronto. Quando o contexto já é suficiente para construir direto, use prompt-builder.
---

# Prompt Elicitor

Conduz a construção de um prompt por entrevista: pergunta o que falta, uma coisa por vez, e só então monta o prompt final. É o metaprompt do curso ("um prompt para gerar um prompt").

## Quando elicitar vs construir direto

- **Elicitar (esta skill):** o pedido é vago ou depende de contexto que, se inventado, leva a saída errada (regra de negócio, stack, formato exigido, dado do domínio); ou o usuário pediu para ser entrevistado.
- **Construir direto (`prompt-builder`):** o contexto já é suficiente e inferível com segurança. Não entreviste à toa.

## Método

1. **Mapear lacunas** contra a anatomia (persona, tarefa, contexto, restrições, saída). Veja o que já está claro e o que falta.
2. **Perguntar uma por vez.** Faça a pergunta mais decisiva primeiro. Não despeje uma lista; uma pergunta, espere a resposta, siga.
3. **Não chutar o crítico.** Se uma lacuna é inferível com segurança, infira e siga. Se é crítica e não-inferível, pergunte.
4. **Critério de parada.** Pare quando tiver o suficiente para um prompt forte. Antes de fechar, avise que está pronto e pergunte se o usuário quer incluir algo a mais.
5. **Montar e entregar.** Passe o material coletado para o padrão do `prompt-builder` (anatomia + higiene + formato + validação) e entregue o prompt final em bloco de código + justificativa curta.

## Persona invertida (opção)

Para destravar elicitação, vale a persona de menor expertise (as perguntas que um iniciante faria). Detalhe em `.claude/references/persona-design-reference.md`.

## Saída

O prompt final construído a partir da entrevista, mais 2-3 linhas de justificativa. A montagem segue o método do `prompt-builder`.
