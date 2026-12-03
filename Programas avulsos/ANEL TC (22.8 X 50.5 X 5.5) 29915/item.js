// ANEL TC (22.8 X 50.5 X 5.5) 29915 — TEFLON PURO, cód. interno 28748 (usuário 03/12/2026: "faz o desenho deste item";
// T7D7 / T3D3 / T4D4 / T8D8, usinagem em 2 lados).
// Secção tirada do STL do Inventor (W:\...\DESENHOS\ANEL TC\ANEL TC (22.8 X 50.5 X 5.5)\): alma de 3,9 de Ø22,8 a Ø50,5
// (chanfros 0,5 x 45° no externo dos dois lados e no interno de um lado; do outro lado o interno tem 0,5 x 30° com o eixo) e,
// em cada face, um lóbulo de 0,8 de altura (STL: 0,7725 — usuário 03/12: "altura total da peça é 5,5" → lóbulos 0,8): base do Ø28,8 ao Ø32,4, R0,881 (centro no Ø30,6, a 0,853 da face — o mesmo R0.881
// do 029915.PIT), cortado reto na face do Ø30,162 ao Ø31,038. Largura total 5,5 (o STL tem 5,445).
// Roda dentro do Simulador CNC.html: des29915().
(function(){
  const H = 0.8, B = 3.9, L = B + 2 * H, R = 0.881, RC = 15.3, AC = Math.sqrt(R * R - 0.2191 ** 2), AT = 0.581;
  // lóbulo de uma face (a = 0 na face): da base de fora até a base de dentro, passando pelo arco R0,881
  const lobe = () => { const P = [[H, 16.2]], t0 = Math.acos((AC - AT) / R), t1 = Math.acos(AC / R), n = 10;
    for (let i = 0; i <= n; i++){ const t = t0 + (t1 - t0) * i / n; P.push([AC - R * Math.cos(t), RC + R * Math.sin(t)]); }
    for (let i = n; i >= 0; i--){ const t = t0 + (t1 - t0) * i / n; P.push([AC - R * Math.cos(t), RC - R * Math.sin(t)]); }
    P.push([H, 14.4]); return P; };
  const rd = ([a, r]) => [Math.round(a * 1e4) / 1e4, Math.round(r * 1e4) / 1e4];
  const lob0 = lobe(), lob1 = lobe().reverse().map(([a, r]) => [L - a, r]);
  window.ITEM29915 = {
    // contorno fechado [a, raio]: a = 0 na face do chanfro 30° do interno
    poly: [[H + 0.5, 25.25], [H, 24.75], ...lob0, [H, 11.4 + 0.5 * Math.tan(Math.PI / 6)], [H + 0.5, 11.4], [L - H - 0.5, 11.4], [L - H, 11.9],
      ...lob1, [L - H, 24.75], [L - H - 0.5, 25.25]].map(rd),
    D_INT: 22.8, D_EXT: 50.5, L, H, B, R, RC, AC, R_LO: 14.4, R_HI: 16.2, RF0: 15.0809, RF1: 15.5191
  };
})();
window.des29915 = function(){
  const I = ITEM29915, MAT = "TEFLON PURO";
  const set = (k, v) => { const e = document.querySelector(`#dwgFields input[data-d="${k}"]`); if (e) e.value = v; };
  set("prog", "29915"); set("mat", MAT); set("cod", "28748"); set("obs", "USINAGEM EM 2 LADOS");
  const p0 = rev3DParams("ANEL TC (22.8 X 50.5 X 5.5).stl", I.poly, I.L); p0.desc = "ANEL TC"; p0.mat = MAT;
  const q = rev3DFlip(p0); q.desc = "ANEL TC"; q.mat = MAT; q.dint = I.D_INT; q.dext = I.D_EXT; q.customTools = ["T7D7", "T3D3", "T4D4", "T8D8"];
  // padrão aprovado dos desenhos do 3D (42969 / 36435): Ø só no CORTE A-A; secção ampliada só com o contorno, larguras e secções
  const poly = q.customProfile.map(([z, r]) => [-z, r]), L = q.h, rmax = Math.max(...poly.map(v => v[1])), rmin = Math.min(...poly.map(v => v[1]));
  q.corteD = [I.D_INT / 2, I.R_LO, I.R_HI, I.D_EXT / 2];
  Object.defineProperty(q, "customNotes", { value: "ANEL TC Ø22,8 x Ø50,5 x 5,5 · gerado do 3D · lóbulos R0,881 nas duas faces · chanfros 0,5 x 45° (interno de um lado 0,5 x 30°) · cotas em mm", writable: true });
  const orig = q.customViews;
  q.customViews = (pp, PT) => { let g = orig(pp, PT);
    g = g.replace(/<line[^>]*class="e"\/><line[^>]*class="e"\/><line[^>]*class="d"[^>]*\/><text[^>]*rotate\(-90[^>]*>Ø[^<]*<\/text>/g, "");
    const sc = 300 / (2 * rmax), cy = 238, ox2 = 540, sc2 = Math.min(sc, 180 / L), X2 = a => ox2 + (a - L / 2) * sc2, Y2 = r => cy - r * sc, f = v => fv3(v);
    const arr = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="d" marker-start="url(#a)" marker-end="url(#a)"/>`;
    const ext = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="e"/>`;
    const dimV = (x, y1, y2, txt) => { const tx = x - 5, ty = (y1 + y2) / 2; return arr(x, y1, x, y2) + `<text x="${tx}" y="${ty}" class="t" text-anchor="middle" transform="rotate(-90 ${tx} ${ty})">${txt}</text>`; };
    // esquerda: Ø22,8 e Ø50,5 (na alma); direita: Ø28,8 e Ø32,4 (base do lóbulo)
    for (const [sd, list] of [[-1, [[I.D_INT / 2, L / 2], [I.D_EXT / 2, L / 2]]], [1, [[I.R_LO, L - I.H], [I.R_HI, L - I.H]]]]) list.forEach(([r, a], k) => { const xe = X2(a), xx = sd < 0 ? X2(0) - 20 * (k + 1) : X2(L) + 24 * (k + 1);
      g += ext(xe + sd * 3, Y2(r), xx + sd * 5, Y2(r)) + ext(xe + sd * 3, Y2(-r), xx + sd * 5, Y2(-r)) + dimV(xx, Y2(r), Y2(-r), "Ø " + f(2 * r)); });
    const T = "SECÇÃO (ampliada)</text>", iT = g.indexOf(T), head = g.slice(0, iT), tail = g.slice(iT + T.length);
    const prof = head.match(/<path d="[^"]*" class="p"\/>/)[0];
    const Hh = rmax - rmin, bx0 = 170, bx1 = 600, by0 = 530, by1 = 715, s = Math.min((bx1 - bx0) / L, (by1 - by0) / Hh, 60);
    const ox = (bx0 + bx1) / 2 - L * s / 2, oy = (by0 + by1) / 2 + Hh * s / 2, X = a => ox + a * s, Y = r => oy - (r - rmin) * s, yT = Y(rmax), yB = Y(rmin);
    const dimH = (x1, x2, y, txt, ty) => arr(x1, y, x2, y) + `<text x="${(x1 + x2) / 2}" y="${ty ?? y - 5}" class="t" text-anchor="middle">${txt}</text>`;
    const dimV2 = (x, y1, y2, txt, dx = 16) => { const tx = x + dx, ty = (y1 + y2) / 2; return arr(x, y1, x, y2) + `<text x="${tx}" y="${ty}" class="t" text-anchor="middle" transform="rotate(-90 ${tx} ${ty})">${txt}</text>`; };
    const call = (x0, y0, x1, y1, txt) => `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" class="e" marker-start="url(#a)"/><line x1="${x1}" y1="${y1}" x2="${x1 + (x1 >= x0 ? 30 : -30)}" y2="${y1}" class="e"/>` +
      `<text x="${x1 + (x1 >= x0 ? 2 : -2)}" y="${y1 - 4}" class="t" text-anchor="${x1 >= x0 ? "start" : "end"}">${txt}</text>`;
    const yF = Y(I.RC);   // altura das faces dos lóbulos
    let h = prof;
    // em cima: largura total (faces dos lóbulos) e, em cota corrida, lóbulo / alma / lóbulo
    h += ext(X(0), yF - 4, X(0), yT - 52) + ext(X(L), yF - 4, X(L), yT - 52) + dimH(X(0), X(L), yT - 46, f(L));
    h += ext(X(I.H), yT + 4, X(I.H), yT - 26) + ext(X(L - I.H), yT + 4, X(L - I.H), yT - 26);
    h += dimH(X(0), X(I.H), yT - 20, f(I.H)) + dimH(X(I.H), X(L - I.H), yT - 20, f(I.B)) + dimH(X(L - I.H), X(L), yT - 20, f(I.H));
    // à direita: base do lóbulo 1,8 e secção total 13,85
    const xl = X(L) + 30, xs = X(L) + 70;
    h += ext(X(L - I.H) + 4, Y(I.R_HI), xl + 6, Y(I.R_HI)) + ext(X(L - I.H) + 4, Y(I.R_LO), xl + 6, Y(I.R_LO)) + dimV2(xl, Y(I.R_HI), Y(I.R_LO), f(I.R_HI - I.R_LO));
    h += ext(X(L - I.H - 0.5) + 4, yT, xs + 6, yT) + ext(X(L - I.H - 0.5) + 4, yB, xs + 6, yB) + dimV2(xs, yT, yB, f(rmax - rmin));
    // R0,881 no lóbulo da esquerda (à direita ficam as cotas 1,8 e 13,85)
    const t = Math.PI / 4, pa = [I.AC - I.R * Math.cos(t), I.RC + I.R * Math.sin(t)];
    h += call(X(pa[0]), Y(pa[1]), X(pa[0]) - 36, Y(pa[1]) - 34, "R0,881");
    h += `<text x="${X(L / 2)}" y="${yB + 40}" class="vt" text-anchor="middle">SECÇÃO (ampliada)</text>`;
    return h + tail; };
  return q;
};
