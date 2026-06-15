---
name: rules-linter
description: Use para auditar um rule, CLAUDE.md ou AGENTS.md (tamanho, anti-padrões, diagnose-first, progressive disclosure, convenção de link), e para avaliar e converter um CLAUDE.md em AGENTS.md. Aponta o que extrair para docs sob demanda e devolve a versão corrigida.
---

# Rules Linter

Audita e conserta arquivos de instrução (rule, CLAUDE.md, AGENTS.md). Trata rules e AGENTS.md como equivalentes. Skill autossuficiente; references no fim são aprofundamento.

## Método de auditoria

1. **Tamanho.** Conte linhas com `wc -l` (prova objetiva, não estimativa). >100 já começa errado; >500 totalmente errado. Marque o excesso para extrair em doc carregado sob demanda.
2. **Anti-padrões.** Procure: teoria genérica, documentação grande copiada, termo vago sem alvo, ausência de exemplo concreto do projeto, contagem/inventário mutável hardcoded (prefira qualitativo + ponteiro).
3. **Diagnose-first.** A rule descreve um ponto de erro real observado, ou documenta às cegas? Se não há sinal de diagnóstico, marque.
4. **Progressive disclosure.** Tem índice curto + ponteiros para o detalhe, ou despeja tudo? O detalhe carrega sob demanda?
5. **Convenção de link.** `@caminho` só para sempre-ligado no arquivo de entrada (AGENTS.md canônico / CLAUDE.md ponteiro `@AGENTS.md`); caminho relativo para ponteiro sob demanda; nunca `[[wikilink]]` no harness; sem `@` dentro de arquivo já importado.
6. **Veredito.** Lista de achados no formato `arquivo:trecho → problema → correção`. Aceite (validate-by-command): <100 linhas, zero anti-padrão, links no padrão.

## Conversão CLAUDE.md → AGENTS.md

1. Normalize a estrutura (contexto, arquitetura, convenções, exemplos mínimos).
2. Preserve convenções e exemplos específicos do projeto; descarte teoria e doc copiada.
3. Fatie o que passar de 100 linhas em docs de detalhe ligados por progressive disclosure.
4. Aplique a auditoria acima ao resultado antes de entregar.

## Saída

Os achados + a versão corrigida (ou o AGENTS.md convertido). Se cortou conteúdo, diga o que virou doc sob demanda e onde.

## Aprofundamento (sob demanda)
- `.claude/rules/rules-hygiene-rule.md` · `.claude/rules/progressive-disclosure-rule.md` · `.claude/rules/no-vague-terms-rule.md`
