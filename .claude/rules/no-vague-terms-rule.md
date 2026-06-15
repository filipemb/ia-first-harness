# Sem termos vagos

Não aceite nem emita instrução com termo vago sem alvo concreto: "otimize", "melhore", "refatore", "deixe robusto", "limpe", "ajuste". Toda diretiva precisa de alvo + exemplo + direção.

**Por quê:** termo vago obriga o modelo a adivinhar o objetivo, e ele adivinha a média genérica, não o que você quer. Resultado inconsistente e várias rodadas de correção. Especificidade é o que troca "achismo" por trabalho dirigido.

**Como aplicar:**
- Ao receber um pedido vago, peça (ou defina) o alvo: otimizar o quê, medido como, em que direção.
  - Ruim: "otimize essa função."
  - Bom: "reduza as alocações nesse loop; alvo: zero alocação por iteração; valide com o benchmark X."
- Anexe sempre que possível um critério objetivo de aceite (comando, teste, métrica) em vez de julgamento subjetivo.
- Em prompts gerados, troque o adjetivo vago pela restrição mensurável antes de entregar.
