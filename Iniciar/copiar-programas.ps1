# 5.351.0 (usuario 22/12/2026: "quero que tenhamos os programas para facil acesso todos da pasta I" -> busca + copia em todos os PCs):
# copia os programas da rede (Programas_CNC e MCS 500) para %LOCALAPPDATA%\FastSealCreator\programas e monta o indice.tsv que a tela
# "Programas da I:" do Simulador le (numero, perfil, medidas, material, data + nomes das pastas de DESENHOS). Rodado escondido pela
# tarefa de 10 min (atualizar.ps1 -Sincronizar). So copia o que mudou; SO LE a rede. Sem rede nao faz nada: a copia fica valendo.
# Arquivo so com ASCII (PowerShell 5.1; C# 5).
param([string]$Raiz = '', [string]$Destino = '')
$ErrorActionPreference = 'Stop'
if (-not $Destino) { $Destino = Join-Path ([Environment]::GetFolderPath('LocalApplicationData')) 'FastSealCreator\programas' }
$mx = New-Object Threading.Mutex $false, 'FastSealCopiarProgramas'
$tem = $false; try { $tem = $mx.WaitOne(0) } catch [Threading.AbandonedMutexException] { $tem = $true }
if (-not $tem) { return }
try {
  if (-not $Raiz) { . (Join-Path $PSScriptRoot 'pasta-rede.ps1'); $Raiz = Get-RaizProjetos }
  if (-not [IO.Directory]::Exists((Join-Path $Raiz 'Programas_CNC'))) { return }
  try { [Diagnostics.Process]::GetCurrentProcess().PriorityClass = 'BelowNormal' } catch {}
  Add-Type -TypeDefinition @'
using System; using System.Collections.Concurrent; using System.Collections.Generic; using System.IO; using System.Linq; using System.Text; using System.Threading; using System.Threading.Tasks;
public static class FscProgramas {
  static readonly Encoding E = Encoding.GetEncoding(1252);
  static string Limpo(string s) { return s.Replace('\t', ' ').Replace('\r', ' ').Replace('\n', ' ').Trim(); }
  // cabecalho do Fagor: %NOME,MX  ;CODIGO_a/b/c  ;MATERIAL: ...
  static string Cabeca(string f) {
    string tit = "", med = "", mat = "";
    try { using (var r = new StreamReader(f, E)) { for (int i = 0; i < 12; i++) { var l = r.ReadLine(); if (l == null) break; l = l.Trim();
      if (i == 0 && l.StartsWith("%")) { int k = l.LastIndexOf(",MX"); tit = k > 0 ? l.Substring(1, k - 1) : l.Substring(1).TrimEnd(','); }
      else if (l.StartsWith(";MATERIAL:")) mat = l.Substring(10);
      else if (med == "" && l.StartsWith(";") && l.IndexOf('_') > 0 && l.IndexOf('/') > l.IndexOf('_')) med = l.Substring(1); } } } catch { }
    return Limpo(tit) + "\t" + Limpo(med) + "\t" + Limpo(mat);
  }
  public static string Rodar(string raiz, string dest) {
    string ind = Path.Combine(dest, "indice.tsv"); var velho = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase); int nVelho = 0;
    if (File.Exists(ind)) foreach (var l in File.ReadLines(ind, Encoding.UTF8)) { if (l.StartsWith("P\t") || l.StartsWith("M\t")) { nVelho++; var c = l.Split('\t'); velho[c[0] + "\t" + c[1]] = l; } }
    var saida = new List<string>(); int copiados = 0, erros = 0, total = 0;
    var pastas = new[] { new[] { "P", "Programas_CNC" }, new[] { "M", @"Programas_CNC\MCS 500" } };
    var rede = new List<KeyValuePair<string[], FileInfo[]>>();
    foreach (var p in pastas) { var d = new DirectoryInfo(Path.Combine(raiz, p[1])); if (!d.Exists) continue;
      rede.Add(new KeyValuePair<string[], FileInfo[]>(p, d.EnumerateFiles().Where(f => (f.Extension.Equals(".PIT", StringComparison.OrdinalIgnoreCase) || f.Extension.Equals(".txt", StringComparison.OrdinalIgnoreCase)) && f.Length < 1000000).ToArray())); }
    total = rede.Sum(x => x.Value.Length);
    if (nVelho > 100 && total < nVelho / 2) return "a rede mostrou so " + total + " de " + nVelho + " programas: nao mexi na copia";
    foreach (var par in rede) {
      string k = par.Key[0], loc = Path.Combine(dest, k == "P" ? "Programas_CNC" : "MCS 500"); Directory.CreateDirectory(loc);
      var tem = new Dictionary<string, FileInfo>(StringComparer.OrdinalIgnoreCase); foreach (var f in new DirectoryInfo(loc).EnumerateFiles()) tem[f.Name] = f;
      var linhas = new ConcurrentBag<string>();
      Parallel.ForEach(par.Value, new ParallelOptions { MaxDegreeOfParallelism = 6 }, f => {
        FileInfo a; string alvo = Path.Combine(loc, f.Name), chave = k + "\t" + f.Name, l;
        bool ok = tem.TryGetValue(f.Name, out a) && a.Length == f.Length && Math.Abs((a.LastWriteTimeUtc - f.LastWriteTimeUtc).TotalSeconds) < 3;
        if (!ok) { string t = alvo + ".parte"; try { File.Copy(f.FullName, t, true); File.SetAttributes(t, FileAttributes.Normal); if (File.Exists(alvo)) File.Delete(alvo); File.Move(t, alvo); Interlocked.Increment(ref copiados); } catch { Interlocked.Increment(ref erros); try { File.Delete(t); } catch { } if (!File.Exists(alvo)) return; } }
        if (ok && velho.TryGetValue(chave, out l)) { linhas.Add(l); return; }
        linhas.Add(chave + "\t" + f.LastWriteTime.ToString("yyyyMMdd") + (k == "P" ? "\t" + Cabeca(alvo) : ""));
      });
      saida.AddRange(linhas.OrderBy(x => x, StringComparer.OrdinalIgnoreCase));
    }
    int des = 0; var dd = new DirectoryInfo(Path.Combine(raiz, "DESENHOS"));
    if (dd.Exists) foreach (var fam in dd.EnumerateDirectories()) { try { foreach (var x in fam.EnumerateDirectories()) if (x.Name.IndexOf('(') > 0) { saida.Add("D\t" + fam.Name + "\t" + x.Name); des++; } } catch { } }
    string tmp = ind + ".novo"; using (var w = new StreamWriter(tmp, false, new UTF8Encoding(false))) { w.NewLine = "\n"; w.WriteLine("#\t" + DateTime.Now.ToString("dd/MM/yyyy HH:mm") + "\t" + total); foreach (var l in saida) w.WriteLine(l); }
    if (File.Exists(ind)) File.Delete(ind); File.Move(tmp, ind);
    return copiados + erros > 0 ? "copia dos programas: " + copiados + " novo(s) de " + total + (erros > 0 ? ", " + erros + " com erro (tenta de novo)" : "") : "";
  }
}
'@
  [IO.Directory]::CreateDirectory($Destino) | Out-Null
  $r = [FscProgramas]::Rodar($Raiz, $Destino)
  if ($r) { $r; $log = Join-Path (Split-Path -Parent $Destino) 'log.txt'; if (Test-Path -LiteralPath $log) { try { Add-Content -LiteralPath $log -Value ("{0:dd/MM HH:mm:ss} {1}" -f (Get-Date), $r) } catch {} } }
} finally { $mx.ReleaseMutex(); $mx.Dispose() }
