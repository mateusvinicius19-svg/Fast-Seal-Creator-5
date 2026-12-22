# 5.361.1 (usuario 22/12/2026: "pq esta abrindo apenas a metade da tela o simulador?"): abre a janela de aplicativo (Edge/Chrome --app)
# sempre MAXIMIZADA. O --start-maximized so vale com o navegador fechado: com o Edge ja rodando (ele fica em segundo plano) e ignorado
# e a janela saia no ultimo tamanho guardado (1050x700). Por isso acha a janela NOVA do Simulador e maximiza. So mexe na janela que
# acabou de abrir; se nao achar em $Seg segundos, fica como o navegador abriu. Arquivo so com ASCII (PowerShell 5.1).
function Open-JanelaSimulador([string]$Nav, [string]$Argumentos, [int]$Seg = 6) {
  $antes = $null
  try {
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
  public static bool Maximizada(long h) { return IsZoomed(new IntPtr(h)); }
  public static void Maximiza(long h) { ShowWindowAsync(new IntPtr(h), 3); }
}
"@
    }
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