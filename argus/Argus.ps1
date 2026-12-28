# Argus.ps1 — v5.175.0 (usuário 07/12/2026: "salvar os anexos no ARGUS junto com o resto, ao mesmo tempo")
# Grava direto no banco Firebird do ARGUS, na hora em que o Simulador salva/imprime o desenho:
#   PRODUTOS.ANEXO1 (ou ANEXO2) = caminho do PDF   e   PRODUTOS.PS_ID_CODPROGRAMA = programa (PS_INF_PROD tipo 'PR').
# As regras são as MESMAS do Kuru (argusSimuladorBanco.js + shared/argus-simulador.cjs), para o Kuru, quando ler o pedido
# da fila depois, achar o cadastro já certo e só concluir (e preencher o programa nas OPs):
#   - item inativo, ausente ou duplicado -> não grava;
#   - perfil ou medidas do PDF diferentes do item -> grava só o programa (o Anexo fica para revisar);
#   - Anexo 1 com outro PDF e Anexo 2 livre -> PDF no Anexo 2 (5.124.0); os dois ocupados -> só o programa;
#   - item com OUTRO programa (ou trocar o Anexo 1) -> só com "confirmar" = assinatura do cadastro mostrado ao usuário.
# A senha fica em %LOCALAPPDATA%\FastSealCreator\argus-conexao.json, criptografada pelo Windows (DPAPI, só este usuário).
# Carregado pelo "Servidor Simulador.ps1" (. $ARGUS) a cada pedido /argus/...; biblioteca FirebirdClient 10.3.4 em lib\.

$ArgusLib = Join-Path $PSScriptRoot 'lib'
$ArgusPasta = Join-Path ([Environment]::GetFolderPath('LocalApplicationData')) 'FastSealCreator'
$ArgusCfg = Join-Path $ArgusPasta 'argus-conexao.json'
$ArgusLog = Join-Path $ArgusPasta 'argus-gravacoes.log'
# 5.176.0 (usuário: "fixo depois de colocar a primeira vez a senha"): a conexão também fica na rede (W:, hoje I:), na pasta do Simulador, para
# os outros PCs usarem sem digitar. NUNCA no GitHub (repositório público). Cifrada com AES; a chave está aqui no código, então
# protege só contra quem abre o arquivo por curiosidade — quem tem o W: e este código consegue abrir. O PC usa nesta ordem:
# a do W: (a mais nova, se alguém trocou a senha) e, se o W: não tiver, a deste usuário (DPAPI).
# 5.318.0 (usuário 15/12/2026: a W: migrou para a I: de vez): as pastas saem do $ROOT do servidor (pasta-rede.json:
# \\ad\projetos, depois I:). A senha e a fila ficam em PROJETOS\SIMULADOR CNC\ARGUS (antes Arruela Padronizada\_argus e
# DESENHOS\_PEDIDOS ARGUS; o servidor copia uma vez). O banco do ARGUS (172.16.99.40) não muda.
$ArgusRaiz = if ($ROOT) { $ROOT } else { 'I:\' }
$ArgusRede = Join-Path $ArgusRaiz 'SIMULADOR CNC\ARGUS\conexao.dat'
$ArgusFila = Join-Path $ArgusRaiz 'SIMULADOR CNC\ARGUS\Pedidos'
$ArgusDesenhos = Join-Path $ArgusRaiz 'DESENHOS'
$ArgusPadrao = @{ host = '172.16.99.40'; port = 3050; database = 'C:\dados\Tabelas\ARGUS_DADOS.FDB'; user = 'SYSDBA' }

# conflito = problema de cadastro/arquivo para o usuário revisar (não é falha de conexão)
function ArgusErro([string]$m) { $e = New-Object InvalidOperationException $m; $e.Data['argusConflito'] = $true; return $e }
function ArgusJunta($a, $b) { foreach ($k in $b.Keys) { $a[$k] = $b[$k] }; return $a }

function ArgusCarregar {
  if (-not ('FirebirdSql.Data.FirebirdClient.FbConnection' -as [type])) {
    foreach ($n in 'System.Runtime.CompilerServices.Unsafe', 'System.Threading.Tasks.Extensions', 'FirebirdSql.Data.FirebirdClient') {
      [void][Reflection.Assembly]::LoadFrom((Join-Path $ArgusLib "$n.dll"))
    }
  }
}

function ArgusChave { return [Security.Cryptography.SHA256]::Create().ComputeHash([Text.Encoding]::UTF8.GetBytes('FastSealCreator|ARGUS|conexao|v1')) }
function ArgusCifrar([string]$t) {
  $a = [Security.Cryptography.Aes]::Create(); $a.Key = ArgusChave; $a.GenerateIV()
  $b = [Text.Encoding]::UTF8.GetBytes($t); $c = $a.CreateEncryptor().TransformFinalBlock($b, 0, $b.Length)
  return [Convert]::ToBase64String([byte[]]($a.IV + $c))
}
function ArgusDecifrar([string]$t) {
  $x = [Convert]::FromBase64String($t.Trim()); $a = [Security.Cryptography.Aes]::Create(); $a.Key = ArgusChave; $a.IV = [byte[]]$x[0..15]
  return [Text.Encoding]::UTF8.GetString($a.CreateDecryptor().TransformFinalBlock($x, 16, $x.Length - 16))
}
# conexão com a senha já aberta (só na memória) + onde estava: 'rede' (W:) ou 'pc'
function ArgusConfig {
  try { if ([IO.File]::Exists($ArgusRede)) { $c = ArgusDecifrar ([IO.File]::ReadAllText($ArgusRede)) | ConvertFrom-Json; if ($c.senha) { $c | Add-Member onde 'rede' -Force; return $c } } } catch {}
  try { if ([IO.File]::Exists($ArgusCfg)) { $c = [IO.File]::ReadAllText($ArgusCfg) | ConvertFrom-Json; if ($c.senha) { $c.senha = ArgusSenhaAberta $c.senha; $c | Add-Member onde 'pc' -Force; return $c } } } catch {}
  return $null
}

function ArgusSenhaAberta([string]$cifrada) {
  $s = ConvertTo-SecureString $cifrada
  $p = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($s)
  try { return [Runtime.InteropServices.Marshal]::PtrToStringBSTR($p) } finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($p) }
}

function ArgusAbrir($c, [string]$senha) {
  ArgusCarregar
  $b = New-Object FirebirdSql.Data.FirebirdClient.FbConnectionStringBuilder
  $b.DataSource = [string]$c.host; $b.Port = [int]$c.port; $b.Database = [string]$c.database; $b.UserID = [string]$c.user
  $b.Password = $senha; $b.Charset = 'UTF8'; $b.ConnectionTimeout = 15; $b.Pooling = $false
  $cn = New-Object FirebirdSql.Data.FirebirdClient.FbConnection $b.ConnectionString
  $cn.Open()
  return $cn
}

