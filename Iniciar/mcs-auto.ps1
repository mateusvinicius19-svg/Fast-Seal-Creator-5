# 5.357.0 (usuario 22/12/2026: "eu salvei esse direto pelo Mastor, tem como assim que eu salvar tambem ja fazer a conversao para o MCS"):
# programa salvo pelo Mastor (.PIT com a linha ;DATE OF FILE:) na Programas_CNC sem o .txt no MCS 500 -> cria o .txt, com a mesma
# conversao do Simulador (fagorToMcs). Chamado pelo vigia da pasta (explorer-auto.ps1, na hora) e pela tarefa de 10 min (atualizar.ps1).
# NUNCA grava por cima de um .txt que ja existe (os operadores editam). So programas salvos depois da 1a vez que rodou neste PC
# (mcs-auto.txt) e no maximo 2 dias. Para um so: mcs-auto.ps1 -So 047193A.  Arquivo so com ASCII (PowerShell 5.1).
param([string]$Raiz = '', [int]$Esperar = 0, [int]$Parado = 10, [string[]]$So = @(), [string]$Marca = '')
$ErrorActionPreference = 'Stop'
$root = Join-Path ([Environment]::GetFolderPath('LocalApplicationData')) 'FastSealCreator'
if (-not $Marca) { $Marca = Join-Path $root 'mcs-auto.txt' }
$enc = [Text.Encoding]::GetEncoding(1252); $inv = [Globalization.CultureInfo]::InvariantCulture
function Log($t) { $t; try { Add-Content -LiteralPath (Join-Path $root 'log.txt') -Value ("{0:dd/MM HH:mm:ss} mcs: {1}" -f (Get-Date), $t) } catch {} }
# igual ao fagorToMcs do Simulador; $null = nao e programa Fagor completo (sem N10 / G92 / intervalo)
function Converte([string]$src) {
  $L = @($src.Replace("`r", '') -split "`n"); $i10 = -1; $i92 = -1; $S = ''; $rep = '0'
  for ($i = 0; $i -lt $L.Count; $i++) {
    if ($i10 -lt 0 -and $L[$i].Trim() -eq 'N10') { $i10 = $i }
    if ($i92 -lt 0 -and $L[$i] -match '^\s*G92\s*Z') { $i92 = $i }
    if (-not $S -and $L[$i] -match '^\s*G97\s*S(\d+)') { $S = $Matches[1] }
    if ($L[$i] -match '\(RPT.*?\)N(\d+)') { $rep = $Matches[1] }
  }
  if ($i10 -lt 0 -or $i92 -le $i10 -or -not $S) { return $null }
  $abs = $true; $z = 0.0; $iv = 0.0
  for ($i = 0; $i -le $i92; $i++) {
    $t = ($L[$i] -replace ';.*$', '' -replace '\(.*?\)', '').ToUpperInvariant()
    if ($t -match '\bG91\b') { $abs = $false }; if ($t -match '\bG90\b') { $abs = $true }
    if ($t -match 'Z(-?[\d.]+)') { $v = [double]::Parse($Matches[1], $inv); if ($i -eq $i92) { $iv = $v - $z } elseif ($abs) { $z = $v } else { $z += $v } }
  }
  if (-not ($iv -gt 0)) { return $null }
  $corpo = @($L[($i10 + 1)..($i92 - 1)] | ForEach-Object { $_.Trim() } | Where-Object { $_ -and $_ -ne ';' } | ForEach-Object { $c = $_.IndexOf(';'); if ($c -ge 0) { ':' + $_.Substring(0, $c) + $_.Substring($c).Replace(':', '') } else { ':' + $_ } })   # 5.371.3: ':' no comentario da alarme no MCS
  $txt = @('MCS ENGENHARIA                  SERIE 500', ':%0.2104', ':CYC CALL    0', ':;(EXTERNA)', ':CYC CALL    2  M 39   M 69   ', ' T     7 D     7',
    ':0004.G95', ':G54', ":G97 S$S M3", ':G0 Z100', ':LBS SET1') + $corpo + @(':G0 Z100', ':CYC CALL 4 ',
    ("`tZ" + [Math]::Round($iv, 3).ToString($inv) + ';(INTERVALO PE' + [char]0xC7 + 'A)'), ':LBS SET 0', ":LBR CALL 1 REP$rep", ':G00 X250 Z100', ':M05', ':M30', ':')
  return ($txt -join "`r`n") + "`r`n"
}
$mx = New-Object Threading.Mutex $false, 'FastSealMcsAuto'
$tem = $false; try { $tem = $mx.WaitOne(60000) } catch [Threading.AbandonedMutexException] { $tem = $true }
if (-not $tem) { return }
try {
  $agora = Get-Date; $desde = $agora
  if (Test-Path -LiteralPath $Marca) { try { $desde = [DateTime]::Parse([IO.File]::ReadAllText($Marca).Trim(), $inv) } catch {} }
  else { [IO.File]::WriteAllText($Marca, $agora.AddMinutes(-2).ToString('s', $inv)); $desde = $agora.AddMinutes(-2) }
  if ($desde -lt $agora.AddDays(-2)) { $desde = $agora.AddDays(-2) }
  if ($Esperar) { Start-Sleep -Seconds $Esperar }   # o Simulador grava o .PIT e logo depois o .txt dele: espera
  if (-not $Raiz) { . (Join-Path $PSScriptRoot 'pasta-rede.ps1'); $Raiz = Get-RaizProjetos }
  if (-not $Raiz) { return }
  $cnc = Join-Path $Raiz 'Programas_CNC'; $mcs = Join-Path $cnc 'MCS 500'
  if (-not [IO.Directory]::Exists($mcs)) { return }
  for ($vez = 1; $vez -le 4; $vez++) {
    $falta = $false
    $L = if ($So.Count) { @($So | ForEach-Object { [IO.FileInfo](Join-Path $cnc (($_ -replace '\.PIT$', '') + '.PIT')) } | Where-Object Exists) }
         else { @([IO.DirectoryInfo]::new($cnc).EnumerateFiles('*.PIT') | Where-Object { $_.LastWriteTime -gt $desde -or $_.CreationTime -gt $desde }) }
    foreach ($f in $L) {
      $para = Join-Path $mcs (($f.BaseName -replace '^0+(?=\d)', '') + '.txt')
      if ([IO.File]::Exists($para)) { continue }
      try {
        $h = $null; try { $h = [IO.File]::Open($f.FullName, 'Open', 'Read', 'Read') } catch { $falta = $true; continue }   # ainda gravando
        try { $m = New-Object IO.MemoryStream; $h.CopyTo($m); $src = $enc.GetString($m.ToArray()) } finally { $h.Close() }
        if ($src -notmatch '(?m)^\s*;DATE OF FILE:') { continue }
        $idade = ((Get-Date) - $(if ($f.LastWriteTime -gt $f.CreationTime) { $f.LastWriteTime } else { $f.CreationTime })).TotalSeconds
        if (-not $So.Count -and $idade -ge 0 -and $idade -lt $Parado) { $falta = $true; continue }
        $txt = Converte $src
        if (-not $txt) { if ($vez -eq 1 -and ($So.Count -or $idade -lt 900)) { Log "nao converti $($f.Name): faltou N10, G97 S ou G92" }; continue }
        $tmp = "$para.$PID.criando"
        try { [IO.File]::WriteAllText($tmp, $txt, $enc); [IO.File]::Move($tmp, $para); Log "criado MCS 500\$([IO.Path]::GetFileName($para)) de $($f.Name)" }   # Move nunca grava por cima
        catch { try { [IO.File]::Delete($tmp) } catch {}; if (-not [IO.File]::Exists($para)) { throw } }
      } catch { Log "erro em $($f.Name): $($_.Exception.Message)" }
    }
    if (-not $falta) { break }
    if ($vez -lt 4) { Start-Sleep -Seconds ([Math]::Max(2, $Parado)) }
  }
} finally { $mx.ReleaseMutex(); $mx.Dispose() }
