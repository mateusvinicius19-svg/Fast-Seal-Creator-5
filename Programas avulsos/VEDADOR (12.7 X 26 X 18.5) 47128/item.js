// VEDADOR (12.7 X 26 X 18.5) 47128 — PTFE + BRONZE, cód. interno 47110, programa 47128 (usuário 17/12/2026), 1 operação.
// Ferramentas do usuário: T7D7 externo, T4D45 interno, T2D74 (bedame 1 mm) canal externo, T8D8 corte.
// Recuo do interno (usuário): no fim do acabamento recua para X12, sai em G1 até Z0 e depois G0 Z3.
// Secção do DXF/STL do Inventor (I:\PROJETOS\DESENHOS\VEDADOR\VEDADOR (12.7 X 26 X 18.5) 47128\), Z0 = face do cone interno / colar Ø26:
//   externo: face Ø16–Ø24, chanfro 1 x 45° até Ø26, Ø26 até Z −3,2, chanfro 0,3 até Ø25,4, canal Z −3,5 a −5,2 (fundo Ø21,8),
//            Ø22,2 até Z −18,2, chanfro 0,3 atrás (Ø21,6)
//   interno: cone Ø16 (face) → Ø12,7 em Z −2,2, Ø12,7 até Z −18,2, chanfro 0,3 x 30° atrás (Ø13,046)
//   o DXF tem uma linha a 45° do fim do chanfro 0,3 (Z −3,5, Ø25,4) até Ø22,2 (Z −5,1): é o caminho da T7D7 no canal (como no 46569);
//   o bedame só tira a parede da frente, o fundo Ø21,8 e o degrau de 0,2 do Ø22,2.
// Roda dentro do Simulador CNC.html (usa tipPath, roughPasses, fagorToMcs, rev3DParams...): prog47128() e des47128().
(function(){
  window.ITEM47128 = {
    // contorno fechado [a, raio], a = 0 na face da frente (cone interno / colar Ø26)
    poly: [[0, 8], [0, 12], [1, 13], [3.2, 13], [3.5, 12.7], [3.5, 10.9], [5.2, 10.9], [5.2, 11.1], [18.2, 11.1], [18.5, 10.8],
           [18.5, 6.35 + 0.3 * Math.tan(Math.PI / 6)], [18.2, 6.35], [2.2, 6.35]],
    D_INT: 12.7, D_CONE: 16, D_FACE: 24, D_EXT: 26, D_CORPO: 22.2, D_CAN: 21.8, H: 18.5, Z_CONE: 2.2, ZC1: 3.5, ZC2: 5.2,
    CH1: 1, CH: 0.3, tI: 10.7, tO: 28, r: 0.4, X_RECUO: 12
  };
})();
window.prog47128 = function(){
  const I = ITEM47128, f3 = v => fx(v, 3), now = new Date(), pad = n => String(n).padStart(2, "0");
  const date = `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()} @ ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  const sec = name => [";( *********************** )", ";( " + name.padEnd(24, " ").slice(0, 24) + ")", ";( *********************** )"];
  const { D_INT, D_CONE, D_FACE, D_EXT, D_CORPO, D_CAN, H, Z_CONE, ZC1, ZC2, CH1, CH, tI, tO, r, X_RECUO } = I;
  const BED = 1, ZE = -(H + BED), t30 = Math.tan(Math.PI / 6);   // bedame 1 mm (referência = lado da frente da lâmina)
  const S = rpmLookup(Math.max(D_EXT, tO), RPM_TABLE), XF = D_EXT + 2 * 6, XA = tO;   // canal e corte: G0 até 6 mm (no raio) acima do Ø26 (recuo seguro em G0); canal desce em G1 F0,2 até o Ø da bucha
  const L = [`%VEDADOR ${f3(D_INT)}/${f3(D_EXT)}/${f3(H)},MX,`, ";VEDADOR (12.7 X 26 X 18.5) - FRENTE = FACE DO CONE D16 / COLAR D26 - CANAL D21.8",
    `;MATERIAL: USER DEFINED PTFE+BR ${f3(tI)}/${f3(tO)} - TUBE ${f3(tI)}/${f3(tO)}`, `;DATE OF FILE: ${date}`, ";INTERVALO    MM", "G90 ", "G95 ", "G54", `G97S${gen15(S)}M3`, "N10", "", ""];
  // ---- faceamento com a T7D7 (o usuário não passou ferramenta de face): da bucha Ø28 até abaixo do furo Ø10,7 ----
  L.push(...sec("FACING DOWNWARD"), "G0 Z70", "T7D7", `G0 X${f3(tO + 4)} Z0.690`, `G1 X${f3(tO + 4)} Z0.000 F1.000`, ";( FINISH )", `G1 X${f3(tI - 1)} Z0.000 F0.150`, `G0 X${f3(tI - 1)} Z0.690`, `G0 X${f3(tO + 1)} Z3.000`, "");
  // ---- externo (T7D7, raio 0,4 compensado nas coordenadas, sem G41/G42): desbaste da bucha Ø28 e acabamento:
  //      chanfro 1 x 45°, Ø26, chanfro 0,3, desce a 45° até o Ø22,2 (pré-canal, como no DXF), Ø22,2, chanfro 0,3 de trás ----
  const z45 = -(ZC1 + (D_EXT / 2 - CH - D_CORPO / 2));   // fim da descida a 45°: Z −5,1 no Ø22,2
  const outer = [[0, D_FACE / 2], [-CH1, D_EXT / 2], [-(ZC1 - CH), D_EXT / 2], [-ZC1, D_EXT / 2 - CH], [z45, D_CORPO / 2], [-(H - CH), D_CORPO / 2], [-H, D_CORPO / 2 - CH], [-(H + 0.35), D_CORPO / 2 - CH - 0.35]];   // termina em Z −19,53 (antes da face da próxima peça, Z −19,75)
  const outerR = [[0, D_FACE / 2], [-CH1, D_EXT / 2], [-(ZC1 - CH), D_EXT / 2], [-ZC1, D_EXT / 2 - CH], [z45, D_CORPO / 2], [ZE + r, D_CORPO / 2]];
  L.push(...sec("OUTSIDE"), "G0 Z70", "T7D7", ";", ";");
  L.push(...roughPasses(tipPath(extendStart(outerR, 1.0), r, "right", [-r, -r]), tO, "od", "0.160", 1.5, 0.5, r));
  const pout = tipPath(extendStart(outer, 1.0), r, "right", [-r, -r]), lo = pout[pout.length - 1].p;
  L.push(";( FINISH )", `G0 X${f3(2 * pout[0].p[1])} Z3.000`, `G1 X${f3(2 * pout[0].p[1])} Z${f3(pout[0].p[0])} F1.000`, ...tipLines(pout, r, "0.130"),
         `G0 X${f3(tO + 1)} Z${f3(lo[0])}`, `G0 X${f3(tO + 1)} Z5.000`, "");
  // ---- interno (T4D45), bucha Ø10,7: desbaste até Ø12,1 (a D45 trabalha a partir de Ø12) e no cone; acabamento: cone Ø16 → Ø12,7,
  //      Ø12,7, chanfro 0,3 x 30° atrás até além da face de trás; recuo do usuário: X12, G1 até Z0, G0 Z3 ----
  const zIn = -(H + 0.6), inner = [[0, D_CONE / 2], [-Z_CONE, D_INT / 2], [-(H - CH), D_INT / 2], [zIn, D_INT / 2 + (0.6 + CH) * t30]];
  const pin = tipPath(extendStart(inner, 1.0), r, "left", [-r, r]);
  L.push(...sec("INSIDE"), "G0 Z70", "T4D45", ";", ";");
  // desbaste: 1 passada de contorno 0,2 (no raio) acima do acabamento (Ø12,3 / cone), da bucha Ø10,7; recuo X12 como no acabamento
  const rin = roughPasses(tipPath(extendStart(inner.slice(0, 3).concat([[-(H + 0.8), D_INT / 2]]), 1.0), r, "left", [-r, r]), tI, "id", "0.140", 1.0, 0.2, r);
  const recuo = [`G1 X${f3(X_RECUO)}`, "G1 Z0.000", "G0 Z3.000"];
  L.push(...rin.slice(0, -2), ...recuo);
  L.push(";( FINISH )", `G0 X${f3(2 * pin[0].p[1])} Z3.000`, `G1 X${f3(2 * pin[0].p[1])} Z${f3(pin[0].p[0])} F1.000`, ...tipLines(pin, r, "0.120"), ...recuo, "");
  // ---- canal externo T2D74 (bedame 1 mm, R0, referência = lado da frente da lâmina): parede da frente em Z −3,5 e parede de trás
  //      em Z −4,2 (lâmina até −5,2), fundo Ø21,8; o chanfro 0,3 e a descida a 45° já são da T7D7 ----
  L.push(...sec("GROOVING"), "G0 Z70", "T2D74", ";", ";", `G0 X${f3(XF)} Z3.000`,
    "; (CANAL - PAREDE DA FRENTE)", `G0 X${f3(XF)} Z${f3(-ZC1)}`, `G1 X${f3(XA)} Z${f3(-ZC1)} F0.200`,
    `G1 X${f3(D_CAN)} Z${f3(-ZC1)} F0.050`, `G0 X${f3(XF)} Z${f3(-ZC1)}`,
    "; (CANAL - PAREDE DE TRAS)", `G0 X${f3(XF)} Z${f3(-(ZC2 - BED))}`, `G1 X${f3(XA)} Z${f3(-(ZC2 - BED))} F0.200`,
    `G1 X${f3(D_CAN)} Z${f3(-(ZC2 - BED))} F0.050`, `G0 X${f3(XF)} Z${f3(-(ZC2 - BED))}`, `G0 X${f3(XF)} Z5.000`, "");
  // ---- corte T8D8 em Z −18,5 (referência = lado da frente da lâmina), F0,100 como no PTFE ----
  L.push(...sec("CUTTING"), "G0 Z70", "T8D8", ";", ";", `G0 X${f3(XF)} Z3.000`, `G0 X${f3(XF)} Z${f3(-H)}`,
    `G1 X${f3(tI - 1)} Z${f3(-H)} F0.100`, `G0 X${f3(XF)} Z${f3(-H)}`, `G0 X${f3(XF)} Z15.000`, "", "");
  const g92 = 15 + H + 1.25;   // PTFE: G92 = 15 + H + 1,25 (bedame 1 + 0,25 de face), como nos PSR 102 em PTFE
  L.push(`G92 Z${f3(g92)}`, "N20 G00 Z100", "(RPT N10,N20)N0", "G54", "G00 X250 Z250", "M05", "M30");
  const dd = A => A.filter((l, i) => !(l.startsWith("G1 ") && i > 0 && A[i - 1].slice(3).startsWith(l.slice(3)))); L.splice(0, L.length, ...dd(L));
  const pit = L.join("\n"), mcs = fagorToMcs(pit);
  return { pit, mcs: typeof mcs === "string" ? mcs : JSON.stringify(mcs) };
};
// desenho: secção do DXF/STL pelo "Desenho do 3D", invertido (face do cone / colar Ø26 = Z0 do programa à direita), material PTFE + BRONZE.
// O desenho automático já segue o padrão aprovado: Ø só no corte A-A (Ø12,7 / Ø22,2 atrás; Ø16 / Ø21,8 / Ø26 na frente),
// secção ampliada com 13,3 / 15 / 18,5 em cima, 16,3 embaixo, 4,75 atrás e secção 6,65.
window.des47128 = function(){
  const I = ITEM47128, MAT = "PTFE + BRONZE";
  const set = (k, v) => { const e = document.querySelector(`#dwgFields input[data-d="${k}"]`); if (e) e.value = v; };
  set("prog", "47128"); set("mat", MAT); set("cod", "47110"); set("obs", "BUCHA 10.7 X 28");
  const p0 = rev3DParams("VEDADOR (12.7 X 26 X 18.5) 47128.stl", I.poly, I.H); p0.desc = "VEDADOR"; p0.mat = MAT;
  const q = rev3DFlip(p0); q.desc = "VEDADOR"; q.mat = MAT; q.dint = I.D_INT; q.dext = I.D_EXT; q.customTools = ["T7D7", "T4D45", "T2D74", "T8D8"];
  Object.defineProperty(q, "customNotes", { value: "VEDADOR Ø12,7 x Ø26 x 18,5 · desenho gerado do 3D (VEDADOR (12.7 X 26 X 18.5) 47128) · chanfro 1 x 45° no Ø26 da face · demais chanfros 0,3 · cotas em mm", writable: true });
  return q;
};
