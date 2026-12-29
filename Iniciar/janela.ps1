# 5.361.1 (usuario 22/12/2026: "pq esta abrindo apenas a metade da tela o simulador?"): abre a janela de aplicativo (Edge/Chrome --app)
# sempre MAXIMIZADA. O --start-maximized so vale com o navegador fechado: com o Edge ja rodando (ele fica em segundo plano) e ignorado
# e a janela saia no ultimo tamanho guardado (1050x700). Por isso acha a janela NOVA do Simulador e maximiza. So mexe na janela que
# acabou de abrir; se nao achar em $Seg segundos, fica como o navegador abriu. Arquivo so com ASCII (PowerShell 5.1).
function Carrega-FscJanela {
    if (-not ('FscJanela' -as [type])) {
      Add-Type -TypeDefinition @"
using System; using System.Text; using System.Collections.Generic; using System.Runtime.InteropServices;
public static class FscJanela {
  delegate bool Cb(IntPtr h, IntPtr l);
  [DllImport("user32.dll")] static extern bool EnumWindows(Cb c, IntPtr l);
  [DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr h);
  [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern int GetWindowText(IntPtr h, StringBuilder s, int n);
  [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern int GetClassName(IntPtr h, StringBuilder s, int n);
  [DllImport("user32.dll")] static extern bool IsZoomed(IntPtr h);
  [DllImport("user32.dll")] static extern bool ShowWindowAsync(IntPtr h, int c);
  public static long[] Lista() {
    var o = new List<long>();
    EnumWindows((h, l) => {
      if (!IsWindowVisible(h)) return true;
      var c = new StringBuilder(100); GetClassName(h, c, 100); if (c.ToString() != "Chrome_WidgetWin_1") return true;
      var t = new StringBuilder(300); GetWindowText(h, t, 300); string s = t.ToString();
      if (s.StartsWith("Simulador CNC") || s.StartsWith("localhost")) o.Add(h.ToInt64());
      return true; }, IntPtr.Zero);
    return o.ToArray();
  }
  // 5.415.0: janelas de APLICATIVO do Simulador (titulo exato). Aba comum do navegador termina em " - Google Chrome"/"Edge" e fica
  // de fora: fechar a janela dela fecharia as outras abas da pessoa.
  public static long[] Abertas(string titulo) {
    var o = new List<long>();
    EnumWindows((h, l) => {
      if (!IsWindowVisible(h)) return true;
      var c = new StringBuilder(100); GetClassName(h, c, 100); if (c.ToString() != "Chrome_WidgetWin_1") return true;
      var t = new StringBuilder(300); GetWindowText(h, t, 300); string s = t.ToString();
      if (s == titulo || s == titulo + " - " + titulo) o.Add(h.ToInt64());
      return true; }, IntPtr.Zero);
    return o.ToArray();
  }
  [DllImport("user32.dll")] static extern bool IsWindow(IntPtr h);
  [DllImport("user32.dll")] static extern bool IsIconic(IntPtr h);
  [DllImport("user32.dll")] static extern bool SetForegroundWindow(IntPtr h);
  [DllImport("user32.dll")] static extern bool PostMessage(IntPtr h, uint m, IntPtr w, IntPtr l);
  [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern int MessageBoxW(IntPtr h, string t, string c, uint f);
  public static bool Existe(long h) { return IsWindow(new IntPtr(h)); }
  public static void Fecha(long h) { PostMessage(new IntPtr(h), 0x10, IntPtr.Zero, IntPtr.Zero); }   // WM_CLOSE = clicar no X
  public static void Mostra(long h) { var p = new IntPtr(h); if (IsIconic(p)) ShowWindowAsync(p, 9); SetForegroundWindow(p); }
  // Sim/Nao, pergunta, por cima da janelinha de abertura (YESNO | ICONQUESTION | SETFOREGROUND | TOPMOST); 6 = Sim
  public static bool Pergunta(string t, string c) { return MessageBoxW(IntPtr.Zero, t, c, 0x4 | 0x20 | 0x10000 | 0x40000) == 6; }
  public static bool Maximizada(long h) { return IsZoomed(new IntPtr(h)); }
  public static void Maximiza(long h) { ShowWindowAsync(new IntPtr(h), 3); }
}
"@
    }
}
# 5.415.0 (usuario 29/12/2026: "quando abrir o Simulador e ja estiver aberto preciso que ou feche o antigo ou pergunte"): pergunta.
# Sim = fecha a(s) janela(s) aberta(s) e devolve $true (abrir a nova); Nao = traz a que ja estava aberta para a frente e devolve $false.
# Sem janela aberta, ou qualquer erro, devolve $true (abre como sempre).
function Confirma-JanelaAberta([string]$Titulo = 'Simulador CNC', [scriptblock]$Perguntar = { param($t, $c) [FscJanela]::Pergunta($t, $c) }) {
  try {
    Carrega-FscJanela
    $ab = @([FscJanela]::Abertas($Titulo))
    if (-not $ab.Count) { return $true }
    $txt = [regex]::Unescape('O Simulador j\u00e1 est\u00e1 aberto neste computador.\n\nFechar o que est\u00e1 aberto e abrir de novo?\n\nSim = fecha e abre de novo (o que n\u00e3o foi salvo nele se perde)\nN\u00e3o = continua no que j\u00e1 est\u00e1 aberto')
    if (-not (& $Perguntar $txt $Titulo)) { [FscJanela]::Mostra($ab[0]); return $false }
    $ab | ForEach-Object { [FscJanela]::Fecha($_) }
    $ate = (Get-Date).AddSeconds(5)
    while ((Get-Date) -lt $ate -and @($ab | Where-Object { [FscJanela]::Existe($_) }).Count) { Start-Sleep -Milliseconds 100 }
    if (@($ab | Where-Object { [FscJanela]::Existe($_) }).Count) { Write-Host 'O Simulador antigo nao fechou sozinho: feche a janela antiga no X.' -ForegroundColor Yellow }
  } catch {}
  return $true
}
function Open-JanelaSimulador([string]$Nav, [string]$Argumentos, [int]$Seg = 6) {
  $antes = $null
  try {
    Carrega-FscJanela
    $antes = @([FscJanela]::Lista())
  } catch { $antes = $null }
  Start-Process -FilePath $Nav -ArgumentList "$Argumentos --start-maximized"
  if ($null -eq $antes) { return }
  try {
    $ate = (Get-Date).AddSeconds($Seg); $certo = 0
    while ((Get-Date) -lt $ate) {
      Start-Sleep -Milliseconds 150
      $nova = @([FscJanela]::Lista() | Where-Object { $antes -notcontains $_ }) | Select-Object -First 1
      if (-not $nova) { continue }
      if ([FscJanela]::Maximizada($nova)) { $certo++; if ($certo -ge 3) { return } }   # confirma: o navegador ainda pode ajustar o tamanho
      else { $certo = 0; [FscJanela]::Maximiza($nova) }
    }
  } catch {}
}