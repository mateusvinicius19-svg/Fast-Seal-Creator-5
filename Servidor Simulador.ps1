# Servidor local do Simulador CNC (v5.11.0) — deixa as pastas FIXAS: o Simulador aberto por http://localhost:8765
# grava direto na pasta PROJETOS da rede (Programas_CNC, MCS 500, DESENHOS) sem o navegador pedir pasta/permissão.
# 5.318.0 (usuário 15/12/2026: a W: migrou para a I: de vez): a pasta sai do pasta-rede.json (Iniciar\pasta-rede.ps1) — a
# primeira da lista que tem Programas_CNC e DESENHOS (\\ad\projetos, depois I:). O /ping diz qual ficou ("raiz").
# Os arquivos do Simulador ficam em PROJETOS\SIMULADOR CNC (Programa, Cadastros, Historico, ARGUS, Documentos, Para conferir);
# ao ligar, copia uma vez (sem mover nem apagar) o que estava nos lugares antigos (Copiar-PastasAntigas).
# Uso:
#   powershell -ExecutionPolicy Bypass -File "Servidor Simulador.ps1" -Instalar   -> liga junto com o Windows + atalho na área de trabalho
#   ... -Instalar -Rede  (PowerShell como ADMINISTRADOR) -> também no CELULAR, pelo Wi-Fi da empresa, com senha
#        (cria na área de trabalho "Simulador no celular.txt" com o link; abra esse link uma vez no celular)
#   powershell -ExecutionPolicy Bypass -File "Servidor Simulador.ps1" -Desinstalar
#   powershell -ExecutionPolicy Bypass -File "Servidor Simulador.ps1"             -> roda agora (janela aberta; fechar = desliga)
# Segurança: só dentro de PROJETOS, não apaga nada (5.363.0: o Administrador manda programas para SIMULADOR CNC\Programas apagados), recusa pedidos vindos de outros sites; sem -Rede só o próprio PC;
# 5.347.0 (usuário 22/12/2026, sem a I: das 15h às 8h45): ligado sem rede, procura a pasta de novo a cada 15 s ($S['raiz']) e volta a gravar
# sozinho; e guarda uma cópia do que foi salvo sem rede na Área de Trabalho, em "Programas sem rede" (/local/...).
# com -Rede, outro aparelho só entra com a senha (cookie gravado ao abrir o link /entrar?k=SENHA).
# v5.87.0 (usuário 20/11/2026, 3 PCs + Kuru): atende vários pedidos ao mesmo tempo (um pedido preso no W: não segura os
# outros) e se religa sozinho: o processo "vigia" liga o servidor (-Filho) e, se ele cair, liga de novo em 3 s.
param([switch]$Instalar, [switch]$Desinstalar, [switch]$Rede, [int]$Porta = 8765, [switch]$Filho)
$ErrorActionPreference = 'Stop'
$ROOT = 'I:\'
$pr = Join-Path $PSScriptRoot 'Iniciar\pasta-rede.ps1'
if (Test-Path -LiteralPath $pr) { try { . $pr; $ROOT = Get-RaizProjetos } catch { } }
$SIM  = Join-Path $ROOT 'SIMULADOR CNC\Programa\Simulador CNC.html'
if (-not $Instalar -and -not $Desinstalar) { try { [void](Copiar-PastasAntigas $ROOT) } catch { } }
$me   = $MyInvocation.MyCommand.Path
$lnk  = Join-Path ([Environment]::GetFolderPath('Startup')) 'Servidor Simulador CNC.lnk'
$url  = Join-Path ([Environment]::GetFolderPath('Desktop')) 'Simulador CNC (fixo).url'
$cel  = Join-Path ([Environment]::GetFolderPath('Desktop')) 'Simulador no celular.txt'
$DATA = Join-Path $env:APPDATA 'SimuladorCNC'; $TOKF = Join-Path $DATA 'senha.txt'
function IsAdmin { ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator) }
function Token {
  if (-not (Test-Path -LiteralPath $TOKF)) { New-Item -ItemType Directory -Force $DATA | Out-Null
    $b = New-Object byte[] 12; [Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($b); [IO.File]::WriteAllText($TOKF, (($b | ForEach-Object { $_.ToString('x2') }) -join '')) }
  return ([IO.File]::ReadAllText($TOKF)).Trim()
}

if ($Desinstalar) {
  Remove-Item -LiteralPath $lnk, $url, $cel -ErrorAction SilentlyContinue
  if (IsAdmin) { netsh http delete urlacl url=http://+:$Porta/ | Out-Null; Remove-NetFirewallRule -DisplayName 'Simulador CNC' -ErrorAction SilentlyContinue }
  Get-CimInstance Win32_Process -Filter "Name='powershell.exe'" | Where-Object { $_.CommandLine -like '*Servidor Simulador.ps1*' -and $_.ProcessId -ne $PID } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force }
  'Servidor removido do inicio do Windows e desligado.'; return
}
if ($Instalar) {
  if ($Rede) {
    if (-not (IsAdmin)) { Write-Warning 'Para o celular (-Rede): abra o PowerShell como ADMINISTRADOR (botao direito > Executar como administrador) e rode de novo.'; return }
    netsh http delete urlacl url=http://+:$Porta/ 2>$null | Out-Null
    netsh http add urlacl url=http://+:$Porta/ sddl='D:(A;;GX;;;WD)' | Out-Null   # WD = todos os usuarios (vale em Windows em portugues)
    Remove-NetFirewallRule -DisplayName 'Simulador CNC' -ErrorAction SilentlyContinue
    New-NetFirewallRule -DisplayName 'Simulador CNC' -Direction Inbound -Protocol TCP -LocalPort $Porta -Action Allow -Profile Domain, Private | Out-Null
    $k = Token
    $ips = @(Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.IPAddress -notlike '127.*' -and $_.IPAddress -notlike '169.254.*' } | ForEach-Object IPAddress)
    $txt = "Simulador CNC no celular (mesmo Wi-Fi da empresa, PC ligado).`r`nAbra UMA VEZ no celular e salve nos favoritos:`r`n`r`n" + (($ips | ForEach-Object { "  http://$($_):$Porta/entrar?k=$k" }) -join "`r`n") + "`r`n`r`nNao passe este link para ninguem: quem tiver ele grava no W:.`r`nPara trocar a senha: apague $TOKF e rode -Instalar -Rede de novo.`r`n"
    [IO.File]::WriteAllText($cel, $txt); $txt
  }
  Get-CimInstance Win32_Process -Filter "Name='powershell.exe'" | Where-Object { $_.CommandLine -like '*Servidor Simulador.ps1*' -and $_.CommandLine -notlike '*-Instalar*' -and $_.ProcessId -ne $PID } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force }
  $sh = New-Object -ComObject WScript.Shell
  $s = $sh.CreateShortcut($lnk); $s.TargetPath = "$env:WINDIR\System32\WindowsPowerShell\v1.0\powershell.exe"
  $s.Arguments = "-NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass -File `"$me`" -Porta $Porta" + $(if ($Rede) { ' -Rede' } else { '' }); $s.WindowStyle = 7; $s.Save()
  [IO.File]::WriteAllText($url, "[InternetShortcut]`r`nURL=http://localhost:$Porta/`r`n")
  Start-Process -WindowStyle Hidden -FilePath $s.TargetPath -ArgumentList $s.Arguments
  Start-Sleep -Seconds 2; Start-Process "http://localhost:$Porta/"
  "Instalado: liga junto com o Windows ($lnk). Atalho na area de trabalho: 'Simulador CNC (fixo)' -> http://localhost:$Porta/"; return
}

# ---- vigia (v5.87.0): liga o servidor de verdade (-Filho) na mesma janela e religa se ele cair ----
# Saida 0 = desligado de proposito, 2 = porta ocupada (outro servidor ja esta ligado): nao religa.
# Antes de religar espera 3 s e confere: se outro servidor ja responde (o "Abrir Simulador" ligou a versao nova) ou se
# este arquivo sumiu (versao velha apagada pelo atualizador), para. 5 quedas seguidas em menos de 30 s = para.
if (-not $Filho) {
  $argF = "-NoProfile -ExecutionPolicy Bypass -File `"$me`" -Porta $Porta -Filho" + $(if ($Rede) { ' -Rede' } else { '' })
  $rapidas = 0
  while ($true) {
    $t0 = Get-Date
    $p = Start-Process powershell.exe -ArgumentList $argF -NoNewWindow -PassThru -Wait
    if ($p.ExitCode -eq 0 -or $p.ExitCode -eq 2) { break }
    if (((Get-Date) - $t0).TotalSeconds -lt 30) { $rapidas++ } else { $rapidas = 0 }
    if ($rapidas -ge 5) { Write-Warning 'O servidor caiu 5 vezes seguidas: parei de religar. Abra o Simulador de novo pelo atalho.'; break }
    Start-Sleep -Seconds 3
    if (-not (Test-Path -LiteralPath $me)) { break }
    $outro = $false; try { Invoke-WebRequest "http://localhost:$Porta/ping" -UseBasicParsing -TimeoutSec 2 | Out-Null; $outro = $true } catch {}
    if ($outro) { break }
    "$(Get-Date -Format 'dd/MM HH:mm:ss') servidor caiu (saida $($p.ExitCode)) - religando"
  }
  return
}

