# Fast Seal Creator - chamado pelo "Abrir Simulador.bat" depois de baixar a versao mais nova do GitHub.
# 1) copia o Simulador CNC.html para PROJETOS\SIMULADOR CNC\Programa na rede (se mudou) - o servidor serve o Simulador de la
#    5.318.0: a pasta da rede sai do pasta-rede.json (Iniciar\pasta-rede.ps1): \\ad\projetos, depois I:. A W: saiu.
#    Na 1a vez, copia (sem mover nem apagar) os arquivos dos lugares antigos para o SIMULADOR CNC (Copiar-PastasAntigas).
# 2) (re)liga o "Servidor Simulador.ps1" desta versao (pastas fixas, sem pedir pasta) e abre http://localhost:8765/
# Arquivo so com ASCII (PowerShell 5.1).
# 5.321.3: -SoCopiar = so o passo 1 (copia para PROJETOS\SIMULADOR CNC\Programa); usado pela tarefa do Windows que confere a main
param([string]$App = (Split-Path -Parent $PSScriptRoot), [int]$Port = 8765, [switch]$SoCopiar)
$ErrorActionPreference = 'Continue'
$html = Join-Path $App 'Simulador CNC.html'
$srv = Join-Path $App 'Servidor Simulador.ps1'
# 5.415.0: ja tem um Simulador aberto -> pergunta se fecha e abre de novo (Nao = mostra o que ja estava aberto). 5.417.0: pergunta logo no
# comeco, antes da rede e do servidor, para a pessoa responder e ja poder minimizar. No "Nao" o resto continua por tras (o servidor
# passa para esta versao) e so nao abre outra janela. $ui = telinha do atualizar.ps1. 5.361.1: janela.ps1 tambem abre maximizada.
$abre = $true; $tela = if ($ui -is [hashtable]) { $ui } else { $null }
if (-not $SoCopiar) {
  $janP = Join-Path $PSScriptRoot 'janela.ps1'; if (Test-Path -LiteralPath $janP) { try { . $janP } catch {} }
  if (Get-Command Confirma-JanelaAberta -ErrorAction SilentlyContinue) { $abre = Confirma-JanelaAberta -Ui $tela }
  if (-not $abre -and $tela) { $tela.Sumir = $true }
}
$base = 'I:\'
$pr = Join-Path $App 'Iniciar\pasta-rede.ps1'
if (Test-Path -LiteralPath $pr) { try { . $pr; $base = Get-RaizProjetos } catch {} }
if (-not (Test-Path -LiteralPath (Join-Path $base 'Programas_CNC'))) { Write-Host "Sem a pasta da rede ($base): o Simulador abre e o Salvar guarda os programas na fila - gravam na rede quando um PC da empresa estiver com o Simulador aberto." }
else { Write-Host "Pasta da rede: $base" }

