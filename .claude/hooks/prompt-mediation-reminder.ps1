# UserPromptSubmit: re-superficializa a prompt-builder-mediation-rule a cada prompt.
# Nao roda o prompt-builder (hook nao executa skill de LLM); so lembra o modelo de aplicar.
Write-Host "[mediacao] Se este pedido for nao-trivial: aplique o metodo do prompt-builder e mostre um restatement compacto (o que entendi + o que vou fazer) antes de agir. Trivial (sim/segue/ok/curto) passa direto, sem cerimonia."
Write-Host "[plan-before] Se for implementar algo nao-trivial: apresente o plano e pause antes de executar (plan-before-implement-rule)."
Write-Host "[validar-antes-de-pronto] Nao declare algo pronto sem prova: harness-lint roda sozinho; rode rules-linter/ai-review-gate quando for artefato ou mudanca nao-trivial (validate-by-command-rule)."
exit 0
