# Fast Seal Creator - 5.321.7 (usuario 17/12/2026: "quero que essa pasta [Programas_CNC] atualiza sempre que tiver alteracao,
# ela so atualiza se eu apertar F5"). O Explorer nao atualiza sozinho a Programas_CNC da rede (51 mil arquivos). Este vigia roda
# escondido (tarefa do Windows "FastSealCreator\Atualizar Explorer", ao entrar no Windows; criada pelo atualizar.ps1) e, quando
# um arquivo muda na pasta, faz o mesmo que o F5 nas janelas do Explorer abertas nela. Nao mexe em arquivo nenhum.
# 5.357.0: a mesma mudanca chama o mcs-auto.ps1 (programa salvo pelo Mastor ganha o .txt do MCS 500 na hora; so cria, nunca troca).
# 5.378.0 (usuario 23/12/2026: "quero que seja enviado ja na hora"): olha tambem a pasta "Enviar para a I" da Area de Trabalho (so no PC
# que tem ela) e chama o enviar-para-i.ps1 poucos segundos depois de o arquivo ser salvo; a tarefa de 10 min continua como reserva.
# Arquivo so com ASCII (PowerShell 5.1).
param([string[]]$Pastas = @('Programas_CNC'), [int]$Seg = 3)
$ErrorActionPreference = 'Continue'
$mx = New-Object Threading.Mutex($false, 'Local\FastSealCreator-ExplorerAuto')
if (-not $mx.WaitOne(0)) { exit 0 }   # ja tem um rodando
$root = Join-Path ([Environment]::GetFolderPath('LocalApplicationData')) 'FastSealCreator'
$log = Join-Path $root 'log.txt'
function Log($t) { try { Add-Content -LiteralPath $log -Value ("{0:dd/MM HH:mm:ss} explorer: {1}" -f (Get-Date), $t) } catch {} }