# 1) prepara PROJETOS\SIMULADOR CNC (1a vez: copia os arquivos dos lugares antigos) e copia o Simulador para ...\Programa
$alvo = $null
try {
  $dest = $null
  if (Test-Path -LiteralPath (Join-Path $base 'Programas_CNC')) {
    try { $nc = Copiar-PastasAntigas $base; if ($nc) { Write-Host "Copiei $nc arquivo(s) dos lugares antigos para $base\SIMULADOR CNC (os originais continuam la)." } }
    catch { Write-Host "Aviso: nao consegui preparar a pasta SIMULADOR CNC: $($_.Exception.Message)" -ForegroundColor Yellow }
    $dest = (Get-PastasSimulador $base).Programa
    if (-not (Test-Path -LiteralPath $dest)) { $dest = $null }
  }
  if ($dest) {
    $alvo = Join-Path $dest 'Simulador CNC.html'
    $novo = (Get-FileHash -LiteralPath $html).Hash
    # v5.95.0: nao le o arquivo inteiro da rede (1 s ou mais pela rede) quando tamanho e data batem com a ultima copia/conferencia
    $marca = Join-Path ([Environment]::GetFolderPath('LocalApplicationData')) 'FastSealCreator\copia-w.txt'
    $fw = Get-Item -LiteralPath $alvo -ErrorAction SilentlyContinue
    $sinal = if ($fw) { "$($fw.Length)|$($fw.LastWriteTimeUtc.Ticks)" } else { '' }
    $lembra = if (Test-Path -LiteralPath $marca) { (Get-Content -LiteralPath $marca -Raw).Trim() } else { '' }
    if ($fw -and $lembra -eq "$novo|$sinal") { $velho = $novo }
    else { $velho = if ($fw) { (Get-FileHash -LiteralPath $alvo).Hash } else { '' } }
    if ($novo -ne $velho) { Copy-Item -LiteralPath $html -Destination $alvo -Force; Write-Host "Simulador atualizado na rede ($alvo)" }
    else { Write-Host 'A pasta da rede ja esta com a versao mais nova.' }
    try { $fw = Get-Item -LiteralPath $alvo; Set-Content -LiteralPath $marca "$novo|$($fw.Length)|$($fw.LastWriteTimeUtc.Ticks)" } catch {}
    # 5.469.0: o atualizador tambem fica na rede: PC novo (sem nada baixado) comeca por ele, porque o repositorio privado nao entrega o arquivo solto
    try {
      $atO = Join-Path $App 'Iniciar\atualizar.ps1'; $atD = Join-Path $dest 'atualizar.ps1'
      if (-not (Test-Path -LiteralPath $atD) -or (Get-FileHash -LiteralPath $atD).Hash -ne (Get-FileHash -LiteralPath $atO).Hash) { Copy-Item -LiteralPath $atO -Destination $atD -Force }
    } catch { Write-Host "Aviso: nao copiei o atualizador para a rede: $($_.Exception.Message)" -ForegroundColor Yellow }
  } else { Write-Host "Pasta SIMULADOR CNC\Programa nao encontrada em $base (nao copiei)." -ForegroundColor Yellow }
} catch { Write-Host "Nao consegui copiar para a pasta da rede: $($_.Exception.Message)" -ForegroundColor Yellow }

# 1a) 5.321.6 (usuario 17/12/2026: "quero que atualiza a pasta I igual faz na W"): a pasta antiga (PROGRAMACAO\PADRONIZACAO\
#     Arruela Padronizada, onde fica o Fast.bat) tambem recebe o Simulador novo, como era na W: (estava parada na 5.233.1)
try {
  if (Test-Path -LiteralPath (Join-Path $base 'Programas_CNC')) {
    $velhas = @(Get-ChildItem -LiteralPath $base -Directory -ErrorAction Stop | Where-Object { $_.Name -like 'PROGRAMA*O' } |
      ForEach-Object { Get-ChildItem -LiteralPath $_.FullName -Directory | Where-Object { $_.Name -like 'PADRONIZA*O' } } |
      ForEach-Object { Join-Path $_.FullName 'Arruela Padronizada' } | Where-Object { Test-Path -LiteralPath $_ })
    foreach ($d in $velhas) {
      $a2 = Join-Path $d 'Simulador CNC.html'; $f2 = Get-Item -LiteralPath $a2 -ErrorAction SilentlyContinue
      $h1 = (Get-FileHash -LiteralPath $html).Hash
      if (-not $f2 -or $f2.Length -ne (Get-Item -LiteralPath $html).Length -or (Get-FileHash -LiteralPath $a2).Hash -ne $h1) {
        Copy-Item -LiteralPath $html -Destination $a2 -Force
        $v2 = Join-Path $App 'VERSION'; if (Test-Path -LiteralPath $v2) { Copy-Item -LiteralPath $v2 -Destination (Join-Path $d 'VERSION') -Force }
        Write-Host "Simulador atualizado na rede ($a2)"
      }
    }
  }
} catch { Write-Host "Nao consegui copiar para a Arruela Padronizada: $($_.Exception.Message)" -ForegroundColor Yellow }

if ($SoCopiar) { exit 0 }

