# Fast Seal Creator - chamado pelo "Abrir Simulador.bat" depois de baixar a versao mais nova do GitHub.
# 1) copia o Simulador CNC.html para a pasta Arruela Padronizada na rede (se mudou) - o servidor serve o Simulador de la
#    5.289.0: a pasta da rede sai do pasta-rede.json (Iniciar\pasta-rede.ps1): I: primeiro, W: de reserva.
# 2) (re)liga o "Servidor Simulador.ps1" desta versao (pastas fixas, sem pedir pasta) e abre http://localhost:8765/
# Arquivo so com ASCII (PowerShell 5.1).
param([string]$App = (Split-Path -Parent $PSScriptRoot), [int]$Port = 8765)
$ErrorActionPreference = 'Continue'
$html = Join-Path $App 'Simulador CNC.html'
$srv = Join-Path $App 'Servidor Simulador.ps1'
$base = 'W:\Parts\PartsSeals\PROJETOS'
$pr = Join-Path $App 'Iniciar\pasta-rede.ps1'
if (Test-Path -LiteralPath $pr) { try { . $pr; $base = Get-RaizProjetos } catch {} }
if (-not (Test-Path -LiteralPath (Join-Path $base 'Programas_CNC'))) { Write-Host "ATENCAO: a pasta da rede nao esta acessivel ($base). Confira se a I: (ou a W:) esta conectada. O Simulador abre, mas nao grava na rede." -ForegroundColor Yellow }
else { Write-Host "Pasta da rede: $base" }

# 1) copia para a pasta da rede (PROGRAMACAO\PADRONIZACAO tem acento: acha pelo coringa)
$alvo = $null
try {
  $dest = Get-ChildItem -LiteralPath $base -Directory -ErrorAction Stop | Where-Object { $_.Name -like 'PROGRAMA*O' } |
    ForEach-Object { Get-ChildItem -LiteralPath $_.FullName -Directory | Where-Object { $_.Name -like 'PADRONIZA*O' } } |
    ForEach-Object { Join-Path $_.FullName 'Arruela Padronizada' } | Where-Object { Test-Path -LiteralPath $_ } | Select-Object -First 1
  if ($dest) {
    $alvo = Join-Path $dest 'Simulador CNC.html'
    $novo = (Get-FileHash -LiteralPath $html).Hash
    # v5.95.0: nao le o arquivo inteiro do W: (1 s ou mais pela rede) quando tamanho e data batem com a ultima copia/conferencia
    $marca = Join-Path ([Environment]::GetFolderPath('LocalApplicationData')) 'FastSealCreator\copia-w.txt'
    $fw = Get-Item -LiteralPath $alvo -ErrorAction SilentlyContinue
    $sinal = if ($fw) { "$($fw.Length)|$($fw.LastWriteTimeUtc.Ticks)" } else { '' }
    $lembra = if (Test-Path -LiteralPath $marca) { (Get-Content -LiteralPath $marca -Raw).Trim() } else { '' }
    if ($fw -and $lembra -eq "$novo|$sinal") { $velho = $novo }
    else { $velho = if ($fw) { (Get-FileHash -LiteralPath $alvo).Hash } else { '' } }
    if ($novo -ne $velho) { Copy-Item -LiteralPath $html -Destination $alvo -Force; Write-Host "Simulador atualizado na rede ($alvo)" }
    else { Write-Host 'A pasta da rede ja esta com a versao mais nova.' }
    try { $fw = Get-Item -LiteralPath $alvo; Set-Content -LiteralPath $marca "$novo|$($fw.Length)|$($fw.LastWriteTimeUtc.Ticks)" } catch {}
  } else { Write-Host "Pasta Arruela Padronizada nao encontrada em $base (nao copiei)." -ForegroundColor Yellow }
} catch { Write-Host "Nao consegui copiar para a pasta da rede: $($_.Exception.Message)" -ForegroundColor Yellow }

# 2) servidor: desliga o que estiver rodando (guarda o -Rede do celular, se tinha) e liga o desta versao
# v5.95.0: se o que esta rodando ja e o servidor DESTA versao e responde, deixa ligado (religar custava ~2 s)
# 5.289.0: ... e se ele esta na mesma pasta da rede de agora (ligou antes de a I: aparecer -> religa para ir para a I:)
$url = "http://localhost:$Port"
$ok = $false
$rodando = @(Get-CimInstance Win32_Process -Filter "Name='powershell.exe'" | Where-Object { $_.CommandLine -like '*Servidor Simulador.ps1*' -and $_.CommandLine -notlike '*-Instalar*' -and $_.ProcessId -ne $PID })
if ($alvo -and $rodando.Count -and -not ($rodando | Where-Object { $_.CommandLine -notlike "*$srv*" })) {
  try { $pj = (Invoke-WebRequest "$url/ping" -UseBasicParsing -TimeoutSec 2).Content | ConvertFrom-Json; if (-not $pj.raiz -or $pj.raiz -eq $base) { $ok = $true } } catch {}
}
$rede = $false
if (-not $ok) {
  $rodando | ForEach-Object { if ($_.CommandLine -like '*-Rede*') { $rede = $true }; Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
  if ($rodando.Count) { Start-Sleep -Milliseconds 600 }
}
if (-not $ok -and (Test-Path -LiteralPath $srv) -and $alvo) {
  $args2 = "-NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass -File `"$srv`" -Porta $Port" + $(if ($rede) { ' -Rede' } else { '' })
  Start-Process powershell.exe -WindowStyle Hidden -WorkingDirectory ([Environment]::GetFolderPath('LocalApplicationData')) -ArgumentList $args2
  for ($i = 0; $i -lt 40 -and -not $ok; $i++) {
    Start-Sleep -Milliseconds 250
    try { Invoke-WebRequest "$url/ping" -UseBasicParsing -TimeoutSec 2 | Out-Null; $ok = $true } catch {}
  }
}
if ($ok) { Start-Process "$url/" }
else {
  Write-Host 'O servidor local nao ligou - abrindo o arquivo direto (vai pedir a pasta PROJETOS).' -ForegroundColor Yellow
  Start-Process $(if ($alvo) { $alvo } else { $html })
  Start-Sleep -Seconds 4
}
