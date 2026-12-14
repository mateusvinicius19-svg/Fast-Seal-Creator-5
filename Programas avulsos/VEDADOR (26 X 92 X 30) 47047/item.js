// VEDADOR (26 X 92 X 30) 47047 — POM, bucha Ø22 x Ø100 (usuário 14/12/2026), cód. interno 47036, USINAGEM EM 2 LADOS.
// Ferramentas do usuário: T7D7 externo (e face), T4D4 interno, T6D76 (lâmina 3,2) corte. Perfil mais próximo: PSG 104
// (mesma rotação S2000, corte POM com metade da rotação S1000, F0,15 externo / F0,1 interno e corte, recuos em Z70).
// Secção tirada do STL do Inventor (W:\...\DESENHOS\VEDADOR\VEDADOR (26 X 92 X 30)\), a = 0 na face do CONE (frente do lado 1):
//   externo: cone de 24° do Ø61,75 (face) ao Ø76 em a = 16, Ø76 até a = 22, degrau até o colar Ø92 (chanfro 0,3 nos dois cantos) até a = 30
//   interno: chanfro 0,3, Ø47 até a = 8, degrau até Ø26 (chanfro 0,3 x 45°), Ø26 até a = 13,7, chanfro 0,3 x 30° (Ø26,35),
//            degrau até o Ø47 x 16 da face do colar (sem chanfro, como no STL)
// LADO 1 (047047): Z0 = face do cone; tudo menos o Ø47 x 16. O chanfro de trás do Ø92 também sai aqui (usuário 14/12: "o ideal
// é fazer no primeiro lado"), já na posição final (Z −29,7 a −30), e segue no Ø91,4 até o corte; corta em 30,5 (0,5 para o lado 2).
// LADO 2 (047047A): Z0 = face do colar Ø92 (acabada); faceia 0,5 (o chanfro do Ø92 já veio pronto), Ø47 x 16 e o chanfro 30° do Ø26.
// Roda dentro do Simulador CNC.html (usa tipPath, tipLines, extendStart, fagorToMcs, rev3DParams...): prog47047() e des47047().
(function(){
  window.ITEM47047 = {
    // contorno fechado [a, raio], a = 0 na face do cone (frente do lado 1)
    poly: [[0, 23.8], [0, 30.875], [16, 38], [22, 38], [22, 45.7], [22.3, 46], [29.7, 46], [30, 45.7], [30, 23.5], [14, 23.5],
           [14, 13.173], [13.7, 13], [8.3, 13], [8, 13.3], [8, 23.5], [0.3, 23.5]],
    D_INT: 26, D_EXT: 92, H: 30, SOBRA: 0.5, BL: 3.2, tI: 22, tO: 100, r: 0.4
  };
})();
window.prog47047 = function(){
  const I = ITEM47047, f3 = v => fx(v, 3), now = new Date(), pad = n => String(n).padStart(2, "0");
  const date = `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()} @ ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  const sec = name => [";( *********************** )", ";( " + name.padEnd(24, " ").slice(0, 24) + ")", ";( *********************** )"];
  const tools = [";T7D7 (EXTERNO)  CUTA 93 - NOSEA 35 - NOSEW 16  - R0.4 - F3", ";T4D4 (INTERNO)  CUTA 93 - NOSEA 55 - NOSEW 7   - R0.4 - F5"];
  const { D_INT, D_EXT, H, SOBRA, BL, tI, tO, r } = I, SOB = 1, HC = H + SOBRA, ZE = -(HC + BL);   // desbaste deixa 1 no Ø; passes até o corte + lâmina
  const XF = Math.max(tO, D_EXT) + FACA_MIN;                                                         // lâmina aproxima 10 acima do maior Ø
  const dd = A => A.filter((l, i) => !(l.startsWith("G1 ") && i > 0 && A[i - 1].slice(3).startsWith(l.slice(3))));
  const rough = (L, x, z, feed, back, sg) => L.push(`G0 X${f3(x)} Z3.000`, `G1 X${f3(x)} Z${f3(z)}` + (feed ? ` F${feed}` : ""), `G1 X${f3(x + sg * back)}`, `G0 X${f3(x + sg * back)} Z3.000`);

  // =================== LADO 1 ===================
  const L = [`%VEDADOR ${f3(D_INT)}/${f3(D_EXT)}/${f3(H)} L1,MX,`, ";VEDADOR (26 X 92 X 30) 47047 - LADO 1 - Z0 = FACE DO CONE D61.75 - SECCAO DO STL",
    `;MATERIAL: POM - BUCHA ${gen15(tI)}X${gen15(tO)}`, ...tools, ";T6D76 (BEDAME)  CUTA 90 - NOSEA 90 - NOSEW 3.2 - R0   - F21",
    `;USINAGEM EM 2 LADOS: CORTE EM ${f3(HC)} (${f3(SOBRA)} PARA FACEAR NO LADO 2) - D47 X 16 NO 047047A`,
    `;DATE OF FILE: ${date}`, "G90", "G95", "G54", "G97 S2000 M3", "N10", ""];
  // ---- faceamento (T7D7): da bucha Ø100 até dentro do furo Ø22 ----
  L.push(...sec("FACING"), "G0 Z70", "T7D7", `G0 X${f3(tO + 4)} Z0.500`, `G1 X${f3(tO + 4)} Z0.000 F0.150`, `G1 X${f3(tI - 4)} Z0.000`, `G0 X${f3(tI - 4)} Z0.700`, "");
  // ---- externo (T7D7): Ø100 → Ø93 até o corte + lâmina; frente do colar (Ø77) em passes de no máx. 8 no Ø até 0,3 da parede;
  //      cone: passe no Ø70 até o cone; passada de contorno (acabamento + 1 no Ø) e acabamento (cone, Ø76, parede, chanfro, Ø92) ----
  L.push(...sec("OUTSIDE"), "G0 Z70", ";", ";");
  rough(L, D_EXT + SOB, ZE, "0.150", 1, 1);
  const zW = -(22 - 0.3);
  for (const x of [87, 81, 76 + SOB]) rough(L, x, zW, "", 1, 1);
  const cone = x => -16 * (x - (61.75 + SOB)) / (76 - 61.75);   // Z em que o cone + 1 no Ø chega no Ø x
  rough(L, 70, cone(70) - 0.3, "", 1, 1);   // 0,3 antes do cone (o contorno tira o resto)
  const outerR = [[0, 30.875 + SOB / 2], [-16, 38 + SOB / 2], [zW, 38 + SOB / 2], [zW, (D_EXT + SOB) / 2]];
  const pR = tipPath(extendStart(outerR, 1.0), r, "right", [-r, -r]), lr = pR[pR.length - 1].p;
  L.push(";( CONTORNO +1 NO D )", `G0 X${f3(2 * pR[0].p[1])} Z3.000`, `G1 X${f3(2 * pR[0].p[1])} Z${f3(pR[0].p[0])}`, ...tipLines(pR, r, "0.150"),
         `G0 X${f3(D_EXT + SOB + 2)} Z${f3(lr[0] + 0.2)}`, `G0 X${f3(D_EXT + SOB + 2)} Z3.000`);
  const outer = [[0, 30.875], [-16, 38], [-22, 38], [-22, 45.7], [-22.3, 46], [-(H - 0.3), 46], [-H, 45.7], [-(HC + 0.5), 45.7]];   // chanfro de trás 0,3 e Ø91,4 até além do corte (30,5)
  const pout = tipPath(extendStart(outer, 1.0), r, "right", [-r, -r]), lo = pout[pout.length - 1].p;
  L.push(";( FINISH )", `G0 X${f3(2 * pout[0].p[1])} Z3.000`, `G1 X${f3(2 * pout[0].p[1])} Z${f3(pout[0].p[0])}`, ...tipLines(pout, r, "0.130"),
         `G1 X${f3(2 * lo[1] + 1)}`, `G0 X${f3(D_EXT + SOB + 2)} Z${f3(lo[0] + 0.2)}`, `G0 X${f3(D_EXT + SOB + 2)} Z5.000`, "");
  // ---- interno (T4D4), bucha Ø22: Ø25 até o corte + lâmina; rebaixo Ø47 (Z −8) em passes até Ø46 (0,3 da parede); acabamento:
  //      chanfro 0,3, Ø47, parede em Z −8, chanfro 0,3, Ø26 até além do corte ----
  L.push(...sec("INSIDE"), "G0 Z70", "T4D4", ";", ";");
  rough(L, D_INT - SOB, ZE, "0.100", 1, -1);
  for (const x of [33, 40, 47 - SOB]) rough(L, x, -(8 - 0.3), "", 1, -1);
  const inner = [[0, 23.8], [-0.3, 23.5], [-8, 23.5], [-8, 13.3], [-8.3, 13], [-(HC + 0.5), 13]];
  const pin = tipPath(extendStart(inner, 1.0), r, "left", [-r, r]), li = pin[pin.length - 1].p;
  L.push(";( FINISH )", `G0 X${f3(2 * pin[0].p[1])} Z3.000`, `G1 X${f3(2 * pin[0].p[1])} Z${f3(pin[0].p[0])}`, ...tipLines(pin, r, "0.100"),
         `G1 X${f3(2 * li[1] - 1)}`, `G0 X${f3(2 * li[1] - 1)} Z5.000`, "");
  // ---- corte T6D76 (lâmina 3,2, referência = lado da frente da lâmina) em Z −30,5; POM: metade da rotação no corte (PSG 104) ----
  L.push(...sec("CUTTING"), "G0 Z70", "T6D76", "G97 S1000 M3 ;(POM: METADE DA ROTACAO NO CORTE)", ";", `G0 X${f3(XF)} Z3.000`, `G0 X${f3(XF)} Z${f3(-HC)}`,
         `G1 X${f3(D_INT - 1)} Z${f3(-HC)} F0.100`, `G0 X${f3(XF)} Z${f3(-HC)}`, `G0 X${f3(XF)} Z15.000`, "G97 S2000 M3 ;(ROTACAO NORMAL)", "", "");
  const g92 = 15 + progMaxZ(L) + 0.15;   // como o 46498: 15 + Z mais fundo (corte + lâmina) + 0,15 de face
  L.push(`G92 Z${f3(g92)}`, "N20 G00 Z100", "(RPT N10,N20)N0", "G54", "G00 X250 Z250", "M05", "M30");

  // =================== LADO 2 ===================
  // peça virada (preso pelo Ø76 / cone), Z0 = face do colar Ø92 acabada; a peça chega com 30,5 (face bruta em Z +0,5)
  const A = [`%VEDADOR ${f3(D_INT)}/${f3(D_EXT)}/${f3(H)} L2,MX,`, ";VEDADOR (26 X 92 X 30) 47047A - LADO 2 - Z0 = FACE DO COLAR D92 (PECA CHEGA COM 30.5)",
    ";MATERIAL: POM", ...tools, `;FACEIA ${f3(SOBRA)} (CHANFRO DO D92 JA FEITO NO LADO 1) - D47 X 16 - CHANFRO 30 GRAUS DO D26`, `;DATE OF FILE: ${date}`, "G90", "G95", "G54", "G97 S2000 M3", ""];
  // ---- faceamento (T7D7): 0,5 em um passe, do Ø96 até Ø44 (o resto sai no Ø47); o chanfro do Ø92 já veio do lado 1 ----
  A.push(...sec("FACING"), "G0 Z70", "T7D7", `G0 X${f3(D_EXT + 4)} Z${f3(SOBRA + 0.5)}`, `G1 X${f3(D_EXT + 4)} Z0.000 F0.150`, `G1 X44.000 Z0.000`, `G0 X44.000 Z1.000`, "");
  // ---- interno (T4D4): furo Ø26 já feito no lado 1; Ø47 x 16 em passes até Ø46 (0,3 da parede); acabamento Ø47, parede em
  //      Z −16, chanfro 0,3 x 30° até o Ø26 ----
  A.push(...sec("INSIDE"), "G0 Z70", "T4D4", ";", ";");
  [33, 40, 47 - SOB].forEach((x, k) => rough(A, x, -(16 - 0.3), k ? "" : "0.100", 1, -1));
  const in2 = [[0, 23.5], [-16, 23.5], [-16, 13.173], [-16.3, 13], [-16.8, 13]];
  const p2 = tipPath(extendStart(in2, 1.0), r, "left", [-r, r]), l2 = p2[p2.length - 1].p;
  A.push(";( FINISH )", `G0 X${f3(2 * p2[0].p[1])} Z3.000`, `G1 X${f3(2 * p2[0].p[1])} Z${f3(p2[0].p[0])}`, ...tipLines(p2, r, "0.100"),
         `G1 X${f3(2 * l2[1] - 1)}`, `G0 X${f3(2 * l2[1] - 1)} Z5.000`, "G0 Z100", "G00 X250 Z250", "M05", "M30");

  const o = {};
  for (const [k, P] of [["", L], ["A", A]]){ const pit = dd(P).join("\n"), mcs = fagorToMcs(pit); o["pit" + k] = pit; o["mcs" + k] = typeof mcs === "string" ? mcs : JSON.stringify(mcs); }
  return o;
};
// desenho: padrão do 🧊 Desenho do 3D (rev3DViews), face do cone (Z0 do lado 1) à direita, POM, tolerâncias do usuário:
// TODOS os Ø internos (Ø26 e Ø47 dos dois lados) +0,05 / 0 (usuário 14/12); todo o resto ±0,1. Bucha embaixo do material,
// obs. USINAGEM EM 2 LADOS.
window.des47047 = function(){
  const I = ITEM47047, DI = [26, 47];
  const q = rev3DFlip(Object.assign(rev3DParams("VEDADOR (26 X 92 X 30).stl", I.poly, I.H), { desc: "VEDADOR", mat: "POM" }));
  q.desc = "VEDADOR"; q.mat = "POM"; q.buchaProg = [I.tI, I.tO]; q.cotas3D = {};
  // usuário 14/12: "no desenho não avisa quanto vai cortar maior a peça para fazer o segundo lado"
  q.notas3D = `1º LADO: CORTAR COM ${fv3(I.H + I.SOBRA)} (${fv3(I.SOBRA)} A MAIS PARA FACEAR NO 2º LADO)\n2º LADO: FACEAR ${fv3(I.SOBRA)} E USINAR O Ø47 x 16`;
  drawingSVG(q);
  for (const c of (q.cotasM.cotas || [])){
    const v = parseFloat(String(c.auto).replace(",", ".").replace(/[^\d.]/g, ""));
    q.cotas3D[c.key] = /^D:/.test(c.key) && DI.some(d => Math.abs(v - d) < 0.01) ? { ts: "+0,05", ti: "0" } : { ts: "+0,1", ti: "-0,1" };
  }
  return q;
};