# 1b) 5.319.0: atalhos da Area de Trabalho que ainda abrem a PROJETOS da W: passam a abrir a rede nova (Trocar-AtalhosW)
try {
  if (Get-Command Trocar-AtalhosW -ErrorAction SilentlyContinue) {
    $tr = Trocar-AtalhosW (Get-RaizAtalhos) $App
    if ($tr.Count) { Write-Host "Atalhos da Area de Trabalho trocados da W: para a rede nova:"; $tr | ForEach-Object { Write-Host "  $_" } }
  }
} catch { Write-Host "Aviso: nao consegui trocar os atalhos da W:: $($_.Exception.Message)" -ForegroundColor Yellow }

# 2) servidor: desliga o que estiver rodando (guarda o -Rede do celular, se tinha) e liga o desta versao
# v5.95.0: se o que esta rodando ja e o servidor DESTA versao e responde, deixa ligado (religar custava ~2 s)
# 5.318.0: ... e se ele esta na mesma pasta da rede de agora (ligou antes de a I: aparecer -> religa para ir para a I:)
$url = "http://localhost:$Port"
$ok = $false
$rodando = @(Get-CimInstance Win32_Process -Filter "Name='powershell.exe'" | Where-Object { $_.CommandLine -like '*Servidor Simulador.ps1*' -and $_.CommandLine -notlike '*-Instalar*' -and $_.ProcessId -ne $PID })
if ($rodando.Count -and -not ($rodando | Where-Object { $_.CommandLine -notlike "*$srv*" })) {
  try { $pj = (Invoke-WebRequest "$url/ping" -UseBasicParsing -TimeoutSec 2).Content | ConvertFrom-Json; if (-not $pj.raiz -or $pj.raiz -eq $base) { $ok = $true } } catch {}
}
$rede = $false
if (-not $ok) {
  $rodando | ForEach-Object { if ($_.CommandLine -like '*-Rede*') { $rede = $true }; Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
  if ($rodando.Count) { Start-Sleep -Milliseconds 600 }
}
# 5.362.0 (usuario 22/12/2026: "nao esta aparecendo os programas do fagor"): servidor velho aberto como administrador nao aparece na lista
# acima (o Windows esconde a linha de comando) nem pode ser fechado por aqui; ele segurava a porta, respondia o /ping e o atalho achava
# que era o novo. Agora: se ainda tem alguem respondendo, pede para desligar; se nao desligar, avisa (e usa o que esta ligado).
function Desliga-Velho([string]$url) {   # '' = porta livre; 'velho' = continua ligado
  try { Invoke-WebRequest "$url/ping" -UseBasicParsing -TimeoutSec 2 | Out-Null } catch { return '' }
  try { Invoke-WebRequest "$url/desligar" -Method Post -Headers @{ 'X-Simulador' = '1' } -UseBasicParsing -TimeoutSec 5 | Out-Null } catch { return 'velho' }
  for ($i = 0; $i -lt 60; $i++) { Start-Sleep -Milliseconds 200; try { Invoke-WebRequest "$url/ping" -UseBasicParsing -TimeoutSec 1 | Out-Null } catch { return '' } }
  return 'velho'
}
if (-not $ok -and (Desliga-Velho $url) -eq 'velho') {
  $ok = $true
  Write-Host 'ATENCAO: um servidor antigo do Simulador continua ligado e nao consegui desligar (aberto como administrador?). Reinicie o computador e abra de novo.' -ForegroundColor Yellow
}
# 5.341.0 (usuario 20/12/2026: "salvar programa sem estar conectado a rede"): liga o servidor mesmo sem a pasta da rede - o Simulador
# vem da copia local e o Salvar guarda na fila (grava na rede quando um PC da empresa estiver ligado)
if (-not $ok -and (Test-Path -LiteralPath $srv)) {
  $args2 = "-NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass -File `"$srv`" -Porta $Port" + $(if ($rede) { ' -Rede' } else { '' })
  # 5.344.4 (usuario 21/12/2026: "esta demorando muito para abrir"): com o servidor da 5.343.0 travado a espera chegava a 1,5 min
  # (40 x ping de 2 s). Agora: no maximo 20 s, para na hora se o servidor fechou, e o tempo vai para o log.
  Write-Host 'Ligando o servidor...'
  # 5.347.0 (usuario 22/12/2026): nao ligou -> tenta mais uma vez antes de abrir o arquivo direto (la nao tem a fila sem rede)
  for ($tenta = 1; $tenta -le 2 -and -not $ok; $tenta++) {
  if ($tenta -eq 2) { Write-Host 'O servidor nao respondeu - tentando mais uma vez...'; Get-CimInstance Win32_Process -Filter "Name='powershell.exe'" | Where-Object { $_.CommandLine -like "*$srv*" -and $_.ProcessId -ne $PID } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }; Start-Sleep -Milliseconds 600 }
  $relS = [Diagnostics.Stopwatch]::StartNew()
  $ps = Start-Process powershell.exe -WindowStyle Hidden -PassThru -WorkingDirectory ([Environment]::GetFolderPath('LocalApplicationData')) -ArgumentList $args2
  while (-not $ok -and $relS.ElapsedMilliseconds -lt 20000) {
    Start-Sleep -Milliseconds 200
    try { Invoke-WebRequest "$url/ping" -UseBasicParsing -TimeoutSec 1 | Out-Null; $ok = $true } catch {}
    if (-not $ok -and $ps -and $ps.HasExited) { break }
  }
  }
  if ($ok) { Write-Host ("Servidor ligado ({0:0.0} s)." -f ($relS.ElapsedMilliseconds / 1000)) }
}
# 5.354.0: copia dos programas da I: neste PC comeca ja ao abrir (escondida, processo proprio; o script nao deixa rodar duas juntas)
$copP = Join-Path $PSScriptRoot 'copiar-programas.ps1'
if (Test-Path -LiteralPath $copP) { try { Start-Process powershell.exe -WindowStyle Hidden -WorkingDirectory ([Environment]::GetFolderPath('LocalApplicationData')) -ArgumentList "-NoProfile -ExecutionPolicy Bypass -File `"$copP`"" } catch {} }
# 5.340.0 (usuario 20/12/2026: "cara de aplicativo de verdade"): abre numa janela de aplicativo do Edge (sem abas nem barra de
# endereco, icone proprio na barra de tarefas); sem Edge, abre no navegador padrao como antes
if ($ok) {
  # 5.346.5 (usuario 22/12/2026: "o Simulador esta abrindo pelo navegador"): neste PC o Edge nao existe / da acesso negado e caia
  # no navegador padrao (Chrome, aba comum). Agora: Edge e, sem ele, o Chrome tambem em janela de aplicativo (--app); so sem os
  # dois abre no navegador padrao. Test-Path com acesso negado nao para o script.
  $existe = { param($c) try { [bool]($c -and (Test-Path -LiteralPath $c -ErrorAction Stop)) } catch { $false } }
  $nav = @("${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe", "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe", "$env:LOCALAPPDATA\Microsoft\Edge\Application\msedge.exe",
           "$env:ProgramFiles\Google\Chrome\Application\chrome.exe", "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe", "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe") |
         Where-Object { & $existe $_ } | Select-Object -First 1
  if (-not $abre) { }
  elseif ($nav -and (Get-Command Open-JanelaSimulador -ErrorAction SilentlyContinue)) { Open-JanelaSimulador $nav "--app=$url/" -Ui $tela }
  elseif ($nav) { Start-Process -FilePath $nav -ArgumentList "--app=$url/" } else { Start-Process "$url/" }
  Write-Host 'Simulador aberto.'
}
else {
  Write-Host 'O servidor local nao ligou - abrindo o arquivo direto (vai pedir a pasta PROJETOS).' -ForegroundColor Yellow
  if ($abre) { Start-Process $(if ($alvo) { $alvo } else { $html }) }
  Start-Sleep -Seconds 4
}
