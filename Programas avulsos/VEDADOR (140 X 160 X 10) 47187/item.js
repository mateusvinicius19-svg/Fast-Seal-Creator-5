// VEDADOR (140 X 160 X 10) — programa 47187, cód. interno 47160 (usuário 22/12/2026). Vedação de haste em 4 peças:
//  1 ANEL CENTRAL   PTFE+BR  (programa 047187)  — corpo Ø142,2 x Ø148,2 x 7, nariz interno Ø138,6 x 4 (encosta na haste),
//                                                 canal do O-ring por fora em arco (R6,357, 0,7 de fundo no raio)
//  2 ARRUELA (2x)   POM      (programa 047187A) — em L: Ø140 x Ø160 x 2,7, degrau externo Ø142,2 x 1,5 = PSG 104 sem corte
//  3 O-RING Ø7      (não usinado)
// Medidas da secção do STL do Inventor (Desktop\DESENHOS\VEDADOR\VEDADOR (140 X 160 X 10)\), alojamento Ø140 x Ø160 x 10.
// Anel central: Z0 = uma das faces (é simétrico); ferramentas padrão do Teflon do Simulador (T7D7 face + externo, T4D4
// interno, T8D8 corte) e a T4D74 (bedame interno) no rebaixo interno de trás, como no PSH 120.
// Roda dentro do Simulador CNC.html: prog140160("47187"), des140160("47187"), desConj140160("47187").
window.ITEM140160 = (() => {
  const H = 7, rB = 74.1, rF = 73.4, zA = -0.6, zB = -6.4, w = (zA - zB) / 2, dep = rB - rF, R = (w * w + dep * dep) / (2 * dep);
  return { H, rB, rF, zA, zB, R, C: [(zA + zB) / 2, rF + R],
    ch: 0.2,                                              // usuário 22/12/2026: chanfro 0,2 x 45° nos 2 cantos do externo
    rI: 69.3, rS: 71.1, zN1: -1.5, zN2: -5.5,            // nariz Ø138,6 de Z −1,5 a −5,5; rebaixos Ø142,2 dos dois lados
    tI: 135.1, tO: 151.7, r: 0.4, NOM: [140, 160, 10],    // bucha do Teflon (Ø int − 3,5 / Ø ext + 3,5, como o PSH 106 em PTFE+BR)
    pom: { di: 140, de: 160, h: 2.7, dReb: 142.2, hReb: 1.5 },
    oring: { cs: 7, di: 146.8 } };
})();
// contorno fechado da secção do anel central em [z, raio], z de 0 (face) a −7
window.secao140160 = function(nArc){
  const I = ITEM140160, n = nArc || 24, arc = [];
  const a0 = Math.atan2(I.rB - I.C[1], I.zA - I.C[0]), a1 = Math.atan2(I.rB - I.C[1], I.zB - I.C[0]);
  for (let k = 1; k < n; k++){ const a = a0 + (a1 - a0) * k / n; arc.push([I.C[0] + I.R * Math.cos(a), I.C[1] + I.R * Math.sin(a)]); }
  return [[0, I.rS], [0, I.rB - I.ch], [-I.ch, I.rB], [I.zA, I.rB], ...arc, [I.zB, I.rB], [-I.H + I.ch, I.rB], [-I.H, I.rB - I.ch], [-I.H, I.rS], [I.zN2, I.rS], [I.zN2, I.rI], [I.zN1, I.rI], [I.zN1, I.rS]];
};
window.prog140160 = function(numero){
  const I = ITEM140160, f3 = v => fx(v, 3), r = I.r, H = I.H, { tI, tO } = I, now = new Date(), pad = n => String(n).padStart(2, "0");
  const date = `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()} @ ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  const sec = name => [";( *********************** )", ";( " + name.padEnd(24, " ").slice(0, 24) + ")", ";( *********************** )"];
  const p = { mat: "PTFE+BR", matA: "PTFEBR", dint: 2 * I.rI, dext: 2 * I.rB, h: H };
  const TL = fscTools(p, "T2D2", "T4D4"), S = rpmLookup(Math.max(p.dext, tO), RPM_TABLE);
  const L = [`%VEDADOR ${f3(2 * I.rI)}/${f3(2 * I.rB)}/${f3(H)},MX,`,
    ";VEDADOR (140 X 160 X 10)" + (numero ? " " + numero : "") + " - ANEL CENTRAL PTFE+BR (COD. 47160)",
    `;${TL.ext} (FACE E EXTERNO - CANAL DO ORING EM ARCO R${f3(I.R)})  ${TL.int} (INTERNO)  T4D74 (BEDAME INTERNO - REBAIXO DE TRAS)  ${TL.cut} (CORTE)`,
    `;MATERIAL: USER DEFINED PTFE+BR ${f3(tI)}/${f3(tO)} - TUBE ${f3(tI)}/${f3(tO)}`, `;DATE OF FILE: ${date}`, ";INTERVALO    MM", "G90 ", "G95 ", "G54", `G97S${gen15(S)}M3`, "N10", "", ""];
  // ---- face + externo (T7D7): Ø148,2, canal do O-ring em arco côncavo R6,357 (Z −0,6 a −6,4, fundo Ø146,8), Ø148,2 até 1 além da face de trás.
  //      Centro da ponta: reta a r do Ø, rola nos 2 cantos (R0,4) e arco R − r no mesmo centro; ponto programado = centro − (r, r) ----
  const C = I.C, nrm = q => { const dz = C[0] - q[0], dr = C[1] - q[1], d = Math.hypot(dz, dr); return [dz / d, dr / d]; };
  const V1 = [I.zA, I.rB], V2 = [I.zB, I.rB], n1 = nrm(V1), n2 = nrm(V2), sh = q => [q[0] - r, q[1] - r];
  // chanfros 0,2 x 45° nos 2 cantos (usuário 22/12/2026): retas pelo tipPath do Simulador (frente: chanfro prolongado 1 mm à frente da
  // face; trás: chanfro 0,3 além da face e reto até Z −8) e o canal em arco entre elas
  const ch = I.ch, frente = tipPath(extendStart([[0, I.rB - ch], [-ch, I.rB], V1], 1.0), r, "right", [-r, -r]);
  const zT = -H - 0.3, tras = tipPath([V2, [-H + ch, I.rB], [zT, I.rB - ch - 0.3], [-H - 1 + r, I.rB - ch - 0.3]], r, "right", [-r, -r]);
  const pout = [...frente,
    { t: "A", p: sh([V1[0] + r * n1[0], V1[1] + r * n1[1]]), ccw: true, R: r },
    { t: "A", p: sh([V2[0] + r * n2[0], V2[1] + r * n2[1]]), ccw: false, R: I.R - r },
    { t: "A", p: sh([I.zB, I.rB + r]), ccw: true, R: r },
    ...tras.slice(1)];
  // desbaste só se tirar material de verdade: com o chanfro, o roughPasses criava um passe no Ø da bucha (151,7) que só pegava 0,07 no
  // início do chanfro — passe no ar; sem ele o acabamento vem logo depois da face, como antes do chanfro
  const rOut0 = roughPasses(pout, tO, "od", "0.160", 3, 3, r), rOut = rOut0.filter(l => /^G[01] X/.test(l)).every(l => +l.match(/X([\d.]+)/)[1] >= tO - 0.2) ? [] : rOut0, xS = tO + 1;
  // usuário 22/12/2026: "no Teflon faceia com a T7 e já faz o externo" — sem a T3D3: a T7D7 faceia do Ø tO + 4 ao tI − 4 e segue no externo
  L.push(...sec("FACING + OUTSIDE"), "G0 Z70", TL.ext, ";", ";", `G0 X${f3(tO + 4)} Z0.690`, `G1 X${f3(tO + 4)} Z0.000`, ";( FACING )",
         `G1 X${f3(tI - 4)} Z0.000 F0.150`, `G0 X${f3(tI - 4)} Z0.690`, ...rOut,
         ";( FINISH )", `G0 X${f3(2 * pout[0].p[1])} Z3.000`, `G1 X${f3(2 * pout[0].p[1])} Z${f3(pout[0].p[0])}` + (rOut.length ? "" : " F0.160"), ...tipLines(pout, r, "0.130"),
         `G0 X${f3(xS)} Z${f3(pout[pout.length - 1].p[0] + 0.2)}`, `G0 X${f3(xS)} Z5.000`, "");
  // ---- interno (T4D4): rebaixo da frente Ø142,2 até Z −1,5, degrau, nariz Ø138,6 até 2 além da face de trás ----
  const pin = tipPath(extendStart([[0, I.rS], [I.zN1, I.rS], [I.zN1, I.rI], [-H - 2 + r, I.rI]], 1.0), r, "left", [-r, r]);
  const rIn = roughPasses(pin, tI, "id", "0.140", 3, 3, r);
  const xIn = 2 * I.rI - 2;
  L.push(...sec("INSIDE"), "G0 Z70", TL.int, ";", ";", ...rIn,
         ";( FINISH )", `G0 X${f3(2 * pin[0].p[1])} Z3.000`, `G1 X${f3(2 * pin[0].p[1])} Z${f3(pin[0].p[0])}` + (rIn.length ? "" : " F0.140"), ...tipLines(pin, r, "0.120"),
         `G0 X${f3(xIn)} Z${f3(pin[pin.length - 1].p[0] + 0.2)}`, `G0 X${f3(xIn)} Z5.000`, "");
  // ---- rebaixo interno de trás com o bedame interno T4D74 (zero na ponta e canto direito; a interna não corta a face virada
  //      para trás), como no PSH 120: passa pelo furo, encosta na face de trás do nariz (Z −5,5), desce até o Ø142,2 e vai até a altura ----
  L.push(...sec("INSIDE 2"), "G0 Z70", "T4D74", ";", ";", `G0 X${f3(xIn)} Z3`, `G0 Z${f3(I.zN2)}`, `G1 X${f3(2 * I.rS)} F0.100`, `G1 Z${f3(-H)}`, `G0 X${f3(xIn)}`, "G0 Z3", "");
  // ---- corte (T8D8) em Z −7, aproxima 10 acima da peça, corta até 0,1 abaixo do Ø do nariz ----
  const xc = Math.max(tO + 0.2, 2 * I.rB + FACA_MIN);
  L.push(...sec("CUTTING"), "G0 Z70", TL.cut, ";", ";", `G0 X${f3(xc)} Z3.000`, `G0 X${f3(xc)} Z${f3(-H)}`, `G1 X${f3(2 * I.rI - 0.1)} Z${f3(-H)} F${TL.fCut}`,
         `G0 X${f3(xc)} Z${f3(-H)}`, `G0 X${f3(xc)} Z15.000`, "", "");
  const g92 = 15 + progMaxZ(L) + 0.15;
  L.push(`G92 Z${f3(g92)}`, "N20 G00 Z100", "(RPT N10,N20)N0", "G54", "G00 X250 Z250", "M05", "M30");
  const pit = L.join("\n"), mcs = fagorToMcs(pit);
  return { pit, mcs: typeof mcs === "string" ? mcs : JSON.stringify(mcs) };
};
// desenho do anel central (padrão do 🧊 Desenho do 3D): a = 0 na face de trás (esquerda), a = H na face Z0 (direita)
window.des140160 = function(numero){
  const I = ITEM140160, poly = secao140160().map(([z, rr]) => [+(I.H + z).toFixed(6), rr]);
  const p = rev3DParams("VEDADOR (140 X 160 X 10).stl", poly, I.H, "do STL do Inventor (VEDADOR (140 X 160 X 10).stl)");
  p.desc = "VEDADOR"; p.mat = "PTFE+BR"; p.buchaProg = [I.tI, I.tO]; p.customTools = ["T7D7", "T4D4", "T4D74", "T8D8"];
  return p;
};

// ---- CONJUNTO (folha única): em cima a vista frontal e o corte A-A do anel central; embaixo a lista das peças, a secção do anel
// central com todas as cotas, a secção da arruela de POM e o conjunto montado (balões 1 anel, 2 arruelas, 3 O-ring) ----
window.desConj140160 = function(numero){
  const I = ITEM140160, P = I.pom, f = v => fv3(v), num = numero || "47187";
  const p = des140160(num), base = p.customViews;
  const views = (pp, PT) => {
    let g = `<defs><clipPath id="cjTop"><rect x="0" y="0" width="794" height="447"/></clipPath>`
      + `<pattern id="hatchA" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#fff"/><path d="M0,6 L6,0" stroke="#1f5fb2" stroke-width=".7"/></pattern>`
      + `<pattern id="hatchO" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#fff"/><path d="M0,0 L6,6" stroke="#2a8a3a" stroke-width=".7"/></pattern></defs>`;
    g += `<g clip-path="url(#cjTop)">${base(pp, PT)}</g>`;
    const path = (pts, X, Y, fill) => `<path d="${pts.map(([a, r], i) => `${i ? "L" : "M"}${X(a).toFixed(2)},${Y(r).toFixed(2)}`).join("")}Z" class="p"${fill ? ` style="fill:url(#${fill})"` : ""}/>`;
    const arr = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="d" marker-start="url(#a)" marker-end="url(#a)"/>`;
    const ext = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="e"/>`;
    const txt = (x, y, t, anc) => `<text x="${x}" y="${y}" class="t" text-anchor="${anc || "middle"}">${t}</text>`;
    const dimH = (x1, x2, y, t, ty) => arr(x1, y, x2, y) + txt((x1 + x2) / 2, ty ?? y - 5, t);
    const vtxt = (tx, ty, t) => `<text x="${tx}" y="${ty}" class="t" text-anchor="middle" transform="rotate(-90 ${tx} ${ty})">${t}</text>`;
    const dimV = (x, y1, y2, t, sd) => arr(x, y1, x, y2) + vtxt(x + (sd < 0 ? -5 : 13), (y1 + y2) / 2, t);
    const bal = (x, y, tx, ty, n) => `<line x1="${x}" y1="${y}" x2="${tx}" y2="${ty}" class="e"/><circle cx="${tx}" cy="${ty}" r="10" fill="#fff" stroke="#b2221f" stroke-width="1"/><text x="${tx}" y="${ty + 4.5}" class="t" text-anchor="middle">${n}</text>`;
    const vt = (x, y, t) => `<text x="${x}" y="${y}" class="vt" text-anchor="middle">${t}</text>`;
    // ---------- lista das peças ----------
    { const L = [`1 · ANEL CENTRAL Ø138,6 x Ø148,2 x 7 · PTFE+BR · PROG. ${num}`,
        `2 · ARRUELA Ø140 x Ø160 x 2,7 (2 por conjunto) · POM · CORTE 45° · PROG. ${num}A`,
        `3 · O-RING Ø int. 146,6 x secção 7 (do 3D) · não usinado`];
      L.forEach((t, k) => g += `<text x="40" y="${470 + 14 * k}" class="t">${esc(t)}</text>`); }
    // ---------- SECÇÃO DO ANEL CENTRAL (ampliada) ----------
    { const s = 22, r0 = I.rI, ox = 105, oy = 680, X = a => ox + a * s, Y = r => oy - (r - r0) * s, H = I.H;
      const poly = secao140160(36).map(([z, r]) => [H + z, r]);
      g += path(poly, X, Y, "hatch");
      // largura total e o início do arco (0,6 das faces), em cima
      const yT = Y(I.rB) - 34, yA = Y(I.rB) - 14;
      g += ext(X(0), Y(I.rB) - 3, X(0), yT - 5) + ext(X(H), Y(I.rB) - 3, X(H), yT - 5) + dimH(X(0), X(H), yT, f(H));
      g += ext(X(0.6), Y(I.rB) - 3, X(0.6), yA - 5) + ext(X(H - 0.6), Y(I.rB) - 3, X(H - 0.6), yA - 5);
      g += arr(X(0) - 18, yA, X(0.6), yA) + txt(X(0) - 9, yA - 4, "0,6") + arr(X(H - 0.6), yA, X(H) + 18, yA) + txt(X(H) + 9, yA - 4, "0,6");
      // embaixo: rebaixo 1,5 / nariz 4 / rebaixo 1,5
      const yB = Y(r0) + 22;
      [0, 1.5, 5.5, 7].forEach(a => g += ext(X(a), (a === 0 || a === 7 ? Y(I.rS) : Y(r0)) + 3, X(a), yB + 6));
      g += dimH(X(0), X(1.5), yB, "1,5", yB + 13) + dimH(X(1.5), X(5.5), yB, "4", yB + 13) + dimH(X(5.5), X(7), yB, "1,5", yB + 13);
      // Ø: à esquerda Ø138,6 e Ø142,2; à direita Ø146,8 (fundo do arco) e Ø148,2
      const yD = Y(r0) + 52, xl1 = X(0) - 26, xl2 = X(0) - 50, xr1 = X(H) + 26, xr2 = X(H) + 50;
      g += ext(X(1.5) - 3, Y(r0), xl1 - 6, Y(r0)) + ext(X(0) - 3, Y(I.rS), xl2 - 6, Y(I.rS));
      g += dimV(xl1, Y(r0), yD, "Ø 138,6", -1) + dimV(xl2, Y(I.rS), yD, "Ø 142,2", -1);
      g += ext(X(H / 2), Y(I.rF), xr1 + 6, Y(I.rF)) + ext(X(H) + 3, Y(I.rB), xr2 + 6, Y(I.rB));
      g += dimV(xr1, Y(I.rF), yD, "Ø 146,8", -1) + dimV(xr2, Y(I.rB), yD, "Ø 148,2", -1);
      // raio do canal do O-ring
      const aR = H / 2 - 1.6, rR = I.C[1] - Math.sqrt(I.R * I.R - (aR - H / 2) ** 2), lx = X(aR) - 30, ly = Y(I.rB) - 58;
      g += `<line x1="${X(aR)}" y1="${Y(rR)}" x2="${lx}" y2="${ly}" class="d" marker-start="url(#a)"/><line x1="${lx}" y1="${ly}" x2="${lx - 46}" y2="${ly}" class="e"/>` + txt(lx - 23, ly - 4, "R 6,357");
      g += `<line x1="${X(H - 0.1)}" y1="${Y(I.rB - 0.1)}" x2="${X(H) + 22}" y2="${Y(I.rB) - 44}" class="d" marker-start="url(#a)"/><line x1="${X(H) + 22}" y1="${Y(I.rB) - 44}" x2="${X(H) + 72}" y2="${Y(I.rB) - 44}" class="e"/>` + txt(X(H) + 47, Y(I.rB) - 48, "0,2 x 45° (2x)");
      g += vt(X(H / 2), yB + 50, "ANEL CENTRAL (1)") + vt(X(H / 2), yB + 65, "SECÇÃO (ampliada)"); }
    // ---------- SECÇÃO DA ARRUELA DE POM (ampliada) ----------
    { const s = 14, r0 = P.di / 2, ox = 380, oy = 702, X = a => ox + a * s, Y = r => oy - (r - r0) * s;
      const own = [[0, P.di / 2], [0, P.de / 2], [P.h - P.hReb, P.de / 2], [P.h - P.hReb, P.dReb / 2], [P.h, P.dReb / 2], [P.h, P.di / 2]];
      g += path(own, X, Y, "hatchA");
      const yT = Y(P.de / 2) - 16, yB = Y(r0) + 20, yB2 = Y(r0) + 40;
      g += ext(X(0), Y(P.de / 2) - 3, X(0), yT - 5) + ext(X(P.h - P.hReb), Y(P.de / 2) - 3, X(P.h - P.hReb), yT - 5);
      g += arr(X(0) - 16, yT, X(0), yT) + arr(X(P.h - P.hReb), yT, X(P.h - P.hReb) + 16, yT) + txt(X(P.h - P.hReb) + 14, yT - 4, "1,2", "start");
      g += ext(X(0), Y(r0) + 3, X(0), yB2 + 5) + ext(X(P.h - P.hReb), Y(P.dReb / 2) + 3, X(P.h - P.hReb), yB + 5) + ext(X(P.h), Y(r0) + 3, X(P.h), yB2 + 5);
      g += arr(X(P.h - P.hReb), yB, X(P.h), yB) + txt(X(P.h) + 6, yB + 4, "1,5", "start") + dimH(X(0), X(P.h), yB2, "2,7", yB2 + 13);
      const xl1 = X(0) - 26, xl2 = X(0) - 50, xr = X(P.h) + 30, yD = Y(r0) + 16;
      g += ext(X(0) - 3, Y(r0), xl1 - 6, Y(r0)) + ext(X(0) - 3, Y(P.de / 2), xl2 - 6, Y(P.de / 2)) + ext(X(P.h) + 3, Y(P.dReb / 2), xr + 6, Y(P.dReb / 2));
      g += dimV(xl1, Y(r0), yD, "Ø 140", -1) + dimV(xl2, Y(P.de / 2), yD, "Ø 160", -1) + dimV(xr, Y(P.dReb / 2), yD, "Ø 142,2", 1);
      g += vt(X(P.h / 2), yB2 + 37, "ARRUELA (2) · CORTE 45°") + vt(X(P.h / 2), yB2 + 52, "SECÇÃO (ampliada)"); }
    // ---------- CONJUNTO MONTADO (ampliado): a = 0 na face de fora da arruela da esquerda (Z −10 do 3D) ----------
    { const s = 12, r0 = 70, ox = 590, oy = 700, X = a => ox + a * s, Y = r => oy - (r - r0) * s, W = 9.4;
      const cen = secao140160(36).map(([z, r]) => [8.2 + z, r]);
      const pomL = [[0, 70], [0, 80], [1.2, 80], [1.2, 71.1], [2.7, 71.1], [2.7, 70]], pomR = pomL.map(([a, r]) => [W - a, r]);
      const cx = X(4.7), cy = Y(153.525 / 2), ro = 3.44 * s;
      g += `<circle cx="${cx}" cy="${cy}" r="${ro}" class="p" style="fill:url(#hatchO)"/>`;
      g += path(cen, X, Y, "hatch") + path(pomL, X, Y, "hatchA") + path(pomR, X, Y, "hatchA");
      g += `<line x1="${X(-1)}" y1="${Y(70)}" x2="${X(W + 1)}" y2="${Y(70)}" class="ax"/><line x1="${X(-1)}" y1="${Y(80)}" x2="${X(W + 1)}" y2="${Y(80)}" class="ax"/>`;
      g += bal(X(4.7), Y(70.3), X(4.7), Y(70) + 34, 1) + bal(X(0.6), Y(77), X(-1) - 26, Y(77), 2) + bal(X(W - 0.6), Y(77), X(W + 1) + 26, Y(77), 2) + bal(cx + ro * 0.6, cy - ro * 0.8, X(W + 1) + 26, Y(80) - 20, 3);
      g += vt(X(W / 2), Y(70) + 66, "CONJUNTO MONTADO") + vt(X(W / 2), Y(70) + 81, "(alojamento Ø140 x Ø160 x 10)"); }
    return g;
  };
  p.customViews = views;
  p.customNotes = `CONJUNTO: 1 anel central PTFE+BR + 2 arruelas POM (iguais, corte 45°) + 3 O-ring secção 7 · cód. interno 47160 · cotas em mm`;
  p.desc = "VEDADOR"; p.mat = "PTFE+BR / ARRUELAS POM"; p.dint = I.NOM[0]; p.dext = I.NOM[1]; p.h = I.NOM[2];   // carimbo / nome pela medida do alojamento
  return p;
};
