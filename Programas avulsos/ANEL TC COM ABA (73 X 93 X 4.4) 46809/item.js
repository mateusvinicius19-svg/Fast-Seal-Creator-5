// ANEL TC COM ABA (73 X 93 X 4.4) 46809 — PTFE puro (Teflon), cód. interno 46686 (usuário 04/12/2026: "faz o desenho para mim").
// Secção tirada do STL do Inventor (W:\...\DESENHOS\ANEL TC COM ABA\ANEL TC COM ABA (73 X 93 X 4.4)\): alma de 2,4 de Ø73 a Ø93,
// aba de 2 x 1,2 (Ø90,6 → Ø93) na face do Z0 e um lóbulo R1,5 (centro no Ø83, do Ø80 ao Ø86) de cada lado da alma — largura total 6
// (lóbulo até a face da aba), 4,4 da alma até a face da aba. Chanfros 0,2 x 45° nos cantos do Ø93 e no interno do lado da aba;
// 0,2 x 0,12 (30°) no interno do lado do lóbulo.
// Desenho igual ao programa 046809.PIT: face da aba (Z0) à DIREITA. Roda dentro do Simulador CNC.html: des46809().
(function(){
  // lóbulos: semicírculos R1,5 exatos (o STL só tem as facetas), centros em a 1,5 (esquerdo) e 4,1 (direito), raio 41,5
  const arc = (ca, a0, a1) => { const P = [], st = a1 > a0 ? 10 : -10; for (let t = a0; st > 0 ? t <= a1 + 1e-9 : t >= a1 - 1e-9; t += st) P.push([+(ca + 1.5 * Math.cos(t * Math.PI / 180)).toFixed(4), +(41.5 + 1.5 * Math.sin(t * Math.PI / 180)).toFixed(4)]); return P; };
  window.ITEM46809 = {
    // contorno fechado [a, raio]: a = 0 ponta do lóbulo da esquerda, a = 6 face da aba (Z0)
    poly: [[1.6, 46.3], [1.8, 46.5], [5.8, 46.5], [6, 46.3], [6, 45.3], [4, 45.3], [4, 43], ...arc(4.1, 90, -90), [4, 40], [4, 36.7], [3.8, 36.5], [1.8, 36.5], [1.6, 36.6155],
      [1.6, 40], ...arc(1.5, 270, 90), [1.6, 43]],
    D_INT: 73, D_EXT: 93, H: 6, A_ALMA: [1.6, 4], R_LO: 40, R_HI: 43, R_ABA: 45.3
  };
})();
window.des46809 = function(){
  const I = ITEM46809, [A0, A1] = I.A_ALMA, L = I.H, MAT = "TEFLON PURO";
  const set = (k, v) => { const e = document.querySelector(`#dwgFields input[data-d="${k}"]`); if (e) e.value = v; }; set("prog", "46809"); set("mat", MAT); set("cod", "46686");
  const q = rev3DParams("ANEL TC COM ABA (73 X 93 X 4.4).stl", I.poly, L); q.desc = "ANEL TC COM ABA"; q.mat = MAT; q.dint = I.D_INT; q.dext = I.D_EXT;
  const poly = I.poly, rmax = I.D_EXT / 2, rmin = I.D_INT / 2;
  // padrão aprovado dos desenhos do 3D: Ø só no CORTE A-A; secção ampliada só com o contorno, larguras e secções
  q.corteD = [rmin, I.R_LO, I.R_HI, I.R_ABA, rmax];
  Object.defineProperty(q, "customNotes", { value: "ANEL TC COM ABA Ø73 x Ø93 x 4,4 (6 com o lóbulo) · gerado do 3D · lóbulos R1,5 (centro Ø83) · chanfros 0,2 x 45° (0,2 x 30° no Ø73 do lado do lóbulo) · cotas em mm", writable: true });
  const orig = q.customViews;
  q.customViews = (pp, PT) => { let g = orig(pp, PT);
    g = g.replace(/<line[^>]*class="e"\/><line[^>]*class="e"\/><line[^>]*class="d"[^>]*\/><text[^>]*rotate\(-90[^>]*>Ø[^<]*<\/text>/g, "");
    const sc = 300 / (2 * rmax), cy = 238, ox2 = 540, sc2 = Math.min(sc, 180 / L), X2 = a => ox2 + (a - L / 2) * sc2, Y2 = r => cy - r * sc, f = v => fv3(v);
    const arr = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="d" marker-start="url(#a)" marker-end="url(#a)"/>`;
    const ext = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="e"/>`;
    const dimV = (x, y1, y2, txt) => { const tx = x - 5, ty = (y1 + y2) / 2; return arr(x, y1, x, y2) + `<text x="${tx}" y="${ty}" class="t" text-anchor="middle" transform="rotate(-90 ${tx} ${ty})">${txt}</text>`; };
    // esquerda: Ø73 e Ø93 (na alma); direita: Ø80 e Ø86 (lóbulo) e Ø90,6 (aba)
    for (const [sd, list] of [[-1, [[rmin, (A0 + A1) / 2], [rmax, (A0 + A1) / 2]]], [1, [[I.R_LO, 4.1], [I.R_HI, 4.1], [I.R_ABA, L]]]]) list.forEach(([r, a], k) => { const xe = X2(a), xx = sd < 0 ? X2(0) - 20 * (k + 1) : X2(L) + 24 * (k + 1);
      g += ext(xe + sd * 3, Y2(r), xx + sd * 5, Y2(r)) + ext(xe + sd * 3, Y2(-r), xx + sd * 5, Y2(-r)) + dimV(xx, Y2(r), Y2(-r), "Ø " + f(2 * r)); });
    const T = "SECÇÃO (ampliada)</text>", iT = g.indexOf(T), head = g.slice(0, iT), tail = g.slice(iT + T.length);
    const prof = head.match(/<path d="[^"]*" class="p"\/>/)[0];
    const Hh = rmax - rmin, bx0 = 170, bx1 = 600, by0 = 530, by1 = 715, s = Math.min((bx1 - bx0) / L, (by1 - by0) / Hh, 60);
    const ox = (bx0 + bx1) / 2 - L * s / 2, oy = (by0 + by1) / 2 + Hh * s / 2, X = a => ox + a * s, Y = r => oy - (r - rmin) * s, yT = Y(rmax), yB = Y(rmin);
    const dimH = (x1, x2, y, txt, ty) => arr(x1, y, x2, y) + `<text x="${(x1 + x2) / 2}" y="${ty ?? y - 5}" class="t" text-anchor="middle">${txt}</text>`;
    const dimV2 = (x, y1, y2, txt, dx = 16) => { const tx = x + dx, ty = (y1 + y2) / 2; return arr(x, y1, x, y2) + `<text x="${tx}" y="${ty}" class="t" text-anchor="middle" transform="rotate(-90 ${tx} ${ty})">${txt}</text>`; };
    let h = prof;
    // em cima: largura total 6 (ponta do lóbulo → face da aba) e 4,4 (alma → face da aba)
    h += ext(X(0), Y(41.5) - 4, X(0), yT - 52) + ext(X(L), Y(46.3) - 4, X(L), yT - 52) + dimH(X(0), X(L), yT - 46, f(L));
    h += ext(X(A0), Y(46.3) - 4, X(A0), yT - 26) + dimH(X(A0), X(L), yT - 20, f(L - A0));
    // embaixo: lóbulo 1,6 e alma 2,4
    const yb = yB + 28;
    h += ext(X(0), Y(41.5) + 4, X(0), yb + 6) + ext(X(A0), Y(36.6155) + 4, X(A0), yb + 6) + ext(X(A1), Y(36.7) + 4, X(A1), yb + 6);
    h += dimH(X(0), X(A0), yb, f(A0), yb + 14) + dimH(X(A0), X(A1), yb, f(A1 - A0), yb + 14);
    // largura da aba 2 (entre o lóbulo e a aba)
    h += dimH(X(A1), X(L), Y(44.4), f(L - A1));
    // à direita: lóbulo 3, aba 1,2 e secção total 10
    const x1 = X(L) + 28, x2 = X(L) + 62;
    h += ext(X(4.1) + 4, Y(I.R_HI), x1 + 6, Y(I.R_HI)) + ext(X(4.1) + 4, Y(I.R_LO), x1 + 6, Y(I.R_LO)) + dimV2(x1, Y(I.R_HI), Y(I.R_LO), f(I.R_HI - I.R_LO));
    h += ext(X(L) + 4, Y(I.R_ABA), x1 + 6, Y(I.R_ABA)) + ext(X(5.8) + 4, yT, x2 + 6, yT) + dimV2(x1, yT, Y(I.R_ABA), f(rmax - I.R_ABA));
    h += ext(X(3.8) + 4, yB, x2 + 6, yB) + dimV2(x2, yT, yB, f(rmax - rmin));
    h += `<text x="${X(L / 2)}" y="${yB + 66}" class="vt" text-anchor="middle">SECÇÃO (ampliada)</text>`;
    return h + tail; };
  return q;
};
