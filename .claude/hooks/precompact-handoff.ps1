# PreCompact: avisa e cria um placeholder de handoff antes da compactacao (ver context-handoff-rule).
# Honesto: nao captura o estado da conversa; so prepara o arquivo para o modelo/voce preencher.
$ErrorActionPreference = 'SilentlyContinue'
$dir = $env:CLAUDE_PROJECT_DIR; if (-not $dir) { $dir = (Get-Location).Path }
$out = Join-Path $dir '.claude/handoff-last.md'
if (-not (Test-Path $out)) {
  "# Handoff (pre-compact)`n`n- Objetivo:`n- Decisoes tomadas:`n- Arquivos tocados:`n- Proximo passo:`n- Docs principais:" | Set-Content -Path $out -Encoding utf8
}
Write-Host "[handoff] vai compactar. Considere escrever o handoff em .claude/handoff-last.md antes de continuar."
exit 0
