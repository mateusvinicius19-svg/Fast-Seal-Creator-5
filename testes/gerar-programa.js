// Gera um programa pelo PRÓPRIO Simulador (mesmo gerador, mesmas regras, mesmo padrão Fagor do botão Gerar).
// Usuário 20/12/2026: "quando peço para você fazer programa muitos estão vindo com falhas — use o mesmo padrão do Simulador".
// Programa pedido no chat NUNCA é escrito à mão: sai daqui.
//
//   node testes/gerar-programa.js --listar                   -> perfis (código e nome)
//   node testes/gerar-programa.js psh120 --campos            -> campos do perfil (chave, texto, valor padrão, opções)
//   node testes/gerar-programa.js psh120 peca=A dint=50 dext=65 h=20 matR=POM
//   ... --saida 047200A.PIT                                  -> também grava o programa no arquivo
//   ... --desenho desenho.png                                -> também tira uma imagem do desenho (se o perfil tiver)
//
// Mostra no fim os avisos do Simulador (faixa amarela/vermelha e mensagem do gerador): leia e repasse ao usuário.
// Sai com código 1 se não gerar (campo faltando, erro, programa vazio) ou se a face não for a primeira operação.
const path = require("path"), fs = require("fs");
const { chromium } = require("playwright");
const argv = process.argv.slice(2), flag = n => argv.includes(n), val = n => { const i = argv.indexOf(n); return i >= 0 ? argv[i + 1] : null; };
const html = path.resolve(val("--html") || path.join(__dirname, "..", "Simulador CNC.html"));
(async () => {
  const b = await chromium.launch(), pg = await b.newPage({ viewport: { width: 1500, height: 1000 } });
  const errs = []; pg.on("pageerror", e => errs.push(e.message));
  await pg.goto("file://" + html);
  if (flag("--listar")) {
    const L = await pg.evaluate(() => [...document.querySelectorAll("#genType option")].filter(o => o.value).map(o => [o.value, o.textContent.trim()]));
    for (const [v, t] of L) console.log(v.padEnd(10) + t);
    await b.close(); return;
  }
  const tipo = argv.find(a => !a.startsWith("--") && !a.includes("=") && argv[argv.indexOf(a) - 1] !== "--saida" && argv[argv.indexOf(a) - 1] !== "--desenho" && argv[argv.indexOf(a) - 1] !== "--html");
  if (!tipo) { console.log("Informe o perfil (ex.: psh120). Use --listar."); process.exit(1); }
  const campos = Object.fromEntries(argv.filter(a => a.includes("=") && !a.startsWith("--")).map(a => { const i = a.indexOf("="); return [a.slice(0, i), a.slice(i + 1)]; }));
  const r = await pg.evaluate(({ tipo, campos, soCampos }) => {
    const sel = document.getElementById("genType");
    if (![...sel.options].some(o => o.value === tipo)) return { erro: `perfil "${tipo}" não existe (use --listar)` };
    sel.value = tipo; sel.dispatchEvent(new Event("change"));
    const fld = () => [...document.querySelectorAll("#genBox [data-k]")];
    const info = () => fld().map(e => { const lb = e.closest("label"); return { k: e.dataset.k, txt: lb ? lb.textContent.replace(/\s+/g, " ").trim().slice(0, 140) : "", v: e.value, op: e.options ? [...e.options].map(o => o.value) : null }; });
    if (soCampos) return { campos: info() };
    // peça do conjunto primeiro (muda os outros campos), depois o resto, na ordem dada
    const ord = Object.entries(campos).sort((a, b) => (a[0] === "peca" ? -1 : b[0] === "peca" ? 1 : 0)), falta = [];
    for (const [k, v] of ord) {
      const e = document.querySelector(`#genBox [data-k="${k}"]`);
      if (!e) { falta.push(k); continue; }
      if (e.options && ![...e.options].some(o => o.value === v)) return { erro: `campo ${k}: "${v}" não é opção (${[...e.options].map(o => o.value).join(", ")})` };
      e.value = v; e.dispatchEvent(new Event("input")); e.dispatchEvent(new Event("change"));
    }
    if (falta.length) return { erro: `campo(s) que não existem neste perfil: ${falta.join(", ")} (use --campos)` };
    state.src = ""; const gm = document.getElementById("genMsg"); if (gm) gm.textContent = "";
    try { generate(true); } catch (e) { return { erro: String(e && e.message || e) }; }
    const ban = document.getElementById("errBanner");
    let des = false;
    try { if (typeof DESENHO_TYPES !== "undefined" && DESENHO_TYPES.includes(tipo)) { document.getElementById("btnDraw").click(); des = true; } } catch (e) {}
    return { prog: state.src || "", msg: gm ? gm.textContent.trim() : "", faixa: ban ? ban.textContent.trim() : "", des, usados: info().filter(c => c.v !== "").map(c => `${c.k}=${c.v}`) };
  }, { tipo, campos, soCampos: flag("--campos") });
  if (r.campos) {
    for (const c of r.campos) console.log(`${c.k.padEnd(8)} = ${String(c.v).padEnd(8)} ${c.txt}${c.op ? "  [" + c.op.join(" | ") + "]" : ""}`);
    await b.close(); return;
  }
  if (r.erro) { console.log("ERRO: " + r.erro); await b.close(); process.exit(1); }
  console.log(r.prog);
  const L = r.prog.split("\n");
  // regra da fábrica (usuário 20/12/2026): a primeira operação é sempre facear
  const iTool = L.findIndex(l => /^\s*T\d+D\d+/.test(l)), antes = L.slice(0, iTool + 3).join("\n");
  const primeiro = (L.slice(iTool).find(l => /INSIDE|INTERNO\b(?! ANTES)/i.test(l) || /FACING|FACE|FACEA/i.test(l) || /OUTSIDE|EXTERNO/i.test(l)) || "");
  const faceOk = /FACING|FACE|FACEA/i.test(antes) || /FACING|FACE|FACEA/i.test(primeiro) || /\(EXTERNO/i.test(L[iTool] || "");
  console.log("\n==== Simulador ====");
  console.log("Campos usados: " + r.usados.join(" "));
  if (r.msg) console.log("Mensagem: " + r.msg);
  if (r.faixa) console.log("Faixa: " + r.faixa);
  if (errs.length) console.log("Erros da página: " + errs.join("; "));
  if (!faceOk) console.log("ATENÇÃO: a primeira operação não parece ser a face — confira antes de entregar.");
  const out = val("--saida"); if (out && r.prog) { fs.writeFileSync(out, r.prog.replace(/\r?\n/g, "\r\n")); console.log("Gravado: " + out); }
  const dw = val("--desenho"); if (dw && r.des) { await pg.waitForTimeout(800); await pg.screenshot({ path: dw }); console.log("Desenho: " + dw); }
  await b.close();
  const ruim = !L.filter(Boolean).length || /Preencha|ERRO/.test(r.msg) || /^⚠ Erro|Falta preencher/.test(r.faixa) || errs.length || !faceOk;
  process.exit(ruim ? 1 : 0);
})();
