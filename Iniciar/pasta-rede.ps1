# Pasta da rede do Simulador (5.289.0, usuario 15/12/2026: a W: migrou para a I:, \\ad\projetos).
# A raiz PROJETOS sai do pasta-rede.json (na pasta do projeto): vale a PRIMEIRA da lista que tem Programas_CNC e DESENHOS.
# Assim o PC que ja tem a I: usa a I:, e o que ainda nao tem continua na W: (a ultima da lista).
# Uso:  . (Join-Path <pasta do projeto> 'Iniciar\pasta-rede.ps1');  $ROOT = Get-RaizProjetos
# Arquivo so com ASCII (PowerShell 5.1).
$PastaRedeJson = Join-Path (Split-Path -Parent $PSScriptRoot) 'pasta-rede.json'
function Get-RaizesProjetos {
  $lista = @()
  try { $j = [IO.File]::ReadAllText($PastaRedeJson) | ConvertFrom-Json; $lista = @($j.raizes | Where-Object { $_ }) } catch {}
  if (-not $lista.Count) { $lista = @('I:\Parts\PartsSeals\PROJETOS', 'I:\PartsSeals\PROJETOS', 'I:\PROJETOS', 'I:\', 'W:\Parts\PartsSeals\PROJETOS') }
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
  return (Limpa-Raiz ([string]$lista[$lista.Count - 1]))   # nenhuma respondeu: fica a ultima (W:), como antes
}
