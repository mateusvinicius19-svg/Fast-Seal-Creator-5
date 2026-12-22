# Fast Seal Creator - 5.321.7 (usuario 17/12/2026: "quero que essa pasta [Programas_CNC] atualiza sempre que tiver alteracao,
# ela so atualiza se eu apertar F5"). O Explorer nao atualiza sozinho a Programas_CNC da rede (51 mil arquivos). Este vigia roda
# escondido (tarefa do Windows "FastSealCreator\Atualizar Explorer", ao entrar no Windows; criada pelo atualizar.ps1) e, quando
# um arquivo muda na pasta, faz o mesmo que o F5 nas janelas do Explorer abertas nela. Nao mexe em arquivo nenhum.
# 5.357.0: a mesma mudanca chama o mcs-auto.ps1 (programa salvo pelo Mastor ganha o .txt do MCS 500 na hora; so cria, nunca troca).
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
Liga
$ultimo = Get-Date
while ($true) {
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
