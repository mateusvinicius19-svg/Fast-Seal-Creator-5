# Fast Seal Creator - atualizador (o "Abrir Simulador.bat" baixa este arquivo da main e roda a cada abertura).
# Baixa a main para %LOCALAPPDATA%\FastSealCreator\app-<commit> (uma pasta por versao: a antiga pode estar em uso pelo
# servidor e o Windows nao deixa apagar), roda Iniciar\abrir.ps1 da versao nova e depois apaga as pastas antigas.
# Arquivo so com ASCII (PowerShell 5.1).
# v5.95.0: -SoBaixar = roda escondido, por tras, so baixa a versao nova (sem abrir nada) - usado quando o GitHub demora.
# 5.321.3 (usuario 17/12/2026: "atualizar a pasta de programas sempre que tiver alteracao"): -Sincronizar = rodado escondido a cada
# 10 min pela tarefa do Windows "FastSealCreator\Atualizar pasta Programa" (criada por este atualizador ao abrir pelo atalho):
# confere a main; versao nova -> baixa e copia o Simulador para PROJETOS\SIMULADOR CNC\Programa (abrir.ps1 -SoCopiar). Nao abre nada.
# 5.339.0 (usuario 20/12/2026: "melhorar a abertura - janela preta / aviso feio"): ao abrir (sem -SoBaixar), a janela preta do .bat
# some e aparece a janelinha "Abrindo o Simulador CNC" com o andamento; avisos e erros vem numa caixa do Windows no fim. -Janela =
# chamado pelo atalho novo "Simulador CNC" (iniciar.ps1, sem janela nenhuma). Cria esse atalho na Area de Trabalho (Instala-Atalho).
param([string]$Root = (Join-Path ([Environment]::GetFolderPath('LocalApplicationData')) 'FastSealCreator'), [switch]$SoBaixar, [switch]$Sincronizar, [switch]$Janela)
if ($Sincronizar) { $SoBaixar = $true }
$ErrorActionPreference = 'Stop'
$repo = 'mateusvinicius19-svg/Fast-Seal-Creator-5'
New-Item -ItemType Directory -Force $Root | Out-Null
$log = Join-Path $Root 'log.txt'
$erros = New-Object System.Collections.ArrayList
function Log($t) { Add-Content -LiteralPath $log -Value ("{0:dd/MM HH:mm:ss} {1}" -f (Get-Date), $t) }
function Falha($onde, $e) { $m = "$onde -> $e"; [void]$erros.Add($m); Log $m }
# ---- 5.339.0: janelinha de andamento (thread propria) no lugar da janela preta ----
$ui = $null; $conOculto = $false; $avisos = New-Object System.Collections.ArrayList
if (-not $SoBaixar) {
  try {
    $ui = [hashtable]::Synchronized(@{ Fila = [Collections.ArrayList]::Synchronized((New-Object Collections.ArrayList)); Fim = $false; Perguntas = $true; Abriu = $false; Acabou = $false; Perguntar = $false; Resposta = ''; Minimizada = $false; Sumir = $false })
    $rsp = [runspacefactory]::CreateRunspace(); $rsp.ApartmentState = 'STA'; $rsp.ThreadOptions = 'ReuseThread'; $rsp.Open()
    $rsp.SessionStateProxy.SetVariable('ui', $ui)
    $uiPs = [powershell]::Create(); $uiPs.Runspace = $rsp
    [void]$uiPs.AddScript({
      try {
      # 5.349.0 (usuario 22/12/2026: "essa telinha que aparece e muito feia"): tela nova em WPF - cantos redondos, sombra, anel girando
      # em volta do logo (perfil da vedacao), barra que anda de verdade e frases simples (o texto tecnico continua no log.txt)
      Add-Type -AssemblyName PresentationFramework, PresentationCore, WindowsBase
      $u = { param($s) [regex]::Unescape($s) }
      $w = [Windows.Markup.XamlReader]::Parse(@'
<Window xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation" xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml"
  Title="Simulador CNC" Width="560" Height="270" WindowStyle="None" AllowsTransparency="True" Background="Transparent" ResizeMode="NoResize"
  WindowStartupLocation="CenterScreen" Topmost="True" ShowInTaskbar="True" Opacity="0" FontFamily="Segoe UI" TextOptions.TextFormattingMode="Ideal">
  <Window.Resources>
    <Style x:Key="bt" TargetType="Button">
      <Setter Property="Focusable" Value="False"/><Setter Property="Cursor" Value="Hand"/><Setter Property="Foreground" Value="White"/>
      <Setter Property="FontSize" Value="14"/><Setter Property="FontWeight" Value="SemiBold"/><Setter Property="Height" Value="40"/>
      <Setter Property="Template"><Setter.Value><ControlTemplate TargetType="Button">
        <Border x:Name="b" CornerRadius="10" Background="{TemplateBinding Background}" BorderBrush="{TemplateBinding BorderBrush}" BorderThickness="{TemplateBinding BorderThickness}">
          <ContentPresenter HorizontalAlignment="Center" VerticalAlignment="Center"/></Border>
        <ControlTemplate.Triggers><Trigger Property="IsMouseOver" Value="True"><Setter TargetName="b" Property="Opacity" Value="0.82"/></Trigger>
          <Trigger Property="IsPressed" Value="True"><Setter TargetName="b" Property="Opacity" Value="0.62"/></Trigger></ControlTemplate.Triggers>
      </ControlTemplate></Setter.Value></Setter>
    </Style>
  </Window.Resources>
  <Border Margin="24" CornerRadius="18" BorderThickness="1" BorderBrush="#2B3A55">
    <Border.Background><LinearGradientBrush StartPoint="0,0" EndPoint="1,1"><GradientStop Color="#1C2A44" Offset="0"/><GradientStop Color="#0D1524" Offset="1"/></LinearGradientBrush></Border.Background>
    <Border.Effect><DropShadowEffect BlurRadius="24" ShadowDepth="4" Opacity="0.45" Color="Black"/></Border.Effect>
    <Grid Margin="30,26,30,24">
      <Grid.RowDefinitions><RowDefinition Height="*"/><RowDefinition Height="Auto"/></Grid.RowDefinitions>
      <Grid.ColumnDefinitions><ColumnDefinition Width="Auto"/><ColumnDefinition Width="*"/></Grid.ColumnDefinitions>
      <Grid Width="96" Height="96" VerticalAlignment="Center">
        <Ellipse Stroke="#2C3C5A" StrokeThickness="7"/>
        <Path x:Name="arco" Data="M 48,3.5 A 44.5,44.5 0 0 1 92.5,48" Stroke="#E11D3A" StrokeThickness="7" StrokeStartLineCap="Round" StrokeEndLineCap="Round" RenderTransformOrigin="0.5,0.5" Width="96" Height="96">
          <Path.RenderTransform><RotateTransform/></Path.RenderTransform>
          <Path.Triggers><EventTrigger RoutedEvent="Loaded"><BeginStoryboard><Storyboard RepeatBehavior="Forever">
            <DoubleAnimation Storyboard.TargetProperty="(UIElement.RenderTransform).(RotateTransform.Angle)" From="0" To="360" Duration="0:0:1.4"/></Storyboard></BeginStoryboard></EventTrigger></Path.Triggers>
        </Path>
        <Ellipse Margin="13" Fill="White"/>
        <Viewbox Width="46" Height="46" Margin="0,0,0,2"><Canvas Width="138" Height="138">
          <Path Fill="#E82D30" Data="M33,2 H105 L113,11.5 L116,58 Q117,65 119,71 L134,121 L121,133 H17 L4,121 L19,71 Q21,65 22,58 L25,11.5 Z"/>
          <Ellipse Canvas.Left="41" Canvas.Top="82.5" Width="54" Height="54" Fill="#1D1D1B"/></Canvas></Viewbox>
      </Grid>
      <StackPanel Grid.Column="1" Margin="26,0,0,0" VerticalAlignment="Center">
        <TextBlock Text="PARTS SEALS" Foreground="#8FA3C4" FontSize="11.5" FontWeight="SemiBold"/>
        <TextBlock x:Name="tit" Text="Simulador CNC" Foreground="White" FontSize="29" FontWeight="SemiBold" Margin="0,0,0,6"/>
        <TextBlock x:Name="msg" Foreground="#CBD5E1" FontSize="14.5" TextWrapping="Wrap"/>
        <TextBlock x:Name="rede" Foreground="#FBBF24" FontSize="12.5" TextWrapping="Wrap" Margin="0,3,0,0" Visibility="Collapsed"/>
      </StackPanel>
      <Grid x:Name="linha" Grid.Row="1" Grid.ColumnSpan="2" Margin="0,16,0,0">
        <Grid.ColumnDefinitions><ColumnDefinition Width="*"/><ColumnDefinition Width="Auto"/></Grid.ColumnDefinitions>
        <Border Height="6" CornerRadius="3" Background="#26354F" VerticalAlignment="Center"/>
        <Border x:Name="bar" Height="6" Width="6" CornerRadius="3" HorizontalAlignment="Left" VerticalAlignment="Center">
          <Border.Background><LinearGradientBrush StartPoint="0,0" EndPoint="1,0"><GradientStop Color="#C8102E" Offset="0"/><GradientStop Color="#FF4D63" Offset="1"/></LinearGradientBrush></Border.Background></Border>
        <TextBlock x:Name="ver" Grid.Column="1" Foreground="#7F92B2" FontSize="12" MinWidth="58" TextAlignment="Right"/>
      </Grid>
      <Grid x:Name="botoes" Grid.Row="1" Grid.ColumnSpan="2" Margin="0,14,0,0" Visibility="Collapsed">
        <Grid.ColumnDefinitions><ColumnDefinition Width="*"/><ColumnDefinition Width="12"/><ColumnDefinition Width="*"/></Grid.ColumnDefinitions>
        <Button x:Name="nao" Style="{StaticResource bt}" Background="#24344F" BorderBrush="#3B4F73" BorderThickness="1" Content="Continuar no aberto"/>
        <Button x:Name="sim" Grid.Column="2" Style="{StaticResource bt}" Background="#C8102E" BorderThickness="0" Content="Fechar e abrir de novo"/>
      </Grid>
      <Button x:Name="min" Grid.Column="1" Style="{StaticResource bt}" Width="34" Height="28" Background="#24344F" BorderThickness="0" HorizontalAlignment="Right" VerticalAlignment="Top"
        Margin="0,-14,-18,0" ToolTip="Minimizar"><Rectangle Width="12" Height="2" Fill="#CBD5E1"/></Button>
    </Grid>
  </Border>
</Window>
'@)
      # 5.426.2: le o icone para a memoria (abrir pelo caminho prendia o arquivo e o atualizador nao conseguia por o icone novo)
      $ic = 'simulador-perfil.ico', 'simulador.ico' | ForEach-Object { Join-Path ([Environment]::GetFolderPath('LocalApplicationData')) "FastSealCreator\$_" } | Where-Object { Test-Path -LiteralPath $_ } | Select-Object -First 1
      if ($ic) { try { $w.Icon = [Windows.Media.Imaging.BitmapFrame]::Create((New-Object IO.MemoryStream (, [IO.File]::ReadAllBytes($ic))), 'None', 'OnLoad') } catch {} }
      $msg = $w.FindName('msg'); $bar = $w.FindName('bar'); $ver = $w.FindName('ver'); $rede = $w.FindName('rede')
      # 5.417.0 (usuario 29/12/2026: "melhora essa janela, muito feio" / "enquanto carregar quero poder minimizar"): a pergunta do Simulador
      # ja aberto sai aqui dentro (abrir.ps1 liga $ui.Perguntar e espera $ui.Resposta) e a telinha minimiza. Os botoes nao pegam o
      # teclado: quem esta digitando em outro programa nao responde sem querer.
      $arco = $w.FindName('arco'); $tit = $w.FindName('tit'); $linha = $w.FindName('linha'); $botoes = $w.FindName('botoes'); $script:naPergunta = $false
      $mostra = { param($perg) $script:naPergunta = $perg; $a, $b = if ($perg) { 'Visible', 'Collapsed' } else { 'Collapsed', 'Visible' }
        $botoes.Visibility = $a; $linha.Visibility = $b; $arco.Visibility = $b
        if ($perg) { $script:frase = $msg.Text; $tit.FontSize = 23; $tit.Text = & $u 'O Simulador j\u00e1 est\u00e1 aberto'; $msg.Text = & $u 'Se abrir de novo, o que n\u00e3o foi salvo na janela aberta se perde.'
          $w.WindowState = 'Normal'; $w.Topmost = $true; [void]$w.Activate() }
        else { $tit.FontSize = 29; $tit.Text = 'Simulador CNC'; $msg.Text = $script:frase } }
      $responde = { param($r) & $mostra $false; $ui.Perguntar = $false; $ui.Resposta = $r }
      $w.FindName('sim').Add_Click({ & $responde 'sim' }); $w.FindName('nao').Add_Click({ & $responde 'nao' })
      $w.FindName('min').Add_Click({ $w.WindowState = 'Minimized' })
      $w.Add_StateChanged({ $ui.Minimizada = ($w.WindowState -eq 'Minimized') })
      $w.Add_Deactivated({ if (-not $script:naPergunta) { $w.Topmost = $false } })   # clicou em outro programa: sai da frente
      # texto do andamento -> frase da tela e quanto a barra anda; texto sem par aqui nao muda a frase
      $passos = @(
        @('^Procurando a versao', 'Procurando atualiza\u00e7\u00f5es\u2026', 15), @('^Baixando a versao', 'Baixando a vers\u00e3o nova\u2026', 35),
        @('^Ja esta na versao', 'Voc\u00ea j\u00e1 tem a vers\u00e3o mais nova', 45), @('GitHub', 'Sem internet: usando a vers\u00e3o deste computador', 45),
        @('^Abrindo\.\.\.', 'Preparando o Simulador\u2026', 55), @('^Pasta da rede', 'Conectado \u00e0 pasta da rede', 65), @('^Sem a pasta da rede', 'Preparando o Simulador\u2026', 65),
        @('na rede \(|ja esta com a versao', 'Conferindo a pasta da rede\u2026', 72), @('^Ligando o servidor', 'Ligando o Simulador\u2026', 82),
        @('^O servidor nao respondeu', 'Tentando ligar mais uma vez\u2026', 82), @('^Servidor ligado', 'Abrindo a janela\u2026', 93), @('^Simulador aberto', 'Pronto!', 100))
      $script:visto = ''; $script:pct = 0; $script:pronto = $null; $script:saindo = $false
      $anda = { param($p) $a = New-Object Windows.Media.Animation.DoubleAnimation; $a.To = [Math]::Max(6, 392 * $p / 100); $a.Duration = [Windows.Duration][TimeSpan]::FromMilliseconds(600)
        $q = New-Object Windows.Media.Animation.CubicEase; $q.EasingMode = 'EaseOut'; $a.EasingFunction = $q; $bar.BeginAnimation([Windows.FrameworkElement]::WidthProperty, $a) }
      $some = { param($de, $ate) $a = New-Object Windows.Media.Animation.DoubleAnimation $de, $ate, ([Windows.Duration][TimeSpan]::FromMilliseconds(200)); if ($ate -eq 0) { $a.Add_Completed({ $w.Close() }) }; $w.BeginAnimation([Windows.Window]::OpacityProperty, $a) }
      $atualiza = {
        if ($ui.Perguntar -and -not $script:naPergunta) { & $mostra $true }
        if ($script:naPergunta) { return }
        # o andamento as vezes passa mais rapido que o relogio: le a lista inteira, nao so o ultimo texto
        while ($ui.Fila.Count) {
          $t = [string]$ui.Fila[0]; $ui.Fila.RemoveAt(0)
          if ($t -match '(\d+\.\d+\.\d+)') { $ver.Text = "v$($Matches[1])" }
          if ($t -match '^Sem a pasta da rede') { $rede.Text = & $u 'Sem rede: o que voc\u00ea salvar fica na fila e grava depois.'; $rede.Visibility = 'Visible' }
          foreach ($p in $passos) { if ($t -match $p[0]) { $msg.Text = & $u $p[1]; if ($p[2] -gt $script:pct) { $script:pct = $p[2]; & $anda $script:pct }; if ($p[2] -eq 100) { $script:pronto = Get-Date }; break } }
        }
        # some sozinha 1,2 s depois do "Pronto!" (antes ficava na frente do Simulador ate a limpeza das versoes antigas terminar)
        if (-not $script:saindo -and ($ui.Fim -or $ui.Sumir -or ($script:pronto -and ((Get-Date) - $script:pronto).TotalSeconds -gt 1.2))) { $script:saindo = $true; $tm.Stop(); & $some $w.Opacity 0 }
      }
      $msg.Text = & $u 'Procurando atualiza\u00e7\u00f5es\u2026'
      $tm = New-Object Windows.Threading.DispatcherTimer; $tm.Interval = [TimeSpan]::FromMilliseconds(100); $tm.Add_Tick($atualiza)
      $w.Add_Loaded({ $ui.Abriu = $true; & $some 0 1; $tm.Start(); [void]$w.Activate() })
      $w.Add_MouseLeftButtonDown({ try { $w.DragMove() } catch {} })
      [void]$w.ShowDialog()
      } finally { $ui.Acabou = $true }
    })
    $uiH = $uiPs.BeginInvoke()
    # esconde a janela preta (a do .bat; aberto pelo atalho novo ja nao tem)
    Add-Type -Name Con -Namespace FSC -MemberDefinition '[DllImport("kernel32.dll")] public static extern IntPtr GetConsoleWindow(); [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr h, int n);'
    $hw = [FSC.Con]::GetConsoleWindow(); if ($hw -ne [IntPtr]::Zero) { [void][FSC.Con]::ShowWindow($hw, 0); $conOculto = $true }
    # o que ia para a janela preta vai para a janelinha (e para o log); erros e avisos aparecem numa caixa no fim
    function global:Write-Host {
      param([Parameter(Position = 0)]$Object, $ForegroundColor, $BackgroundColor, [switch]$NoNewline)
      $tx = ([string]$Object).Trim(); if (-not $tx) { return }
      [void]$ui.Fila.Add($tx); Log "tela: $tx"
      if ("$ForegroundColor" -eq 'Red' -or ("$ForegroundColor" -eq 'Yellow' -and $tx -notmatch 'GitHub') -or $tx -match '^ATENCAO') { [void]$avisos.Add($tx) }
    }
  } catch { $ui = $null; Log "janelinha de abertura nao abriu: $($_.Exception.Message)" }
}
# fim da abertura: fecha a janelinha, mostra os avisos/erros numa caixa do Windows e sai (com a janela preta escondida sai com 0:
# o .bat antigo da "pause" quando sai com 1, e com a janela escondida ele ficaria parado sem ninguem ver)
function Sai([int]$cod) {
  if ($ui) {
    $ui.Fim = $true
    try { [void]$uiH.AsyncWaitHandle.WaitOne(3000) } catch {}
    if ($avisos.Count) {
      Add-Type -AssemblyName System.Windows.Forms
      $txt = ($avisos | Select-Object -Unique | Select-Object -First 10) -join "`r`n"
      if ($cod) { $txt += "`r`n`r`nDetalhes em: $log" }
      [void][Windows.Forms.MessageBox]::Show($txt, 'Simulador CNC', 'OK', $(if ($cod) { 'Error' } else { 'Warning' }))
    }
    if ($conOculto -or $Janela) { [Environment]::Exit(0) }
  }
  exit $cod
}
try { [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12 } catch {}
try { $px = [Net.WebRequest]::GetSystemWebProxy(); $px.Credentials = [Net.CredentialCache]::DefaultNetworkCredentials; [Net.WebRequest]::DefaultWebProxy = $px } catch {}
$curl = Join-Path $env:WINDIR 'System32\curl.exe'
# v5.95.0: cada pedido tem prazo ($ms). A consulta da versao usa prazo curto: se o GitHub demorar (a primeira conexao do
# dia as vezes trava 10 s ou mais), abre a versao ja baixada em vez de deixar a janela preta esperando.
# 5.469.0: -chave = pedido com a chave de leitura do codigo (repositorio privado); -tipo = Accept da API. $ultSt = codigo HTTP do erro.
$ultSt = 0
function Baixar([string]$url, [string]$Out, [int]$ms = 120000, [string]$chave = '', [string]$tipo = '') {
  $tempo = $false; $script:ultSt = 0
  try {
    $rq = [Net.HttpWebRequest]::Create($url); $rq.Timeout = $ms; $rq.ReadWriteTimeout = $ms
    $rq.UserAgent = 'FastSealCreator'; $rq.Proxy = [Net.WebRequest]::DefaultWebProxy
    if ($tipo) { $rq.Accept = $tipo }
    if ($chave) { $rq.Headers['Authorization'] = "Bearer $chave" }   # o .NET tira este cabecalho sozinho quando o GitHub redireciona
    $rs = $rq.GetResponse(); $st = $rs.GetResponseStream()
    try {
      if ($Out) { $fs = [IO.File]::Create($Out); try { $st.CopyTo($fs) } finally { $fs.Close() }; return $true }
      $mem = New-Object IO.MemoryStream; $st.CopyTo($mem); return [Text.Encoding]::UTF8.GetString($mem.ToArray())
    } finally { $st.Close(); $rs.Close() }
  } catch {
    $e = $_.Exception; while ($e.InnerException) { $e = $e.InnerException }
    if ($e -is [Net.WebException] -and $e.Status -eq [Net.WebExceptionStatus]::Timeout) { $tempo = $true }
    if ($e -is [Net.WebException] -and $e.Response) { try { $script:ultSt = [int]$e.Response.StatusCode } catch {} }
    Falha "PowerShell $url" $e.Message
  }
  if ($tempo -and $ms -lt 60000) { return $null }   # consulta rapida que estourou o prazo: nao tenta de novo pelo curl
  if ($script:ultSt -in 401, 403, 404) { return $null }   # o GitHub respondeu que nao: o curl receberia a mesma resposta
  if (Test-Path $curl) {
    $tmp = if ($Out) { $Out } else { Join-Path $Root 'dl.txt' }
    $ErrorActionPreference = 'Continue'   # PS 5.1: stderr do curl com 'Stop' vira erro fatal
    # cabecalhos pela entrada (-K -): a chave nao aparece na lista de processos do Windows
    $cab = @('user-agent = "FastSealCreator"'); if ($tipo) { $cab += 'header = "Accept: ' + $tipo + '"' }; if ($chave) { $cab += 'header = "Authorization: Bearer ' + $chave + '"' }
    $msg = $cab | & $curl -K - -fsSL --ssl-no-revoke --proxy-ntlm -U : --max-time ([math]::Ceiling($ms / 1000)) -o $tmp $url 2>&1
    if ($LASTEXITCODE -eq 0) { if ($Out) { return $true } else { return [IO.File]::ReadAllText($tmp, [Text.Encoding]::UTF8) } }
    Falha "curl $url" "codigo $LASTEXITCODE $msg"
  }
  return $null
}
# 5.469.0 (usuario 30/12/2026: "Proteger o codigo"): o repositorio vai ficar PRIVADO. A chave de leitura (token do GitHub que so le este
# repositorio) fica em PROJETOS\SIMULADOR CNC\Cadastros\codigo.json {"token": "..."}, nunca no codigo; cada PC guarda uma copia em
# %LOCALAPPDATA%\FastSealCreator. Com chave, tudo pela API; sem chave ou chave recusada, o caminho publico de sempre (enquanto existir).
$RedesProj = '\\ad\projetos\Parts\PartsSeals\PROJETOS', '\\ad\projetos\PartsSeals\PROJETOS', '\\ad\projetos\PROJETOS', '\\ad\projetos', 'I:\Parts\PartsSeals\PROJETOS', 'I:\PartsSeals\PROJETOS', 'I:\PROJETOS', 'I:'
function Rede-Simulador { foreach ($r in $RedesProj) { try { if ([IO.Directory]::Exists("$r\SIMULADOR CNC\Cadastros")) { return "$r\SIMULADOR CNC" } } catch {} }; return '' }
function Chave-Codigo([switch]$Rede) {   # -Rede: antes traz a da rede (chave nova ou trocada)
  $loc = Join-Path $Root 'codigo.json'
  if ($Rede) { try { $s = Rede-Simulador; if ($s -and [IO.File]::Exists("$s\Cadastros\codigo.json")) { [IO.File]::Copy("$s\Cadastros\codigo.json", $loc, $true) } } catch { Log "chave do codigo: $($_.Exception.Message)" } }
  try { if ([IO.File]::Exists($loc)) { $t = ([string]([IO.File]::ReadAllText($loc) | ConvertFrom-Json).token).Trim(); if ($t -match '^[A-Za-z0-9_]{20,}$') { return $t } } } catch {}
  return ''
}
$chaveRuim = $false; $via = ''
function Procura-Main([int]$ms, [string]$chave) {   # @{ sha; v } da main, ou $null
  $script:via = ''
  if ($chave) {
    $sha = Baixar "https://api.github.com/repos/$repo/commits/main" -ms $ms -chave $chave -tipo 'application/vnd.github.sha'
    if ($sha -and $sha.Trim() -match '^[0-9a-f]{40}$') {
      $sha = $sha.Trim(); $script:via = 'chave'; $script:chaveRuim = $false
      $v = Baixar "https://api.github.com/repos/$repo/contents/VERSION?ref=$sha" -ms $ms -chave $chave -tipo 'application/vnd.github.raw'
      return @{ sha = $sha; v = $(if ($v) { $v.Trim() } else { $sha.Substring(0, 7) }) }
    }
    if ($script:ultSt -in 401, 403, 404) { $script:chaveRuim = $true; Log "chave do codigo recusada ($($script:ultSt))" }
    elseif ($ms -lt 60000) { return $null }   # sem resposta: nao gasta outro prazo
  }
  $b = $null; $rl = [Diagnostics.Stopwatch]::StartNew()
  $refs = Baixar "https://github.com/$repo.git/info/refs?service=git-upload-pack" -ms $ms
  if ($refs) { $m = [regex]::Match($refs, '([0-9a-f]{40}) refs/heads/main\b'); if ($m.Success) { $b = @{ sha = $m.Groups[1].Value } } }
  if (-not $b -and $rl.ElapsedMilliseconds -lt $ms) { $j = Baixar "https://api.github.com/repos/$repo/commits/main" -ms $ms; if ($j) { $b = @{ sha = ($j | ConvertFrom-Json).sha } } }
  if ($b) { $script:via = 'publico'; $v = Baixar "https://raw.githubusercontent.com/$repo/$($b.sha)/VERSION" -ms $ms; $b.v = if ($v) { $v.Trim() } else { $b.sha.Substring(0, 7) } }
  return $b
}
# cada PC anota em SIMULADOR CNC\Cadastros\Computadores\<PC>.txt a versao e por onde atualizou: so se fecha o repositorio com todos em "chave"
function Anota-PC([string]$v) {
  try {
    $s = Rede-Simulador; if (-not $s) { return }
    $d = [IO.Directory]::CreateDirectory("$s\Cadastros\Computadores").FullName
    [IO.File]::WriteAllText("$d\$env:COMPUTERNAME.txt", ("{0:dd/MM/yyyy HH:mm};{1};{2}" -f (Get-Date), $v, $(if ($script:via) { $script:via } else { 'sem resposta' })))
  } catch { Log "nao anotei este PC: $($_.Exception.Message)" }
}
# 5.321.7 (usuario 17/12/2026: a Programas_CNC so atualizava no Explorer com F5): vigia escondido que da o F5 nas janelas do
# Explorer abertas na Programas_CNC quando um arquivo muda (Iniciar\explorer-auto.ps1). Copia para %LOCALAPPDATA%\FastSealCreator\
# explorer (a pasta app-<commit> e apagada nas versoes novas), cria a tarefa "FastSealCreator\Atualizar Explorer" (ao entrar no
# Windows) e liga agora se nao estiver rodando.
function Instala-ExplorerAuto([string]$app) {
  try {
    $src = Join-Path $app 'Iniciar\explorer-auto.ps1'; if (-not (Test-Path -LiteralPath $src)) { return }
    $dst = Join-Path $Root 'explorer'; New-Item -ItemType Directory -Force (Join-Path $dst 'Iniciar') | Out-Null
    # 5.357.0: mcs-auto.ps1 vai junto; vigia que mudou de versao e religado (antes so valia depois de sair e entrar no Windows)
    $velho = Join-Path $dst 'Iniciar\explorer-auto.ps1'
    # (sem o mcs-auto.ps1 la = o atualizador antigo ja copiou o vigia novo mas nao religou)
    $mudouV = (Test-Path -LiteralPath $velho) -and ((Get-FileHash -LiteralPath $velho).Hash -ne (Get-FileHash -LiteralPath $src).Hash -or -not (Test-Path -LiteralPath (Join-Path $dst 'Iniciar\mcs-auto.ps1')))
    Copy-Item -LiteralPath $src -Destination $velho -Force
    $mcsA = Join-Path $app 'Iniciar\mcs-auto.ps1'; if (Test-Path -LiteralPath $mcsA) { Copy-Item -LiteralPath $mcsA -Destination (Join-Path $dst 'Iniciar\mcs-auto.ps1') -Force }
    Copy-Item -LiteralPath (Join-Path $app 'Iniciar\pasta-rede.ps1') -Destination (Join-Path $dst 'Iniciar\pasta-rede.ps1') -Force
    if (Test-Path -LiteralPath (Join-Path $app 'pasta-rede.json')) { Copy-Item -LiteralPath (Join-Path $app 'pasta-rede.json') -Destination (Join-Path $dst 'pasta-rede.json') -Force }
    $vbs = Join-Path $Root 'explorer-auto.vbs'
    $cmd = 'powershell.exe -NoProfile -ExecutionPolicy Bypass -File ""' + (Join-Path $dst 'Iniciar\explorer-auto.ps1') + '""'
    $txt = "' Fast Seal Creator: F5 automatico no Explorer na Programas_CNC (tarefa do Windows, ao entrar)`r`nCreateObject(""WScript.Shell"").Run ""$cmd"", 0, False`r`n"
    $tn = 'Atualizar Explorer'; $tp = '\FastSealCreator\'
    $tem = Get-ScheduledTask -TaskName $tn -TaskPath $tp -ErrorAction SilentlyContinue
    $igual = (Test-Path -LiteralPath $vbs) -and ([IO.File]::ReadAllText($vbs) -eq $txt)
    if (-not $tem -or -not $igual) {
      [IO.File]::WriteAllText($vbs, $txt, [Text.Encoding]::Default)
      $ac = New-ScheduledTaskAction -Execute 'wscript.exe' -Argument ('"' + $vbs + '"')
      $tg = New-ScheduledTaskTrigger -AtLogOn -User ([Security.Principal.WindowsIdentity]::GetCurrent().Name)
      $st = New-ScheduledTaskSettingsSet -StartWhenAvailable -MultipleInstances IgnoreNew -ExecutionTimeLimit ([TimeSpan]::Zero) -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries
      Register-ScheduledTask -TaskName $tn -TaskPath $tp -Action $ac -Trigger $tg -Settings $st -Description 'Fast Seal Creator: da o F5 nas janelas do Explorer abertas na Programas_CNC quando um arquivo muda' -Force | Out-Null
      Log 'tarefa do Windows criada: F5 automatico do Explorer na Programas_CNC'
    }
    $roda = @(Get-CimInstance Win32_Process -Filter "Name='powershell.exe'" -ErrorAction SilentlyContinue | Where-Object { $_.CommandLine -like '*explorer-auto.ps1*' })
    if ($mudouV) { $roda | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }; $roda = @() }
    if (-not $roda.Count) { Start-Process wscript.exe -ArgumentList ('"' + $vbs + '"') }
  } catch { Log "nao liguei o F5 automatico do Explorer: $($_.Exception.Message)" }
}
# 5.342.0 (usuario 20/12/2026: "a partir do momento que tiver um computador conectado a rede ja quero que consiga salvar mesmo os
# outros nao estando conectados" / "ja temos um PC que fica ligado direto"): na tarefa de 10 min (-Sincronizar), se a fila da nuvem
# (repositorio privado do nuvem.json) tiver itens, liga o servidor (se precisar) e abre o Simulador num Edge (ou Chrome) ESCONDIDO com ?filaAuto=1:
# ele grava a fila na rede (programa, MCS, desenho, historico, ARGUS) e o Edge e fechado quando a fila esvazia (ou em 8 min).
function Fila-Contar($c, $h) {
  $n = 0
  foreach ($d in 'fila', 'filaDes', 'gravando') {
    try { $l = Invoke-RestMethod -Uri ("https://api.github.com/repos/$($c.repo)/contents/$d" + '?t=' + [DateTime]::Now.Ticks) -Headers $h -TimeoutSec 20 -UseBasicParsing; $n += @($l | Where-Object { $_.name -like '*.json' }).Count }
    catch { $st = 0; try { $st = [int]$_.Exception.Response.StatusCode } catch {}; if ($st -ne 404) { throw } }
  }
  return $n
}
function Fila-Auto([string]$app) {
  try {
    $cfgL = Join-Path $Root 'nuvem.json'
    try { . (Join-Path $app 'Iniciar\pasta-rede.ps1'); $fr = Join-Path (Get-PastasSimulador (Get-RaizProjetos)).Cadastros 'nuvem.json'; if (Test-Path -LiteralPath $fr) { Copy-Item -LiteralPath $fr -Destination $cfgL -Force } } catch {}
    if (-not (Test-Path -LiteralPath $cfgL)) { return }
    $c = Get-Content -LiteralPath $cfgL -Raw | ConvertFrom-Json; if (-not $c.repo -or -not $c.token) { return }
    $h = @{ Authorization = "Bearer $($c.token)"; Accept = 'application/vnd.github+json'; 'User-Agent' = 'FastSealCreator' }
    $n = Fila-Contar $c $h
    if (-not $n) { return }
    Log "fila: $n item(s) na nuvem - gravando"
    $url = 'http://localhost:8765'; $ok = $false
    try { Invoke-WebRequest "$url/ping" -UseBasicParsing -TimeoutSec 3 | Out-Null; $ok = $true } catch {}
    if (-not $ok) {
      $srv = Join-Path $app 'Servidor Simulador.ps1'
      Start-Process powershell.exe -WindowStyle Hidden -WorkingDirectory ([Environment]::GetFolderPath('LocalApplicationData')) -ArgumentList "-NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass -File `"$srv`" -Porta 8765"
      for ($i = 0; $i -lt 40 -and -not $ok; $i++) { Start-Sleep -Milliseconds 500; try { Invoke-WebRequest "$url/ping" -UseBasicParsing -TimeoutSec 2 | Out-Null; $ok = $true } catch {} }
    }
    if (-not $ok) { Log 'fila: o servidor nao ligou'; return }
    # 5.347.0: PC sem Edge (ex.: PARTSSEALS1) usa o Chrome; antes a fila nao era gravada nele ("Edge nao encontrado")
    $existe = { param($p) try { [bool]($p -and (Test-Path -LiteralPath $p -ErrorAction Stop)) } catch { $false } }
    $edge = @("${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe", "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe",
              "$env:ProgramFiles\Google\Chrome\Application\chrome.exe", "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe", "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe") | Where-Object { & $existe $_ } | Select-Object -First 1
    if (-not $edge) { Log 'fila: nem Edge nem Chrome neste PC'; return }
    $perfil = Join-Path $Root $(if ($edge -like '*chrome.exe') { 'chrome-fila' } else { 'edge-fila' })
    $mata = { Get-CimInstance Win32_Process -Filter "Name='msedge.exe' or Name='chrome.exe'" -ErrorAction SilentlyContinue | Where-Object { $_.CommandLine -like "*$perfil*" } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue } }
    & $mata
    Start-Process -FilePath $edge -WindowStyle Hidden -ArgumentList @('--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check', "--user-data-dir=`"$perfil`"", "$url/?filaAuto=1")
    $fim = (Get-Date).AddMinutes(8)
    do { Start-Sleep -Seconds 15; try { $n = Fila-Contar $c $h } catch { $n = -1 } } while ($n -ne 0 -and (Get-Date) -lt $fim)
    Start-Sleep -Seconds 5; & $mata
    Log $(if ($n -eq 0) { 'fila: gravada' } else { "fila: parei em 8 min (restam $n)" })
  } catch { Log "fila: $($_.Exception.Message)" }
}
# 5.339.0: atalho "Simulador CNC" na Area de Trabalho (abre sem janela preta, com icone). Copia iniciar.ps1 + icone para
# %LOCALAPPDATA%\FastSealCreator, cria simulador.vbs (roda o iniciar.ps1 escondido) e o atalho. Depois guarda em atalhos-antigos (nao
# apaga) os "Abrir Simulador.bat" da Area de Trabalho e os atalhos que abriam o Fast.bat / Abrir Simulador.bat: o novo faz o mesmo.
function Instala-Atalho([string]$app) {
  try {
    $ini = Join-Path $app 'Iniciar\iniciar.ps1'; if (-not (Test-Path -LiteralPath $ini)) { return }
    Copy-Item -LiteralPath $ini -Destination (Join-Path $Root 'iniciar.ps1') -Force
    # 5.426.2: nome novo = o Windows troca o icone do atalho na hora (com o mesmo nome mostra a copia antiga guardada)
    $ico = Join-Path $Root 'simulador-perfil.ico'; $icoA = Join-Path $app 'Iniciar\simulador.ico'
    if (Test-Path -LiteralPath $icoA) { try { Copy-Item -LiteralPath $icoA -Destination $ico -Force -ErrorAction Stop } catch { Log "icone do atalho em uso: $($_.Exception.Message)" } }
    $vbs = Join-Path $Root 'simulador.vbs'
    $cmd = 'powershell.exe -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File ""' + (Join-Path $Root 'iniciar.ps1') + '""'
    $txt = "' Fast Seal Creator: abre o Simulador CNC sem janela preta (atalho da Area de Trabalho)`r`nCreateObject(""WScript.Shell"").Run ""$cmd"", 0, False`r`n"
    if (-not (Test-Path -LiteralPath $vbs) -or [IO.File]::ReadAllText($vbs) -ne $txt) { [IO.File]::WriteAllText($vbs, $txt, [Text.Encoding]::Default) }
    $mesa = [Environment]::GetFolderPath('Desktop'); if (-not $mesa -or -not [IO.Directory]::Exists($mesa)) { return }
    $sh = New-Object -ComObject WScript.Shell
    $lnk = Join-Path $mesa 'Simulador CNC.lnk'; $wsc = Join-Path $env:WINDIR 'System32\wscript.exe'
    $l = $sh.CreateShortcut($lnk)
    if (-not (Test-Path -LiteralPath $lnk) -or $l.TargetPath -ne $wsc -or $l.Arguments -ne ('"' + $vbs + '"') -or $l.IconLocation -notlike "$ico*") {
      $l.TargetPath = $wsc; $l.Arguments = '"' + $vbs + '"'; $l.WorkingDirectory = $Root; $l.WindowStyle = 1
      if (Test-Path -LiteralPath $ico) { $l.IconLocation = "$ico,0" }
      $l.Description = 'Abre o Simulador CNC (baixa a versao mais nova do GitHub)'; $l.Save()
      Log 'atalho Simulador CNC criado na Area de Trabalho'
    }
    if (-not (Test-Path -LiteralPath $lnk)) { return }
    $bk = Join-Path $Root 'atalhos-antigos'
    foreach ($f in (Get-ChildItem -LiteralPath $mesa -File -ErrorAction SilentlyContinue)) {
      $velho = $false
      if ($f.Extension -eq '.bat') { try { $c = [IO.File]::ReadAllText($f.FullName); $velho = $c -match '##PS##' -and $c -match 'FastSealCreator' } catch {} }
      elseif ($f.Extension -eq '.lnk' -and $f.Name -ne 'Simulador CNC.lnk') { try { $tg = [string]$sh.CreateShortcut($f.FullName).TargetPath; $velho = $tg -match '\\(Fast|Abrir Simulador)\.bat$' } catch {} }
      if ($velho) { [IO.Directory]::CreateDirectory($bk) | Out-Null; Move-Item -LiteralPath $f.FullName -Destination (Join-Path $bk $f.Name) -Force; Log "atalho antigo guardado em atalhos-antigos: $($f.Name)" }
    }
  } catch { Log "nao criei o atalho Simulador CNC: $($_.Exception.Message)" }
}
# 5.348.0: pasta "Enviar para a I" (so no PC que tem ela): envia antes de falar com o GitHub (a rede pode voltar sem internet)
if ($Sincronizar) {
  try {
    $shaE = if (Test-Path "$Root\sha.txt") { (Get-Content "$Root\sha.txt" -Raw).Trim() } else { '' }
    $envI = if ($shaE) { Join-Path $Root ('app-' + $shaE.Substring(0, 10) + '\Iniciar\enviar-para-i.ps1') } else { '' }
    if ($envI -and (Test-Path -LiteralPath $envI)) { & $envI | ForEach-Object { Log "tarefa: $_" } }
    # 5.351.0: copia dos programas da I: neste PC (processo proprio: a primeira vez demora e nao pode segurar a tarefa)
    $copP = if ($envI) { Join-Path (Split-Path -Parent $envI) 'copiar-programas.ps1' } else { '' }
    if ($copP -and (Test-Path -LiteralPath $copP)) { Start-Process powershell.exe -WindowStyle Hidden -WorkingDirectory $Root -ArgumentList "-NoProfile -ExecutionPolicy Bypass -File `"$copP`"" }
    # 5.359.0: copia identica esquecida na PROGRAMAS_CNC AREA DE TRABALHO PROJETO -> apaga (diferente fica)
    $limC = if ($envI) { Join-Path (Split-Path -Parent $envI) 'limpar-copias.ps1' } else { '' }
    if ($limC -and (Test-Path -LiteralPath $limC)) { try { & $limC | ForEach-Object { Log "tarefa: $_" } } catch { Log "copias: $($_.Exception.Message)" } }
    # 5.357.0: programa do Mastor sem o .txt do MCS 500 (tambem o que acabou de sair da pasta "Enviar para a I")
    $mcsA = if ($envI) { Join-Path (Split-Path -Parent $envI) 'mcs-auto.ps1' } else { '' }
    if ($mcsA -and (Test-Path -LiteralPath $mcsA)) { Start-Process powershell.exe -WindowStyle Hidden -WorkingDirectory $Root -ArgumentList "-NoProfile -ExecutionPolicy Bypass -File `"$mcsA`" -Esperar 10" }
  } catch { Log "enviar para a I / copia dos programas: $($_.Exception.Message)" }
}
try {
  Write-Host 'Procurando a versao mais nova no GitHub...'
  $best = $null
  $chave = Chave-Codigo -Rede:$Sincronizar
  $relogio = [Diagnostics.Stopwatch]::StartNew()
  # v5.95.0: o DNS da rede da fabrica (172.16.99.32) nao responde nomes da internet; cada nome novo espera ~11 s ate o Windows
  # tentar o DNS do Wi-Fi, e o github.com so fica guardado 60 s. O prazo do .NET nao conta o DNS, entao pergunta o DNS antes
  # (os nomes juntos) com prazo de 3 s; sem resposta, abre a versao ja baixada e baixa a nova por tras.
  $dnsLento = $false
  if (-not $SoBaixar) { try {
    $u = [uri]'https://github.com/'
    if (-not $px -or $px.IsBypassed($u) -or $px.GetProxy($u) -eq $u) {
      $dns = @($(if ($chave) { 'api.github.com' }), 'github.com', 'raw.githubusercontent.com', 'codeload.github.com' | Where-Object { $_ } | ForEach-Object { [Net.Dns]::GetHostAddressesAsync($_) })
      if (-not $dns[0].Wait(3000)) { $dnsLento = $true }
    } } catch {} }
  $msC = if ($SoBaixar) { 60000 } else { 5000 }
  if (-not $dnsLento) {
    $best = Procura-Main $msC $chave
    # repositorio privado e este PC sem chave (ou com a chave antiga): busca a da rede e tenta de novo
    if (-not $best -and ($chaveRuim -or (-not $chave -and $ultSt -in 401, 403, 404))) { $c2 = Chave-Codigo -Rede; if ($c2 -and $c2 -ne $chave) { $chave = $c2; $best = Procura-Main $msC $chave } }
  }
  Log ($(if ($Sincronizar) { 'tarefa: ' } elseif ($SoBaixar) { 'por tras: ' } else { '' }) + "main: " + $(if ($best) { "$($best.v) $($best.sha)" } elseif ($dnsLento) { 'DNS lento, nao esperei' } else { 'sem resposta' }) + $(if ($via -eq 'chave') { ' com a chave' }) + " ($($relogio.ElapsedMilliseconds) ms)")
  $atual = ''; if (Test-Path "$Root\sha.txt") { $atual = (Get-Content "$Root\sha.txt" -Raw).Trim() }
  $appDe = { param($sha) Join-Path $Root ('app-' + $sha.Substring(0, 10)) }
  if (-not $best -and -not ($atual -and (Test-Path -LiteralPath (Join-Path (& $appDe $atual) 'Iniciar\abrir.ps1')))) {
    # sem versao baixada neste PC: ai vale esperar o GitHub (prazo longo)
    if (-not $chave) { $chave = Chave-Codigo -Rede }
    $best = Procura-Main 60000 $chave
  }
  if ($Sincronizar) { Anota-PC $(if ($best) { $best.v } else { '' }) }
  if ($best) {
    $app = & $appDe $best.sha
    if (-not (Test-Path -LiteralPath (Join-Path $app 'Iniciar\abrir.ps1'))) {
      Write-Host "Baixando a versao $($best.v) (main)..."
      Log "baixando $($best.v) $($best.sha)"
      $nm = if ($Sincronizar) { 'download-tarefa' } elseif ($SoBaixar) { 'download-tras' } else { 'download' }
      $zip = Join-Path $Root "$nm.zip"; $tmp = Join-Path $Root $nm
      $ok = $via -eq 'chave' -and (Baixar "https://api.github.com/repos/$repo/zipball/$($best.sha)" -Out $zip -chave $chave)
      if (-not $ok -and -not (Baixar "https://codeload.github.com/$repo/zip/$($best.sha)" -Out $zip)) {
        if (-not (Baixar "https://github.com/$repo/archive/$($best.sha).zip" -Out $zip)) { throw 'nao consegui baixar o zip do projeto' } }
      if (Test-Path $tmp) { Remove-Item $tmp -Recurse -Force }
      Add-Type -AssemblyName System.IO.Compression.FileSystem
      [IO.Compression.ZipFile]::ExtractToDirectory($zip, $tmp)
      $src = (Get-ChildItem $tmp -Directory | Select-Object -First 1).FullName
      if (-not (Test-Path -LiteralPath (Join-Path $src 'Simulador CNC.html'))) { throw 'o download veio sem o Simulador CNC.html' }
      if (Test-Path -LiteralPath $app) { Remove-Item -LiteralPath $app -Recurse -Force }
      Move-Item -LiteralPath $src -Destination $app
      Get-ChildItem $app -Recurse -File | Unblock-File
      Remove-Item $zip, $tmp -Recurse -Force -ErrorAction SilentlyContinue
    } else { Write-Host "Ja esta na versao mais nova ($($best.v))." }
    Set-Content "$Root\sha.txt" $best.sha
    if ($Sincronizar) {
      # o atualizador desta versao passa a ser o da tarefa; e copia o Simulador para a pasta Programa da rede (se mudou)
      try { Copy-Item -LiteralPath (Join-Path $app 'Iniciar\atualizar.ps1') -Destination (Join-Path $Root 'atualizar.ps1') -Force } catch {}
      Instala-ExplorerAuto $app
      $saida = (& (Join-Path $app 'Iniciar\abrir.ps1') -App $app -SoCopiar 6>&1 | Out-String) -replace '\s+', ' '
      if ($saida -match 'atualizado na rede') { Log "tarefa: $($best.v) copiada para a pasta Programa" }
      elseif ($saida -notmatch 'ja esta com a versao mais nova') { Log ('tarefa: ' + $saida.Trim()) }
      Fila-Auto $app
      exit 0
    }
    if ($SoBaixar) { Log "por tras: pronta a $($best.v) (abre na proxima vez)"; exit 0 }
  } else {
    if ($SoBaixar) { exit 1 }
    if ($dnsLento) {
      Write-Host 'O GitHub esta demorando - abrindo a versao ja baixada (a atualizacao baixa por tras, para a proxima vez).' -ForegroundColor Yellow
      try { Start-Process powershell.exe -WindowStyle Hidden -ArgumentList "-NoProfile -ExecutionPolicy Bypass -File `"$PSCommandPath`" -Root `"$Root`" -SoBaixar" } catch { Log "nao liguei o download por tras: $($_.Exception.Message)" }
    } else { Write-Host 'Nao consegui falar com o GitHub - usando a versao ja baixada.' -ForegroundColor Yellow }
    if ($chaveRuim) { Write-Host 'ATENCAO: o Simulador parou de se atualizar neste computador (a chave de atualizacao venceu ou foi trocada). Ele abre na versao que ja estava aqui. Avise o administrador.' -ForegroundColor Yellow }
    $app = if ($atual) { & $appDe $atual } else { '' }
    if (-not $app -or -not (Test-Path -LiteralPath (Join-Path $app 'Iniciar\abrir.ps1'))) { $app = Join-Path $Root 'app' }   # versao antiga do .bat
  }
  # 5.321.3: tarefa do Windows que confere a main a cada 10 min e atualiza a pasta Programa (cria uma vez; refaz se o .vbs mudar)
  try {
    $vbs = Join-Path $Root 'atualizar-tarefa.vbs'
    $cmd = 'powershell.exe -NoProfile -ExecutionPolicy Bypass -File ""' + (Join-Path $Root 'atualizar.ps1') + '"" -Root ""' + $Root + '"" -Sincronizar'
    $txt = "' Fast Seal Creator: roda o atualizador escondido (tarefa do Windows, a cada 10 min)`r`nCreateObject(""WScript.Shell"").Run ""$cmd"", 0, False`r`n"
    $tn = 'Atualizar pasta Programa'; $tp = '\FastSealCreator\'
    $tem = Get-ScheduledTask -TaskName $tn -TaskPath $tp -ErrorAction SilentlyContinue
    $igual = (Test-Path -LiteralPath $vbs) -and ([IO.File]::ReadAllText($vbs) -eq $txt)
    if (-not $tem -or -not $igual) {
      [IO.File]::WriteAllText($vbs, $txt, [Text.Encoding]::Default)
      $ac = New-ScheduledTaskAction -Execute 'wscript.exe' -Argument ('"' + $vbs + '"')
      $tg = New-ScheduledTaskTrigger -Once -At (Get-Date).AddMinutes(1) -RepetitionInterval (New-TimeSpan -Minutes 10)
      $st = New-ScheduledTaskSettingsSet -StartWhenAvailable -MultipleInstances IgnoreNew -ExecutionTimeLimit (New-TimeSpan -Minutes 15) -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries
      Register-ScheduledTask -TaskName $tn -TaskPath $tp -Action $ac -Trigger $tg -Settings $st -Description 'Fast Seal Creator: confere a main do GitHub a cada 10 min e copia o Simulador novo para PROJETOS\SIMULADOR CNC\Programa' -Force | Out-Null
      Log 'tarefa do Windows criada: confere a main a cada 10 min'
    }
  } catch { Log "nao criei a tarefa do Windows: $($_.Exception.Message)" }
  Instala-ExplorerAuto $app
  Instala-Atalho $app
  # 5.469.0: repositorio privado = o atalho nao baixa mais este arquivo solto; ele vem da versao baixada
  try { $nv = Join-Path $app 'Iniciar\atualizar.ps1'; if ($best -and (Test-Path -LiteralPath $nv)) { Copy-Item -LiteralPath $nv -Destination (Join-Path $Root 'atualizar.ps1') -Force } } catch {}
  if (Test-Path -LiteralPath (Join-Path $app 'Iniciar\abrir.ps1')) {
    Write-Host 'Abrindo...'
    & (Join-Path $app 'Iniciar\abrir.ps1') -App $app
    # limpa as versoes antigas (as que ainda estiverem em uso ficam para a proxima vez)
    # v5.95.0: sem pasta antiga para apagar, fecha na hora (antes esperava 2 s sempre)
    # (nao apaga pasta mexida nos ultimos 10 min: pode ser a versao nova que o download por tras acabou de por)
    $velhas = @(Get-ChildItem -LiteralPath $Root -Directory | Where-Object { ($_.Name -like 'app-*' -or $_.Name -eq 'app') -and $_.FullName -ne $app -and $_.LastWriteTime -lt (Get-Date).AddMinutes(-10) })
    if ($velhas.Count) { Start-Sleep -Seconds 2 }
    $velhas | ForEach-Object { try { Remove-Item -LiteralPath $_.FullName -Recurse -Force -ErrorAction Stop } catch { Log "nao apaguei $($_.FullName) (em uso)" } }
    Sai 0
  }
  # 5.318.0: a copia na rede, em PROJETOS\SIMULADOR CNC\Programa (mesma ordem do pasta-rede.json; aqui sem o projeto baixado).
  # A W: saiu. Se o SIMULADOR CNC ainda nao existe, tenta o lugar antigo (Arruela Padronizada) na I:.
  $w = $null
  foreach ($r in '\\ad\projetos\Parts\PartsSeals\PROJETOS', '\\ad\projetos\PartsSeals\PROJETOS', '\\ad\projetos\PROJETOS', '\\ad\projetos', 'I:\Parts\PartsSeals\PROJETOS', 'I:\PartsSeals\PROJETOS', 'I:\PROJETOS', 'I:') {
    if (-not $w) { $w = Get-Item -LiteralPath "$r\SIMULADOR CNC\Programa\Simulador CNC.html" -ErrorAction SilentlyContinue }
  }
  foreach ($r in '\\ad\projetos\Parts\PartsSeals\PROJETOS', '\\ad\projetos\PartsSeals\PROJETOS', '\\ad\projetos\PROJETOS', '\\ad\projetos', 'I:\Parts\PartsSeals\PROJETOS', 'I:\PartsSeals\PROJETOS', 'I:\PROJETOS', 'I:') {
    if (-not $w) { $w = Get-ChildItem "$r\PROGRAMA*O\PADRONIZA*O\Arruela Padronizada\Simulador CNC.html" -ErrorAction SilentlyContinue | Select-Object -First 1 }
  }
  Write-Host ''
  Write-Host 'NAO CONSEGUI BAIXAR DO GITHUB. Motivos:' -ForegroundColor Red
  $erros | Select-Object -First 8 | ForEach-Object { Write-Host "  $_" -ForegroundColor Red }
  Write-Host "(lista completa em $log)"
  if ($w) { Write-Host "Abrindo a copia da rede: $($w.FullName)" -ForegroundColor Yellow; Start-Process $w.FullName }
  Sai 1
} catch {
  Log "ERRO: $($_.Exception.Message)"
  Write-Host "ERRO: $($_.Exception.Message)" -ForegroundColor Red
  $erros | Select-Object -First 8 | ForEach-Object { Write-Host "  $_" -ForegroundColor Red }
  Write-Host "(log em $log)"; Sai 1
}
