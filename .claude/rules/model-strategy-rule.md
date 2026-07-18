# Estratégia de modelo por fase

Use modelo forte para planejar e raciocinar; modelo barato e rápido para implementar o que já está planejado. Suba o esforço de raciocínio só quando a tarefa exigir.

**Por quê:** planejar errado custa caro; implementar com plano bom é mecânico. Casar fase com modelo equilibra custo e qualidade.

**Como aplicar:**
- Planejamento/arquitetura: modelo mais capaz, esforço alto.
- Implementação dirigida por plano: modelo barato, esforço baixo.
- Trate nome de modelo como exemplo substituível; o eixo estável é forte-para-planejar vs barato-para-implementar, não o nome (que envelhece).

## Modelo por estágio (compõe com o eixo isolar-vs-continuar)

Em pipeline com subagentes, refine por papel:
- Fork adversarial (challenge, review, validação de plano): o modelo mais capaz — julgamento aqui muda o design.
- Judge mecânico sobre artefato pré-carregado (checklist × diff): antes de qualquer modelo, cheque determinístico (script/lint) para toda regra objetiva; o modelo mais barato só para o que exige entender linguagem.
- Judge de raciocínio intermediário (ex.: cobertura de testes): tier do meio.
- Thread principal: o modelo da sessão, decidido no lançamento ou no gate de aprovação do plano.

Documente a intenção do tier (forte/médio/barato) ao lado de cada pin; o nome envelhece, a intenção não. O gasto certo é invertido em relação ao instinto: thread principal barata executando plano fechado, forks caros desconfiando dela.

## Escalar modelo não corrige contexto

Plano "aberto" tem duas causas com tratamentos opostos:
- **Lacuna de requisito** (critério de aceite ausente, contrato indefinido): nenhum modelo inventa spec que não existe. Com humano presente: pare e pergunte as questões enumeradas (múltipla escolha) antes de planejar — nunca escolha defaults e siga. Sem humano: aborte (`needs-spec`) e devolva as perguntas enumeradas ao dono do pedido; sem relançamento automático.
- **Carga de design** com requisito claro: aí sim escale (`needs-stronger-model`) — relance só a fase de planejamento no modelo forte, reaproveitando o estado salvo (cascata, não rerun do zero).

## Exceções e custos

- **Criticidade de artefato:** quando um artefato é o único canal de decisão para um humano num fluxo não-assistido (ex.: descrição de PR carregando ressalvas de design), a disciplina é de contexto, não de modelo: payload de ressalvas enumerado na invocação do fork + verificação item a item na volta. Só suba o tier se, mesmo assim, o barato falhar.
- **Troca no meio da sessão:** cache de prompt é por modelo — trocar reescreve o prefixo inteiro uma vez (~tamanho do contexto × taxa de cache-write). No máximo uma troca, em fronteira de fase (plano aprovado → implementação); ou prefira handoff + janela nova, que custa o mesmo e ainda descarta contexto podre.
