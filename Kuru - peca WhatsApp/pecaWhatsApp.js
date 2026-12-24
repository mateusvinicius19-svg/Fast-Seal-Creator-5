// Peça pela mensagem do WhatsApp (Kuru) - 5.356.0. Copiar o arquivo inteiro, sem editar.
// "PSE 105 100x120x12 PU" → resposta com o link que abre o Simulador com a peça preenchida. Quem confere e salva é a pessoa.
// Não grava nada, não lê a rede e não acessa a internet. Guia: LEIA-ME.md · teste: node teste-peca.js
"use strict";
const CONFIG = { celular: "https://mateusvinicius19-svg.github.io/Fast-Seal-Creator-5/", pc: "http://localhost:8765/" };
// >>> LEITOR DA MENSAGEM (o mesmo texto está no Simulador CNC.html e no pecaWhatsApp.js; teste-peca.js confere que são iguais)
// "PSE 105 100x120x12 PU" → { tipo, cod, d, D, h, sec, mat, bi, bo, n, rpt, item, op, qtd, extra, avisos, naoLidos, erro }.
// Não inventa nada: o que não entendeu vai em naoLidos / avisos e a medida fica vazia (a tela pede para completar).
const PECA_COD = { PSH238: "psh238", PSE238: "pse238", PSO112: "pso112", PSO108: "pso108", PSE140: "pse140", PSE216: "pse216", PSH300: "psh300", PSH216: "psh216", PSE205: "pse205", PSH205: "psh205", PSE141: "pse141", PSH141: "psh141", PSH139: "psh139", PSH131: "psh131", PSH106: "psh106", PSH108: "psh108", PSH101: "psh101", PSH105: "psh105", PSH117: "psh117", PSH125: "psh125", PSH107: "psh107", PSH121: "psh121",
  PSH103: "psh103", PSH110: "psh110", PSH129: "lip", PSH124: "dhr", PSH138: "psh138", PSH120: "psh120", PSE127: "pse127", PSE106: "pse106", PSE101: "pse101", PSE105: "pse105",
  PSE102R: "pse102r", PSE104R: "pse104r", PSE102: "pse102", PSH102: "psh102", PSH102R: "psh102r", PSH104R: "psh104r", PSH117R: "psh117r", PSE104: "pse104", PSE120: "pse120", PSE138: "pse138", PSE300: "pse300", PSE22: "pse22", PSE107: "pse107", PSE118: "pse118",
  PSE103: "pse103", PSE108: "dp", PSE142: "pse142", PSE125: "dpr", PSR101: "psr101", PSR102: "psr102", PSR118: "psr118", PSR211: "psr211", PSR212: "psr212", PSO109: "pso", PSO104: "pso104", PSO105: "pso105", PSO110: "pso110", PSO111: "pso111", PSO115: "pso115", PSO116: "pso116",
  PSG101: "psg101", PSG102: "psg102", PSG103: "psg103", PSG104: "psg104", PSA108: "psa108", PSA109: "psa109", PSA110: "psa110", PSA111: "psa111" };
