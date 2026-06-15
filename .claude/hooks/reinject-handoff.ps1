# SessionStart(matcher=compact): re-injeta o handoff salvo no contexto da sessao nova pos-compactacao.
# Padrao oficial "re-inject context after compaction". O conteudo do handoff e escrito pelo modelo/voce
# (ver context-handoff-rule); este hook so o traz de volta apos a compactacao.
$ErrorActionPreference = 'SilentlyContinue'
$dir = $env:CLAUDE_PROJECT_DIR; if (-not $dir) { $dir = (Get-Location).Path }
$h = Join-Path $dir '.claude/handoff-last.md'
if (Test-Path $h) {
  Write-Host "## Handoff re-injetado pos-compactacao (.claude/handoff-last.md):"
  Get-Content $h -Raw
}
exit 0
