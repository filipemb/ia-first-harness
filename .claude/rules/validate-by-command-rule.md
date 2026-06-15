# Validação por comando

Toda mudança que produz um artefato verificável precisa de prova objetiva: um comando que roda e cujo exit code (0 = passou, diferente de 0 = falhou) decide se está certo. Não aceite "ficou bom" nem o julgamento subjetivo da IA como critério de aceite.

**Por quê:** a IA, como a pessoa, erra ao julgar o próprio trabalho. Teste que passa, lint sem erro, build verde são prova determinística, repetível e barata. Sem comando, a validação vira opinião e o defeito passa.

**Como aplicar:**
- Antes de implementar, defina o comando de aceite (teste, lint, build, type-check, script). Cole o comando e o resultado, não a impressão.
- Se não existe comando que prove, crie o menor possível (um teste de fumaça) antes de dar por pronto.
- Para artefato não-executável (rule, doc, prompt), o "comando" equivalente é o `rules-linter` (tamanho/anti-padrões) ou o `ai-review-gate` (guideline).
