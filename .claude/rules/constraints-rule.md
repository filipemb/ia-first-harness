# Constraints explícitas

Fixe as restrições que tiram a IA da decisão genérica: biblioteca e versão, framework de teste, estilo, padrões do projeto, e o que NÃO fazer.

**Por quê:** sem restrição, a IA escolhe a média genérica que viu no treino, não o jeito do seu projeto. Constraint é o que ancora a saída no seu contexto.

**Como aplicar:**
- Declare lib+versão exatas em vez de "use uma lib de HTTP".
- Diga o estilo de teste, o tratamento de erro e o padrão de commit esperados.
- Inclua proibições explícitas (não introduza dependência nova, não toque fora do escopo).
