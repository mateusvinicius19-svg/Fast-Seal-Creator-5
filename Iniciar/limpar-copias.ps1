# 5.359.0 (usuario 22/12/2026: "quando acontecer conferir se e o mesmo e se for apagar"): programa que ficou na pasta
# PROJETOS\PROGRAMAS_CNC AREA DE TRABALHO PROJETO e ja esta na Programas_CNC com o MESMO nome e o MESMO conteudo (byte a byte) -> apaga a
# copia dessa pasta. Diferente, ou que nao esta na Programas_CNC: fica onde esta (so avisa no log). Nunca mexe na Programas_CNC.
# Chamado pela tarefa de 10 min (atualizar.ps1). Arquivo so com ASCII (PowerShell 5.1).
param([string]$Raiz = '', [int]$Parado = 120)
$ErrorActionPreference = 'Stop'
if (-not $Raiz) { . (Join-Path $PSScriptRoot 'pasta-rede.ps1'); $Raiz = Get-RaizProjetos }
if (-not $Raiz) { return }
$de = Join-Path $Raiz 'PROGRAMAS_CNC AREA DE TRABALHO PROJETO'; $cnc = Join-Path $Raiz 'Programas_CNC'
if (-not [IO.Directory]::Exists($de) -or -not [IO.Directory]::Exists($cnc)) { return }
foreach ($f in [IO.DirectoryInfo]::new($de).GetFiles('*.PIT')) {
  $idade = ((Get-Date) - $(if ($f.LastWriteTime -gt $f.CreationTime) { $f.LastWriteTime } else { $f.CreationTime })).TotalSeconds
  if ($idade -lt $Parado) { continue }   # acabou de ser salvo: espera a proxima vez
  $la = Join-Path $cnc $f.Name; $a = $null; $b = $null
  try {
    if (-not [IO.File]::Exists($la)) { if ($idade -lt 900) { "copias: $($f.Name) nao esta na Programas_CNC - ficou na pasta" }; continue }
    # os dois abertos enquanto compara: ninguem grava no meio; arquivo em uso = tenta de novo em 10 min
    try { $a = [IO.File]::Open($f.FullName, 'Open', 'Read', 'Delete'); $b = [IO.File]::Open($la, 'Open', 'Read', 'Read') } catch { continue }
    $ma = New-Object IO.MemoryStream; $a.CopyTo($ma); $mb = New-Object IO.MemoryStream; $b.CopyTo($mb)
    if ($ma.Length -gt 0 -and $ma.Length -eq $mb.Length -and [Convert]::ToBase64String($ma.ToArray()) -ceq [Convert]::ToBase64String($mb.ToArray())) {
      [IO.File]::Delete($f.FullName); "copias: apagado $($f.Name) da pasta AREA DE TRABALHO PROJETO (igual ao da Programas_CNC)"
    } elseif ($idade -lt 900) { "copias: $($f.Name) e DIFERENTE do que esta na Programas_CNC - ficou na pasta" }
  } catch { "copias: erro em $($f.Name): $($_.Exception.Message)" }
  finally { if ($a) { $a.Close() }; if ($b) { $b.Close() } }
}
