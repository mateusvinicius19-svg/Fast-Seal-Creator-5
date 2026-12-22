# 5.348.0: roda UMA VEZ no PC que vai ter a pasta "Enviar para a I" (comando colado no PowerShell; ver CHANGELOG 5.348.0).
# Atualiza o Simulador (abre ele e cria a tarefa de 10 min, como o atalho) e cria a pasta na Area de Trabalho. So ASCII.
& {
  $ErrorActionPreference = 'Stop'
  try {
    [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12
    $root = Join-Path ([Environment]::GetFolderPath('LocalApplicationData')) 'FastSealCreator'; [IO.Directory]::CreateDirectory($root) | Out-Null
    $atu = Join-Path $root 'atualizar.ps1'
    Write-Host 'Atualizando o Simulador (ele vai abrir)...'
    Invoke-WebRequest 'https://raw.githubusercontent.com/mateusvinicius19-svg/Fast-Seal-Creator-5/main/Iniciar/atualizar.ps1' -UseBasicParsing -OutFile $atu
    $p = Start-Process powershell.exe -PassThru -WindowStyle Hidden -ArgumentList "-NoProfile -ExecutionPolicy Bypass -File `"$atu`" -Root `"$root`" -Janela"
    [void]$p.WaitForExit(180000)
    $sha = [IO.File]::ReadAllText((Join-Path $root 'sha.txt')).Trim()
    $env1 = Join-Path $root ('app-' + $sha.Substring(0, 10) + '\Iniciar\enviar-para-i.ps1')
    if (-not (Test-Path -LiteralPath $env1)) { throw 'a versao nova ainda nao baixou. Espere 5 minutos e rode o comando de novo.' }
    & powershell.exe -NoProfile -ExecutionPolicy Bypass -File $env1 -Criar
    $pasta = Join-Path ([Environment]::GetFolderPath('Desktop')) 'Enviar para a I'
    if (-not (Test-Path -LiteralPath $pasta)) { throw 'a pasta nao foi criada.' }
    if (-not (Get-ScheduledTask -TaskName 'Atualizar pasta Programa' -TaskPath '\FastSealCreator\' -ErrorAction SilentlyContinue)) { Write-Host 'ATENCAO: a tarefa automatica nao foi criada neste PC; o envio nao vai rodar sozinho. Mande o log.txt de ' $root -ForegroundColor Yellow }
    else { Write-Host 'PRONTO: pasta "Enviar para a I" criada na Area de Trabalho. O envio e automatico, a cada 10 minutos.' -ForegroundColor Green }
    Start-Process explorer.exe -ArgumentList "`"$pasta`""
  } catch { Write-Host "NAO DEU CERTO: $($_.Exception.Message)" -ForegroundColor Red }
}