function ArgusTx($cn, [bool]$escrever) {
  $o = New-Object FirebirdSql.Data.FirebirdClient.FbTransactionOptions
  $o.TransactionBehavior = if ($escrever) { [FirebirdSql.Data.FirebirdClient.FbTransactionBehavior]'Concurrency, NoWait, Write' }
                           else { [FirebirdSql.Data.FirebirdClient.FbTransactionBehavior]'ReadCommitted, RecVersion, NoWait, Read' }
  return $cn.BeginTransaction($o)
}

function ArgusCmd($cn, $tx, [string]$sql, [object[]]$par) {
  $cmd = $cn.CreateCommand(); $cmd.Transaction = $tx; $cmd.CommandText = $sql; $cmd.CommandTimeout = 30
  for ($i = 0; $i -lt @($par).Count; $i++) { $v = $par[$i]; if ($null -eq $v) { $v = [DBNull]::Value }; [void]$cmd.Parameters.AddWithValue("@p$i", $v) }
  return $cmd
}

function ArgusLer($cn, $tx, [string]$sql, [object[]]$par = @()) {
  $cmd = ArgusCmd $cn $tx $sql $par; $L = New-Object Collections.ArrayList
  try {
    $r = $cmd.ExecuteReader()
    try {
      while ($r.Read()) {
        $h = @{}
        for ($i = 0; $i -lt $r.FieldCount; $i++) { $v = $r.GetValue($i); if ($v -is [DBNull]) { $v = $null } elseif ($v -is [string]) { $v = $v.TrimEnd() }; $h[$r.GetName($i)] = $v }
        [void]$L.Add($h)
      }
    } finally { $r.Dispose() }
  } finally { $cmd.Dispose() }
  return , $L.ToArray()
}

function ArgusExec($cn, $tx, [string]$sql, [object[]]$par = @()) {
  $cmd = ArgusCmd $cn $tx $sql $par
  try { return $cmd.ExecuteNonQuery() } finally { $cmd.Dispose() }
}

# --- regras (iguais às do Kuru) ---
function ArgusNumero([string]$v) {
  $v = $v.Trim()
  if ($v -notmatch '^\d{1,9}$' -or [long]$v -lt 1) { throw 'Informe um número válido, com até nove dígitos.' }
  return ($v -replace '^0+(?=\d)', '')
}
# 5.404.0 (usuário 28/12/2026: "os que tem letra ele precisa aceitar, tenho itens que vai letra"): programa = número com ou sem UMA
# letra no fim (166A, 802B), sem zero na frente. O que já está no item pode ser qualquer texto ("5674 N7+3.175", "CONVENCIONAL").
# Ponto no fim ("2182.") não conta: o PCP põe o ponto só para conseguir cadastrar (usuário 28/12/2026, item 46827 = 2182)
function ArgusProgLimpo($v) { return (([string]$v).Trim().ToUpperInvariant() -replace '[\s.]+$', '' -replace '^0+(?=\d)', '') }
function ArgusProgNumero([string]$v) {
  $t = $v.Trim().ToUpperInvariant()
  if ($t -notmatch '^\d{1,9}[A-Z]?$' -or [long]($t -replace '\D', '') -lt 1) { throw 'Informe um programa válido: número com até nove dígitos, com ou sem uma letra no fim.' }
  return (ArgusProgLimpo $t)
}
function ArgusPerfil([string]$s) {
  # 5.251.1: sigla entre parênteses do modelo do ARGUS não conta -- "PSR-118 (DR)" = "PSR 118" do PDF
  $t = ($s -replace '\([^)]*\)', '').Trim(); if ($t) { $s = $t }
  $v = ($s.ToUpperInvariant() -replace '[^A-Z0-9]', '')
  # 5.281.0: PSA 108 C/ CORTE -- o PDF sai "PSA 108 C CORTE (...)", o pedido leva "PSA 108" (pasta) e o item no ARGUS e PSA 108
  $m = @{ PSE108DP = 'PSE108'; DP = 'PSE108'; PSH129DH = 'PSH129'; DHPSH129 = 'PSH129'; DH = 'PSH129'; PSA108CCORTE = 'PSA108'; PSA108CORTE = 'PSA108'; PSH107CCALCO = 'PSH107' }   # 5.371.0: PSH 107 com calco
  if ($m.ContainsKey($v)) { return $m[$v] }; return $v
}
function ArgusMesmoCaminho($a, $b) {
  $a = ([string]$a).Trim(); $b = ([string]$b).Trim()
  if (-not $a -or -not $b) { return $a -eq $b }
  # 5.405.0: o mesmo PDF pode estar como I:\PROJETOS\DESENHOS\... ou \\ad\projetos\PROJETOS\DESENHOS\... -- compara de DESENHOS\ em diante
  # (antes ele parecia outro PDF e ia repetido para o Anexo 2: itens 964, 38421)
  $re = '^(?:[A-Za-z]:|\\\\).*?\\DESENHOS\\(.+)$'
  if ($a -match $re) { $ra = $Matches[1]; if ($b -match $re) { return $ra -ieq $Matches[1] } }
  try { return [IO.Path]::GetFullPath($a).Equals([IO.Path]::GetFullPath($b), [StringComparison]::OrdinalIgnoreCase) } catch { return $a -ieq $b }
}
function ArgusAtivo($v) { return ([string]$v).Trim() -match '^(T|TRUE|S)$' }

# nome do PDF / da pasta do desenho "<perfil> (<medidas>) <número>" -> perfil, medidas (Ø int., Ø ext., ..., altura) e número; $null = outro formato
function ArgusNomeDesenho([string]$nome) {
  # 5.320.1 (usuário 17/12/2026): desenho da mesma medida e programa em outro material = "<pasta> - <MATERIAL>.pdf" (5.320.0)
  if ($nome -notmatch '^(.+)\s+\(([\d.,\sxX×]+)\)\s*(\d+)[A-Za-z]?(?:\s+-\s+.+)?$') { return $null }   # 5.404.0: o nome do PDF pode ter ou não a letra do programa
  $dPerfil = $Matches[1].Trim(); $dNum = $Matches[3]
  $medidas = @($Matches[2] -split '\s*[xX×]\s*' | ForEach-Object { $t = $_.Trim().Replace(',', '.'); $n = 0.0; if ([double]::TryParse($t, [Globalization.NumberStyles]::Float, [Globalization.CultureInfo]::InvariantCulture, [ref]$n)) { $n } else { [double]::NaN } })
  # 5.233.2: PSO 109 (O-ring) sai "PSO 109 (secção X Ø int.) nº" -- só 2 medidas. Vira Ø int. x Ø ext. (int. + 2 secções) x altura (secção).
  if ($medidas.Count -eq 2 -and (ArgusPerfil $dPerfil) -eq 'PSO109' -and -not [double]::IsNaN($medidas[0]) -and -not [double]::IsNaN($medidas[1])) {
    $sec = $medidas[0]; $di = $medidas[1]; $medidas = @($di, [Math]::Round($di + 2 * $sec, 4), $sec) }
  return @{ perfil = $dPerfil; numero = $dNum; medidas = $medidas }
}

