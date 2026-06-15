# Roda o comando de validacao do projeto se houver um runner. exit 0/1 (ver validate-by-command).
# Defensivo: se nenhum runner for detectado, no-op (exit 0). Drop-in para projetos reais.
$ErrorActionPreference = 'SilentlyContinue'
$dir = $env:CLAUDE_PROJECT_DIR
if (-not $dir) { $dir = (Get-Location).Path }
if (Test-Path (Join-Path $dir 'gradlew.bat')) { & (Join-Path $dir 'gradlew.bat') test; exit $LASTEXITCODE }
if (Test-Path (Join-Path $dir 'package.json'))  { npm test;  exit $LASTEXITCODE }
if (Test-Path (Join-Path $dir 'pyproject.toml')) { pytest;   exit $LASTEXITCODE }
# Nenhum runner detectado: nada a validar.
exit 0