# pasta PROJETOS da rede (mesma regra do abrir.ps1)
$base = $null
$pr = Join-Path $PSScriptRoot 'pasta-rede.ps1'
$sh = New-Object -ComObject Shell.Application
$w = @{}      # caminho -> FileSystemWatcher
$marca = @{}  # caminho -> data da pasta (para quando o aviso da rede nao chega)
function Liga {
  if (-not $script:base) { try { . $pr; $script:base = Get-RaizProjetos } catch {} }
  if (-not $script:base) { return }
  foreach ($p in $Pastas) {
    $d = Join-Path $script:base $p
    if ($w.ContainsKey($d) -or -not (Test-Path -LiteralPath $d)) { continue }
    try {
      $f = New-Object IO.FileSystemWatcher $d; $f.InternalBufferSize = 65536; $f.IncludeSubdirectories = $false
      $f.NotifyFilter = [IO.NotifyFilters]'FileName, DirectoryName, LastWrite, Size'; $f.EnableRaisingEvents = $true
      $w[$d] = $f; $marca[$d] = (Get-Item -LiteralPath $d).LastWriteTimeUtc; Log "vigiando $d"
    } catch { Log "nao vigiei $d : $($_.Exception.Message)" }
  }
}
# janela do Explorer aberta na pasta (I:\..., \\ad\..., W:\...): compara pelo fim do caminho
function Atualiza([string]$nome) {
  $n = 0
  foreach ($j in @($sh.Windows())) {
    try {
      $u = [uri]$j.LocationURL; if (-not $u.IsFile) { continue }
      $lp = $u.LocalPath.TrimEnd('\')
      if ($lp -like "*\$nome") { $j.Refresh(); $n++ }
    } catch {}
  }
  if ($env:FSC_EXPLORER_TESTE) { Log "mudou $nome -> $n janela(s) atualizada(s)" }
}
$mcsPs = Join-Path $PSScriptRoot 'mcs-auto.ps1'; $mcsQuer = $false; $mcsP = $null   # um de cada vez; mudou no meio = roda de novo depois
# pasta "Enviar para a I": arquivo esperando -> envia; continua la (aberto, rede fora) -> tenta de novo a cada 60 s
$envDir = Join-Path ([Environment]::GetFolderPath('Desktop')) 'Enviar para a I'; $envP = $null; $envFeito = ''; $envHora = [DateTime]::MinValue; $envVisto = ''
function Envia-Pasta {
  try {
    if (-not [IO.Directory]::Exists($envDir) -or ($script:envP -and -not $script:envP.HasExited)) { return }
    $fs = @(); foreach ($s in 'Programas_CNC', 'MCS 500', 'DESENHOS') { $d = Join-Path $envDir $s; if ([IO.Directory]::Exists($d)) { $fs += [IO.DirectoryInfo]::new($d).GetFiles('*', 'AllDirectories') } }
    $fs = @($fs | Where-Object { -not ($_.Name -like '~$*' -or $_.Name -in 'Thumbs.db', 'desktop.ini' -or $_.Extension -in '.tmp', '.lck', '.dwl', '.dwl2') })
    if (-not $fs.Count) { $script:envVisto = ''; $script:envFeito = ''; return }
    $ass = (@($fs | ForEach-Object { "$($_.FullName)|$($_.Length)|$($_.LastWriteTimeUtc.Ticks)" }) | Sort-Object) -join "`n"
    if ($ass -ne $script:envVisto) { $script:envVisto = $ass; return }   # ainda mudando: olha de novo na proxima volta
    $novo = ($fs | ForEach-Object { if ($_.LastWriteTime -gt $_.CreationTime) { $_.LastWriteTime } else { $_.CreationTime } } | Sort-Object | Select-Object -Last 1)
    $idade = ((Get-Date) - $novo).TotalSeconds; if ($idade -ge 0 -and $idade -lt 6) { return }
    if ($ass -eq $script:envFeito -and ((Get-Date) - $script:envHora).TotalSeconds -lt 60) { return }
    $sha = Join-Path $root 'sha.txt'; if (-not (Test-Path -LiteralPath $sha)) { return }
    $ps = Join-Path $root ('app-' + ([IO.File]::ReadAllText($sha).Trim()).Substring(0, 10) + '\Iniciar\enviar-para-i.ps1'); if (-not (Test-Path -LiteralPath $ps)) { return }
    $script:envFeito = $ass; $script:envHora = Get-Date
    $script:envP = Start-Process powershell.exe -PassThru -WindowStyle Hidden -WorkingDirectory $root -ArgumentList "-NoProfile -ExecutionPolicy Bypass -File `"$ps`" -Parado 5 -Registrar"
  } catch { if ("$_" -ne $script:envErro) { $script:envErro = "$_"; Log "enviar para a I: $_" } }
}
$envErro = ''
Liga
$ultimo = Get-Date
while ($true) {
  Envia-Pasta
  if ($mcsQuer -and (-not $mcsP -or $mcsP.HasExited)) {
    $mcsQuer = $false
    try { if (Test-Path -LiteralPath $mcsPs) { $mcsP = Start-Process powershell.exe -PassThru -WindowStyle Hidden -WorkingDirectory $root -ArgumentList "-NoProfile -ExecutionPolicy Bypass -File `"$mcsPs`" -Esperar 10" } } catch { Log "mcs-auto: $($_.Exception.Message)" }
  }
  $mudou = @{}
  foreach ($d in @($w.Keys)) {
    $r = $w[$d].WaitForChanged([IO.WatcherChangeTypes]::All, 200)
    if (-not $r.TimedOut) { $mudou[$d] = $true }
  }
  if (((Get-Date) - $ultimo).TotalSeconds -ge 10) {
    $ultimo = Get-Date
    Liga   # rede voltou / I: apareceu depois
    # reserva: o aviso da rede pode nao chegar (pasta muito grande) -> confere a data da pasta
    foreach ($d in @($w.Keys)) { try { $t = (Get-Item -LiteralPath $d).LastWriteTimeUtc; if ($t -ne $marca[$d]) { $marca[$d] = $t; $mudou[$d] = $true } } catch {} }
  }
  if ($mudou.Count) {
    $mcsQuer = $true
    Start-Sleep -Seconds $Seg   # junta varias gravacoes seguidas (programa + .txt do MCS)
    foreach ($d in @($w.Keys)) { while (-not $w[$d].WaitForChanged([IO.WatcherChangeTypes]::All, 50).TimedOut) {} ; try { $marca[$d] = (Get-Item -LiteralPath $d).LastWriteTimeUtc } catch {} }
    foreach ($d in $mudou.Keys) { Atualiza (Split-Path -Leaf $d) }
    # o que chegou atrasado da mesma gravacao nao pede outro F5
    Start-Sleep -Seconds 1
    foreach ($d in @($w.Keys)) { while (-not $w[$d].WaitForChanged([IO.WatcherChangeTypes]::All, 50).TimedOut) {} ; try { $marca[$d] = (Get-Item -LiteralPath $d).LastWriteTimeUtc } catch {} }
    $ultimo = Get-Date
  }
  if (-not $w.Count) { Start-Sleep -Seconds 5 }
}
