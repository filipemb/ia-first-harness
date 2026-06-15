# Reference: design de persona

Conhecimento sobre escolher a persona de um prompt. Carregue quando precisar decidir qual persona usar ou justificar a escolha.

## Persona é amplificador de probabilidade

Dizer "você é um X sênior em Y" não dá conhecimento novo ao modelo: ele já viu praticamente tudo no treino. O que a persona faz é **deslocar a distribuição de probabilidade** para a região do conhecimento certo. "Tech lead sênior em sistemas distribuídos" aumenta a chance de o próximo token vir do vocabulário e dos padrões daquele domínio.

**Implicação:** persona específica e coerente com a tarefa vale mais que persona genérica. "Revisor sênior de backend Kotlin rigoroso com nulabilidade" é mais forte que "você é um programador".

## Como escolher

1. Identifique o domínio e o nível de rigor exigido pela tarefa.
2. Nomeie o papel + a especialidade + a postura (rigoroso, conservador, criativo).
3. Alinhe a persona à saída desejada: uma persona de revisor produz crítica; uma de redator produz texto.

## Persona invertida (baixa qualificação)

Há casos em que a persona certa é a de **menor expertise**, não a de especialista:
- Para gerar perguntas que expõem dúvidas ou furos: "explique como se eu tivesse 5 anos" / "faça as perguntas que um iniciante faria".
- Para produzir conteúdo acessível a público não técnico.

Use quando o objetivo é elicitar, simplificar ou testar clareza, não demonstrar profundidade.

## Erros comuns

- Persona genérica ("assistente útil"): não amplifica nada.
- Persona incoerente com a tarefa (persona criativa para uma tarefa determinística): empurra a distribuição para o lado errado.
- Empilhar personas conflitantes no mesmo prompt.

## Resumo acionável

- Persona = deslocar probabilidade para o conhecimento certo, não ensinar.
- Específica e coerente com a tarefa e a saída.
- Inverta a persona (baixa qualificação) quando o objetivo é elicitar ou simplificar.
