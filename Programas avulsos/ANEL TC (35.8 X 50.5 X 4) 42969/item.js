// ANEL TC (35.8 X 50.5 X 4) 42969 — PTFE puro (Teflon), cód. interno 42875 (usuário 30/11/2026: "faz o desenho deste item";
// primeiro mandou o 48 x 64 x 4 por engano — o 42969 é este, o mesmo do 042969.PIT de 08/07/2026).
// Secção tirada do STL do Inventor (W:\...\DESENHOS\ANEL TC\ANEL TC (35.8 X 50.5 X 4)\): alma de 2,1 de Ø35,8 a Ø50,5 com
// chanfros 0,2 nas pontas e, no meio, os dois lóbulos R0,95 (centro no Ø43,6) que fazem a largura total 4 — faixa do Ø41,7 ao Ø45,5.
// Peça simétrica nas duas faces. Roda dentro do Simulador CNC.html: des42969().
(function(){
  // lóbulos: círculos R0,95 exatos (o STL só tem as facetas), centros em a 0,95 / 3,05 e raio 21,8
  const arc = (ca, a0, a1) => { const P = []; for (let t = a0; t <= a1 + 1e-9; t += 5) P.push([+(ca + 0.95 * Math.cos(t * Math.PI / 180)).toFixed(4), +(21.8 + 0.95 * Math.sin(t * Math.PI / 180)).toFixed(4)]); return P; };
  window.ITEM42969 = {
    // contorno fechado [a, raio] (a = 0 numa face)
    poly: [[1.15, 25.25], [0.95, 25.05], ...arc(0.95, 90, 270), [0.95, 18.1], [1.15, 17.9], [2.85, 17.9], [3.05, 18.1], ...arc(3.05, -90, 90), [3.05, 25.05], [2.85, 25.25]],
    D_INT: 35.8, D_EXT: 50.5, H: 4, A0: 0.95, A1: 3.05, R_LO: 20.85, R_HI: 22.75
  };
})();
window.des42969 = function(){
  const I = ITEM42969;
  const set = (k, v) => { const e = document.querySelector(`#dwgFields input[data-d="${k}"]`); if (e) e.value = v; }; set("prog", "42969"); set("mat", "TEFLON PURO"); set("cod", "42875");
  const p0 = rev3DParams("ANEL TC (35.8 X 50.5 X 4).stl", I.poly, I.H); p0.desc = "ANEL TC"; p0.mat = "TEFLON PURO";
  const q = rev3DFlip(p0); q.desc = "ANEL TC"; q.mat = "TEFLON PURO"; q.dint = I.D_INT; q.dext = I.D_EXT;
  // padrão aprovado dos desenhos do 3D: Ø só no CORTE A-A; secção ampliada só com o contorno, larguras e secções
  const poly = q.customProfile.map(([z, r]) => [-z, r]), L = q.h, rmax = Math.max(...poly.map(v => v[1])), rmin = Math.min(...poly.map(v => v[1]));
  q.corteD = [I.D_INT / 2, I.R_LO, I.D_EXT / 2];
  Object.defineProperty(q, "customNotes", { value: "ANEL TC Ø35,8 x Ø50,5 x 4 · desenho gerado do 3D (ANEL TC (35.8 X 50.5 X 4).stl) · lóbulos R0,95 · chanfros 0,2 · cotas em mm", writable: true });
  const orig = q.customViews;
  q.customViews = (pp, PT) => { let g = orig(pp, PT);
    g = g.replace(/<line[^>]*class="e"\/><line[^>]*class="e"\/><line[^>]*class="d"[^>]*\/><text[^>]*rotate\(-90[^>]*>Ø[^<]*<\/text>/g, "");
    const sc = 300 / (2 * rmax), cy = 238, ox2 = 540, sc2 = Math.min(sc, 180 / L), X2 = a => ox2 + (a - L / 2) * sc2, Y2 = r => cy - r * sc, f = v => fv3(v);
    const arr = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="d" marker-start="url(#a)" marker-end="url(#a)"/>`;
    const ext = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="e"/>`;
    const dimV = (x, y1, y2, txt) => { const tx = x - 5, ty = (y1 + y2) / 2; return arr(x, y1, x, y2) + `<text x="${tx}" y="${ty}" class="t" text-anchor="middle" transform="rotate(-90 ${tx} ${ty})">${txt}</text>`; };
    // esquerda: Ø35,8 e Ø50,5 (na alma); direita: Ø41,7 (embaixo dos lóbulos)
    for (const [sd, list] of [[-1, [[I.D_INT / 2, L / 2], [I.D_EXT / 2, L / 2]]], [1, [[I.R_LO, I.A1]]]]) list.forEach(([r, a], k) => { const xe = X2(a), xx = sd < 0 ? X2(0) - 20 * (k + 1) : X2(L) + 24 * (k + 1);
      g += ext(xe + sd * 3, Y2(r), xx + sd * 5, Y2(r)) + ext(xe + sd * 3, Y2(-r), xx + sd * 5, Y2(-r)) + dimV(xx, Y2(r), Y2(-r), "Ø " + f(2 * r)); });
    const T = "SECÇÃO (ampliada)</text>", iT = g.indexOf(T), head = g.slice(0, iT), tail = g.slice(iT + T.length);
    const prof = head.match(/<path d="[^"]*" class="p"\/>/)[0];
    const Hh = rmax - rmin, bx0 = 170, bx1 = 600, by0 = 530, by1 = 715, s = Math.min((bx1 - bx0) / L, (by1 - by0) / Hh, 60);
    const ox = (bx0 + bx1) / 2 - L * s / 2, oy = (by0 + by1) / 2 + Hh * s / 2, X = a => ox + a * s, Y = r => oy - (r - rmin) * s, yT = Y(rmax), yB = Y(rmin);
    const dimH = (x1, x2, y, txt, ty) => arr(x1, y, x2, y) + `<text x="${(x1 + x2) / 2}" y="${ty ?? y - 5}" class="t" text-anchor="middle">${txt}</text>`;
    const dimV2 = (x, y1, y2, txt, dx = 16) => { const tx = x + dx, ty = (y1 + y2) / 2; return arr(x, y1, x, y2) + `<text x="${tx}" y="${ty}" class="t" text-anchor="middle" transform="rotate(-90 ${tx} ${ty})">${txt}</text>`; };
    const rc = (I.R_LO + I.R_HI) / 2;
    let h = prof;
    // largura total 4 (pelos lóbulos) e largura da alma 2,1 (em cima)
    h += ext(X(0), Y(rc) - 4, X(0), yT - 52) + ext(X(L), Y(rc) - 4, X(L), yT - 52) + dimH(X(0), X(L), yT - 46, f(L));
    h += ext(X(I.A0), Y(I.R_HI) - 4, X(I.A0), yT - 26) + ext(X(I.A1), Y(I.R_HI) - 4, X(I.A1), yT - 26) + dimH(X(I.A0), X(I.A1), yT - 20, f(I.A1 - I.A0));
    // à direita: faixa dos lóbulos 1,9 e secção total 7,35
    const xl = X(L) + 30, xs = X(L) + 70;
    h += ext(X(I.A1) + 4, Y(I.R_HI), xl + 6, Y(I.R_HI)) + ext(X(I.A1) + 4, Y(I.R_LO), xl + 6, Y(I.R_LO)) + dimV2(xl, Y(I.R_HI), Y(I.R_LO), f(I.R_HI - I.R_LO));
    h += ext(X(I.A1) + 4, yT, xs + 6, yT) + ext(X(I.A1) + 4, yB, xs + 6, yB) + dimV2(xs, yT, yB, f(rmax - rmin));
    h += `<text x="${X(L / 2)}" y="${yB + 40}" class="vt" text-anchor="middle">SECÇÃO (ampliada)</text>`;
    return h + tail; };
  return q;
};
