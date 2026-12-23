// Teste da FILA (programas salvos sem rede): dois PCs gravando a mesma fila ao mesmo tempo, com a nuvem recusando gravações (23/12/2026).
//   node testes/testar-fila.js                 -> versão desta pasta: cada item tem que sair UMA vez, com UMA linha no histórico
//   node testes/testar-fila.js --app <pasta>   -> outra versão (ex.: a main antiga extraída com git archive)
//   --porta 8780 -> outras portas (as de sempre ocupadas); --limite <s>; --semente <n> -> outra sequência de falhas; --recusa 0 -> só as recusas de 23/12, sem as sorteadas; --log 1 -> mostra cada gravação na nuvem; --manter 1 -> não apaga a pasta do teste
// Tudo fica numa pasta temporária (rede de mentira) e numa nuvem de mentira neste PC: não toca na rede, no ARGUS nem no GitHub.
// Precisa de Windows (Servidor Simulador.ps1) e do Edge ou Chrome. Leva de 1 a 2 minutos. Só módulos do próprio node.
const fs = require("fs"), path = require("path"), os = require("os"), http = require("http"), crypto = require("crypto"), { spawn, execFileSync } = require("child_process");
const arg = n => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };
// realpathSync.native: o TEMP pode vir curto (PARTSS~1) e o servidor recusa caminho que não bate com a raiz
const APP = path.resolve(arg("--app") || path.join(__dirname, "..")), LIMITE = +(arg("--limite") || 110) * 1000;
const T = fs.realpathSync.native(fs.mkdtempSync(path.join(os.tmpdir(), "fsc-fila-"))), RAIZ = path.join(T, "PROJETOS"), P_NUVEM = +(arg("--porta") || 8770), PORTAS = [P_NUVEM + 1, P_NUVEM + 2];
const dorme = ms => new Promise(r => setTimeout(r, ms)), filhos = [];
const HIST = path.join(RAIZ, "SIMULADOR CNC", "Historico", "Historico Simulador CNC.csv"), PROG = path.join(RAIZ, "Programas_CNC");

// ---- nuvem de mentira (GitHub Contents API) ----
const recusar = new Set(["gravando/item0.json", "gravando/item1.json", "fila/item2.json"]), arq = new Map(), cont = { recusa: 0, perdida: 0 }; let semente = +(arg("--semente") || 7);
const sorte = () => (semente = (semente * 1103515245 + 12345) % 2147483648) / 2147483648;
const sha = b => crypto.createHash("sha1").update(b).digest("hex"), poe = (p, o) => arq.set(p, Buffer.from(JSON.stringify(o, null, 1)));
const lista = d => [...arq.keys()].filter(k => k.startsWith(d + "/"));
const nuvem = http.createServer((q, r) => {
  const p = decodeURIComponent(q.url.split("?")[0].split("/contents/")[1] || "");
  const cab = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "*", "Access-Control-Allow-Methods": "GET,PUT,DELETE,OPTIONS", "Content-Type": "application/json" };
  const fim = (c, o) => { if (arg("--log") && !/GET|OPTIONS/.test(q.method)) console.log(new Date().toISOString().slice(14, 22), q.method, p, c); r.writeHead(c, cab); r.end(JSON.stringify(o)); };
  if (q.method === "OPTIONS") return fim(200, {});
  let b = [];
  q.on("data", x => b.push(x)).on("end", () => {
    const tem = arq.get(p);
    if (q.method === "GET"){
      if (tem) return fim(200, { content: tem.toString("base64"), sha: sha(tem) });
      const L = lista(p); return L.length ? fim(200, L.map(k => ({ type: "file", name: k.split("/").pop(), path: k }))) : fim(404, {});
    }
    const j = JSON.parse(Buffer.concat(b).toString());
    // o que aconteceu em 23/12/2026: o "apaga" recusado depois de gravar (volta para a fila mais tarde) ou ao pegar (outro PC pega de novo)
    if (q.method === "DELETE" && recusar.delete(p)){ cont.recusa++; return fim(409, { message: "is at x but expected y" }); }
    if (sorte() < +(arg("--recusa") || 0.35)){ cont.recusa++; return fim(409, { message: "is at x but expected y" }); }   // dois PCs no mesmo instante
    if (tem && !j.sha) return fim(422, { message: "sha wasn't supplied" });
    if (j.sha && (!tem || sha(tem) !== j.sha)) return fim(tem ? 409 : 404, {});
    if (q.method === "PUT") arq.set(p, Buffer.from(j.content, "base64")); else arq.delete(p);
    if (!arg("--recusa") && sorte() < 0.05){ cont.perdida++; return r.destroy(); }   // gravou, mas a resposta não chegou
    fim(200, {});
  });
});

