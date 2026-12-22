// node teste-peca.js → confere a leitura das mensagens, a resposta e se o leitor é igual ao do Simulador (quando o HTML está na pasta de cima)
const fs = require("fs"), path = require("path"), { pecaWhatsApp, pecaLer, link } = require("./pecaWhatsApp.js");
let ruim = 0; const ok = (n, c, x) => { if (!c){ ruim++; console.log("FALHOU  " + n, x === undefined ? "" : JSON.stringify(x)); } };
const L = (m, q) => { const r = pecaLer(m); for (const [k, x] of Object.entries(q)) ok(`${JSON.stringify(m)} · ${k}`, JSON.stringify(r[k]) === JSON.stringify(x), r[k]); };
const B = { tipo: "psh106", d: 100, D: 120, h: 12, mat: "PU", avisos: [], naoLidos: [], erro: "" };
for (const m of ["PSH 106 100x120x12 PU", "psh106 100 x 120 x 12 mm pu", "PSH-106 Ø100 × Ø120 × 12 PU", "*PSH 106* 100*120*12 *PU*", "PSH 106 100/120/12 PU", "PSH 106 100 120 12 PU", "PSH 106\nInterno: 100\nExterno: 120\nAltura: 12\nMaterial: PU 95A",
  "PSH 106 100 interno 120 externo 12 altura PU", "PSH 106 d=100 D=120 H=12 PU", "PSH 106 haste 100 alojamento 120 altura 12 PU", "PSH 106 100x120 altura 12 PU", "PSH 106 int 100 ext 120 h 12, PU"]) L(m, B);
L("pse105 98,5 x 121,5 x 12,0 mm nbr 70 shore", { tipo: "pse105", d: 98.5, D: 121.5, h: 12, mat: "NBR", naoLidos: [] });
L("PSE 102 R 121,2x133,8x9 pu", { tipo: "pse102r" }); L("PSE 102 121,2x133,8x9 pu", { tipo: "pse102" }); L("PSH 110 30° 50x65x35 PTFE", { tipo: "psh110t", mat: "PTFE", naoLidos: [] });
L("PSO 109 47,22 x 3,53 viton", { tipo: "pso", d: 47.22, sec: 3.53, h: null, mat: "VITON" }); L("tarugo 30x10 pom", { tipo: "tarugo", d: null, D: 30, h: 10, mat: "POM" });
L("PSE 108 ext 250 secção 25 altura 10 PTFE+BR", { tipo: "dp", d: 200, D: 250, h: 10, mat: "PTFEBR" }); L("PSR 211 100x112,5 altura total 9,5 corpo 6,5 PU", { h: 9.5, extra: { hb: 6.5 } }); L("PSG 103 50x60x9,7 rebaixo 54x4 POM", { h: 9.7, extra: { dReb: 54, hReb: 4 } });
L("psa 108 sem perda 52x57,1x2,9 pom 3 por ciclo bucha 45x60 50 pç item 46110 op 12345", { tipo: "psa108f", d: 52, D: 57.1, h: 2.9, bi: 45, bo: 60, n: 3, qtd: 50, item: "46110", op: "12345", naoLidos: [] });
for (const [m, k] of [["teflon com bronze", "PTFEBR"], ["ptfe + 25% fibra de vidro", "PTFEFV"], ["ptfe grafite", "PTFEGR"], ["teflon puro", "PTFE"], ["nylon 6.0", "PA6"], ["borracha", "NBR"], ["poliacetal", "POM"], ["latão", "LATAO"], ["fkm", "VITON"]]) L("PSH 106 100x120x12 " + m, { mat: k, h: 12, naoLidos: [] });
// não inventa: o duvidoso fica vazio ou avisa
L("PSE 106 100x120x6,5x9 PU", { d: null, D: null, h: null }); L("PSH 106 100,120,12 PU", { d: null }); L("PSE 106 1/2 x 3 PU", { d: null, D: null }); L("PSE 105 100x120x12 HNBR", { mat: "" });
for (const m of ["PSE 105 120x100x12 PU", 'PSH 106 4" x 5" x 12 PU', "PSE 105 1.250x1300x20 PU", "PSE 105 100x120x12 PU POM"]) ok("avisa " + m, pecaLer(m).avisos.length > 0); L("PSH 106 100x120x12 PU 200", { naoLidos: ["200"] });
ok("duas peças", /mais de uma/.test(pecaLer("PSH 106 e PSE 106 100x120x12").erro)); ok("sem gerador", /ainda não tem/.test(pecaLer("PSE 130 10x20x5").erro));
// resposta do bot: só para o número autorizado (números de exemplo)
const EU = { numero: "5511911111111", autorizados: ["5511911111111"] }, bot = m => pecaWhatsApp(m, EU);
for (const m of ["bom dia", "medidas OP 12345", "medidas programa 46198", "a PSH 106 ficou pronta?", "PSH 106 ficou pronta?", "qual o preço da PSE 105 100x120x12 PU?", "", null, "100x120x12"]) ok("não responde: " + m, bot(m) === null, bot(m));
const r = bot("fazer PSE 105 100x120x12 PU"); ok("responde com link", r && r.includes("#peca=") && r.includes("PSE 105") && !/Falta/.test(r), r); ok("diz o que falta", /Falta a altura e o material/.test(bot("PSE 105 100x120")));
const P = "PSE 105 100x120x12 PU"; for (const [n, o, sim] of [["sem opções", undefined, 0], ["sem lista", { numero: EU.numero }, 0], ["lista vazia", { numero: EU.numero, autorizados: [] }, 0], ["sem número", { autorizados: EU.autorizados }, 0], ["número vazio dos dois lados", { numero: "", autorizados: [""] }, 0],
  ["outra pessoa", { ...EU, numero: "5511922222222" }, 0], ["mesmo final, outro DDD", { ...EU, numero: "5521911111111" }, 0], ["id de grupo", { ...EU, numero: "120363000000000000@g.us" }, 0], ["eu", EU, 1], ["eu escrito com sinais", { ...EU, numero: "+55 (11) 91111-1111" }, 1], ["eu sem o 9", { ...EU, numero: "551111111111@s.whatsapp.net" }, 1]]) ok("autorizado: " + n, (pecaWhatsApp(P, o) !== null) === !!sim);
ok("link volta igual", decodeURIComponent(link("PSH 106 Ø100 & 120 + #1").split("#peca=")[1]) === "PSH 106 Ø100 & 120 + #1");
const html = path.join(__dirname, "..", "Simulador CNC.html"), bloco = f => { const t = fs.readFileSync(f, "utf8").replace(/\r\n/g, "\n"); return t.slice(t.indexOf("// >>> LEITOR DA MENSAGEM"), t.indexOf("// <<< LEITOR DA MENSAGEM")); };
if (fs.existsSync(html)) ok("leitor igual ao do Simulador", bloco(html).length > 1000 && bloco(html) === bloco(path.join(__dirname, "pecaWhatsApp.js")));
console.log(ruim ? `\n${ruim} FALHA(S)` : "TESTE OK"); process.exit(ruim ? 1 : 0);