# pedido do Simulador -> dados conferidos (como o normalizar do Kuru)
$ArgusConvencionalMm = 440   # acima disso a peça é usinada no torno convencional (sem programa CNC)
function ArgusNormalizar($ped) {
  $item = ArgusNumero ([string]$ped.item)
  $bruto = ([string]$ped.programa).Trim(); $programa = if ($bruto) { ArgusProgNumero $bruto } else { '' }
  $letra = if (([string]$ped.arquivoPrograma).Trim() -match '^\d{6}([A-Za-z])(?![A-Za-z\d])') { $Matches[1].ToUpperInvariant() } else { '' }   # 5.404.0: letra do .PIT (000166A.PIT)
  $anexo = ([string]$ped.anexo1).Trim()
  # 5.327.2 (usuário 17/12/2026, item 33622): pedido antigo com o PDF na W: (ou na I: quando a raiz é \\ad\projetos) dava
  # "O PDF precisa estar dentro da pasta DESENHOS". Mesmo PDF, outra letra: troca o começo pela pasta DESENHOS de agora.
  if ($anexo -and -not $anexo.StartsWith($ArgusDesenhos + '\', [StringComparison]::OrdinalIgnoreCase) -and
      $anexo -match '^(?:[A-Za-z]:|\\\\[^\\]+\\[^\\]+)(?:\\[^\\]+)*?\\DESENHOS\\(.+)$') {
    $novo = Join-Path $ArgusDesenhos $Matches[1]
    if ([IO.File]::Exists($novo)) { $anexo = $novo } }
  $full = $null; try { $full = [IO.Path]::GetFullPath($anexo) } catch {}
  if (-not $anexo -or $anexo.Length -gt 500 -or -not $full -or $anexo -notmatch '\.pdf$' -or -not $full.StartsWith($ArgusDesenhos + '\', [StringComparison]::OrdinalIgnoreCase)) {
    throw (ArgusErro 'O PDF precisa estar dentro da pasta DESENHOS da empresa.') }
  if (-not [IO.File]::Exists($full)) { throw (ArgusErro "O PDF não foi encontrado: $anexo") }
  $nome = [IO.Path]::GetFileNameWithoutExtension($anexo)
  $medidas = $null; $perfil = ([string]$ped.perfil).Trim(); $convencional = $false
  $nd = ArgusNomeDesenho $nome
  if ($nd) {
    $dPerfil = $nd.perfil; $dNum = $nd.numero; $medidas = $nd.medidas
    # 5.406.2 (usuário 28/12/2026, item 47142 e "temos mais itens que vai mais de 4 medidas"): 3 medidas ou mais, sem limite em cima
    # (PSR 101 = Ø int. X Ø ext. X h1 X h2 X altura; PSR E até 7). Com o item do ARGUS conferem a 1a, a 2a e a última (ArgusConferir).
    if ($programa -and ((ArgusNumero $dNum) -ne ($programa -replace '\D', '') -or $medidas.Count -lt 3 -or [double]::IsNaN($medidas[0]) -or $medidas[0] -lt 0 -or @($medidas | Select-Object -Skip 1 | Where-Object { [double]::IsNaN($_) -or $_ -le 0 }).Count)) {
      # 5.197.1: o 1o numero (O interno) pode ser 0 -- TARUGO (peca macica) sai "TARUGO (0 X 10 X 10) 46862"
      throw (ArgusErro 'O nome do PDF não confirma as medidas e o número do programa. Confira o desenho.') }
    if ($perfil -and (ArgusPerfil $perfil) -ne (ArgusPerfil $dPerfil)) { throw (ArgusErro 'O perfil do pedido difere do nome do PDF.') }
    $perfil = $dPerfil
    # 5.313.0 (usuário 16/12/2026: "peças acima de 440 mm é feito no convencional ... não temos máquina CNC para usinar"):
    # medida acima de 440 -> grava só o PDF; o Código do programa do item fica como está (vínculo do convencional).
    if ($programa -and @($medidas | Where-Object { $_ -gt $ArgusConvencionalMm }).Count) { $programa = ''; $convencional = $true }
  } elseif ($programa) { throw (ArgusErro 'O nome do PDF não confirma as medidas e o número do programa. Confira o desenho.') }
  return @{ item = [int]$item; programa = $programa; anexo1 = $anexo; perfil = $perfil; medidas = $medidas; convencional = [bool]$convencional; letra = $letra }
}

$ArgusSelect = @'
SELECT FIRST 2 p.ORDEM,p.DESCRICAO,p.ATIVO,p.ANEXO1,p.ANEXO2,p.PS_ID_CODPROGRAMA,
  p.PS_INTERNO_USIN,p.PS_EXTERNO_USIN,p.PS_ALTURA_USIN,mo.DESCRICAO MODELO,pr.DESCRICAO PROGRAMA
  FROM PRODUTOS p LEFT JOIN PS_INF_PROD mo ON mo.CODIGO=p.PS_ID_MODELO AND mo.TIPO='MO'
  LEFT JOIN PS_INF_PROD pr ON pr.CODIGO=p.PS_ID_CODPROGRAMA AND pr.TIPO='PR' WHERE p.ORDEM=@p0
'@

function ArgusProduto($cn, $tx, [int]$item) {
  $L = ArgusLer $cn $tx $ArgusSelect @($item)
  if ($L.Count -ne 1) { throw (ArgusErro 'Item ausente ou duplicado no ARGUS. Confira o Cód. interno.') }
  return $L[0]
}

# 5.406.0 (usuário 28/12/2026, item 471452 = 47145 com um 2 a mais): o Cód. interno não existe -> procura os códigos a UM erro de
# digitação dele (número a mais, a menos, trocado ou dois invertidos), ativos e com o MESMO perfil e as MESMAS medidas. Só lê.
# 5.412.0: ArgusSugestoes procura também os itens que já usam o mesmo programa (mesmo perfil e medidas).
function ArgusCodigosParecidos([string]$item) {
  $s = $item; $L = New-Object 'Collections.Generic.HashSet[string]'; $n = $s.Length
  for ($i = 0; $i -lt $n; $i++) {
    [void]$L.Add($s.Remove($i, 1))
    if ($i -lt $n - 1) { [void]$L.Add($s.Substring(0, $i) + $s[$i + 1] + $s[$i] + $s.Substring($i + 2)) }
    foreach ($c in 0..9) { [void]$L.Add($s.Substring(0, $i) + $c + $s.Substring($i + 1)) }
  }
  if ($n -lt 9) { for ($i = 0; $i -le $n; $i++) { foreach ($c in 0..9) { [void]$L.Add($s.Insert($i, [string]$c)) } } }
  return @($L | Where-Object { $_ -match '^[1-9]\d*$' -and $_ -ne $s } | ForEach-Object { [int]$_ })
}
function ArgusSugestoes($cn, $tx, $d) {
  if (-not $d.perfil -or -not $d.medidas) { return @() }
  $cod = ArgusCodigosParecidos ([string]$d.item); $achados = @(); $vistos = @{}
  if ($cod.Count) { $achados += ArgusLer $cn $tx ($ArgusSelect.Replace('SELECT FIRST 2 ', 'SELECT ').Replace('p.ORDEM=@p0', "p.ORDEM IN ($($cod -join ','))")) }   # só números: pela chave, rápido
  # 5.412.0 (usuário 28/12/2026, item 479292 = 46792, dois erros): também o item que já está com ESTE programa, mesmo com o código bem diferente
  $pn = [string]$d.programa; if ($pn -match '^\d+$' -and $d.letra) { $pn = "$pn$($d.letra)" }
  if ($pn) {
    $ids = @((ArgusLer $cn $tx "SELECT FIRST 5 CODIGO FROM PS_INF_PROD WHERE TIPO='PR' AND UPPER(TRIM(LEADING '0' FROM TRIM(DESCRICAO)))=@p0" @($pn)) | ForEach-Object { [int]$_.CODIGO })
    if ($ids.Count) { $achados += ArgusLer $cn $tx ($ArgusSelect.Replace('SELECT FIRST 2 ', 'SELECT FIRST 50 ').Replace('p.ORDEM=@p0', "p.PS_ID_CODPROGRAMA IN ($($ids -join ','))")) }
  }
  $L = foreach ($p in $achados) {
    if ($vistos.ContainsKey([int]$p.ORDEM)) { continue }; $vistos[[int]$p.ORDEM] = $true
    $d2 = $d.Clone(); try { $cf = ArgusConferir $p $d2 } catch { continue }   # inativo ou cadastro com problema: não sugere
    if ($cf.pendencia) { continue }
    $a = $cf.atual; $mesmoProg = [bool]($d.programa -and (ArgusProgLimpo $a.programa) -eq $d2.programa)
    $mesmoPdf = [bool]($d.anexo1 -and ((ArgusMesmoCaminho $a.anexo1 $d.anexo1) -or (ArgusMesmoCaminho $a.anexo2 $d.anexo1)))
    [pscustomobject]@{ item = [int]$p.ORDEM; descricao = $a.descricao; programa = $a.programa; mesmoPrograma = $mesmoProg; igual = ($mesmoPdf -and ($mesmoProg -or -not $d.programa)) }
  }
  return @($L | Sort-Object @{ Expression = 'igual'; Descending = $true }, @{ Expression = 'mesmoPrograma'; Descending = $true }, item | Select-Object -First 3)
}
# antes de gerar o PDF (o Cód. interno sai no carimbo): o item existe? Se não, o que ele deve ser. nome = pasta do desenho
function ArgusSugerir($b) {
  $c = ArgusConfig; if (-not $c -or -not $c.senha) { return @{ ok = $false; semConexao = $true } }
  $cn = $null; $tx = $null
  try {
    $item = ArgusNumero ([string]$b.item); $nd = ArgusNomeDesenho ([string]$b.nome)
    $prog = ([string]$b.programa).Trim(); $prog = if ($prog -match '^\d{1,9}[A-Za-z]?$') { ArgusProgLimpo $prog } else { '' }
    $cn = ArgusAbrir $c $c.senha; $tx = ArgusTx $cn $false
    $ja = ArgusLer $cn $tx 'SELECT ORDEM FROM PRODUTOS WHERE ORDEM=@p0' @([int]$item)
    if ($ja.Count) { return @{ ok = $true; existe = $true; sugestoes = @() } }
    $s = if ($nd) { ArgusSugestoes $cn $tx @{ item = [int]$item; perfil = $nd.perfil; medidas = $nd.medidas; programa = $prog; letra = ''; anexo1 = '' } } else { @() }
    return @{ ok = $true; existe = $false; sugestoes = @($s) }
  } catch { return @{ ok = $false; erro = $_.Exception.GetBaseException().Message } }
  finally { if ($tx) { try { $tx.Rollback() } catch {}; try { $tx.Dispose() } catch {} }; if ($cn) { try { $cn.Dispose() } catch {} } }
}

function ArgusEstado($p) {
  [ordered]@{ anexo1 = ([string]$p.ANEXO1).Trim(); anexo2 = ([string]$p.ANEXO2).Trim(); programaId = $p.PS_ID_CODPROGRAMA
    programa = ([string]$p.PROGRAMA).Trim(); modelo = ([string]$p.MODELO).Trim(); descricao = ([string]$p.DESCRICAO).Trim()
    medidas = @($p.PS_INTERNO_USIN, $p.PS_EXTERNO_USIN, $p.PS_ALTURA_USIN) }
}

# 5.413.0 (usuário 28/12/2026, item 42875: o Anexo 1 era de um PDF de outra medida que não existe mais): só diz que sumiu quando é um PDF da
# pasta DESENHOS (em qualquer letra/endereço) e a pasta está acessível; anexo de outro lugar conta como existente
function ArgusPdfSumiu([string]$a) {
  if ($a.Trim() -notmatch '^(?:[A-Za-z]:|\\\\).*?\\DESENHOS\\(.+)$') { return $false }
  $f = $null; try { $f = Join-Path $ArgusDesenhos $Matches[1] } catch { return $false }
  return ([IO.Directory]::Exists($ArgusDesenhos) -and -not [IO.File]::Exists($f) -and -not [IO.File]::Exists($a.Trim()))
}

function ArgusConferir($p, $d) {
  if (-not (ArgusAtivo $p.ATIVO)) { throw (ArgusErro 'O item está inativo no ARGUS. Confira o cadastro.') }
  $a = ArgusEstado $p
  $pend = $null
  if ($d.perfil -and (ArgusPerfil $a.modelo) -ne (ArgusPerfil $d.perfil)) { $pend = "O perfil do PDF ($($d.perfil)) não corresponde ao modelo do item no ARGUS ($($a.modelo)). Confira o Cód. interno." }
  if (-not $pend -and $d.medidas) {
    $mp = @($d.medidas[0], $d.medidas[1], $d.medidas[-1]); $ok = $true
    for ($i = 0; $i -lt 3; $i++) { $v = $a.medidas[$i]
      if ($i -eq 0 -and $mp[0] -eq 0 -and ($null -eq $v -or $v -is [DBNull])) { continue }   # 5.197.1: tarugo sem interno = item com interno vazio
      if ($null -eq $v -or $v -is [DBNull] -or [Math]::Abs([double]$v - $mp[$i]) -gt 0.0001) { $ok = $false } }
    if (-not $ok) { $pend = "As medidas do PDF ($($mp -join ' x ')) não correspondem às do item no ARGUS (aba Part Seals: $(($a.medidas | ForEach-Object { if ($null -eq $_) { '?' } else { [double]$_ } }) -join ' x ')). Confira o Cód. interno." }
  }
  if ($d.programa -and $null -ne $a.programaId -and -not $a.programa) { throw (ArgusErro 'No ARGUS o Código do programa do item aponta para um cadastro sem número. Corrija o Código do programa no cadastro (aba Part Seals).') }
  # 5.404.0: pedido antigo sem a letra (166) de um arquivo com letra (000166A.PIT), e o item já é o 166A -> é o mesmo programa
  if ($d.programa -match '^\d+$' -and $d.letra -and (ArgusProgLimpo $a.programa) -eq ($d.programa + $d.letra)) { $d.programa = $d.programa + $d.letra }
  $conflitos = @()
  $outro1 = $a.anexo1 -and -not (ArgusMesmoCaminho $a.anexo1 $d.anexo1)
  $campo = if ($outro1 -and (-not $a.anexo2 -or (ArgusMesmoCaminho $a.anexo2 $d.anexo1))) { 'ANEXO2' } else { 'ANEXO1' }
  if ($outro1 -and $campo -eq 'ANEXO1') { $conflitos += 'Anexo 1' }
  if ($d.programa -and $null -ne $a.programaId -and (ArgusProgLimpo $a.programa) -ne $d.programa) { $conflitos += 'Código do programa' }
  $sumiu = [bool]($outro1 -and $campo -eq 'ANEXO2' -and -not $a.anexo2 -and (ArgusPdfSumiu $a.anexo1))   # 5.413.0
  $sha = [Security.Cryptography.SHA256]::Create()
  $ass = -join ($sha.ComputeHash([Text.Encoding]::UTF8.GetBytes(($a | ConvertTo-Json -Compress))) | ForEach-Object { $_.ToString('x2') })
  return @{ atual = $a; assinatura = $ass; conflitos = $conflitos; pendencia = $pend; campo = $campo; anexo1Sumiu = $sumiu }
}

function ArgusPrograma($cn, $tx, [string]$numero, $codigoAtual) {
  if ($null -ne $codigoAtual) {
    $L = ArgusLer $cn $tx "SELECT FIRST 2 CODIGO,DESCRICAO,ATIVO FROM PS_INF_PROD WHERE CODIGO=@p0 AND TIPO='PR' AND UPPER(TRIM(LEADING '0' FROM TRIM(DESCRICAO)))=@p1" @($codigoAtual, $numero)
    if ($L.Count -eq 1) {
      if (-not (ArgusAtivo $L[0].ATIVO)) { throw (ArgusErro 'Esse programa está inativo no ARGUS. Confira o cadastro na aba Part Seals.') }
      return @{ codigo = $L[0].CODIGO; criado = $false }
    }
  }
  $L = ArgusLer $cn $tx "SELECT FIRST 2 CODIGO,DESCRICAO,ATIVO FROM PS_INF_PROD WHERE TIPO='PR' AND UPPER(TRIM(LEADING '0' FROM TRIM(DESCRICAO)))=@p0 ORDER BY CODIGO" @($numero)
  if ($L.Count -gt 1) { throw (ArgusErro 'Há mais de um programa com esse número no ARGUS. Selecione o cadastro na aba Part Seals.') }
  if ($L.Count -eq 1) {
    if (-not (ArgusAtivo $L[0].ATIVO)) { throw (ArgusErro 'Esse programa está inativo no ARGUS. Confira o cadastro na aba Part Seals.') }
    return @{ codigo = $L[0].CODIGO; criado = $false }
  }
  # o trigger do próprio ARGUS dá o CODIGO (GEN_PS_INF_PROD_CODIGO); nunca MAX+1
  $cmd = ArgusCmd $cn $tx "INSERT INTO PS_INF_PROD (DESCRICAO,TIPO,ATIVO) VALUES (@p0,'PR','T') RETURNING CODIGO" @($numero)
  try { $cod = $cmd.ExecuteScalar() } finally { $cmd.Dispose() }
  if ($null -eq $cod -or $cod -is [DBNull] -or [long]$cod -lt 1) { throw 'O ARGUS não devolveu o código do programa. Nada foi gravado.' }
  return @{ codigo = [int]$cod; criado = $true }
}

function ArgusRegistrar($h) {
  try {
    [IO.Directory]::CreateDirectory($ArgusPasta) | Out-Null
    $h['quando'] = (Get-Date).ToString('s'); $h['usuario'] = $env:USERNAME; $h['pc'] = $env:COMPUTERNAME
    [IO.File]::AppendAllText($ArgusLog, ($h | ConvertTo-Json -Compress -Depth 5) + "`r`n", (New-Object Text.UTF8Encoding $false))
  } catch {}
}
function ArgusRegistros {
  if (-not [IO.File]::Exists($ArgusLog)) { return @() }
  return @([IO.File]::ReadAllLines($ArgusLog, [Text.Encoding]::UTF8) | Where-Object { $_.Trim() } | ForEach-Object { try { $_ | ConvertFrom-Json } catch {} })
}

# 5.178.0 (usuário: "botão para desfazer no caso de digitar algum número errado na hora de salvar"): volta o item do ARGUS para
# como estava ANTES da gravação (ANEXO1, ANEXO2 e PS_ID_CODPROGRAMA, valores brutos do registro), só se o item ainda está como
# o Simulador deixou (ninguém mexeu depois). Tira o pedido da fila do Kuru (senão ele grava de novo o item errado). O programa
# criado no ARGUS (PS_INF_PROD) fica: não atrapalha e outro item pode usar.
function ArgusUltimas {
  $L = ArgusRegistros; $desf = @{}
  foreach ($e in $L) { if ($e.desfazer) { $desf[[string]$e.desfazer] = $true } }
  $g = @($L | Where-Object { $_.id -and -not $_.desfazer -and $_.antesBruto }) ; [array]::Reverse($g)
  return @{ ok = $true; lista = @($g | Select-Object -First 15 | ForEach-Object { @{ id = $_.id; quando = $_.quando; item = $_.item; programa = $_.programa; pdf = $_.pdf
    campo = $_.campo; parcial = $_.parcial; descricao = $_.antes.descricao; desfeito = [bool]$desf[[string]$_.id] } }) }
}
function ArgusDesfazer($b) {
  $id = [string]$b.id
  $L = ArgusRegistros
  $e = $L | Where-Object { $_.id -eq $id -and $_.antesBruto } | Select-Object -Last 1
  if (-not $e) { return @{ ok = $false; erro = 'Gravação não encontrada neste PC.' } }
  if ($L | Where-Object { $_.desfazer -eq $id }) { return @{ ok = $false; erro = "A gravação do item $($e.item) já foi desfeita." } }
  $c = ArgusConfig
  if (-not $c -or -not $c.senha) { return @{ ok = $false; erro = 'Conexão com o ARGUS não configurada (botão 🔌 ARGUS).' } }
  $cn = $null; $tx = $null; $commit = $false
  try {
    $cn = ArgusAbrir $c $c.senha
    $tx = ArgusTx $cn $true
    [void](ArgusExec $cn $tx 'UPDATE PRODUTOS SET PS_ID_CODPROGRAMA=PS_ID_CODPROGRAMA WHERE ORDEM=@p0' @([int]$e.item))
    $p = ArgusProduto $cn $tx ([int]$e.item); $a = ArgusEstado $p
    if (-not (ArgusMesmoCaminho $a.anexo1 $e.depois.anexo1) -or -not (ArgusMesmoCaminho $a.anexo2 $e.depois.anexo2) -or [string]$a.programaId -ne [string]$e.depois.programaId) {
      return @{ ok = $false; erro = "O item $($e.item) foi alterado no ARGUS depois da gravação (Anexo/programa diferentes do que o Simulador deixou). Nada foi desfeito: confira no ARGUS." } }
    $v = $e.antesBruto
    $pid0 = if ($null -eq $v.PS_ID_CODPROGRAMA) { $null } else { [int]$v.PS_ID_CODPROGRAMA }
    [void](ArgusExec $cn $tx 'UPDATE PRODUTOS SET ANEXO1=@p0,ANEXO2=@p1,PS_ID_CODPROGRAMA=@p2 WHERE ORDEM=@p3' @($v.ANEXO1, $v.ANEXO2, $pid0, [int]$e.item))
    $commit = $true; $tx.Commit(); $tx.Dispose(); $tx = $null
    $tx = ArgusTx $cn $false
    $n = ArgusEstado (ArgusProduto $cn $tx ([int]$e.item))
    if (-not (ArgusMesmoCaminho $n.anexo1 ([string]$v.ANEXO1).Trim()) -or -not (ArgusMesmoCaminho $n.anexo2 ([string]$v.ANEXO2).Trim()) -or [string]$n.programaId -ne [string]$pid0) {
      throw 'A releitura do ARGUS não confirmou a volta. Confira o cadastro.' }
  } catch {
    $m = $_.Exception.GetBaseException().Message
    if ($commit) { $m = "A volta foi enviada, mas a confirmação falhou: $m" }
    elseif ($m -match 'deadlock|lock conflict|concurrent transaction|update conflict') { $m = 'O item está aberto/sendo editado no ARGUS. Feche o cadastro e tente de novo.' }
    return @{ ok = $false; erro = $m }
  } finally {
    if ($tx) { try { $tx.Rollback() } catch {}; try { $tx.Dispose() } catch {} }
    if ($cn) { try { $cn.Dispose() } catch {} }
  }
  # fila do Kuru: apaga o pedido desta gravação (só se é o mesmo PDF); se o Kuru já concluiu, avisa das OPs
  $fila = $ArgusFila; $nome = [string]$e.pedido; $fila1 = ''; $kuru = $false
  if ($nome) {
    foreach ($f in (Join-Path $fila $nome), (Join-Path $fila ('feitos\' + [IO.Path]::GetFileNameWithoutExtension($nome) + '_simulador.json'))) {
      try { if ([IO.File]::Exists($f) -and (ArgusMesmoCaminho (([IO.File]::ReadAllText($f) | ConvertFrom-Json).anexo1) $e.pdf)) { [IO.File]::Delete($f); $fila1 = 'apagado' } } catch {}
    }
    try { $kuru = [bool](Get-ChildItem -LiteralPath (Join-Path $fila 'feitos') -Filter ([IO.Path]::GetFileNameWithoutExtension($nome) + '_*.json') -ErrorAction Stop |
            Where-Object { $_.Name -notlike '*_simulador.json' -and $_.Name -notlike '*_descartado_*' -and $_.LastWriteTime -ge [datetime]$e.quando } | Select-Object -First 1) } catch {}
  }
  ArgusRegistrar @{ id = [guid]::NewGuid().ToString('N'); desfazer = $id; item = $e.item; programa = $e.programa; pdf = $e.pdf; voltouPara = $e.antes }
  return @{ ok = $true; item = $e.item; fila = $fila1; kuruJaConcluiu = $kuru; antes = $e.antes }
}

# 5.397.0 (usuário 28/12/2026): 🗑 Descartar da lista de pendentes — move o pedido para feitos\ com status "descartado" (como o
# Descartar do Kuru; não apaga). Não abre o banco do ARGUS. Usa o mesmo <pedido>.lock do Kuru para não cruzar com ele.
function ArgusDescartar($b) {
  $nome = [string]$b.arquivo
  if ($nome -notmatch '^\d+_[\w-]+\.json$') { return @{ ok = $false; erro = 'Pedido inválido.' } }
  $f = Join-Path $ArgusFila $nome; $lk = "$f.lock"; $meu = $false
  if (-not [IO.File]::Exists($f)) { return @{ ok = $false; erro = 'O pedido não está mais na fila (o Kuru pode ter concluído). Clique em Atualizar e confira o item no ARGUS.' } }
  try {
    try { [IO.File]::Open($lk, [IO.FileMode]::CreateNew).Dispose(); $meu = $true }
    catch { if ([IO.File]::Exists($lk)) { return @{ ok = $false; erro = 'O Kuru está mexendo neste pedido agora. Tente de novo em 1 minuto.' } }; throw }
    if (-not [IO.File]::Exists($f)) { return @{ ok = $false; erro = 'O Kuru acabou de concluir este pedido. Confira o item no ARGUS.' } }
    $p = [IO.File]::ReadAllText($f) | ConvertFrom-Json
    if ([string]$p.criado -ne [string]$b.criado) { return @{ ok = $false; erro = 'O pedido foi salvo de novo depois que a lista abriu. Clique em Atualizar.' } }
    # 5.407.0 (usuário 28/12/2026): gravado que travou depois no Kuru (conflito / erro) aparece nos pendentes e pode sair: tira só o pedido,
    # o que está no ARGUS fica. Gravado e "pendente" continua protegido: o Kuru ainda vai preencher as OPs com ele.
    if ($p.gravadoPeloSimulador -and ([string]$p.status).Trim() -notin 'conflito', 'erro') { return @{ ok = $false; erro = 'Este pedido já foi gravado no ARGUS e está esperando o Kuru concluir. Para voltar o item como era, use Desfazer no botão ARGUS.' } }
    $p | Add-Member status 'descartado' -Force
    $p | Add-Member descartado ([DateTime]::UtcNow.ToString('yyyy-MM-ddTHH:mm:ss.fffZ')) -Force
    $p | Add-Member descartadoPor 'Simulador' -Force
    $feitos = Join-Path $ArgusFila 'feitos'; [void][IO.Directory]::CreateDirectory($feitos)
    $para = Join-Path $feitos ('{0}_descartado_{1:yyyyMMdd-HHmmss-fff}.json' -f [IO.Path]::GetFileNameWithoutExtension($nome), [DateTime]::Now)
    [IO.File]::WriteAllText($para, ($p | ConvertTo-Json -Depth 6), (New-Object Text.UTF8Encoding $false))
    try { [IO.File]::Delete($f) } catch { try { [IO.File]::Delete($para) } catch {}; throw }
    return @{ ok = $true; item = $p.item }
  } catch { return @{ ok = $false; erro = $_.Exception.GetBaseException().Message } }
  finally { if ($meu) { try { [IO.File]::Delete($lk) } catch {} } }
}

# acao 'conferir' = só lê; 'vincular' = grava (com 'confirmar' = assinatura para trocar programa / Anexo 1)
function ArgusVincular($ped, [bool]$escrever) {
  $c = ArgusConfig
  if (-not $c -or -not $c.senha) { return @{ ok = $false; semConexao = $true; erro = 'Conexão com o ARGUS não configurada (botão 🔌 ARGUS).' } }
  try { $d = ArgusNormalizar $ped } catch { if (-not $_.Exception.Data['argusConflito']) { return @{ ok = $false; erro = $_.Exception.Message } }; return @{ ok = $true; gravado = $false; conflito = $true; erro = $_.Exception.Message } }
  $cn = $null; $tx = $null; $commit = $false; $p = $null
  try {
    $cn = ArgusAbrir $c $c.senha
    $tx = ArgusTx $cn $escrever
    if ($escrever) { [void](ArgusExec $cn $tx 'UPDATE PRODUTOS SET PS_ID_CODPROGRAMA=PS_ID_CODPROGRAMA WHERE ORDEM=@p0' @($d.item)) }   # trava o item
    $p = ArgusProduto $cn $tx $d.item
    $antesBruto = @{ ANEXO1 = $p.ANEXO1; ANEXO2 = $p.ANEXO2; PS_ID_CODPROGRAMA = $p.PS_ID_CODPROGRAMA }
    $cf = ArgusConferir $p $d
    $base = @{ ok = $true; item = $d.item; programa = $d.programa; convencional = $d.convencional; atual = $cf.atual; assinatura = $cf.assinatura; conflitos = $cf.conflitos; pendencia = $cf.pendencia; campo = $cf.campo; anexo1Sumiu = $cf.anexo1Sumiu }
    if (-not $escrever) { return (ArgusJunta $base @{ gravado = $false }) }
    $conf = [string]$ped.confirmar
    if ($conf -and $conf -ne $cf.assinatura) { throw (ArgusErro 'O cadastro mudou no ARGUS depois da pergunta. Salve de novo para conferir.') }
    $aut = [bool]$conf
    if (($cf.conflitos -contains 'Código do programa' -or (-not $d.programa -and $cf.conflitos.Count)) -and -not $aut) {
      return (ArgusJunta $base @{ gravado = $false; conflito = $true; podeConfirmar = $true }) }
    # 5.177.0 (usuário: "quando acontecer isso me perguntar, pois foi cadastrado como VEDADOR mas o perfil é PSG 104"): perfil ou
    # medidas do PDF diferentes do item -> PERGUNTA antes de gravar. Sim = forcarAnexo (assinatura do cadastro mostrado) grava o PDF
    # mesmo assim; Não = soPrograma grava só o programa (como o Kuru). O Kuru nunca grava o Anexo nesse caso.
    $forcar = [string]$ped.forcarAnexo
    if ($forcar -and $forcar -ne $cf.assinatura) { throw (ArgusErro 'O cadastro mudou no ARGUS depois da pergunta. Salve de novo para conferir.') }
    if ($cf.pendencia -and -not $forcar -and -not $ped.soPrograma) { return (ArgusJunta $base @{ gravado = $false; perguntarAnexo = $true }) }
    $pend = if ($forcar) { $null } else { $cf.pendencia }
    if (-not $pend -and -not $aut -and $cf.conflitos -contains 'Anexo 1') { $pend = 'O item já tem outro PDF no Anexo 1 e no Anexo 2.' }
    $parcial = [bool]$pend
    if ($parcial -and -not $d.programa) { throw (ArgusErro $pend) }
    # 5.413.0: o PDF do Anexo 1 não existe mais -> PERGUNTA. Sim = trocarAnexo1 (assinatura do cadastro mostrado) põe este PDF no Anexo 1;
    # Não = manterAnexo1 grava no Anexo 2, como antes
    $trocar = [string]$ped.trocarAnexo1
    if ($trocar -and $trocar -ne $cf.assinatura) { throw (ArgusErro 'O cadastro mudou no ARGUS depois da pergunta. Salve de novo para conferir.') }
    if ($cf.anexo1Sumiu -and -not $parcial -and -not $trocar -and -not $ped.manterAnexo1) { return (ArgusJunta $base @{ gravado = $false; perguntarAnexo1 = $true }) }
    $campoF = if ($parcial -or ($trocar -and $cf.anexo1Sumiu)) { 'ANEXO1' } else { $cf.campo }
    $anexoF = if ($parcial) { $cf.atual.anexo1 } else { $d.anexo1 }
    $prog = if ($d.programa) { ArgusPrograma $cn $tx $d.programa $p.PS_ID_CODPROGRAMA } else { @{ codigo = $p.PS_ID_CODPROGRAMA; criado = $false } }
    if ($parcial) {
      if ($p.PS_ID_CODPROGRAMA -ne $prog.codigo) { [void](ArgusExec $cn $tx 'UPDATE PRODUTOS SET PS_ID_CODPROGRAMA=@p0 WHERE ORDEM=@p1' @($prog.codigo, $d.item)) }
    } elseif (-not (ArgusMesmoCaminho $p[$campoF] $anexoF) -or $p.PS_ID_CODPROGRAMA -ne $prog.codigo) {
      if ($d.programa) { [void](ArgusExec $cn $tx "UPDATE PRODUTOS SET $campoF=@p0,PS_ID_CODPROGRAMA=@p1 WHERE ORDEM=@p2" @($anexoF, $prog.codigo, $d.item)) }
      else { [void](ArgusExec $cn $tx "UPDATE PRODUTOS SET $campoF=@p0 WHERE ORDEM=@p1" @($anexoF, $d.item)) }
    }
    $commit = $true; $tx.Commit(); $tx.Dispose(); $tx = $null
    # relê e confere o que ficou gravado
    $tx = ArgusTx $cn $false
    $n = ArgusProduto $cn $tx $d.item
    $okProg = -not $d.programa -or (ArgusProgLimpo $n.PROGRAMA) -eq $d.programa
    if (-not (ArgusMesmoCaminho $n[$campoF] $anexoF) -or $n.PS_ID_CODPROGRAMA -ne $prog.codigo -or -not $okProg) {
      throw "A releitura do ARGUS não confirmou o programa e o $(if ($campoF -eq 'ANEXO2') { 'Anexo 2' } else { 'Anexo 1' }). Confira o cadastro." }
    $depois = ArgusEstado $n
    $gid = [guid]::NewGuid().ToString('N')
    ArgusRegistrar @{ id = $gid; antesBruto = $antesBruto; pedido = "$(([string]$ped.item).Trim())_$(if ($ped.programa) { ([string]$ped.programa).Trim() } else { 'sem-programa' }).json"; item = $d.item; programa = $d.programa; pdf = $d.anexo1; campo = $campoF; parcial = $parcial; pendencia = $pend; confirmado = $aut; anexoForcado = [bool]$forcar; programaCriado = $prog.criado; antes = $cf.atual; depois = $depois }
    return (ArgusJunta $base @{ id = $gid; gravado = $true; parcial = $parcial; pendencia = $pend; anexo = $(if ($campoF -eq 'ANEXO2') { 2 } else { 1 }); anexoForcado = [bool]$forcar; programaCriado = $prog.criado; depois = $depois })
  } catch {
    if ($_.Exception.Data['argusConflito'] -and -not $commit) {
      $rc = @{ ok = $true; gravado = $false; conflito = $true; erro = $_.Exception.Message }
      if (-not $p -and $tx -and $d) { try { $rc.sugestoes = @(ArgusSugestoes $cn $tx $d) } catch {} }   # 5.406.0: código não existe
      if ($p) { $rc.atual = ArgusEstado $p; $rc.ativo = [bool](ArgusAtivo $p.ATIVO) }   # 5.403.0: o 🔍 Ver erro mostra o cadastro de hoje
      return $rc }
    $m = $_.Exception.GetBaseException().Message
    if ($commit) { $m = "A gravação foi enviada, mas a confirmação falhou: $m" }
    elseif ($m -match 'deadlock|lock conflict|concurrent transaction|update conflict') { $m = 'O item está aberto/sendo editado no ARGUS. Feche o cadastro e salve de novo.' }
    elseif ($m -match 'user name and password') { $m = 'Usuário ou senha do ARGUS recusados. Confira no botão 🔌 ARGUS.' }
    return @{ ok = $false; erro = $m }
  } finally {
    if ($tx) { try { $tx.Rollback() } catch {}; try { $tx.Dispose() } catch {} }
    if ($cn) { try { $cn.Dispose() } catch {} }
  }
}

function ArgusSalvarConexao($b) {
  $velho = ArgusConfig
  $c = [ordered]@{ host = ([string]$b.host).Trim(); port = [int]$b.port; database = ([string]$b.database).Trim(); user = ([string]$b.user).Trim(); senha = '' }
  if (-not $c.host -or -not $c.database -or -not $c.user -or $c.port -lt 1 -or $c.port -gt 65535) { return @{ ok = $false; erro = 'Preencha servidor, porta, banco e usuário.' } }
  $senha = [string]$b.senha
  if (-not $senha) { if ($velho -and $velho.senha) { $senha = $velho.senha } else { return @{ ok = $false; erro = 'Digite a senha do banco do ARGUS.' } } }
  $cn = $null
  try {
    $cn = ArgusAbrir $c $senha
    $tx = ArgusTx $cn $false; [void](ArgusLer $cn $tx 'SELECT FIRST 1 ORDEM FROM PRODUTOS'); $tx.Rollback()
  } catch {
    $m = $_.Exception.GetBaseException().Message
    if ($m -match 'user name and password') { $m = 'Usuário ou senha recusados pelo ARGUS.' }
    return @{ ok = $false; erro = "Não conectou no ARGUS: $m" }
  } finally { if ($cn) { $cn.Dispose() } }
  $c.senha = $senha
  $rede = ''
  try { [IO.Directory]::CreateDirectory((Split-Path $ArgusRede)) | Out-Null; [IO.File]::WriteAllText($ArgusRede, (ArgusCifrar ($c | ConvertTo-Json -Compress)))
        $rede = 'rede' } catch { $rede = "não gravou na pasta da rede ($($_.Exception.Message))" }
  $c.senha = ConvertFrom-SecureString (ConvertTo-SecureString $senha -AsPlainText -Force)
  [IO.Directory]::CreateDirectory($ArgusPasta) | Out-Null
  [IO.File]::WriteAllText($ArgusCfg, ($c | ConvertTo-Json), (New-Object Text.UTF8Encoding $false))
  return @{ ok = $true; rede = $rede }
}

# ponto de entrada do servidor: devolve o JSON da resposta
function ArgusAtender([string]$acao, [string]$corpo) {
  $b = if ($corpo.Trim()) { $corpo | ConvertFrom-Json } else { $null }
  $r = switch ($acao) {
    'estado' { $c = ArgusConfig; $v = if ($c) { $c } else { $ArgusPadrao }
               @{ ok = $true; configurado = [bool]($c -and $c.senha); onde = $(if ($c) { $c.onde } else { '' }); host = $v.host; port = $v.port; database = $v.database; user = $v.user } }
    'conexao' { ArgusSalvarConexao $b }
    'esquecer' { foreach ($f in $ArgusCfg, $ArgusRede) { if ([IO.File]::Exists($f)) { [IO.File]::Delete($f) } }; @{ ok = $true } }
    'conferir' { ArgusVincular $b $false }
    'vincular' { ArgusVincular $b $true }
    'sugerir' { ArgusSugerir $b }
    'ultimas' { ArgusUltimas }
    'desfazer' { ArgusDesfazer $b }
    'descartar' { ArgusDescartar $b }
    default { @{ ok = $false; erro = "ação desconhecida: $acao" } }
  }
  return ($r | ConvertTo-Json -Compress -Depth 6)
}
