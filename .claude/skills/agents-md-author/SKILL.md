---
name: agents-md-author
description: Use para gerar um AGENTS.md (e o CLAUDE.md ponteiro) a partir do código de um projeto, seguindo a anatomia ponto-a-ponto (setup não-óbvio, árvore de decisão de docs, General Rules, integrations, docs sob demanda), com diagnose-first. Também para alinhar um projeto ao padrão AGENTS.md canônico + CLAUDE.md via @import/symlink (editar só o AGENTS.md). Para auditar ou converter um arquivo já existente, use o rules-linter.
---

# AGENTS.md Author

Gera o arquivo de instrução do projeto que faz a IA trabalhar do jeito do projeto, não do genérico. Skill autossuficiente; rules no fim.

## Método

1. **Diagnosticar antes (análise profunda).** Entenda o projeto e rode a IA numa tarefa real; observe onde ela faz do jeito genérico em vez do jeito do projeto. Esse delta é o que vira AGENTS.md. Não documente às cegas. Para o entendimento, apoie-se em `.claude/skills/legacy-codebase-onboarding/SKILL.md`.
2. **Seguir o esqueleto.** Preencha o `template.md` (companion) ponto a ponto, com exemplos: setup não-óbvio, architecture principles + árvore de decisão "o que ler", General Rules, integrations, docs específicos. Só o NÃO-óbvio.
3. **Escrever curto.** Abaixo de 100 linhas. O arquivo descreve a estrutura e aponta para docs de detalhe carregados sob demanda.
4. **Wiring AGENTS.md canônico.** AGENTS.md é o padrão de indústria; é a fonte da verdade e você edita SÓ ele. CLAUDE.md vira ponteiro (`@AGENTS.md` no topo; no Windows use import, não symlink — exige Admin). Detalhe e ressalvas no `template.md`.
5. **Constraints e validação.** Fixe lib/versão/estilo (constraints) e o comando de aceite do projeto (validate-by-command).
6. **Auditar.** Passe o resultado pelo `rules-linter` (tamanho, anti-padrões, links).

## Saída

O AGENTS.md curto + a lista de docs de detalhe que ele referencia + o CLAUDE.md ponteiro. Se o projeto já tem um, delegue a auditoria/conversão ao `rules-linter` e devolva os achados + a versão corrigida.

## Aprofundamento (sob demanda)
- Esqueleto ponto-a-ponto: `template.md`
- `.claude/rules/rules-hygiene-rule.md` · `.claude/rules/progressive-disclosure-rule.md` · `.claude/rules/constraints-rule.md`
