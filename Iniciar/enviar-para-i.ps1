# 5.348.0 (usuario 22/12/2026: "e se for um item que eu nao faca pelo Simulador?" / "sim, mas nao e nesse PC, e no outro"):
# pasta "Enviar para a I" na Area de Trabalho, para programas e desenhos feitos FORA do Simulador quando a rede esta fora.
# So existe no PC em que foi criada (-Criar, pelo instalar-enviar.ps1). A tarefa do Windows de 10 min (atualizar.ps1 -Sincronizar)
# roda este arquivo: com a rede de volta, copia para PROJETOS e guarda o original em "Ja enviados". NUNCA grava por cima nem apaga:
# nome que ja existe na rede com outro conteudo vai para "Conferir" (o .PIT e o .txt do mesmo numero vao juntos).
# 5.378.0: o vigia (explorer-auto.ps1) tambem chama, na hora que o arquivo e salvo (-Parado 5 -Registrar = escreve no log.txt).
# Arquivo so com ASCII (PowerShell 5.1).
param([switch]$Criar, [string]$Pasta = '', [string]$Raiz = '', [int]$Parado = 60, [switch]$SemAviso, [switch]$Registrar)
$ErrorActionPreference = 'Stop'
if (-not $Pasta) { $Pasta = Join-Path ([Environment]::GetFolderPath('Desktop')) 'Enviar para a I' }
$leia = @(
  'ENVIAR PARA A I - programas e desenhos feitos FORA do Simulador (ex.: Mastor).', '',
  'Programas_CNC  -> os .PIT', 'MCS 500        -> os .txt do MCS', 'DESENHOS       -> dentro da pasta do perfil, igual na I: (ex.: DESENHOS\PSE 106\...)', '',
  'Com a rede ligada, o PC copia sozinho para a I: em poucos segundos e o arquivo passa para "Ja enviados". Sem rede, ele espera e vai quando ela voltar.',
  'Ja existe na I: um arquivo diferente com o mesmo nome -> nao grava por cima: fica em "Conferir". Troque o numero e ponha de novo na pasta.',
  'Arquivo aberto em outro programa espera fechar. Fora dessas pastas nao e enviado (veja SITUACAO.txt).',
  'O ARGUS nao e preenchido por aqui.') -join "`r`n"