const PECA_NOME = [[/\bdual(?:\s*seal)?\b/, "dual", "DUAL SEAL"], [/\btgh\b/, "pso115", "PSO 115"], [/\btgc\b/, "pso116", "PSO 116"], [/\bdhr\b/, "dhr", "PSH 124"], [/\bdh\b/, "lip", "PSH 129"], [/\bdpr\b/, "dpr", "PSE 125"], [/\bdpd\b/, "pse142", "PSE 142"], [/\bdp\b/, "dp", "PSE 108"],
  [/\barruela\s*iso\b/, "iso", "ARRUELA ISO"], [/\barruelas?\b/, "psa108", "PSA 108"], [/\bo[\s'-]?rings?\b/, "pso", "PSO 109"], [/\btarugos?\b/, "tarugo", "TARUGO"]];
const PECA_MAT = (() => { const T = "(?:ptfe|teflon)\\s*(?:\\+|com|c\\/|e|-)?\\s*(?:\\d+\\s*%)?\\s*(?:de\\s+)?"; return [
  [new RegExp(T + "(?:bronze|bz|br)\\b"), "PTFEBR"], [new RegExp(T + "(?:grafite|gr)\\b"), "PTFEGR"], [new RegExp(T + "(?:fibra(?:\\s+de\\s+vidro)?|f\\.?v)\\b"), "PTFEFV"], [new RegExp(T + "(?:carbono|cb)\\b"), "PTFECB"],
  [new RegExp(T + "t\\s?-?46\\b"), "PTFET46"], [new RegExp(T + "mol(?:ibdenio)?\\b"), "PTFEMOL"], [/\b(?:ptfe|teflon)(?:\s*(?:puro|virgem))?(?![\w+])(?!\s*\+)/, "PTFE"], [/\bpe[ek]k\b/, "PEEK"], [/\b(?:pom|poliacetal|delrin)\b/, "POM"],
  [/\buhmw\b/, "UHMW"], [/\b(?:pa\s?6(?:\.0)?|nylon\s?6(?:\.0)?|poliamida)(?![\d.])/, "PA6"], [/\b(?:nylon\s*\/\s*pead|nylon|pead)\b/, "NYLON"], [/\bceleron\b/, "CELERON"], [/\blatao\b/, "LATAO"],
  [/\b(?:viton|fkm|fpm)\b/, "VITON"], [/\b(?:nbr|buna(?:\s?-?n)?|nitrilica|borracha\s+nitrilica|borracha)\b(?:\s+\d{2}\s*(?:shore\s*a?|sh\s*a?|a)\b)?/, "NBR"], [/\b(?:pu|poliuretano)\b(?:\s+\d{2}\s*(?:shore\s*a?|sh\s*a?|a)\b)?/, "PU"]]; })();
function pecaLer(txt){
  const R = { tipo: "", cod: "", d: null, D: null, h: null, sec: null, mat: "", bi: null, bo: null, n: null, rpt: null, item: "", op: "", qtd: null, aloj: "", extra: {}, avisos: [], naoLidos: [], erro: "" };
  let s = String(txt || "").replace(/[\u00d7\u2715\u2716]/g, "x").replace(/[\u00d8\u00f8\u2300\u2205]/g, " ").replace(/[\u00a0\u200b-\u200f\u202a-\u202e\u2060]/g, " ").replace(/[\u201c\u201d\u2033]/g, '"').replace(/(\d)\s*\*\s*(?=\d)/g, "$1x").replace(/[*_~`]/g, " ");
  if (/\d\s*(?:"|''|pol\b|polegadas?\b)/i.test(s)) R.avisos.push("A mensagem fala em polegada: escreva as medidas em milímetros.");
  if (/(?:^|[^\w])d\s*[=:]\s*\d/.test(s) && /(?:^|[^\w])D\s*[=:]\s*\d/.test(s)) s = s.replace(/(^|[^\w])d\s*[=:]\s*(?=\d)/g, "$1 interno ").replace(/(^|[^\w])D\s*[=:]\s*(?=\d)/g, "$1 externo ");   // d = 100  D = 120
  let t = s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/(\d),(?=\d)/g, "$1.");
  const N = "(\\d+(?:\\.\\d+)?)(?![\\d.]*\\d)", num = x => Number(x), pega = re => { const m = re.exec(t); if (m) t = t.slice(0, m.index) + " ; " + t.slice(m.index + m[0].length); return m; };
  // perfil
  const achou = new Map(); let m;
  while ((m = pega(/\b(ps[a-z])\s*[-.]?\s*(\d{2,3})(?!\d)(?:\s*(r)\b)?/))){ const c = (m[1] + m[2] + (m[3] || "")).toUpperCase(), nome = `${m[1].toUpperCase()} ${m[2]}${m[3] ? " R" : ""}`; achou.set(c, [PECA_COD[c] || "", nome]); }
  if (!achou.size) for (const [re, tipo, nome] of PECA_NOME) if (pega(re)){ achou.set(tipo, [tipo, nome]); break; }
  if (achou.size > 1){ R.erro = `A mensagem tem mais de uma peça (${[...achou.values()].map(x => x[1]).join(", ")}): mande uma de cada vez.`; return R; }
  if (achou.size){ const [tipo, nome] = [...achou.values()][0]; R.tipo = tipo; R.cod = nome; if (!tipo) R.erro = `${nome}: o Simulador ainda não tem gerador deste perfil.`; }
  else pega(/\bgaxetas?\b/);
  if (R.tipo === "psa108"){ if (pega(/\bsem\s+perda\b/)){ R.tipo = "psa108f"; R.cod = "PSA 108 SEM PERDA"; } else if (pega(/\b(?:com|c\/)\s*corte\b/)){ R.tipo = "psa108c"; R.cod = "PSA 108 C/ CORTE"; } }
  if (R.tipo === "psh110" && pega(/\b30\s*(?:\u00b0|\u00ba|graus?\b)/)){ R.tipo = "psh110t"; R.cod = "PSH 110 30\u00b0"; }
  // material
  const mats = new Set(); for (const [re, k] of PECA_MAT) while (pega(re)) mats.add(k);
  if (mats.size === 1) R.mat = [...mats][0]; else if (mats.size > 1) R.avisos.push("A mensagem fala em mais de um material: escolha o certo.");
  if ((m = pega(/\b(?:hnbr|epdm|silicone|hpu|h-pu|bronze|aluminio|inox)\b/))) R.avisos.push(`Material "${m[0].toUpperCase()}" não está na lista do Simulador: escolha o material.`);
  if (/\d\.\d{3}(?!\d)/.test(s)) R.avisos.push("Número com ponto e três casas (ex.: 1.250) é lido como 1,25: se for mil, escreva 1250.");
  if (/^(?:psh|psr|dual|dhr|lip)/.test(R.tipo) && (m = pega(new RegExp("\\balojamento\\s*(?:[:=]|de\\b)?\\s*" + N + "(?!\\s*x)")))) R.D = num(m[1]);   // haste: o alojamento é o Ø externo
  if (pega(/\b(?:medidas?\s+d[ao]\s+)?alojamento\b/)) R.aloj = "S"; else if (pega(/\bmedidas?\s+da\s+peca\b/)) R.aloj = "N";
  // opções
  if ((m = pega(new RegExp("\\b(?:bucha|tubo)\\s*[:=]?\\s*(?:de\\s+)?" + N + "\\s*(?:mm)?\\s*(?:x|por|\\/)\\s*" + N)))){ R.bi = num(m[1]); R.bo = num(m[2]); if (!(R.bo > R.bi)){ R.avisos.push("Bucha com o Ø externo menor que o interno: ficou no automático."); R.bi = R.bo = null; } }
  if ((m = pega(new RegExp(N + "\\s*(?:pecas?|pcs?|pc)?\\s*(?:por|\\/|no)\\s*ciclo\\b")) || pega(new RegExp("\\bciclo\\s*(?:de|com|:|=)?\\s*" + N + "(?:\\s*(?:pecas?|pcs?|pc)\\b)?")))) R.n = num(m[1]);
  if ((m = pega(new RegExp("\\b(?:rpt|repeticoes)\\s*[:=]?\\s*" + N)))) R.rpt = num(m[1]);
  if ((m = pega(/\b(?:item|codigo(?:\s+interno)?|cod)\.?\s*[:=]?\s*(\d{3,7})(?![\d.])/))) R.item = m[1];
  if ((m = pega(/\bop\s*(?:n[o\u00ba\u00b0.]*)?\s*[:=]?\s*(\d{3,8})(?![\d.])/))) R.op = m[1];
  if ((m = pega(new RegExp("\\b(?:qtde?|quantidade)\\.?\\s*[:=]?\\s*" + N + "(?:\\s*(?:pecas?|pcs?|pc|un)\\b)?")) || pega(new RegExp("(?<![x\\d.])" + N + "\\s*(?:pecas?|pcs?|pc|un)\\b")))) R.qtd = num(m[1]);
  // medidas com nome. "100 interno 120 externo" (número antes do nome) ou "interno 100 externo 120"
  const L = { hb: "(?:altura\\s+(?:do\\s+)?)?corpo", hh: "(?:altura\\s+(?:do\\s+)?)?calcanhar", h1: "h1", h2: "h2", d: "(?:diametro\\s+)?(?:interno|interna|int|di|furo|haste)", D: "(?:diametro\\s+)?(?:externo|externa|ext|de(?=\\s*[:=])|camisa|cilindro)",
    sec: "(?:seccao|secao|sec)", h: "(?:altura\\s+total|altura|alt|largura|h)" };
  if ((m = pega(new RegExp("\\brebaixo\\s*[:=]?\\s*(?:de\\s+)?" + N + "\\s*x\\s*" + N)))){ R.extra.dReb = num(m[1]); R.extra.hReb = num(m[2]); }
  if ((m = pega(new RegExp(N + "\\s*intermediarias?\\b")) || pega(new RegExp("\\bintermediarias?\\s*[:=]?\\s*" + N)))) R.extra.nm = num(m[1]);
  const todos = Object.values(L).join("|"), prim = new RegExp("(\\d\\s*(?:mm)?\\s*(?:de\\s+)?)?\\b(?:" + todos + ")\\b").exec(t), antes = !!(prim && prim[1]) && !new RegExp("\\b(?:" + todos + ")\\b\\.?\\s*(?:[:=]|de\\b)?\\s*\\d[\\d.]*\\s*(?:mm)?\\s*[;,\\n]?\\s*$").test(t);
  for (const k of Object.keys(L)){
    const re = antes ? new RegExp(N + "\\s*(?:mm)?\\s*(?:de\\s+)?\\b" + L[k] + "\\b") : new RegExp("\\b" + L[k] + "\\b\\.?\\s*(?:[:=]|de\\b)?\\s*" + N + "(?!\\s*x\\s*\\d)");
    const a = pega(re); if (!a) continue; const v = num(a[1]);
    if (k in R) R[k] = v; else R.extra[k] = v;
  }
  // medidas em sequência: 100x120x12 · 100 x 120 x 12 mm · 100/120/12 · 100 120 12
  t = t.replace(/(\d)\s*mm\b/g, "$1 ");
  const X = "\\d+(?:\\.\\d+)?"; m = pega(new RegExp("(?<![\\d./])" + X + "(?:\\s*(?:x|por)\\s*" + X + ")+(?![\\d.])")) || pega(new RegExp("(?<![\\d./])" + X + "(?:\\s*\\/\\s*" + X + "){2,}(?![\\d./])")) || pega(new RegExp("(?<![\\d.])" + X + "(?:\\s+" + X + "){1,}(?![\\d.])"));
  if (m){
    const v = m[0].match(/\d+(?:\.\d+)?/g).map(Number), por = (k, x) => { if (R[k] !== null && R[k] !== x) R.avisos.push(`Medida repetida com valor diferente (${String(R[k]).replace(".", ",")} e ${String(x).replace(".", ",")}): confira.`); R[k] = x; };
    if (R.tipo === "pso" && v.length === 2){ por("d", v[0]); por("sec", v[1]); }
    else if (R.tipo === "tarugo" && v.length === 2){ por("D", v[0]); por("h", v[1]); }
    else if (v.length === 2 || (v.length === 3 && R.tipo !== "pso" && R.tipo !== "tarugo")){ por("d", v[0]); por("D", v[1]); if (v.length === 3) por("h", v[2]); }
    else R.avisos.push(`Não sei a ordem de "${m[0].trim()}": preencha as medidas.`);
  }
  const r3 = x => Math.round(x * 1000) / 1000;
  if (R.sec !== null){ if (R.d !== null && R.D === null) R.D = r3(R.d + 2 * R.sec); else if (R.D !== null && R.d === null && R.tipo !== "tarugo") R.d = r3(R.D - 2 * R.sec); else if (R.d !== null && R.D !== null && Math.abs((R.D - R.d) / 2 - R.sec) > 0.011) R.avisos.push("A secção não bate com os diâmetros: confira."); }
  else if (R.d !== null && R.D !== null) R.sec = r3((R.D - R.d) / 2);
  if (R.d !== null && R.D !== null && R.D <= R.d) R.avisos.push("O Ø externo está menor ou igual ao interno: confira a ordem.");
  R.naoLidos = (t.match(/[^\s;,()]*\d[^\s;,()]*/g) || []).filter(x => !/^\d{1,2}[:/h]\d{2}/.test(x));
  return R;
}
// <<< LEITOR DA MENSAGEM
const v = x => String(x).replace(".", ",");
function link(texto, base){ return (base || CONFIG.celular) + "#peca=" + encodeURIComponent(String(texto).replace(/\s+/g, " ").trim().slice(0, 300)); }
// só o número com DDD, com ou sem 55, espaços e o 9 na frente (o WhatsApp às vezes guarda sem o 9): 5511911111111 = 11 1111-1111
function soNumero(x){ let n = String(x || "").replace(/@.*$/, "").replace(/:\d+$/, "").replace(/\D/g, ""); if (/^55\d{10,11}$/.test(n)) n = n.slice(2); if (/^\d{2}9\d{8}$/.test(n)) n = n.slice(0, 2) + n.slice(3); return /^\d{10}$/.test(n) ? n : ""; }
// SÓ responde aos números de opcoes.autorizados. Sem a lista, ou sem o número de quem mandou, não responde a ninguém.
function autorizado(op){ const n = soNumero(op.numero); return !!n && Array.isArray(op.autorizados) && op.autorizados.some(x => soNumero(x) === n); }
// devolve o texto da resposta, ou null quando a mensagem não é pedido de peça (o Kuru segue como sempre)
function pecaWhatsApp(mensagem, opcoes){
  const op = opcoes || {}, txt = String(mensagem || "").trim(); if (!autorizado(op)) return null;
  if (!/^[*_\s]*(?:(?:fazer|faz|gerar|criar|nova|pe[cç]a|programa)\s+)*(?:gaxeta\s+)?(?:ps[a-z]\s*[-.]?\s*\d{2,3}|dual\s*seal|arruela|tarugo|o[\s'-]?ring|dhr?|dpr?|dpd)(?![a-z])/i.test(txt)) return null;
  const r = pecaLer(txt); if (!r.erro && r.d === null && r.D === null && r.h === null) return null;   // só citou o perfil na conversa
  if (r.erro) return `⚠️ ${r.erro}`;
  const med = [["Ø interno", r.tipo === "tarugo" ? null : r.d], ["Ø externo", r.D], ["Altura", r.tipo === "pso" ? null : r.h], ["Secção", r.tipo === "pso" ? r.sec : null]].filter(x => x[1] !== null).map(x => `• ${x[0]}: *${v(x[1])} mm*`);
  const falta = []; if (r.D === null || (r.d === null && r.tipo !== "tarugo")) falta.push("os diâmetros"); if (r.h === null && !["pso", "dp", "pse142", "dhr", "lip", "dpr"].includes(r.tipo)) falta.push("a altura"); if (!r.mat) falta.push("o material");
  const L = [`📲 *${r.cod}*${r.mat ? ` · ${r.mat === "NYLON" ? "Nylon / PEAD" : r.mat}` : ""}`, ...med];
  if (r.bi !== null) L.push(`• Bucha: *${v(r.bi)} × ${v(r.bo)}*`); if (r.n !== null) L.push(`• Peças por ciclo: *${v(r.n)}*`);
  for (const a of r.avisos) L.push(`⚠️ ${a}`); if (r.naoLidos.length) L.push(`⚠️ Não entendi: ${r.naoLidos.join(" · ")}`);
  if (falta.length) L.push(`✏️ Falta ${falta.join(" e ")}: mande de novo completo ou preencha no Simulador.`);
  L.push("", "Abra, confira o desenho e toque em 💾 Salvar:", link(txt, op.base)); if (op.linkPC) L.push("", "No PC da empresa:", link(txt, CONFIG.pc));
  return L.join("\n");
}
module.exports = { pecaWhatsApp, pecaLer, link, CONFIG };