$enc = New-Object Text.UTF8Encoding $false
function Send($ctx, [int]$code, [byte[]]$bytes, [string]$type) {
  $r = $ctx.Response; $r.StatusCode = $code; $r.ContentType = $type; $r.Headers['Cache-Control'] = 'no-store'
  $r.ContentLength64 = $bytes.Length; $r.OutputStream.Write($bytes, 0, $bytes.Length); $r.OutputStream.Close()
}
function SendText($ctx, [int]$code, [string]$t, [string]$type = 'text/plain; charset=utf-8') { Send $ctx $code $enc.GetBytes($t) $type }
function JStr([string]$s) { '"' + ($s -replace '\\', '\\' -replace '"', '\"') + '"' }
function Arg($ctx, [string]$name) {   # le a query a mao (UnescapeDataString decodifica UTF-8: PÇ, PROGRAMAÇÃO)
  foreach ($kv in $ctx.Request.Url.Query.TrimStart('?').Split('&')) { $i = $kv.IndexOf('='); if ($i -gt 0 -and $kv.Substring(0, $i) -eq $name) { return [Uri]::UnescapeDataString($kv.Substring($i + 1).Replace('+', ' ')) } }
  return ''
}
function Full([string]$rel) {
  $rel = $rel.Replace('/', '\').Trim('\')
  if ($rel -match '(^|\\)\.\.?(\\|$)' -or $rel.Contains(':') -or $rel.IndexOfAny([IO.Path]::GetInvalidPathChars()) -ge 0) { throw "caminho invalido: $rel" }
  $f = [IO.Path]::GetFullPath([IO.Path]::Combine($ROOT, $rel))
  if (-not ($f.Equals($ROOT, 'OrdinalIgnoreCase') -or $f.StartsWith($ROOT.TrimEnd('\') + '\', 'OrdinalIgnoreCase'))) { throw "fora de PROJETOS: $rel" }   # TrimEnd: raiz do disco (I:\)
  return $f
}

# v5.85.0: a pagina sai da copia LOCAL (o "Simulador CNC.html" ao lado deste script, baixado pelo atualizador) e fica na memoria:
# ler 1,3 MB do W: a cada abertura levava ~1,8 s. Se a do W: for MAIS NOVA (outro PC atualizou), serve a do W: como antes.
$LOCAL = Join-Path $PSScriptRoot 'Simulador CNC.html'
# 5.340.0 (usuario 20/12/2026: "cara de aplicativo de verdade"): manifesto, icones e service worker para instalar como aplicativo
$APPDIR = Join-Path $PSScriptRoot 'app'
$SEMREDE = if ($env:FSC_SEMREDE) { $env:FSC_SEMREDE } else { Join-Path ([Environment]::GetFolderPath('Desktop')) 'Programas sem rede' }
# 5.351.0: copia dos programas da rede neste PC (Iniciar\copiar-programas.ps1), para a tela "Programas da I:"
$PROGS = if ($env:FSC_PROGS) { $env:FSC_PROGS } else { Join-Path ([Environment]::GetFolderPath('LocalApplicationData')) 'FastSealCreator\programas' }
# 5.352.0: botao "Salvar na area de trabalho" da tela Programas da I:
$MESA = if ($env:FSC_MESA) { $env:FSC_MESA } else { [Environment]::GetFolderPath('Desktop') }
$EDITOR = if ($env:FSC_EDITOR) { $env:FSC_EDITOR } else { 'notepad.exe' }
function FullLocal([string]$rel) {   # so dentro de "Programas sem rede"
  $rel = $rel.Replace('/', '\').Trim('\')
  if (-not $rel -or $rel -match '(^|\\)\.\.?(\\|$)' -or $rel.Contains(':') -or $rel.IndexOfAny([IO.Path]::GetInvalidPathChars()) -ge 0) { throw "caminho invalido: $rel" }
  $f = [IO.Path]::GetFullPath([IO.Path]::Combine($SEMREDE, $rel))
  if (-not $f.StartsWith($SEMREDE.TrimEnd('\') + '\', 'OrdinalIgnoreCase')) { throw "fora da pasta: $rel" }
  return $f
}
function SimArquivo {
  $loc = $null; $w = $null
  try { if ([IO.File]::Exists($LOCAL)) { $loc = New-Object IO.FileInfo $LOCAL } } catch {}
  try { if ([IO.File]::Exists($SIM)) { $w = New-Object IO.FileInfo $SIM } } catch {}
  if ($loc -and $w) { if ($w.LastWriteTimeUtc -gt $loc.LastWriteTimeUtc.AddSeconds(2)) { return $w } else { return $loc } }
  if ($loc) { return $loc }; return $w
}

# Um pedido. v5.87.0: roda num dos ate 16 "atendentes" (RunspacePool): enquanto um espera o W:, os outros atendem.
# $S = memoria compartilhada entre os atendentes (pagina guardada).
function Atender($ctx) {
  $ErrorActionPreference = 'Stop'
  $ROOT = $S['raiz']; $SIM = Join-Path $ROOT 'SIMULADOR CNC\Programa\Simulador CNC.html'   # 5.347.0: a pasta de agora (Rede troca quando a rede volta)
  try {
    $q = $ctx.Request; $path = $q.Url.AbsolutePath
    $site = $q.Headers['Sec-Fetch-Site']
    if ($q.IsLocal) {
      if ($q.Url.Host -notin 'localhost', '127.0.0.1') { SendText $ctx 403 'host'; return }   # contra DNS rebinding
    } else {
      # outro aparelho (celular): so com a senha. /entrar?k=SENHA grava o cookie e abre o Simulador
      if ($path -eq '/entrar') {
        if ($KEY -and (Arg $ctx 'k') -eq $KEY) { $ctx.Response.Headers.Add('Set-Cookie', "simk=$KEY; Max-Age=31536000; Path=/; HttpOnly; SameSite=Strict"); $ctx.Response.Redirect('/'); $ctx.Response.Close() }
        else { SendText $ctx 403 'Senha errada. Use o link do arquivo "Simulador no celular.txt" da area de trabalho do PC.' }
        return
      }
      $ck = $q.Cookies['simk']
      if (-not $KEY -or -not $ck -or $ck.Value -ne $KEY) { SendText $ctx 401 'Sem senha. Abra no celular o link do arquivo "Simulador no celular.txt" da area de trabalho do PC.'; return }
    }
    if ($path -eq '/ping') { $ctx.Response.Headers['Access-Control-Allow-Origin'] = '*'; SendText $ctx 200 ('{"ok":true,"raiz":' + (JStr $ROOT) + ',"rede":' + $(if ($null -eq $S['rede']) { 'null' } elseif ($S['rede']) { 'true' } else { 'false' }) + ',"pc":' + (JStr $env:COMPUTERNAME) + '}') 'application/json'; return }
    if ($path -eq '/' -or $path -eq '/index.html') {
      $sf = SimArquivo
      if (-not $sf) { SendText $ctx 404 "Simulador nao encontrado: $SIM"; return }
      $chave = "$($sf.FullName)|$($sf.LastWriteTimeUtc.Ticks)|$($sf.Length)"
      $g = $S['sim']
      if (-not $g -or $g[0] -ne $chave) { $g = @($chave, [IO.File]::ReadAllBytes($sf.FullName)); $S['sim'] = $g }
      Send $ctx 200 $g[1] 'text/html; charset=utf-8'; return
    }
    # 5.340.0: arquivos do aplicativo instalavel (lista fechada; vem da pasta app\ desta versao)
    if ($path -eq '/manifest.webmanifest' -or $path -eq '/sw.js' -or $path -eq '/favicon.ico' -or $path.StartsWith('/app/')) {
      $nm = switch ($path) { '/manifest.webmanifest' { 'manifest.webmanifest' } '/sw.js' { 'sw.js' } '/favicon.ico' { 'favicon.png' } default { $path.Substring(5) } }
      $tp = @{ 'manifest.webmanifest' = 'application/manifest+json'; 'sw.js' = 'text/javascript; charset=utf-8'; 'icon-192.png' = 'image/png'; 'icon-512.png' = 'image/png'; 'icon-maskable-512.png' = 'image/png'; 'favicon.png' = 'image/png' }[$nm]
      $fa = Join-Path $APPDIR $nm
      if (-not $tp -or -not [IO.File]::Exists($fa)) { SendText $ctx 404 'nao existe'; return }
      Send $ctx 200 ([IO.File]::ReadAllBytes($fa)) $tp; return
    }
    # v5.175.0: gravacao direta no ARGUS (argus\Argus.ps1). So neste PC (nunca pelo celular), so o proprio Simulador
    # (same-origin + cabecalho X-Simulador, que um site de fora nao consegue mandar sem a permissao CORS que nao damos).
    if ($path.StartsWith('/argus/')) {
      if (-not $q.IsLocal) { SendText $ctx 403 'ARGUS so no PC'; return }
      if (($site -and $site -ne 'same-origin') -or $q.Headers['X-Simulador'] -ne '1') { SendText $ctx 403 'origem recusada'; return }
      if ($q.HttpMethod -ne 'POST') { SendText $ctx 405 'use POST'; return }
      $corpo = (New-Object IO.StreamReader($q.InputStream, $enc)).ReadToEnd()
      . $ARGUS
      SendText $ctx 200 (ArgusAtender $path.Substring(7) $corpo) 'application/json; charset=utf-8'; return
    }
    if ($path.StartsWith('/prog/')) {
      if ($site -and $site -ne 'same-origin') { SendText $ctx 403 'origem recusada'; return }
      switch ($path.Substring(6)) {
        'indice' { $fi = Join-Path $PROGS 'indice.tsv'; if ([IO.File]::Exists($fi)) { Send $ctx 200 ([IO.File]::ReadAllBytes($fi)) 'text/plain; charset=utf-8' } else { SendText $ctx 404 'ainda nao tem copia' } }
        'ler' {
          $n = Arg $ctx 'n'
          if (-not $n -or $n.IndexOfAny([IO.Path]::GetInvalidFileNameChars()) -ge 0 -or $n -notmatch '\.(pit|txt)$') { SendText $ctx 400 'nome invalido'; break }
          $fp = Join-Path (Join-Path $PROGS $(if ((Arg $ctx 'd') -eq 'M') { 'MCS 500' } else { 'Programas_CNC' })) $n
          if ([IO.File]::Exists($fp)) { Send $ctx 200 ([IO.File]::ReadAllBytes($fp)) 'application/octet-stream' } else { SendText $ctx 404 'nao esta na copia' }
        }
        { $_ -in 'caminho', 'alterar' } {   # 5.353.0: caminho do arquivo ORIGINAL da rede (para colar no RGDNC) / abre ele no Bloco de Notas
          if (-not $q.IsLocal -or $q.HttpMethod -ne 'POST' -or $q.Headers['X-Simulador'] -ne '1') { SendText $ctx 403 'so no PC'; break }
          $n = Arg $ctx 'n'
          if (-not $n -or $n.IndexOfAny([IO.Path]::GetInvalidFileNameChars()) -ge 0 -or $n -notmatch '\.(pit|txt)$') { SendText $ctx 400 'nome invalido'; break }
          $mcs = (Arg $ctx 'd') -eq 'M'
          $fr = Join-Path (Join-Path $ROOT $(if ($mcs) { 'Programas_CNC\MCS 500' } else { 'Programas_CNC' })) $n
          $na = $S['rede'] -and [IO.File]::Exists($fr)
          if ($_ -eq 'alterar') {   # nunca abre a copia do PC: a alteracao nao chegaria na rede
            if (-not $na) { SendText $ctx 409 $(if ($S['rede']) { 'o programa nao esta mais na I:' } else { 'sem rede' }); break }
            Start-Process -FilePath $EDITOR -ArgumentList "`"$fr`""; SendText $ctx 200 $fr; break
          }
          $fl = Join-Path (Join-Path $PROGS $(if ($mcs) { 'MCS 500' } else { 'Programas_CNC' })) $n
          if ($na) { SendText $ctx 200 ("I`t" + $fr) } elseif ([IO.File]::Exists($fl)) { SendText $ctx 200 ("C`t" + $fl) } else { SendText $ctx 404 'nao esta na I: nem na copia deste PC' }
        }
        'apagar' {   # 5.363.0 (so o Administrador ve o botao): tira o programa da I: -> SIMULADOR CNC\Programas apagados\AAAA-MM-DD (da para voltar)
          if (-not $q.IsLocal -or $q.HttpMethod -ne 'POST' -or $q.Headers['X-Simulador'] -ne '1') { SendText $ctx 403 'so no PC'; break }
          if (-not $S['rede']) { SendText $ctx 409 'sem rede'; break }
          $quem = (Arg $ctx 'u') -replace '[\t\r\n]', ' '
          $linhas = @((New-Object IO.StreamReader($q.InputStream, $enc)).ReadToEnd().Split("`n") | Where-Object { $_ })
          $lix = Join-Path $ROOT 'SIMULADOR CNC\Programas apagados'; $sai = New-Object Collections.Generic.List[string]; $foi = @{}
          foreach ($l in $linhas) {   # cada linha: P ou M <tab> nome do arquivo
            $c = $l.Split("`t"); $n = [string]$c[1]
            try {
              if ($c.Length -ne 2 -or $c[0] -cnotin 'P', 'M' -or -not $n -or $n.IndexOfAny([IO.Path]::GetInvalidFileNameChars()) -ge 0 -or $n -notmatch $(if ($c[0] -ceq 'M') { '\.txt$' } else { '\.pit$' })) { throw 'nome invalido' }
              $sub = if ($c[0] -ceq 'M') { 'MCS 500' } else { '' }
              $de = Join-Path (Join-Path (Join-Path $ROOT 'Programas_CNC') $sub) $n
              if ([IO.File]::Exists($de)) {
                $pd = Join-Path (Join-Path $lix ([DateTime]::Now.ToString('yyyy-MM-dd'))) $sub; [IO.Directory]::CreateDirectory($pd) | Out-Null
                $para = Join-Path $pd $n
                if ([IO.File]::Exists($para)) { $para = Join-Path $pd ([IO.Path]::GetFileNameWithoutExtension($n) + ' - ' + [DateTime]::Now.ToString('HHmmssfff') + [IO.Path]::GetExtension($n)) }
                [IO.File]::Move($de, $para)
                try { [IO.File]::AppendAllText((Join-Path $lix 'Apagados.txt'), ("{0:dd/MM/yyyy HH:mm:ss}`t{1}`t{2}`t{3}`t{4}`r`n" -f [DateTime]::Now, $quem, $env:COMPUTERNAME, $de, $para), $enc) } catch {}
                $r = 'ok'
              } elseif (-not [IO.Directory]::Exists([IO.Path]::GetDirectoryName($de))) { throw 'a pasta da rede nao respondeu' } else { $r = 'ja nao estava' }
              $foi["$($c[0])`t$n"] = 1
              $nov = $S['novo|' + [IO.Path]::GetDirectoryName($de).ToLowerInvariant()]; if ($nov) { $nov.Remove($n) }   # nao usar $N: e a mesma variavel que $n
              try { [IO.File]::Delete((Join-Path (Join-Path $PROGS $(if ($sub) { $sub } else { 'Programas_CNC' })) $n)) } catch {}   # a copia deste PC
              $sai.Add("$l`t$r")
            } catch { $e = $_.Exception; while ($e.InnerException) { $e = $e.InnerException }; $sai.Add("$l`terro: " + ($e.Message -replace '\s+', ' ')) }
          }
          # tira do indice deste PC ja (os outros PCs: na proxima copia, ate 10 min)
          try {
            $fi = Join-Path $PROGS 'indice.tsv'
            if ($foi.Count -and [IO.File]::Exists($fi)) {
              $fica = New-Object Collections.Generic.List[string]
              foreach ($x in [IO.File]::ReadAllLines($fi, $enc)) { $c = $x.Split("`t"); if (-not ($c.Length -gt 1 -and $foi.ContainsKey("$($c[0])`t$($c[1])"))) { $fica.Add($x) } }
              [IO.File]::WriteAllText($fi, (($fica -join "`n") + "`n"), $enc)
            }
          } catch {}
          SendText $ctx 200 ($sai -join "`n")
        }
        'mesa' {   # grava o programa na Area de Trabalho; ja existe um diferente = 409 (a tela pergunta) e so troca com troca=1
          if (-not $q.IsLocal -or $q.HttpMethod -ne 'POST' -or $q.Headers['X-Simulador'] -ne '1') { SendText $ctx 403 'so no PC'; break }
          $n = Arg $ctx 'n'
          if (-not $n -or $n.IndexOfAny([IO.Path]::GetInvalidFileNameChars()) -ge 0 -or $n -notmatch '\.(pit|txt)$') { SendText $ctx 400 'nome invalido'; break }
          $ms = New-Object IO.MemoryStream; $q.InputStream.CopyTo($ms); $by = $ms.ToArray()
          if (-not $by.Length) { SendText $ctx 400 'programa vazio'; break }
          $fp = Join-Path $MESA $n
          if ([IO.File]::Exists($fp) -and (Arg $ctx 'troca') -ne '1') {
            if ([Convert]::ToBase64String([IO.File]::ReadAllBytes($fp)) -eq [Convert]::ToBase64String($by)) { SendText $ctx 200 'igual' } else { SendText $ctx 409 'ja existe' }
            break
          }
          [IO.File]::WriteAllBytes($fp, $by); SendText $ctx 200 'ok'
        }
        'abrir' { if ($q.IsLocal -and $q.HttpMethod -eq 'POST' -and $q.Headers['X-Simulador'] -eq '1') { Start-Process explorer.exe -ArgumentList "`"$PROGS`""; SendText $ctx 200 'ok' } else { SendText $ctx 403 'so no PC' } }
        default { SendText $ctx 404 'nao existe' }
      }
      return
    }
    # 5.347.0: copia no proprio PC do que foi salvo sem rede (Area de Trabalho\Programas sem rede)
    if ($path.StartsWith('/local/')) {
      if (-not $q.IsLocal -or ($site -and $site -ne 'same-origin') -or $q.Headers['X-Simulador'] -ne '1') { SendText $ctx 403 'origem recusada'; return }
      if ($q.HttpMethod -notin 'PUT', 'POST') { SendText $ctx 405 'use PUT/POST'; return }
      switch ($path.Substring(7)) {
        'write' {
          $f = FullLocal (Arg $ctx 'p'); $ms = New-Object IO.MemoryStream; $q.InputStream.CopyTo($ms)
          [IO.Directory]::CreateDirectory([IO.Path]::GetDirectoryName($f)) | Out-Null
          [IO.File]::WriteAllBytes($f, $ms.ToArray()); SendText $ctx 200 $f
        }
        'feito' {   # gravou na rede: a copia vai para "Ja gravados na rede" (nao apaga)
          $f = FullLocal (Arg $ctx 'p')
          if ([IO.Directory]::Exists($f)) {
            $to = FullLocal ('Ja gravados na rede\' + [IO.Path]::GetFileName($f) + (Arg $ctx 'nota'))
            [IO.Directory]::CreateDirectory([IO.Path]::GetDirectoryName($to)) | Out-Null
            if ([IO.Directory]::Exists($to)) { $to += ' ' + [DateTime]::Now.ToString('ddMM-HHmmss') }
            [IO.Directory]::Move($f, $to)
          }
          SendText $ctx 200 'ok'
        }
        'abrir' { [IO.Directory]::CreateDirectory($SEMREDE) | Out-Null; Start-Process explorer.exe -ArgumentList "`"$SEMREDE`""; SendText $ctx 200 'ok' }
        default { SendText $ctx 404 'nao existe' }
      }
      return
    }
    if (-not $path.StartsWith('/fs/')) { SendText $ctx 404 'nao existe'; return }
    # so o proprio Simulador (mesmo endereco); pedido de outro site -> recusa
    if ($site -and $site -ne 'same-origin') { SendText $ctx 403 'origem recusada'; return }
    $f = Full (Arg $ctx 'p'); $op = $path.Substring(4)
    switch ($op) {
      'stat' {
        if ([IO.Directory]::Exists($f)) { SendText $ctx 200 '{"kind":"directory"}' 'application/json' }
        elseif ([IO.File]::Exists($f)) { SendText $ctx 200 '{"kind":"file"}' 'application/json' }
        else { SendText $ctx 404 'nao existe' }
      }
      'list' {
        if (-not [IO.Directory]::Exists($f)) { SendText $ctx 404 'pasta nao existe'; break }
        # v5.85.0: &f=046* -> so os nomes que batem (o Windows filtra: Programas_CNC tem ~50 mil, lista toda levava ~5 s).
        # Monta o JSON sem chamar funcao por item (era o que deixava lento).
        $pat = Arg $ctx 'f'; if (-not $pat) { $pat = '*' }
        if ($pat.IndexOfAny([char[]]'\/:') -ge 0 -or $pat.Contains('..')) { SendText $ctx 400 'filtro invalido'; break }
        # 5.262.0: Programas_CNC / MCS 500 saem da lista guardada na memoria (Indexar) -- "a frio" o W: levava ~9 s
        $mem = IdxLista $f $pat; if ($null -ne $mem) { $ctx.Response.Headers['X-Lista'] = 'memoria'; SendText $ctx 200 $mem 'application/json'; break }
        $sb = New-Object Text.StringBuilder; [void]$sb.Append('['); $first = $true
        foreach ($e in (New-Object IO.DirectoryInfo $f).EnumerateFileSystemInfos($pat)) {
          if ($first) { $first = $false } else { [void]$sb.Append(',') }
          $k = 'f'; if ($e -is [IO.DirectoryInfo]) { $k = 'd' }
          [void]$sb.Append('{"n":"').Append($e.Name.Replace('\', '\\').Replace('"', '\"')).Append('","k":"').Append($k).Append('"}')
        }
        [void]$sb.Append(']'); SendText $ctx 200 $sb.ToString() 'application/json'
      }
      'read' {
        if (-not [IO.File]::Exists($f)) { SendText $ctx 404 'arquivo nao existe'; break }
        $ctx.Response.Headers['X-Mtime'] = [string]([DateTimeOffset][IO.File]::GetLastWriteTimeUtc($f)).ToUnixTimeMilliseconds()
        # 5.369.1: outro PC gravando o arquivo neste instante -> espera ate 5 s (antes dava erro e o historico podia ser lido como vazio)
        $lim = [DateTime]::UtcNow.AddSeconds(5); $bt = $null
        while ($null -eq $bt) { try { $bt = [IO.File]::ReadAllBytes($f) } catch { if ([DateTime]::UtcNow -gt $lim -or -not ($_.Exception.GetBaseException() -is [IO.IOException])) { throw }; Start-Sleep -Milliseconds 150 } }
        Send $ctx 200 $bt 'application/octet-stream'
      }
      # 5.369.1 (23/12/2026: dois PCs gravando a fila juntos perderam linhas do historico): poe a linha no FIM do CSV com o arquivo
      # travado para os outros PCs, em vez de cada PC regravar o arquivo inteiro por cima do outro
      'append' {
        if ($q.HttpMethod -ne 'PUT') { SendText $ctx 405 'use PUT'; break }
        if ([IO.Path]::GetExtension($f) -ne '.csv') { SendText $ctx 403 'so .csv'; break }
        $ms = New-Object IO.MemoryStream; $q.InputStream.CopyTo($ms); $b = $ms.ToArray()
        $lim = [DateTime]::UtcNow.AddSeconds(20); $fs = $null
        while (-not $fs) {
          if (-not [IO.File]::Exists($f)) { break }
          try { $fs = New-Object IO.FileStream($f, [IO.FileMode]::Open, [IO.FileAccess]::ReadWrite, [IO.FileShare]::Read) }
          catch { if ([DateTime]::UtcNow -gt $lim) { throw }; Start-Sleep -Milliseconds 150 }
        }
        if (-not $fs) { SendText $ctx 410 'arquivo nao existe'; break }
        try {
          if ($fs.Length -gt 0) { [void]$fs.Seek(-1, [IO.SeekOrigin]::End); if ($fs.ReadByte() -ne 10) { $fs.Write([byte[]](13, 10), 0, 2) } }
          [void]$fs.Seek(0, [IO.SeekOrigin]::End); $fs.Write($b, 0, $b.Length); $fs.Flush()
        } finally { $fs.Dispose() }
        SendText $ctx 200 'ok'
      }
      'write' {
        if ($q.HttpMethod -ne 'PUT') { SendText $ctx 405 'use PUT'; break }
        $ms = New-Object IO.MemoryStream; $q.InputStream.CopyTo($ms)
        [IO.Directory]::CreateDirectory([IO.Path]::GetDirectoryName($f)) | Out-Null
        [IO.File]::WriteAllBytes($f, $ms.ToArray())
        $N = $S['novo|' + [IO.Path]::GetDirectoryName($f).ToLowerInvariant()]; if ($N) { $N[[IO.Path]::GetFileName($f)] = [DateTime]::UtcNow.Ticks }   # 5.262.0: ja aparece na lista guardada
        SendText $ctx 200 'ok'
      }
      'mkdir' {
        if ($q.HttpMethod -ne 'POST') { SendText $ctx 405 'use POST'; break }
        [IO.Directory]::CreateDirectory($f) | Out-Null; SendText $ctx 200 'ok'
      }
      'move' {   # v5.71 (usuario 17/11/2026): so RENOMEAR dentro da mesma pasta de DESENHOS (pasta do desenho ganha o numero do programa); nunca sobrescreve
        if ($q.HttpMethod -ne 'POST') { SendText $ctx 405 'use POST'; break }
        $to = Full (Arg $ctx 'to'); $des = Join-Path $ROOT 'DESENHOS'
        if (-not $f.StartsWith($des + [IO.Path]::DirectorySeparatorChar, 'OrdinalIgnoreCase')) { SendText $ctx 403 'so dentro de DESENHOS'; break }
        if ([IO.Path]::GetDirectoryName($f) -ne [IO.Path]::GetDirectoryName($to)) { SendText $ctx 403 'so renomear na mesma pasta'; break }
        if ([IO.Directory]::Exists($to) -or [IO.File]::Exists($to)) { SendText $ctx 409 'ja existe'; break }
        if ([IO.Directory]::Exists($f)) { [IO.Directory]::Move($f, $to) } elseif ([IO.File]::Exists($f)) { [IO.File]::Move($f, $to) } else { SendText $ctx 404 'nao existe'; break }
        SendText $ctx 200 'ok'
      }
      default { SendText $ctx 404 'nao existe' }
    }
  } catch { try { SendText $ctx 500 "$_" } catch {} }
}

# 5.262.0 (usuario 14/12/2026: "a hora de buscar o programa para salvar esta demorando demais"): o Programas_CNC tem ~51 mil
# arquivos e, depois de um tempo parado, o W: levava ~9 s para listar ("Procurando o proximo numero livre..."); quente, 0,02 s.
# Um atendente le a pasta inteira a cada 30 s (isso tambem a mantem quente no W:) e guarda os nomes em ordem; o 'list' com
# filtro "046*" responde da memoria por busca binaria. O que este servidor grava entra na hora ('novo|'); o que outro PC gravou
# aparece em ate 30 s (o Simulador confere o numero sugerido direto no W: antes de usar). Lista com mais de 2 min (W: fora,
# leitura presa) ou filtro que nao e "prefixo*" -> le o W: como antes.
function IdxPastas([string]$r) { return @((Join-Path $r 'Programas_CNC'), (Join-Path $r 'Programas_CNC\MCS 500')) }
function Indexar {
  $ErrorActionPreference = 'Stop'
  try {
    foreach ($d in (IdxPastas $S['raiz'])) {
      $key = $d.ToLowerInvariant()
      try {
        $t0 = [DateTime]::UtcNow
        $n = New-Object Collections.Generic.List[string]; $k = New-Object Collections.Generic.List[string]
        foreach ($e in (New-Object IO.DirectoryInfo $d).EnumerateFileSystemInfos('*')) { $n.Add($e.Name); if ($e -is [IO.DirectoryInfo]) { $k.Add('d') } else { $k.Add('f') } }
        $na = $n.ToArray(); $ka = $k.ToArray(); [Array]::Sort($na, $ka, [StringComparer]::OrdinalIgnoreCase)
        $S['idx|' + $key] = @{ t = $t0; nomes = $na; kinds = $ka }
        $N = $S['novo|' + $key]; foreach ($x in @($N.Keys)) { if ($N[$x] -lt $t0.Ticks) { $N.Remove($x) } }   # ja estao na lista nova
      } catch { $S.Remove('idx|' + $key) }
    }
  } finally { $S['idxFim'] = [DateTime]::UtcNow; $S['idxRodando'] = $false }
}
function IdxLista([string]$f, [string]$pat) {   # JSON do 'list' pela memoria; $null = ler o W:
  $key = $f.ToLowerInvariant(); $x = $S['idx|' + $key]
  if (-not $x -or ([DateTime]::UtcNow - $x.t).TotalSeconds -gt 120) { return $null }
  if (-not $pat.EndsWith('*') -or $pat.IndexOfAny([char[]]'*?', 0, $pat.Length - 1) -ge 0) { return $null }
  $pre = $pat.Substring(0, $pat.Length - 1); $a = $x.nomes; $ka = $x.kinds; $cmp = [StringComparer]::OrdinalIgnoreCase
  $i = 0; if ($pre) { $i = [Array]::BinarySearch($a, $pre, $cmp); if ($i -lt 0) { $i = -bnot $i } }
  $sb = New-Object Text.StringBuilder; [void]$sb.Append('['); $first = $true
  while ($i -lt $a.Length -and $a[$i].StartsWith($pre, [StringComparison]::OrdinalIgnoreCase)) {
    if ($first) { $first = $false } else { [void]$sb.Append(',') }
    [void]$sb.Append('{"n":"').Append($a[$i].Replace('\', '\\').Replace('"', '\"')).Append('","k":"').Append($ka[$i]).Append('"}'); $i++
  }
  $N = $S['novo|' + $key]
  foreach ($nm in @($N.Keys)) {
    if ($nm.StartsWith($pre, [StringComparison]::OrdinalIgnoreCase) -and [Array]::BinarySearch($a, $nm, $cmp) -lt 0) {
      if ($first) { $first = $false } else { [void]$sb.Append(',') }
      [void]$sb.Append('{"n":"').Append($nm.Replace('\', '\\').Replace('"', '\"')).Append('","k":"f"}')
    }
  }
  [void]$sb.Append(']'); return $sb.ToString()
}

$l = New-Object Net.HttpListener
$l.Prefixes.Add($(if ($Rede) { "http://+:$Porta/" } else { "http://localhost:$Porta/" }))
$KEY = if ($Rede) { Token } else { '' }
try { $l.Start() } catch { Write-Warning "Nao consegui abrir a porta $Porta ($_). Outro servidor ja esta ligado?"; exit 2 }

# 5.343.1: Rede tem que existir ANTES de ser copiada para os atendentes (na 5.341.0 vinha depois e o servidor caia ao ligar)
# 5.347.0: sem a pasta, procura de novo na lista do pasta-rede.json. Antes o servidor ligado sem rede ficava preso no 1o endereco da
# lista (que pode nem existir) e, quando a rede voltava, continuava "sem rede" ate alguem abrir o Simulador de novo.
function Rede {
  $ok = $false
  try {
    $ok = [IO.Directory]::Exists((Join-Path $S['raiz'] 'Programas_CNC'))
    if (-not $ok -and (Get-Command Get-RaizProjetos -ErrorAction SilentlyContinue)) {
      $n = Get-RaizProjetos
      if ([IO.Directory]::Exists((Join-Path $n 'Programas_CNC'))) {
        foreach ($d in (IdxPastas $n)) { $k = 'novo|' + $d.ToLowerInvariant(); if (-not $S[$k]) { $S[$k] = [hashtable]::Synchronized(@{}) } }
        $S['raiz'] = $n; $ok = $true
      }
    }
  } catch { $ok = $false }
  $S['rede'] = $ok; $S['redeFim'] = [DateTime]::UtcNow; $S['redeRodando'] = $false }
# atendentes: cada um recebe as funcoes e as variaveis acima
$S = [hashtable]::Synchronized(@{}); $S['raiz'] = $ROOT
foreach ($d in (IdxPastas $ROOT)) { $S['novo|' + $d.ToLowerInvariant()] = [hashtable]::Synchronized(@{}) }
$iss = [Management.Automation.Runspaces.InitialSessionState]::CreateDefault()
foreach ($n in 'Send', 'SendText', 'JStr', 'Arg', 'Full', 'SimArquivo', 'Atender', 'Indexar', 'IdxLista', 'Rede', 'IdxPastas', 'FullLocal', 'Get-RaizProjetos', 'Get-RaizesProjetos', 'Limpa-Raiz') {
  if (-not (Test-Path "function:$n")) { continue }   # sem o pasta-rede.ps1
  $iss.Commands.Add((New-Object Management.Automation.Runspaces.SessionStateFunctionEntry $n, (Get-Content "function:$n")))
}
$ARGUS = Join-Path $PSScriptRoot 'argus\Argus.ps1'
foreach ($v in 'LOCAL', 'APPDIR', 'KEY', 'enc', 'S', 'ARGUS', 'SEMREDE', 'PROGS', 'MESA', 'EDITOR', 'PastaRedeJson', 'RaizesPadrao') {
  if (-not (Test-Path "variable:$v")) { continue }
  $iss.Variables.Add((New-Object Management.Automation.Runspaces.SessionStateVariableEntry $v, (Get-Variable $v -ValueOnly), ''))
}
$pool = [RunspaceFactory]::CreateRunspacePool(1, 16, $iss, $Host); $pool.Open()
$fila = New-Object Collections.ArrayList
function Limpar {   # devolve os atendentes que ja terminaram
  for ($i = $fila.Count - 1; $i -ge 0; $i--) {
    $j = $fila[$i]
    if ($j.h.IsCompleted) { try { [void]$j.ps.EndInvoke($j.h) } catch {}; $j.ps.Dispose(); $fila.RemoveAt($i) }
  }
}
# 5.341.0 (usuario 20/12/2026: salvar sem rede): a pasta da rede esta acessivel? Confere num atendente a cada 15 s (sem rede o
# Windows pode demorar para responder) e o /ping devolve "rede" (null = ainda conferindo) e o nome do PC
function VerRede {
  if ($S['redeRodando']) { return }
  $u = $S['redeFim']; if ($u -and ([DateTime]::UtcNow - $u).TotalSeconds -lt 15) { return }
  $S['redeRodando'] = $true
  $ps = [PowerShell]::Create(); $ps.RunspacePool = $pool; [void]$ps.AddCommand('Rede'); [void]$fila.Add(@{ ps = $ps; h = $ps.BeginInvoke() })
}
function Aquecer {   # 5.262.0: renova a lista guardada do Programas_CNC a cada 30 s (num atendente: nao segura os pedidos)
  if ($S['idxRodando']) { return }
  $u = $S['idxFim']; if ($u -and ([DateTime]::UtcNow - $u).TotalSeconds -lt 30) { return }
  $S['idxRodando'] = $true
  $ps = [PowerShell]::Create(); $ps.RunspacePool = $pool; [void]$ps.AddCommand('Indexar'); [void]$fila.Add(@{ ps = $ps; h = $ps.BeginInvoke() })
}

"Servidor do Simulador ligado: http://localhost:$Porta/$(if ($Rede) { '  + celular (veja Simulador no celular.txt)' })  (pasta $ROOT). Feche esta janela para desligar."
while ($l.IsListening) {
  $t = $l.GetContextAsync()
  Aquecer; VerRede
  while (-not $t.Wait(1000)) { Limpar; Aquecer; VerRede }
  $ctx = $t.Result
  # 5.362.0: o "Abrir Simulador" da versao nova pede para este desligar (serve tambem quando este foi aberto como administrador e o
  # atalho nao consegue fechar). So do proprio PC, POST, com o cabecalho do Simulador. Saida 0 = o vigia nao religa.
  if ($ctx.Request.Url.AbsolutePath -eq '/desligar' -and $ctx.Request.IsLocal -and $ctx.Request.Url.Host -in 'localhost', '127.0.0.1') {
    $pode = $ctx.Request.HttpMethod -eq 'POST' -and $ctx.Request.Headers['X-Simulador'] -eq '1' -and (-not $ctx.Request.Headers['Sec-Fetch-Site'] -or $ctx.Request.Headers['Sec-Fetch-Site'] -eq 'same-origin')
    try { if ($pode) { SendText $ctx 200 'desligando' } else { SendText $ctx 403 'origem recusada' } } catch {}
    if ($pode) { $fim = (Get-Date).AddSeconds(10); while ($fila.Count -and (Get-Date) -lt $fim) { Start-Sleep -Milliseconds 50; Limpar }; $l.Stop(); exit 0 }
    continue
  }
  # /ping do proprio PC responde aqui mesmo (nao passa pelo W:): o "Abrir Simulador" e o aviso da tela sempre tem resposta
  if ($ctx.Request.Url.AbsolutePath -eq '/ping' -and $ctx.Request.IsLocal -and $ctx.Request.Url.Host -in 'localhost', '127.0.0.1') {
    try { $ctx.Response.Headers['Access-Control-Allow-Origin'] = '*'; SendText $ctx 200 ('{"ok":true,"raiz":' + (JStr $S['raiz']) + ',"rede":' + $(if ($null -eq $S['rede']) { 'null' } elseif ($S['rede']) { 'true' } else { 'false' }) + ',"pc":' + (JStr $env:COMPUTERNAME) + ',"app":' + (JStr (Split-Path -Leaf $PSScriptRoot)) + '}') 'application/json' } catch {}
    continue
  }
  $ps = [PowerShell]::Create(); $ps.RunspacePool = $pool
  [void]$ps.AddCommand('Atender').AddArgument($ctx)
  [void]$fila.Add(@{ ps = $ps; h = $ps.BeginInvoke() })
  Limpar
}
exit 1
