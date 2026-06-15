# Reference: hooks do harness (templates prontos)

Templates para ativar hooks. `.claude/settings.json` = projeto (commitado); `~/.claude/settings.json` = global. Hooks recarregam automaticamente (file watcher), sem restart. No Windows, aponte para `.ps1` com `powershell.exe -ExecutionPolicy Bypass -File`. Carregue ao ativar um hook.

## harness-lint (PostToolUse) — ativo neste workspace de harness

A cada edição, avisa se um rule ou corpo de skill passa de 100 linhas (rules-hygiene) ou se há link relativo `.claude/...md` quebrado (progressive-disclosure). Determinístico, sem falso-positivo. Não bloqueia. Automatiza a parte mecânica do `rules-linter`.

```json
{
  "hooks": {
    "PostToolUse": [
      { "matcher": "Edit|Write",
        "hooks": [ { "type": "command",
          "command": "powershell.exe -ExecutionPolicy Bypass -File \"$CLAUDE_PROJECT_DIR/.claude/hooks/harness-lint.ps1\"" } ] }
    ]
  }
}
```

## prompt-mediation-reminder (UserPromptSubmit) — ativo neste workspace

Lembra, a cada prompt, de aplicar a `prompt-builder-mediation-rule`. Padrão "hook lembra, modelo age": o hook não roda o prompt-builder (skill de LLM), só injeta o lembrete no contexto para a rule não ser abafada na sessão longa.

```json
{ "hooks": { "UserPromptSubmit": [
  { "hooks": [ { "type": "command",
    "command": "powershell.exe -ExecutionPolicy Bypass -File \"$CLAUDE_PROJECT_DIR/.claude/hooks/prompt-mediation-reminder.ps1\"" } ] } ] } }
```

## post-edit-validation (PostToolUse) — para projeto com teste/lint

Roda o comando de validação do projeto após edição (ver validate-by-command). Casa onde existe suíte; inútil num workspace só de docs.

```json
{ "hooks": { "PostToolUse": [ { "matcher": "Edit|Write",
  "hooks": [ { "type": "command",
    "command": "powershell.exe -ExecutionPolicy Bypass -File \"$CLAUDE_PROJECT_DIR/.claude/hooks/validate.ps1\"" } ] } ] } }
```
O `validate.ps1` roda o comando real do projeto (ex: `./gradlew test`, `npm test`) e sai com exit 0/1.

## session-start-context (SessionStart) — onde o contexto não vem por CLAUDE.md

Carrega contexto base ao abrir a sessão. Redundante onde o CLAUDE.md já importa as rules.

```json
{ "hooks": { "SessionStart": [
  { "hooks": [ { "type": "command",
    "command": "powershell.exe -ExecutionPolicy Bypass -File \"$CLAUDE_PROJECT_DIR/.claude/hooks/session-start.ps1\"" } ] } ] } }
```

## Handover na compactação (PreCompact + SessionStart compact) — ATIVO

Padrão oficial "re-inject context after compaction". O handoff de verdade é escrito pelo modelo/você (`context-handoff-rule`); os hooks só avisam e trazem o documento de volta. O `precompact-handoff` (PreCompact) avisa e prepara o placeholder antes de compactar; o `reinject-handoff` (SessionStart matcher `compact`) re-injeta `.claude/handoff-last.md` na sessão nova pós-compactação. Disparam perto do teto da janela (ex: ~1M), não em 200k.

```json
{ "hooks": {
  "PreCompact": [ { "hooks": [ { "type": "command",
    "command": "powershell.exe -ExecutionPolicy Bypass -File \"$CLAUDE_PROJECT_DIR/.claude/hooks/precompact-handoff.ps1\"" } ] } ],
  "SessionStart": [ { "matcher": "compact", "hooks": [ { "type": "command",
    "command": "powershell.exe -ExecutionPolicy Bypass -File \"$CLAUDE_PROJECT_DIR/.claude/hooks/reinject-handoff.ps1\"" } ] } ]
} }
```

> Aviso de uso de contexto (ex: 200k): NÃO é hookável. Não há evento nativo de limiar e hook não mede tokens. Use `/context` (nativo) ou a status line. `context-write-detector` também não vira hook (exige julgamento semântico; fica na `fix-context-not-output-rule`).

## Onde ativar

- Vale só num projeto → `.claude/settings.json` dele.
- Vale em todo projeto seu → `~/.claude/settings.json` (global).
- post-edit-validation precisa do comando de teste do projeto, então é por-projeto, não global.

## Resumo acionável

- Hook = automação determinística por evento; recarrega sozinho; `.json` é do projeto.
- harness-lint e prompt-mediation-reminder fazem algo neste workspace; validate/session-start/precompact são para seus projetos reais.
- Windows: `.ps1` via `powershell.exe -ExecutionPolicy Bypass -File`, exit 0/1.
