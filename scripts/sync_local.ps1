# Prepara este proyecto como repo git y (opcional) lo publica en GitHub.
#
# Uso en PowerShell, desde la carpeta del proyecto:
#   ./scripts/sync_local.ps1 init            -> git init + primer commit + .gitignore
#   ./scripts/sync_local.ps1 connect <URL>   -> agregar remoto origin y hacer push
#   ./scripts/sync_local.ps1 push "mensaje"  -> commit + push de cambios
#
# Con gh.exe instalado y autenticado puedes crear el repo directo:
#   gh repo create videos-sabias-que --private --source . --push

param(
  [Parameter(Position=0)][string]$cmd = "init",
  [Parameter(Position=1)][string]$arg = "",
  [Parameter(Position=2)][string]$arg2 = ""
)

$ErrorActionPreference = "Stop"
Set-Location -LiteralPath (Split-Path -Parent $PSScriptRoot)

switch ($cmd) {
  "init" {
    if (-not (Test-Path .git)) { git init -b main }
    git add -A
    git commit -m "videos-sabias-que: proyecto base" 2>$null
    Write-Host "Listo. Ahora crea un repo en GitHub y corre: ./scripts/sync_local.ps1 connect <URL>"
  }
  "connect" {
    if (-not $arg) { throw "Falta la URL del repo: ./scripts/sync_local.ps1 connect https://github.com/USER/REPO.git" }
    if (-not (git remote get-url origin 2>$null)) { git remote add origin $arg } else { git remote set-url origin $arg }
    git push -u origin main
    Write-Host "Conectado a $arg. Ya puedes clonar en Colab."
  }
  "push" {
    $msg = if ($arg) { $arg } else { "actualizar videos" }
    git add -A
    git commit -m $msg 2>$null
    git push
  }
  default { Write-Host "Comandos: init | connect <URL> | push <mensaje>" }
}
