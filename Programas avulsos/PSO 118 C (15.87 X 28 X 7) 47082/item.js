// PSO 118 C (15.87 X 28 X 7) 47082 — PTFE PURO, tarugo Ø30 (usuário 16/12/2026), cód. interno 47015, USINAGEM EM 2 LADOS.
// Ferramentas do usuário: T7D7 externo (e face), T4D4 interno (entra no Ø15 e sai no Ø14,5, depois passe de acabamento),
// T2D74 bedame interno 1 mm para o canal do O-ring (rotação M4; posiciona em X15,5 Z3 e entra em G1 até a posição, porque fica
// muito perto da peça), T8D8 corte (bedame 1 mm).
// Secção tirada do DXF do Inventor (W:\...\DESENHOS\PSO 118 C\PSO 118 C (15.87 X 28 X 7)\), a = 0 na face do chanfro 45° do furo
// (frente do lado 1; no DXF é o x = 0):
//   furo Ø16,65; chanfro 0,4 x 45° na frente (Ø17,45) e 0,4 x 30° atrás (Ø17,112); canal do O-ring 1,78 Ø18,43 de a = 2,5 a 4,5
//   faces em cone: da boca do furo (a = 0 / a = 7) até o Ø23,876 recuado 0,5; degrau até Ø27,2; chanfro 0,4 até o Ø28 (a = 0,9 a 6,1)
// LADO 1 (047082): Z0 = face da frente; face, cone, Ø28, furo, canal e corte em 7,5 (0,5 para facear no lado 2).
// LADO 2 (047082A): peça virada, Z0 = ponta da face de trás (peça chega com 7,5); faceia 0,5, cone/degrau/chanfro 0,4 de fora e
//   chanfro 30° do furo.
// Roda dentro do Simulador CNC.html (usa tipPath, tipLines, extendStart, fagorToMcs, rev3DParams...): prog47082() e des47082().
(function(){
  window.ITEM47082 = {
    // contorno fechado [a, raio], a = 0 na face da frente (lado 1)
    poly: [[0, 8.725], [0.5, 11.938], [0.5, 13.6], [0.9, 14], [6.1, 14], [6.5, 13.6], [6.5, 11.938], [7, 8.556], [6.6, 8.325],
           [4.5, 8.325], [4.5, 9.215], [2.5, 9.215], [2.5, 8.325], [0.4, 8.325]],
    D_INT: 16.65, D_EXT: 28, H: 7, SOBRA: 0.5, BL: 1, tO: 30, r: 0.4, G_A: 2.5, G_B: 4.5, G_D: 18.43, BDM_I: 1,
    PROG: "047082", COD: "47015", MAT: "PTFE PURO"
  };
})();
window.prog47082 = function(){
  const I = ITEM47082, f3 = v => fx(v, 3), now = new Date(), pad = n => String(n).padStart(2, "0");
  const date = `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()} @ ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  const sec = name => [";( *********************** )", ";( " + name.padEnd(24, " ").slice(0, 24) + ")", ";( *********************** )"];
  const tools = [";T7D7 (EXTERNO)  CUTA 93 - NOSEA 35 - NOSEW 16  - R0.4 - F3", ";T4D4 (INTERNO)  CUTA 93 - NOSEA 55 - NOSEW 7   - R0.4 - F5"];
  const { D_INT, D_EXT, H, SOBRA, BL, tO, r } = I, SOB = 1, HC = H + SOBRA, ZE = -(HC + BL);   // passes até o corte + lâmina
  const XF = tO + FACA_MIN;                                                                  // bedame aproxima 10 acima do tarugo
  const dd = A => A.filter((l, i) => !(l.startsWith("G1 ") && i > 0 && A[i - 1].slice(3).startsWith(l.slice(3))));
  const rough = (L, x, z, feed, back, sg) => L.push(`G0 X${f3(x)} Z3.000`, `G1 X${f3(x)} Z${f3(z)}` + (feed ? ` F${feed}` : ""), `G1 X${f3(x + sg * back)}`, `G0 X${f3(x + sg * back)} Z3.000`);
  const face = () => [[0, 8.725], [-0.5, 11.938], [-0.5, 13.6], [-0.9, 14]];   // cone + degrau + chanfro 0,4 (lado 1)

  // =================== LADO 1 ===================
  const L = [`%PSO118C ${f3(D_INT)}/${f3(D_EXT)}/${f3(H)} L1,MX,`, ";PSO 118 C (15.87 X 28 X 7) 47082 - LADO 1 - Z0 = FACE DA FRENTE (CHANFRO 45 DO FURO) - SECCAO DO DXF",
    `;MATERIAL: PTFE PURO - TARUGO D${gen15(tO)}`, ...tools,
    ";T2D74 (BDM INTERNO 1MM) - CANAL DO O-RING EM M4 - ZERO NO LADO DA FRENTE DA LAMINA",
    ";T8D8 (BEDAME)   CUTA 90 - NOSEA 90 - NOSEW 1   - R0   - F21",
    `;USINAGEM EM 2 LADOS: CORTE EM ${f3(HC)} (${f3(SOBRA)} PARA FACEAR NO LADO 2) - FACE DE TRAS NO 047082A`,
    `;DATE OF FILE: ${date}`, "G90", "G95", "G54", "G97 S2000 M3", "N10", ""];
  // ---- faceamento (T7D7): do Ø34 até dentro do furo ----
  L.push(...sec("FACING"), "G0 Z70", "T7D7", `G0 X${f3(tO + 4)} Z0.500`, `G1 X${f3(tO + 4)} Z0.000 F0.150`, "G1 X10.000 Z0.000", "G0 X10.000 Z0.700", "");
  // ---- externo (T7D7): Ø29 até o corte + lâmina (1 mm no Ø para o acabamento); acabamento: cone da face, degrau, chanfro 0,4,
  //      Ø28 até além do corte (o chanfro e o cone de trás saem no lado 2) ----
  L.push(...sec("OUTSIDE"), "G0 Z70", ";", ";");
  rough(L, D_EXT + SOB, ZE, "0.150", 1, 1);
  const outer = [...face(0), [-(HC + 0.5), 14]];
  const pout = tipPath(extendStart(outer, 0.2), r, "right", [-r, -r]), lo = pout[pout.length - 1].p;
  L.push(";( FINISH )", `G0 X${f3(2 * pout[0].p[1])} Z3.000`, `G1 X${f3(2 * pout[0].p[1])} Z${f3(pout[0].p[0])} F0.150`, ...tipLines(pout, r, "0.130"),
         `G1 X${f3(2 * lo[1] + 1)}`, `G0 X${f3(D_EXT + SOB + 2)} Z${f3(lo[0] + 0.2)}`, `G0 X${f3(D_EXT + SOB + 2)} Z5.000`, "");
  // ---- interno (T4D4): entra no Ø15 até o corte + lâmina, sai no Ø14,5 (usuário); acabamento: chanfro 0,4 x 45°, Ø16,65 até além do corte ----
  L.push(...sec("INSIDE"), "G0 Z70", "T4D4", ";", ";");
  rough(L, 15, ZE, "0.100", 0.5, -1);
  const inner = [[0, 8.725], [-0.4, 8.325], [-(HC + 0.5), 8.325]];
  const pin = tipPath(extendStart(inner, 1.0), r, "left", [-r, r]), li = pin[pin.length - 1].p;
  L.push(";( FINISH )", `G0 X${f3(2 * pin[0].p[1])} Z3.000`, `G1 X${f3(2 * pin[0].p[1])} Z${f3(pin[0].p[0])}`, ...tipLines(pin, r, "0.100"),
         `G1 X${f3(2 * li[1] - 1)}`, `G0 X${f3(2 * li[1] - 1)} Z5.000`, "");
  // ---- canal do O-ring (T2D74, bedame interno 1 mm, zero no lado da frente da lâmina): M4; posiciona em X15,5 Z3 e entra em G1
  //      (fica muito perto do furo Ø16,65); 3 mergulhos (meio, frente, trás) até o Ø18,43; canal de 2 (Z −2,5 a −4,5) ----
  const XS = 15.5, ZA = -I.G_A, ZB = -(I.G_B - I.BDM_I);
  L.push(...sec("INSIDE GROOVE"), "G0 Z70", "T2D74", "G97 S2000 M4 ;(BEDAME INTERNO: ROTACAO INVERTIDA)", ";", `G0 X${f3(XS)} Z3.000`, `G1 X${f3(XS)} Z${f3((ZA + ZB) / 2)} F0.200`);
  [(ZA + ZB) / 2, ZA, ZB].forEach((z, k) => { if (k) L.push(`G1 X${f3(XS)} Z${f3(z)} F0.200`); L.push(`G1 X${f3(I.G_D)} Z${f3(z)} F0.050`, `G1 X${f3(XS)} Z${f3(z)} F0.100`); });
  L.push(`G1 X${f3(I.G_D)} Z${f3(ZB)} F0.050`, `G1 X${f3(I.G_D)} Z${f3(ZA)}`, `G1 X${f3(XS)} Z${f3(ZA)} F0.100`,   // passe no fundo (limpa entre os mergulhos)
         `G1 X${f3(XS)} Z3.000 F0.200`, "G0 Z70", "G97 S2000 M3 ;(ROTACAO NORMAL)", "");
  // ---- corte T8D8 (bedame 1 mm, referência = lado da frente da lâmina) em Z −7,5 ----
  L.push(...sec("CUTTING"), "G0 Z70", "T8D8", ";", `G0 X${f3(XF)} Z3.000`, `G0 X${f3(XF)} Z${f3(-HC)}`,
         `G1 X${f3(D_INT - 1)} Z${f3(-HC)} F0.080`, `G0 X${f3(XF)} Z${f3(-HC)}`, `G0 X${f3(XF)} Z15.000`, "", "");
  const g92 = 15 + progMaxZ(L) + 0.15;   // como o 47047: 15 + Z mais fundo (corte + lâmina) + 0,15 de face
  L.push(`G92 Z${f3(g92)}`, "N20 G00 Z100", "(RPT N10,N20)N0", "G54", "G00 X250 Z250", "M05", "M30");

  // =================== LADO 2 ===================
  // peça virada (presa pelo Ø28), Z0 = ponta da face de trás (boca do furo, chanfro 30°); a peça chega com 7,5 (face bruta em Z +0,5)
  const A = [`%PSO118C ${f3(D_INT)}/${f3(D_EXT)}/${f3(H)} L2,MX,`, ";PSO 118 C (15.87 X 28 X 7) 47082A - LADO 2 - Z0 = PONTA DA FACE DE TRAS (PECA CHEGA COM 7.5)",
    ";MATERIAL: PTFE PURO", ...tools, `;FACEIA ${f3(SOBRA)} - CONE DA FACE - DEGRAU - CHANFRO 0.4 DO D28 - CHANFRO 30 GRAUS DO FURO`, `;DATE OF FILE: ${date}`, "G90", "G95", "G54", "G97 S2000 M3", ""];
  // ---- faceamento (T7D7): 0,5 em um passe, do Ø32 até dentro do furo ----
  A.push(...sec("FACING"), "G0 Z70", "T7D7", `G0 X${f3(D_EXT + 4)} Z${f3(SOBRA + 0.5)}`, `G1 X${f3(D_EXT + 4)} Z0.000 F0.150`, "G1 X15.000 Z0.000", "G0 X15.000 Z1.000", "");
  // ---- externo (T7D7): cone da face (Ø17,112 → Ø23,876 em 0,5), degrau, chanfro 0,4 até o Ø28 (já pronto do lado 1) ----
  A.push(...sec("OUTSIDE"), "G0 Z70", ";", ";");
  const out2 = [[0, 8.556], [-0.5, 11.938], [-0.5, 13.6], [-0.9, 14], [-1.5, 14]];
  const po2 = tipPath(extendStart(out2, 0.2), r, "right", [-r, -r]), lo2 = po2[po2.length - 1].p;
  A.push(";( FINISH )", `G0 X${f3(2 * po2[0].p[1])} Z3.000`, `G1 X${f3(2 * po2[0].p[1])} Z${f3(po2[0].p[0])} F0.150`, ...tipLines(po2, r, "0.130"),
         `G1 X${f3(2 * lo2[1] + 1)}`, `G0 X${f3(D_EXT + 4)} Z${f3(lo2[0] + 0.2)}`, `G0 X${f3(D_EXT + 4)} Z5.000`, "");
  // ---- interno (T4D4): chanfro 0,4 x 30° da boca do furo (o Ø16,65 já vem do lado 1) ----
  A.push(...sec("INSIDE"), "G0 Z70", "T4D4", ";", ";");
  const in2 = [[0, 8.556], [-0.4, 8.325], [-1.5, 8.325]];
  const p2 = tipPath(extendStart(in2, 1.0), r, "left", [-r, r]), l2 = p2[p2.length - 1].p;
  A.push(";( FINISH )", `G0 X${f3(2 * p2[0].p[1])} Z3.000`, `G1 X${f3(2 * p2[0].p[1])} Z${f3(p2[0].p[0])} F0.100`, ...tipLines(p2, r, "0.100"),
         `G1 X${f3(2 * l2[1] - 1)}`, `G0 X${f3(2 * l2[1] - 1)} Z5.000`, "G0 Z100", "G00 X250 Z250", "M05", "M30");

  const o = {};
  for (const [k, P] of [["", L], ["A", A]]){ const pit = dd(P).join("\n"), mcs = fagorToMcs(pit); o["pit" + k] = pit; o["mcs" + k] = typeof mcs === "string" ? mcs : JSON.stringify(mcs); }
  return o;
};
// desenho: padrão do 🧊 Desenho do 3D (rev3DViews), face da frente (Z0 do lado 1) à direita, PTFE PURO, ±0,1 (sem tolerância pedida).
window.des47082 = function(){
  const I = ITEM47082;
  const q = rev3DFlip(Object.assign(rev3DParams("PSO 118 C (15.87 X 28 X 7).stl", I.poly, I.H), { desc: "PSO 118 C", mat: I.MAT }));
  q.desc = "PSO 118 C"; q.mat = I.MAT; q.cotas3D = {};
  q.dint = 15.87;   // carimbo com a medida do item (Ø15,87 = haste); o furo Ø16,65 fica cotado no corte A-A
  // a T2D74 não está na lista de corretores: o ferrInfo acha a T4D74 (mesmo D74, "Bedame 0,8"). Ao gerar o PDF trocar o nome:
  // const fi = ferrInfo; ferrInfo = c => c === "T2D74" ? { c, nome: "Bedame interno 1 mm" } : fi(c); ... drawingPdfBytes(q) ...; ferrInfo = fi;
  q.customTools = ["T7D7", "T4D4", "T2D74", "T8D8"];
  q.notas3D = `TARUGO Ø${fv3(I.tO)} · 1º LADO: CORTAR COM ${fv3(I.H + I.SOBRA)} (${fv3(I.SOBRA)} A MAIS PARA FACEAR NO 2º LADO)\n2º LADO: FACEAR ${fv3(I.SOBRA)}, CONE DA FACE E CHANFRO 30° DO FURO`;
  drawingSVG(q);
  for (const c of (q.cotasM.cotas || [])) q.cotas3D[c.key] = { ts: "+0,1", ti: "-0,1" };
  return q;
};
