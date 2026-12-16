# Pasta da rede do Simulador (5.318.0, usuario 15/12/2026: a W: migrou para a I: de vez, \\ad\projetos).
# A raiz PROJETOS sai do pasta-rede.json (na pasta do projeto): vale a PRIMEIRA da lista que tem Programas_CNC e DESENHOS.
# Primeiro o endereco da rede (\\ad\projetos\..., igual em todos os PCs), depois a letra I:. A W: saiu da lista.
# Os arquivos do Simulador ficam juntos em PROJETOS\SIMULADOR CNC (Get-PastasSimulador); Copiar-PastasAntigas copia
# (nao move, nao apaga) o que estava nos lugares antigos, uma vez so.
# Uso:  . (Join-Path <pasta do projeto> 'Iniciar\pasta-rede.ps1');  $ROOT = Get-RaizProjetos
# Salvo em UTF-8 com BOM (tem acento nos nomes das pastas antigas; PowerShell 5.1).
$PastaRedeJson = Join-Path (Split-Path -Parent $PSScriptRoot) 'pasta-rede.json'
$RaizesPadrao = @('\\ad\projetos\Parts\PartsSeals\PROJETOS', '\\ad\projetos\PartsSeals\PROJETOS', '\\ad\projetos\PROJETOS', '\\ad\projetos',
                  'I:\Parts\PartsSeals\PROJETOS', 'I:\PartsSeals\PROJETOS', 'I:\PROJETOS', 'I:\')
function Get-RaizesProjetos {
  $lista = @()
  try { $j = [IO.File]::ReadAllText($PastaRedeJson) | ConvertFrom-Json; $lista = @($j.raizes | Where-Object { $_ }) } catch {}
  if (-not $lista.Count) { $lista = $RaizesPadrao }
  return , $lista
}
function Limpa-Raiz([string]$r) {   # 'I:' ou 'I:\' -> 'I:\' (raiz do disco); o resto sem a barra do fim
  $r = $r.Trim()
  if ($r -match '^[A-Za-z]:\\?$') { return $r.Substring(0, 2) + '\' }
  return $r.TrimEnd('\')
}
function Get-RaizProjetos {
  $lista = Get-RaizesProjetos
  foreach ($r in $lista) {
    $r = Limpa-Raiz ([string]$r)
    try { if ([IO.Directory]::Exists((Join-Path $r 'Programas_CNC')) -and [IO.Directory]::Exists((Join-Path $r 'DESENHOS'))) { return $r } } catch {}
  }
  return (Limpa-Raiz ([string]$lista[0]))   # nenhuma respondeu: fica a primeira (o aviso do abridor mostra qual)
}

# Pastas do Simulador dentro de PROJETOS (as mesmas do Simulador CNC.html: SIM_DIR / simDir).
function Get-PastasSimulador([string]$raiz) {
  $s = Join-Path $raiz 'SIMULADOR CNC'
  return @{
    Simulador   = $s
    Programa    = Join-Path $s 'Programa'                 # Simulador CNC.html (copiado pelo Abrir Simulador)
    Cadastros   = Join-Path $s 'Cadastros'                # usuarios.json, pastilhas.json
    Ferramentas = Join-Path $s 'Cadastros\Ferramentas'    # ferramentas.json e fotos <codigo>.png
    Historico   = Join-Path $s 'Historico'                # Historico Simulador CNC.csv, Medidas reais.csv
    Argus       = Join-Path $s 'ARGUS'                    # conexao.dat (senha cifrada do ARGUS)
    Pedidos     = Join-Path $s 'ARGUS\Pedidos'            # fila de pedidos do ARGUS (+ feitos)
    Documentos  = Join-Path $s 'Documentos'               # POPs e manuais do botao Documentos
    Conferir    = Join-Path $s 'Para conferir'            # programas da rotina para conferir
  }
}

# Cria as pastas do SIMULADOR CNC e copia (nao move, nao apaga) os arquivos dos lugares antigos, uma vez so.
# Arquivo que ja existe no lugar novo nao e copiado por cima. Devolve quantos arquivos copiou.
function Copiar-PastasAntigas([string]$raiz) {
  $P = Get-PastasSimulador $raiz
  foreach ($k in 'Programa', 'Cadastros', 'Ferramentas', 'Historico', 'Argus', 'Pedidos', 'Documentos', 'Conferir') { [IO.Directory]::CreateDirectory($P[$k]) | Out-Null }
  $marca = Join-Path $P.Simulador 'copiado-das-pastas-antigas.txt'
  if ([IO.File]::Exists($marca)) { return 0 }
  $arr = Join-Path $raiz 'PROGRAMAÇÃO\PADRONIZAÇÃO\Arruela Padronizada'
  if (-not [IO.Directory]::Exists($arr)) { return 0 }   # a pasta antiga ainda nao chegou na rede nova: tenta de novo na proxima abertura
  # origem, destino, filtro, subpastas
  $itens = @(
    @($arr, $P.Cadastros, 'usuarios.json', $false),
    @($arr, $P.Cadastros, 'pastilhas.json', $false),
    @((Join-Path $arr '_argus'), $P.Argus, 'conexao.dat', $false),
    @((Join-Path $arr 'Documentos'), $P.Documentos, '*', $true),
    @((Join-Path $raiz 'FERRAMENTAS SIMULADOR'), $P.Ferramentas, '*', $true),
    @((Join-Path $raiz 'Programas_CNC'), $P.Historico, 'Historico Simulador CNC.csv', $false),
    @((Join-Path $raiz 'Programas_CNC'), $P.Historico, 'Medidas reais.csv', $false),
    @((Join-Path $raiz 'DESENHOS\_PEDIDOS ARGUS'), $P.Pedidos, '*.json', $false),
    @((Join-Path $raiz 'PROGRAMAÇÃO\Para conferir'), $P.Conferir, '*', $true)
  )
  $n = 0; $log = New-Object Collections.Generic.List[string]
  foreach ($it in $itens) {
    $de = $it[0]; $para = $it[1]
    if (-not [IO.Directory]::Exists($de)) { continue }
    $op = if ($it[3]) { [IO.SearchOption]::AllDirectories } else { [IO.SearchOption]::TopDirectoryOnly }
    foreach ($f in [IO.Directory]::GetFiles($de, $it[2], $op)) {
      $rel = $f.Substring($de.TrimEnd('\').Length + 1)
      $alvo = Join-Path $para $rel
      if ([IO.File]::Exists($alvo)) { continue }
      try { [IO.Directory]::CreateDirectory((Split-Path $alvo)) | Out-Null; [IO.File]::Copy($f, $alvo, $false); $n++; $log.Add("$f -> $alvo") } catch { $log.Add("NAO COPIOU $f : $($_.Exception.Message)") }
    }
  }
  $txt = "Copiado em $(Get-Date -Format 'dd/MM/yyyy HH:mm') por $env:COMPUTERNAME ($env:USERNAME). Os originais continuam onde estavam.`r`n$n arquivo(s):`r`n" + ($log -join "`r`n")
  try { [IO.File]::WriteAllText($marca, $txt, (New-Object Text.UTF8Encoding $true)) } catch {}
  return $n
}
