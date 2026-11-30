// VEDADOR (8.1 X 17 X 16.6) 46569 — POM (poliacetal), bucha Ø5 x Ø25 (usuário 30/11/2026), 1 operação, cód. interno 46480.
// Ferramentas do usuário: T7D7 externo, T2D10 interno, T8D8 (bedame 1 mm) canal e corte.
// Secção tirada do STL do Inventor (W:\...\DESENHOS\VEDADOR\VEDADOR (8.1 X 17 X 16.6) 46569\), Z0 = face do REBAIXO Ø12,7
// (o rebaixo interno Ø12,7 x 3,7 só sai por este lado — do outro a T2D10 teria de alargar atrás do Ø8,1):
//   externo: chanfro 0,2, Ø17 até o canal, canal de 1,9 (Z −7,4 a −9,3, fundo Ø14,1, cantos de cima com chanfro 0,2), Ø17, chanfro 0,2
//   interno: rebaixo Ø12,7 até Z −3,7 (sem chanfro), Ø8,1 até o fim (sem chanfro)
// Roda dentro do Simulador CNC.html (usa tipPath, roughPasses, fagorToMcs, rev3DParams...): prog46569() e des46569().
(function(){
  window.ITEM46569 = {
    // contorno fechado [a, raio], a = 0 na face do rebaixo Ø12,7 (frente da usinagem)
    poly: [[0, 6.35], [0, 8.3], [0.2, 8.5], [7.2, 8.5], [7.4, 8.3], [7.4, 7.05], [9.3, 7.05], [9.3, 8.3], [9.5, 8.5], [16.4, 8.5],
           [16.6, 8.3], [16.6, 4.05], [3.7, 4.05], [3.7, 6.35]],
    D_INT: 8.1, D_REB: 12.7, D_CAN: 14.1, D_EXT: 17, H: 16.6, Z_REB: 3.7, ZC1: 7.4, ZC2: 9.3, CH: 0.2, tI: 5, tO: 25, r: 0.4
  };
})();
window.prog46569 = function(){
  const I = ITEM46569, f3 = v => fx(v, 3), now = new Date(), pad = n => String(n).padStart(2, "0");
  const date = `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()} @ ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  const sec = name => [";( *********************** )", ";( " + name.padEnd(24, " ").slice(0, 24) + ")", ";( *********************** )"];
  const { D_INT, D_REB, D_CAN, D_EXT, H, Z_REB, ZC1, ZC2, CH, tI, tO, r } = I, BED = 1, SOB = 1, ZE = -(H + BED);   // bedame 1 mm (referência = lado da frente da lâmina)
  const S = rpmLookup(Math.max(D_EXT, tO), RPM_TABLE), XF = Math.max(tO, D_EXT) + FACA_MIN, XA = D_EXT + 2;   // bedame aproxima/recua 10 acima do maior Ø (bucha)
  const L = [`%VEDADOR ${f3(D_INT)}/${f3(D_EXT)}/${f3(H)},MX,`, ";VEDADOR (8.1 X 17 X 16.6) - FRENTE = FACE DO REBAIXO D12.7 / CANAL D14.1 - SECCAO DO STL",
    `;MATERIAL: USER DEFINED POM ${f3(tI)}/${f3(tO)} - TUBE ${f3(tI)}/${f3(tO)}`, `;DATE OF FILE: ${date}`, ";INTERVALO    MM", "G90 ", "G95 ", "G54", `G97S${gen15(S)}M3`, "N10", "", ""];
  // ---- faceamento (T3D3): da bucha Ø25 até abaixo do furo Ø5 ----
  L.push(...sec("FACING DOWNWARD"), "G0 Z100", "T3D3", `G0 X${f3(tO + 4)} Z0.690`, `G1 X${f3(tO + 4)} Z0.000`, ";( FINISH )", `G1 X${f3(tI - 4)} Z0.000 F0.150`, `G0 X${f3(tI - 4)} Z0.690`, "");
  // ---- externo (T7D7, raio 0,4 compensado nas coordenadas, sem G41/G42): desbaste Ø25 → Ø21 e contorno a +1 no Ø (Ø18) até
  //      Z −17,6 (face de trás + bedame); acabamento: chanfro 0,2, Ø17, chanfro de trás.
  //      v2 (usuário 30/11/2026): a T7D7 faz o PRÉ-DESBASTE DO CANAL em V — os dois chanfros 0,2 do canal seguem a 45° até se
  //      encontrarem (Z −8,35, Ø14,7, 0,3 acima do fundo); o bedame só tira as paredes retas e o fundo ----
  const zv = (ZC1 + ZC2) / 2, rv = D_EXT / 2 - (zv - (ZC1 - CH)), V = [[-(ZC1 - CH), D_EXT / 2], [-zv, rv], [-(ZC2 + CH), D_EXT / 2]];
  const outerR = [[0, D_EXT / 2 - CH], [-CH, D_EXT / 2], ...V, [ZE + r, D_EXT / 2]];
  const outer = [[0, D_EXT / 2 - CH], [-CH, D_EXT / 2], ...V, [-(H - CH), D_EXT / 2], [-H, D_EXT / 2 - CH]];
  L.push(...sec("OUTSIDE"), "G0 Z70", "T7D7", ";", ";");
  L.push(...roughPasses(tipPath(extendStart(outerR, 1.0), r, "right", [-r, -r]), tO, "od", "0.160", 2, SOB / 2, r));
  const pout = tipPath(extendStart(outer, 1.0), r, "right", [-r, -r]), lo = pout[pout.length - 1].p;
  L.push(";( FINISH )", `G0 X${f3(2 * pout[0].p[1])} Z3.000`, `G1 X${f3(2 * pout[0].p[1])} Z${f3(pout[0].p[0])}`, ...tipLines(pout, r, "0.130"),
         `G1 X${f3(2 * lo[1] + 1.5)}`, `G0 X${f3(D_EXT + 2)} Z${f3(lo[0] + 0.2)}`, `G0 X${f3(tO + 1)} Z5.000`, "");
  // ---- interno (T2D10), bucha Ø5: passe reto Ø7,1 até Z −17,6; rebaixo Ø9,4 e Ø11,7 até Z −3,4 (1 mm no Ø e 0,3 na parede
  //      para o acabamento); acabamento: rebaixo Ø12,7, parede em Z −3,7, Ø8,1 até além da face de trás ----
  const ZR = -(Z_REB - 0.3), x1 = D_INT - SOB, xr = [xround((x1 + D_REB - SOB) / 2, 1), D_REB - SOB];
  L.push(...sec("INSIDE"), "G0 Z70", "T2D10", ";", ";", `G0 X${f3(x1)} Z3.000`, `G1 X${f3(x1)} Z${f3(ZE)} F0.140`, `G1 X${f3(x1 - 1)}`, `G0 X${f3(x1 - 1)} Z3.000`);
  for (const x of xr) L.push(`G0 X${f3(x)} Z3.000`, `G1 X${f3(x)} Z${f3(ZR)} F0.140`, `G1 X${f3(x - 1)}`, `G0 X${f3(x - 1)} Z3.000`);
  const inner = [[0, D_REB / 2], [-Z_REB, D_REB / 2], [-Z_REB, D_INT / 2], [-(H + 0.6), D_INT / 2]];
  const pin = tipPath(extendStart(inner, 1.0), r, "left", [-r, r]), li = pin[pin.length - 1].p;
  L.push(";( FINISH )", `G0 X${f3(2 * pin[0].p[1])} Z3.000`, `G1 X${f3(2 * pin[0].p[1])} Z${f3(pin[0].p[0])}`, ...tipLines(pin, r, "0.120"),
         `G1 X${f3(2 * li[1] - 1)}`, `G0 X${f3(2 * li[1] - 1)} Z5.000`, "");
  // ---- bedame T8D8 (1 mm, R0, referência = lado da frente da lâmina): canal de 1,9 em 2 mergulhos retos até o Ø14,1 (os
  //      chanfros e o V já são da T7D7) → corte em Z −16,6 ----
  L.push(...sec("GROOVING / CUTTING"), "G0 Z70", "T8D8", ";", ";", `G0 X${f3(XF)} Z3.000`,
    "; (CANAL - PAREDE DA FRENTE)", `G0 X${f3(XF)} Z${f3(-ZC1)}`, `G0 X${f3(XA)} Z${f3(-ZC1)}`,
    `G1 X${f3(D_CAN)} Z${f3(-ZC1)} F0.100`, `G0 X${f3(XA)} Z${f3(-ZC1)}`,
    "; (CANAL - PAREDE DE TRAS)", `G0 X${f3(XA)} Z${f3(-(ZC2 - BED))}`,
    `G1 X${f3(D_CAN)} Z${f3(-(ZC2 - BED))} F0.100`, `G0 X${f3(XA)} Z${f3(-(ZC2 - BED))}`,
    "; (CORTE)", `G0 X${f3(XA)} Z${f3(-H)}`, `G1 X${f3(D_INT - 0.1)} Z${f3(-H)} F0.100`, `G0 X${f3(XF)} Z${f3(-H)}`, `G0 X${f3(XF)} Z15.000`, "", "");
  const g92 = 15 + Math.max(progMaxZ(L), H + BED + 0.4) + 0.15;   // avanço = altura + bedame + 0,55 de face (como o 46499)
  L.push(`G92 Z${f3(g92)}`, "N20 G00 Z100", "(RPT N10,N20)N0", "G54", "G00 X250 Z250", "M05", "M30");
  const dd = A => A.filter((l, i) => !(l.startsWith("G1 ") && i > 0 && A[i - 1].slice(3).startsWith(l.slice(3)))); L.splice(0, L.length, ...dd(L));
  const pit = L.join("\n"), mcs = fagorToMcs(pit);
  return { pit, mcs: typeof mcs === "string" ? mcs : JSON.stringify(mcs) };
};
// desenho: secção do STL pelo "Desenho do 3D", invertido (face do rebaixo = Z0 do programa à direita), material POLIACETAL
window.des46569 = function(){
  const I = ITEM46569;
  const set = (k, v) => { const e = document.querySelector(`#dwgFields input[data-d="${k}"]`); if (e) e.value = v; }; set("prog", "46569"); set("mat", "POLIACETAL"); set("cod", "46480");
  const p0 = rev3DParams("VEDADOR (8.1 X 17 X 16.6) 46569.stl", I.poly, I.H); p0.desc = "VEDADOR"; p0.mat = "POLIACETAL";
  const q = rev3DFlip(p0); q.desc = "VEDADOR"; q.mat = "POLIACETAL"; q.dint = I.D_INT; q.dext = I.D_EXT;
  // padrão aprovado (46310 / 46707 / 46399 / 46498 / 46499): Ø só no CORTE A-A (trás à esquerda, frente à direita); secção
  // ampliada só com o contorno, alturas em cota corrida, largura total e as secções — sem chanfros, raios nem ângulos
  const poly = q.customProfile.map(([z, r]) => [-z, r]), L = q.h, rmax = Math.max(...poly.map(v => v[1])), rmin = Math.min(...poly.map(v => v[1]));
  q.corteD = [...new Set(poly.map(v => v[1]))];
  Object.defineProperty(q, "customNotes", { value: "VEDADOR Ø8,1 x Ø17 x 16,6 · desenho gerado do 3D (VEDADOR (8.1 X 17 X 16.6) 46569.stl) · chanfros 0,2 · cotas em mm", writable: true });
  const orig = q.customViews;
  q.customViews = (pp, PT) => { let g = orig(pp, PT);
    g = g.replace(/<line[^>]*class="e"\/><line[^>]*class="e"\/><line[^>]*class="d"[^>]*\/><text[^>]*rotate\(-90[^>]*>Ø[^<]*<\/text>/g, "");
    const sc = 300 / (2 * rmax), cy = 238, ox2 = 540, sc2 = Math.min(sc, 180 / L), X2 = a => ox2 + (a - L / 2) * sc2, Y2 = r => cy - r * sc, f = v => fv3(v);
    const arr = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="d" marker-start="url(#a)" marker-end="url(#a)"/>`;
    const ext = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="e"/>`;
    const dimV = (x, y1, y2, txt) => { const tx = x - 5, ty = (y1 + y2) / 2; return arr(x, y1, x, y2) + `<text x="${tx}" y="${ty}" class="t" text-anchor="middle" transform="rotate(-90 ${tx} ${ty})">${txt}</text>`; };
    // esquerda = trás (Ø8,1, Ø17); direita = frente / Z0 (Ø12,7 do rebaixo, Ø14,1 fundo do canal); a = posição da linha de chamada
    for (const [sd, list] of [[-1, [[4.05, 1], [8.5, 1]]], [1, [[6.35, L - 1], [7.05, L - 8.35]]]]) list.forEach(([r, a], k) => { const xe = X2(a), xx = sd < 0 ? X2(0) - 20 * (k + 1) : X2(L) + 24 * (k + 1);
      g += ext(xe + sd * 3, Y2(r), xx + sd * 5, Y2(r)) + ext(xe + sd * 3, Y2(-r), xx + sd * 5, Y2(-r)) + dimV(xx, Y2(r), Y2(-r), "Ø " + f(2 * r)); });
    const T = "SECÇÃO (ampliada)</text>", iT = g.indexOf(T), head = g.slice(0, iT), tail = g.slice(iT + T.length);
    const prof = head.match(/<path d="[^"]*" class="p"\/>/)[0];
    const Hh = rmax - rmin, bx0 = 170, bx1 = 600, by0 = 530, by1 = 715, s = Math.min((bx1 - bx0) / L, (by1 - by0) / Hh, 60);
    const ox = (bx0 + bx1) / 2 - L * s / 2, oy = (by0 + by1) / 2 + Hh * s / 2, X = a => ox + a * s, Y = r => oy - (r - rmin) * s, yT = Y(rmax), yB = Y(rmin);
    const dimH = (x1, x2, y, txt, ty) => arr(x1, y, x2, y) + `<text x="${(x1 + x2) / 2}" y="${ty ?? y - 5}" class="t" text-anchor="middle">${txt}</text>`;
    const dimV2 = (x, y1, y2, txt, dx = 16) => { const tx = x + dx, ty = (y1 + y2) / 2; return arr(x, y1, x, y2) + `<text x="${tx}" y="${ty}" class="t" text-anchor="middle" transform="rotate(-90 ${tx} ${ty})">${txt}</text>`; };
    const rTop = z => Math.max(...poly.filter(v => Math.abs(v[0] - z) < 0.051).map(v => v[1]));
    const rBot = z => Math.min(...poly.filter(v => Math.abs(v[0] - z) < 0.051).map(v => v[1]));
    let h = prof;
    h += ext(X(0), Y(rTop(0)) - 4, X(0), yT - 52) + ext(X(L), Y(rTop(L)) - 4, X(L), yT - 52) + dimH(X(0), X(L), yT - 46, f(L));
    // externo (cota corrida em cima): trás até o canal, largura do canal, canal até a face da frente
    const zt = [0, L - I.ZC2, L - I.ZC1, L], yd = yT - 20;
    zt.forEach(z => h += ext(X(z), Y(rTop(z)) - 4, X(z), yd - 6));
    for (let i = 1; i < zt.length; i++) h += dimH(X(zt[i - 1]), X(zt[i]), yd, f(zt[i] - zt[i - 1]));
    // interno (cota corrida embaixo): Ø8,1 e profundidade do rebaixo Ø12,7 (da face da frente)
    const zb = [0, L - I.Z_REB, L], yb = yB + 24;
    zb.forEach(z => h += ext(X(z), Y(rBot(z)) + 4, X(z), yb + 6));
    for (let i = 1; i < zb.length; i++) h += dimH(X(zb[i - 1]), X(zb[i]), yb, f(zb[i] - zb[i - 1]), yb + 14);
    // secções: face da frente (rebaixo Ø12,7 → Ø17) e total à direita; fundo do canal (Ø8,1 → Ø14,1) embaixo do canal
    const xl = X(L) + 30, xs = X(L) + 70, xg = X(L - (I.ZC1 + I.ZC2) / 2);
    h += ext(X(L) + 4, Y(6.35), xl + 6, Y(6.35)) + ext(X(L - 0.2) + 4, yT, xs + 6, yT) + dimV2(xl, yT, Y(6.35), f(8.5 - 6.35));
    h += ext(X(L - I.Z_REB) + 4, yB, xs + 6, yB) + dimV2(xs, yT, yB, f(rmax - rmin));
    h += dimV2(xg, Y(7.05), yB, f(7.05 - 4.05), -6);
    h += `<text x="${X(L / 2)}" y="${yB + 62}" class="vt" text-anchor="middle">SECÇÃO (ampliada)</text>`;
    return h + tail; };
  return q;
};
