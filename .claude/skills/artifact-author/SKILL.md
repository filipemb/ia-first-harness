---
name: artifact-author
description: Use para criar um novo artefato DO HARNESS (rule, reference, skill, agent, hook ou workflow) seguindo as convenções do kit. Decide o escopo, escreve o corpo, checa colisão de gatilho e entrega aos validadores. Para preparar o harness inteiro de um projeto use harness-bootstrapper; para gerar o AGENTS.md de um projeto use agents-md-author.
---

# Artifact Author

Cria uma nova peça do harness seguindo as convenções, no thread principal (você vê e aprova cada decisão). Compõe as peças existentes; não as repete.

## Método

1. **Escopo.** Decida entre rule / reference / skill / agent / command / mcp / hook / settings / memory / workflow. Se já existe artefato que cobre, FUNDA nele em vez de criar (anti-duplicação).
2. **Anti-colisão.** Compare a intenção com as `description` das skills existentes; se sobrepõe o gatilho, ajuste a fronteira ou funda.
3. **Corpo, por escopo:**
   - **rule:** instrução + **Por quê** + **Como aplicar**. Fino (alvo <40 linhas).
   - **reference:** denso, com **Resumo acionável** no fim. Carrega sob demanda.
   - **skill/agent:** `description` cirúrgica + Método + Saída + Aprofundamento; agent inclui seção de limites (pode/não pode/escopo).
   - **workflow:** siga a API (`meta` literal + `pipeline`/`parallel`), NÃO o prompt-builder (é código).
   Para o texto de instrução (rule/ref/skill/agent), aplique a anatomia do `prompt-builder` (persona/tarefa/contexto/restrições/saída).
4. **Higiene.** `rules-hygiene` (curto, diagnose-first, exemplo mínimo), `progressive-disclosure` (ponteiro sob demanda, sem `[[wikilink]]`, `@import` só no CLAUDE.md).
5. **Validar (não declare pronto sem isso).** `harness-lint` roda no save (hook); rode `rules-linter` (estrutura) e, se for mudança de comportamento, `ai-review-gate` (julgamento). **Se for skill substancial (criação/reestruturação, não edit trivial):** rode também `skill-architect` como lente extra de design, e revalide o conjunto (não só o arquivo), incrementalmente. Constraints de frontmatter/naming da spec: `skills-ref validate ./skill` (ver `.claude/references/agent-context-loading-reference.md`).
6. **Registrar.** Indexe no `CLAUDE.md` (e `@import` se for rule sempre-ligada).

## Saída

O artefato novo no caminho certo + a entrada no índice do `CLAUDE.md` + o resultado dos validadores. Se o escopo certo era fundir, o diff no artefato existente em vez de um arquivo novo.

## Aprofundamento (sob demanda)
- Anatomia/texto: `.claude/skills/prompt-builder/SKILL.md`
- Convenções: `.claude/rules/rules-hygiene-rule.md` · `.claude/rules/progressive-disclosure-rule.md`
- Validação: `.claude/skills/rules-linter/SKILL.md` · `.claude/skills/ai-review-gate/SKILL.md`
- Escopos: `.claude/references/workflow-escalation-reference.md`