if ($Criar) {
  foreach ($d in 'Programas_CNC', 'MCS 500', 'DESENHOS', 'Conferir', 'Ja enviados') { [IO.Directory]::CreateDirectory((Join-Path $Pasta $d)) | Out-Null }
  [IO.File]::WriteAllText((Join-Path $Pasta 'LEIA-ME.txt'), $leia)
}
if (-not [IO.Directory]::Exists($Pasta)) { return }
try { $lm = Join-Path $Pasta 'LEIA-ME.txt'; if ([IO.File]::Exists($lm) -and [IO.File]::ReadAllText($lm) -ne $leia) { [IO.File]::WriteAllText($lm, $leia) } } catch {}
$mx = New-Object Threading.Mutex $false, 'FastSealEnviarParaI'
$tem = $false; try { $tem = $mx.WaitOne(0) } catch [Threading.AbandonedMutexException] { $tem = $true }
if (-not $tem) { return }
try {
  if (-not $Raiz) { . (Join-Path $PSScriptRoot 'pasta-rede.ps1'); $Raiz = Get-RaizProjetos }
  $sit = Join-Path $Pasta 'SITUACAO.txt'
  $mapa = @(@('Programas_CNC', (Join-Path $Raiz 'Programas_CNC')), @('MCS 500', (Join-Path $Raiz 'Programas_CNC\MCS 500')), @('DESENHOS', (Join-Path $Raiz 'DESENHOS')))
  $agora = Get-Date; $L = @(); $fora = @(); $espera = @()
  $lixo = { param($f) $f.Name -like '~$*' -or $f.Name -in 'Thumbs.db', 'desktop.ini', 'lockfile.lck' -or $f.Extension -in '.tmp', '.lck', '.dwl', '.dwl2' }
  foreach ($f in [IO.DirectoryInfo]::new($Pasta).GetFiles()) { if (-not (& $lixo $f) -and $f.Name -notin 'LEIA-ME.txt', 'SITUACAO.txt') { $fora += $f.Name } }
  foreach ($m in $mapa) {
    $de = Join-Path $Pasta $m[0]; if (-not [IO.Directory]::Exists($de)) { continue }
    foreach ($f in [IO.DirectoryInfo]::new($de).GetFiles('*', 'AllDirectories')) {
      if (& $lixo $f) { continue }
      $rel = $f.FullName.Substring($de.Length + 1)
      if ($m[0] -eq 'DESENHOS' -and -not $rel.Contains('\')) { $fora += "DESENHOS\$rel (ponha na pasta do perfil)"; continue }
      $solto = $f.LastWriteTime -lt $agora.AddSeconds(-$Parado) -and $f.CreationTime -lt $agora.AddSeconds(-$Parado)
      if ($solto) { try { $h = [IO.File]::Open($f.FullName, 'Open', 'Read', 'None'); $h.Close() } catch { $solto = $false } }
      $num = if ($m[0] -ne 'DESENHOS') { [IO.Path]::GetFileNameWithoutExtension($f.Name).TrimStart('0').ToUpperInvariant() } else { '' }
      $L += [pscustomobject]@{ f = $f.FullName; g = $m[0]; rel = $rel; para = (Join-Path $m[1] $rel); num = $num; solto = $solto; st = '' }
    }
  }
  $ok = @(); $conf = @(); $err = @()
  $rede = [IO.Directory]::Exists((Join-Path $Raiz 'Programas_CNC')) -and [IO.Directory]::Exists((Join-Path $Raiz 'DESENHOS'))
  $guarda = { param($x, $onde)   # move o original (nao apaga; nome repetido ganha a hora)
    $to = Join-Path (Join-Path $Pasta $onde) (Join-Path $x.g $x.rel); [IO.Directory]::CreateDirectory([IO.Path]::GetDirectoryName($to)) | Out-Null
    if ([IO.File]::Exists($to)) { $to = Join-Path ([IO.Path]::GetDirectoryName($to)) ([IO.Path]::GetFileNameWithoutExtension($to) + (Get-Date -Format ' ddMM-HHmmssfff') + [IO.Path]::GetExtension($to)) }
    [IO.File]::Move($x.f, $to) }
  $igual = { param($a, $b) (Get-Item -LiteralPath $a).Length -eq (Get-Item -LiteralPath $b).Length -and (Get-FileHash -LiteralPath $a).Hash -eq (Get-FileHash -LiteralPath $b).Hash }
  if ($rede -and $L.Count) {
    # programa: o .PIT e o .txt do mesmo numero vao juntos (um aberto segura o outro; um repetido na rede leva os dois para Conferir)
    $presos = @($L | Where-Object { -not $_.solto -and $_.num } | ForEach-Object num)
    foreach ($x in $L) { if (-not $x.solto -or ($x.num -and $presos -contains $x.num)) { $x.st = 'espera'; $espera += "$($x.g)\$($x.rel)" } }
    foreach ($x in $L) { if (-not $x.st) { try { if ([IO.File]::Exists($x.para)) { $x.st = if (& $igual $x.f $x.para) { 'igual' } else { 'conferir' } } } catch { $x.st = 'erro'; $err += "$($x.g)\$($x.rel): $($_.Exception.Message)" } } }
    $rep = @($L | Where-Object { $_.st -eq 'conferir' -and $_.num } | ForEach-Object num)
    foreach ($x in $L) {
      if ($x.st -in 'espera', 'erro') { continue }
      $nome = "$($x.g)\$($x.rel)"
      try {
        if ($x.st -eq 'conferir' -or ($x.num -and $rep -contains $x.num)) { & $guarda $x 'Conferir'; $conf += $nome; continue }
        if ($x.st -ne 'igual') {
          [IO.Directory]::CreateDirectory([IO.Path]::GetDirectoryName($x.para)) | Out-Null
          $t = $x.para + '.enviando'   # copia com outro nome, confere e so entao poe o nome certo (Move nunca grava por cima)
          [IO.File]::Copy($x.f, $t, $true)
          try { if (-not (& $igual $x.f $t)) { throw 'a copia na rede ficou diferente' }; [IO.File]::Move($t, $x.para) } catch { try { [IO.File]::Delete($t) } catch {}; throw }
        }
        & $guarda $x ('Ja enviados\' + (Get-Date -Format 'yyyy-MM-dd')); $ok += $nome
      } catch { $err += "${nome}: $($_.Exception.Message)" }
    }
  }
  $faltam = @(); $dc = Join-Path $Pasta 'Conferir'; if ([IO.Directory]::Exists($dc)) { $faltam = @([IO.Directory]::GetFiles($dc, '*', 'AllDirectories') | ForEach-Object { $_.Substring($dc.Length + 1) }) }
  $r = @("Conferido em $(Get-Date -Format 'dd/MM/yyyy HH:mm') - rede: $(if ($rede) { "conectada ($Raiz)" } else { 'FORA (os arquivos esperam aqui)' })")
  if (-not $rede -and $L.Count) { $r += '', "Esperando a rede: $($L.Count) arquivo(s)" }
  foreach ($b in @('Enviados agora', $ok), @('CONFERIR - ja existe na I: outro arquivo com esse nome (nao gravei por cima)', $faltam), @('Esperando (aberto ou acabou de ser salvo)', $espera), @('NAO ENVIADOS - fora das pastas certas', $fora), @('Deu erro (tenta de novo sozinho)', $err)) { if ($b[1].Count) { $r += '', "$($b[0]):"; $r += $b[1] | ForEach-Object { "  $_" } } }
  [IO.File]::WriteAllText($sit, ($r -join "`r`n"), (New-Object Text.UTF8Encoding $true))
  if ($ok.Count -or $conf.Count -or $err.Count) {
    $res = "enviar para a I: $($ok.Count) enviado(s), $($conf.Count) para conferir, $($err.Count) com erro"; $res
    if ($Registrar) { try { Add-Content -LiteralPath (Join-Path ([Environment]::GetFolderPath('LocalApplicationData')) 'FastSealCreator\log.txt') -Value ("{0:dd/MM HH:mm:ss} na hora: {1}" -f (Get-Date), $res) } catch {} }
  }
  if (-not $SemAviso -and ($ok.Count -or $conf.Count)) { try {
    Add-Type -AssemblyName System.Windows.Forms, System.Drawing
    $n = New-Object Windows.Forms.NotifyIcon; $n.Icon = [Drawing.SystemIcons]::Information; $n.Visible = $true
    $n.ShowBalloonTip(10000, 'Enviar para a I', "$($ok.Count) arquivo(s) enviado(s) para a I:." + $(if ($conf.Count) { "`n$($conf.Count) ja existe(m) la: veja a pasta Conferir." }), $(if ($conf.Count) { 'Warning' } else { 'Info' }))
    Start-Sleep -Seconds 8; $n.Dispose() } catch {} }
} finally { $mx.ReleaseMutex(); $mx.Dispose() }
