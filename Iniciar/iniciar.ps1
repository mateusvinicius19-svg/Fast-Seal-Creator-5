# Fast Seal Creator - inicializador escondido do atalho "Simulador CNC" da Area de Trabalho (5.339.0).
# Usuario 20/12/2026: "melhorar a abertura - janela preta / aviso feio". O atalho chama wscript + simulador.vbs, que roda este
# arquivo SEM janela; ele faz o mesmo que o "Abrir Simulador.bat" (busca o Iniciar\atualizar.ps1 da main e roda), e o
# atualizador mostra a janelinha "Abrindo o Simulador CNC". O atualizador copia este arquivo para %LOCALAPPDATA%\FastSealCreator.
# Arquivo so com ASCII (PowerShell 5.1).
$ErrorActionPreference = 'Stop'
$root = Join-Path ([Environment]::GetFolderPath('LocalApplicationData')) 'FastSealCreator'
New-Item -ItemType Directory -Force $root | Out-Null
$upd = Join-Path $root 'atualizar.ps1'; $novo = Join-Path $root 'atualizar.novo.ps1'
$url = 'https://raw.githubusercontent.com/mateusvinicius19-svg/Fast-Seal-Creator-5/main/Iniciar/atualizar.ps1'
try { [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12 } catch {}
$ok = $false
try {
  $rq = [Net.HttpWebRequest]::Create("$url`?t=$([DateTime]::Now.Ticks)"); $rq.Timeout = 8000; $rq.ReadWriteTimeout = 8000; $rq.UserAgent = 'FastSealCreator'
  $px = [Net.WebRequest]::GetSystemWebProxy(); $px.Credentials = [Net.CredentialCache]::DefaultNetworkCredentials; $rq.Proxy = $px
  $rs = $rq.GetResponse(); $st = $rs.GetResponseStream(); $fs = [IO.File]::Create($novo); try { $st.CopyTo($fs) } finally { $fs.Close(); $st.Close(); $rs.Close() }
  $ok = $true
} catch {}
if (-not $ok) {
  $ErrorActionPreference = 'Continue'; $c = Join-Path $env:WINDIR 'System32\curl.exe'
  if (Test-Path $c) { & $c -fsSL --ssl-no-revoke --proxy-ntlm -U : --max-time 10 -o $novo $url 2>$null; $ok = ($LASTEXITCODE -eq 0) }
}
if ($ok -and (Test-Path $novo) -and (Get-Item $novo).Length -gt 500) { Move-Item -LiteralPath $novo -Destination $upd -Force }
# 5.469.0: PC novo e o GitHub nao entregou o atualizador (repositorio privado): pega o da pasta da rede
if (-not (Test-Path $upd)) { foreach ($r in '\\ad\projetos\Parts\PartsSeals\PROJETOS', '\\ad\projetos\PartsSeals\PROJETOS', '\\ad\projetos\PROJETOS', '\\ad\projetos', 'I:\Parts\PartsSeals\PROJETOS', 'I:\PartsSeals\PROJETOS', 'I:\PROJETOS', 'I:') { $a = "$r\SIMULADOR CNC\Programa\atualizar.ps1"; if (Test-Path -LiteralPath $a -ErrorAction SilentlyContinue) { Copy-Item -LiteralPath $a -Destination $upd -Force; break } } }
if (-not (Test-Path $upd)) {
  Add-Type -AssemblyName System.Windows.Forms
  [void][Windows.Forms.MessageBox]::Show("Nao consegui baixar o Simulador do GitHub nem da pasta da rede.`r`n`r`nConfira a internet e a rede da empresa e tente de novo.", 'Simulador CNC', 'OK', 'Error')
  exit 1
}
# sem internet o atualizador abre a versao ja baixada (ele mesmo decide)
& $upd -Root $root -Janela