(async () => {
  for (const d of ["Programas_CNC/MCS 500", "DESENHOS", "SIMULADOR CNC/Cadastros", "SIMULADOR CNC/Historico"]) fs.mkdirSync(path.join(RAIZ, d), { recursive: true });
  fs.writeFileSync(path.join(RAIZ, "SIMULADOR CNC/Cadastros/nuvem.json"), JSON.stringify({ repo: "teste/fila", token: "teste" }));
  fs.writeFileSync(path.join(PROG, "047200.PIT"), "%VELHO\r\n");
  const COL = "Data;Programa;Perfil;Nominais;Comentario;Pecas/ciclo;Custo peca (R$);Material;Bucha I;Bucha E;Maquina;Arquivo Fagor;Arquivo MCS;Desenho;Parametros;Medidas reais";
  fs.writeFileSync(HIST, COL + "\r\n" + [1, 2, 3].map(n => `antiga ${n};04719${n};X;;;;;;;;;04719${n}.PIT;;;;`).join("\r\n") + "\r\n");
  // 5 itens: anéis PSO 109 de medidas diferentes, com o número reservado
  const D = [40, 42, 44, 46, 48], item = (id, d, num) => ({ id, criado: new Date().toISOString(), pc: "CASA", user: "TESTE", numero: num, nome: `${num} PSO 109 2.7x${d}`,
    snap: JSON.stringify({ type: "pso", vals: { dint: String(d), sec: "2,7", bi: "32", bo: "82", qtd: "4", desc: "PSO 109", matA: "PU", folga: "0,6", face: "0,3", sobre: "0,9", fFace: "0,15", fFaca: "0,2", g92: "0,7" } }), dwg: { des: "TESTE", qtd: "1", cod: "", folha: "1/1" } });
  D.forEach((d, i) => poe(`fila/item${i}.json`, item("item" + i, d, String(47201 + i).padStart(6, "0"))));
  await new Promise((ok, erro) => nuvem.on("error", erro).listen(P_NUVEM, "127.0.0.1", ok));
  const pf = process.env, edge = [pf["ProgramFiles(x86)"] + "\\Microsoft\\Edge\\Application\\msedge.exe", pf.ProgramFiles + "\\Microsoft\\Edge\\Application\\msedge.exe", pf.ProgramFiles + "\\Google\\Chrome\\Application\\chrome.exe"].find(f => fs.existsSync(f));
  if (!edge) throw new Error("sem Edge nem Chrome");
  const troca = (s, a, b) => { if (!s.includes(a)) throw new Error("não achei no HTML: " + a); return s.split(a).join(b); };
  await Promise.all(PORTAS.map(async porta => {
    const pc = path.join(T, "pc" + porta); fs.mkdirSync(pc + "/Iniciar", { recursive: true });
    fs.copyFileSync(APP + "/Servidor Simulador.ps1", pc + "/Servidor Simulador.ps1"); fs.copyFileSync(APP + "/Iniciar/pasta-rede.ps1", pc + "/Iniciar/pasta-rede.ps1");
    fs.writeFileSync(pc + "/pasta-rede.json", JSON.stringify({ raizes: [RAIZ] }));
    let h = fs.readFileSync(APP + "/Simulador CNC.html", "utf8");   // mesma página: só troca porta, endereço da nuvem e os tempos (30 min → 25 s, 2 min → 5 s)
    h = troca(h, 'location.port === "8765"', `location.port === "${porta}"`); h = troca(h, "https://api.github.com", `http://127.0.0.1:${P_NUVEM}`);
    h = troca(h, "30 * 60000", "25000"); h = troca(h, "setTimeout(ciclo, CEL ? 2000 : 8000); setInterval(ciclo, 120000);", "setTimeout(ciclo, 1000); setInterval(ciclo, 5000);");
    fs.writeFileSync(pc + "/Simulador CNC.html", h);
    filhos.push(spawn("powershell.exe", ["-NoProfile", "-ExecutionPolicy", "Bypass", "-File", pc + "\\Servidor Simulador.ps1", "-Porta", String(porta), "-Filho"], { stdio: "ignore", windowsHide: true, env: { ...pf, FSC_SEMREDE: pc + "\\sem-rede", FSC_PROGS: pc + "\\programas", FSC_MESA: pc + "\\mesa" } }));
    let ping = null; for (let i = 0; i < 60 && !(ping && ping.rede); i++){ await dorme(500); try { ping = await (await fetch(`http://localhost:${porta}/ping`)).json(); } catch(e){} }
    if (!ping || path.resolve(ping.raiz) !== path.resolve(RAIZ)) throw new Error("o servidor de teste não está na pasta de mentira: " + JSON.stringify(ping));
  }));
  for (const porta of PORTAS) filhos.push(spawn(edge, ["--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check", "--disable-extensions", "--disable-sync", "--disable-background-networking", "--disable-component-update",
    "--disable-background-timer-throttling", "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows", `--user-data-dir=${T}\\nav${porta}`, `http://localhost:${porta}/`], { stdio: "ignore", windowsHide: true }));
  const t0 = Date.now(); let vazio = 0;
  const esvazia = async () => { vazio = 0; while (Date.now() - t0 < LIMITE && vazio < 6){ await dorme(1000); vazio = ["fila", "filaDes", "gravando"].some(d => lista(d).length) ? 0 : vazio + 1; } };
  await esvazia();
  // 2ª parte: "o PC desligou no meio" do anel 48 — o .PIT ficou na rede, mas sem histórico, e o item ficou preso em gravando/
  const leP = () => fs.readdirSync(PROG).filter(f => /\.PIT$/i.test(f)), meio = leP().find(f => fs.readFileSync(path.join(PROG, f), "latin1").includes("PSO 109 48X2.7"));
  if (meio){
    // o servidor guarda a lista do Programas_CNC por até 30 s; na vida real o item só volta depois de 30 min: espera os dois PCs verem o arquivo
    for (const p of PORTAS) for (let i = 0; i < 45 && !(await (await fetch(`http://localhost:${p}/fs/list?p=Programas_CNC&f=${meio.slice(0, 6)}*`)).text()).includes(meio); i++) await dorme(1000);
    const it = JSON.parse(arq.get("feitos/item4.json") || arq.get("erros/item4.json") || "{}"); arq.delete("feitos/item4.json"); arq.delete("erros/item4.json");
    fs.writeFileSync(HIST, fs.readFileSync(HIST, "latin1").split("\r\n").filter(l => !l.includes(`;${meio};`)).join("\r\n"), "latin1");
    const texto = fs.readFileSync(path.join(PROG, meio), "latin1").replace(/\r\n/g, "\n").replace(/\n$/, "");
    poe("gravando/item4.json", { ...it, texto, gerado: texto, resultado: undefined, pegoPor: "OUTRO", pegoEm: new Date(Date.now() - 3600000).toISOString() });
    await esvazia();
  }

  // ---- confere ----
  const falhas = [], pits = fs.readdirSync(PROG).filter(f => /\.PIT$/i.test(f)).map(f => ({ f, t: fs.readFileSync(path.join(PROG, f), "latin1") }));
  const linhas = fs.readFileSync(HIST, "latin1").split(/\r?\n/).filter(Boolean);
  console.log(`nuvem: ${cont.recusa} gravação(ões) recusada(s), ${cont.perdida} resposta(s) perdida(s) · ${Math.round((Date.now() - t0) / 1000)} s`);
  for (const d of D){ const ns = pits.filter(x => x.t.includes(`PSO 109 ${d}X2.7`)).map(x => x.f), hs = ns.filter(n => linhas.filter(l => l.includes(`;${n};`)).length === 1);
    const bom = ns.length === 1 && hs.length === 1; console.log(`${bom ? "ok    " : "FALHOU"} anel ${d} x 2,7: ${ns.join(", ") || "nenhum programa"} · ${hs.length} linha(s) no histórico${d === 48 ? " (parou no meio e foi terminado)" : ""}`); if (!bom) falhas.push(d); }
  const certo = (n, c) => { console.log(`${c ? "ok    " : "FALHOU"} ${n}`); if (!c) falhas.push(n); };
  for (const k of lista("erros")){ const j = JSON.parse(arq.get(k)); console.log(`erro   ${j.nome}: ${(j.resultado || {}).msg}`); }
  certo("linhas antigas do histórico continuam", [1, 2, 3].every(n => linhas.some(l => l.startsWith("antiga " + n))) && linhas[0] === COL);
  certo("fila vazia no fim", vazio >= 6); certo("itens em feitos: " + lista("feitos").length, lista("feitos").length === D.length);
  console.log(falhas.length ? `\n${falhas.length} FALHA(S)` : "\nCada item gravado uma única vez."); process.exitCode = falhas.length ? 1 : 0;
})().catch(e => { console.error("ERRO", e.message); process.exitCode = 1; }).finally(async () => {
  for (const f of filhos) try { execFileSync("taskkill", ["/PID", String(f.pid), "/T", "/F"], { stdio: "ignore" }); } catch(e){}   // só os que este teste abriu
  try { execFileSync("powershell.exe", ["-NoProfile", "-Command", `Get-CimInstance Win32_Process -Filter "Name='msedge.exe' or Name='chrome.exe'" | Where-Object { $_.CommandLine -like '*${path.basename(T)}*' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }`], { stdio: "ignore", timeout: 20000 }); } catch(e){}
  nuvem.close(); nuvem.closeAllConnections(); await dorme(1500);
  if (arg("--manter")) console.log("pasta do teste: " + T); else try { fs.rmSync(T, { recursive: true, force: true, maxRetries: 5, retryDelay: 500 }); } catch(e){}
});
