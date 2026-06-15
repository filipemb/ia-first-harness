# harness-lint (PostToolUse): valida artefatos do harness apos edicao. Nao bloqueia.
# Checa, de forma deterministica e sem falso-positivo:
#   1. tamanho de arquivo de instrucao (rule/skill > 100 linhas, ver rules-hygiene)
#   2. link relativo quebrado (ponteiro .claude/...md que nao existe, ver progressive-disclosure)
$ErrorActionPreference = 'SilentlyContinue'
$claude = Join-Path $PSScriptRoot '..'
$root = (Resolve-Path (Join-Path $claude '..')).Path
$warn = @()

# 1. Tamanho (rules + corpos de skill)
Get-ChildItem -Path (Join-Path $claude 'rules') -Filter '*.md' | ForEach-Object {
  $n = (Get-Content $_.FullName | Measure-Object -Line).Lines
  if ($n -gt 100) { $warn += "tamanho rules/$($_.Name): $n linhas (>100)" }
}
Get-ChildItem -Path (Join-Path $claude 'skills') -Filter 'SKILL.md' -Recurse | ForEach-Object {
  $n = (Get-Content $_.FullName | Measure-Object -Line).Lines
  if ($n -gt 100) { $warn += "tamanho skills/$($_.Directory.Name): $n linhas (>100)" }
}

# 2. Links relativos quebrados (.claude/...md citados que nao existem)
Get-ChildItem -Path $root -Recurse -Filter '*.md' | ForEach-Object {
  $txt = Get-Content $_.FullName -Raw
  [regex]::Matches($txt, '\.claude/[A-Za-z0-9/_\-]+\.md') | ForEach-Object {
    if ($_.Value -like '*handoff-last.md') { return }  # arquivo de runtime (compactacao), nao artefato
    $p = Join-Path $root $_.Value
    if (-not (Test-Path $p)) { $warn += "link quebrado: $($_.Value)" }
  }
}

if ($warn.Count -gt 0) {
  Write-Host "[harness-lint] avisos (rules-hygiene / progressive-disclosure):"
  ($warn | Select-Object -Unique) | ForEach-Object { Write-Host "  $_" }
}
exit 0
