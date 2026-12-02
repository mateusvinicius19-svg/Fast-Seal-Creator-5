// VEDADOR (6.2 X 20 X 5) 36435 — NYLON PRETO, tarugo Ø25, cód. interno 35929 (usuário 02/12/2026: "faz um desenho para mim").
// Só o desenho: o programa 036435.PIT já existe no Programas_CNC (T7D7 / T4D14 / T8D8 — as mesmas ferramentas do pedido).
// Secção tirada do STL do Inventor (W:\...\DESENHOS\VEDADOR\VEDADOR (6.2 X 20 X 5)\), Z0 = face da ponta (como no 036435.PIT):
//   externo: face da ponta Ø13,766, raio R8 até Ø20 em Z −4, Ø20 até Z −4,8, chanfro 0,2 atrás
//   interno: ponta R1 (centro Z −1, Ø13,028), cone 45° até Ø6,2 em Z −3, Ø6,2 até Z −4,8, chanfro 0,2 x 30° atrás
// Roda dentro do Simulador CNC.html (usa rev3DParams, rev3DFlip, fv3...): des36435().
(function(){
  // R8 passando por (0, 6,883) e (4, 10); a = 0 na face da ponta (frente da usinagem), para trás
  const P0 = [0, 6.883], T = [4, 10], R = 8, mx = (P0[0] + T[0]) / 2, my = (P0[1] + T[1]) / 2, dx = T[0] - P0[0], dy = T[1] - P0[1], c = Math.hypot(dx, dy);
  const k = Math.sqrt(R * R - c * c / 4) / c, C = [mx + dy * k, my - dx * k];   // centro atrás e embaixo (a ≈ 6,66, r ≈ 2,46)
  const a0 = Math.atan2(P0[1] - C[1], P0[0] - C[0]), a1 = Math.atan2(T[1] - C[1], T[0] - C[0]), arc = [];
  for (let i = 1; i < 16; i++){ const t = a0 + (a1 - a0) * i / 16; arc.push([C[0] + R * Math.cos(t), C[1] + R * Math.sin(t)]); }
  const F = [1, 6.514], fil = [];   // ponta R1: da face (a = 0) até a reta de 45° (a 0,293)
  for (let i = 1; i < 6; i++){ const t = Math.PI + (Math.PI / 4) * i / 6; fil.push([F[0] + Math.cos(t), F[1] + Math.sin(t)]); }
  window.ITEM36435 = {
    poly: [[0, 6.514], P0, ...arc, T, [4.8, 10], [5, 9.8], [5, 3.215], [4.8, 3.1], [3, 3.1], [0.293, 5.807], ...fil.reverse()],
    C, D_INT: 6.2, D_EXT: 20, H: 5
  };
})();
window.des36435 = function(){
  const I = ITEM36435, MAT = "NYLON PRETO";
  const set = (k, v) => { const e = document.querySelector(`#dwgFields input[data-d="${k}"]`); if (e) e.value = v; };
  set("prog", "36435"); set("mat", MAT); set("cod", "35929"); set("obs", "TARUGO Ø25");
  const p0 = rev3DParams("VEDADOR (6.2 X 20 X 5) 36435.stl", I.poly, I.H); p0.desc = "VEDADOR"; p0.mat = MAT;
  const q = rev3DFlip(p0); q.desc = "VEDADOR"; q.mat = MAT; q.dint = I.D_INT; q.dext = I.D_EXT; q.customTools = ["T7D7", "T4D14", "T8D8"];
  // padrão aprovado (46310 / 46707 / 46499 / 46569): Ø só no CORTE A-A; secção ampliada só com o contorno, cotas corridas, largura
  // total e a secção. Aqui o R8, o R1 e o 45° ficam, porque são eles que fazem a forma (como no desenho do Inventor).
  const poly = q.customProfile.map(([z, r]) => [-z, r]), L = q.h, rmax = Math.max(...poly.map(v => v[1])), rmin = Math.min(...poly.map(v => v[1]));
  q.corteD = [...new Set(poly.map(v => v[1]))];
  Object.defineProperty(q, "customNotes", { value: "VEDADOR Ø6,2 x Ø20 x 5 · desenho gerado do 3D (VEDADOR (6.2 X 20 X 5) 36435.stl) · chanfros 0,2 · cotas em mm", writable: true });
  const orig = q.customViews;
  q.customViews = (pp, PT) => { let g = orig(pp, PT);
    g = g.replace(/<line[^>]*class="e"\/><line[^>]*class="e"\/><line[^>]*class="d"[^>]*\/><text[^>]*rotate\(-90[^>]*>Ø[^<]*<\/text>/g, "");
    const sc = 300 / (2 * rmax), cy = 238, ox2 = 540, sc2 = Math.min(sc, 180 / L), X2 = a => ox2 + (a - L / 2) * sc2, Y2 = r => cy - r * sc, f = v => fv3(v);
    const arr = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="d" marker-start="url(#a)" marker-end="url(#a)"/>`;
    const ext = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="e"/>`;
    const dimV = (x, y1, y2, txt) => { const tx = x - 5, ty = (y1 + y2) / 2; return arr(x, y1, x, y2) + `<text x="${tx}" y="${ty}" class="t" text-anchor="middle" transform="rotate(-90 ${tx} ${ty})">${txt}</text>`; };
    // esquerda = trás (Ø6,2 e Ø20 ficam no lado de trás); a = posição da linha de chamada
    [[3.1, 1], [10, 0.6]].forEach(([r, a], k) => { const xe = X2(a), xx = X2(0) - 20 * (k + 1);
      g += ext(xe - 3, Y2(r), xx - 5, Y2(r)) + ext(xe - 3, Y2(-r), xx - 5, Y2(-r)) + dimV(xx, Y2(r), Y2(-r), "Ø " + f(2 * r)); });
    const Tt = "SECÇÃO (ampliada)</text>", iT = g.indexOf(Tt), head = g.slice(0, iT), tail = g.slice(iT + Tt.length);
    const prof = head.match(/<path d="[^"]*" class="p"\/>/)[0];
    const Hh = rmax - rmin, bx0 = 170, bx1 = 600, by0 = 530, by1 = 715, s = Math.min((bx1 - bx0) / L, (by1 - by0) / Hh, 60);
    const ox = (bx0 + bx1) / 2 - L * s / 2, oy = (by0 + by1) / 2 + Hh * s / 2, X = a => ox + a * s, Y = r => oy - (r - rmin) * s, yT = Y(rmax), yB = Y(rmin);
    const dimH = (x1, x2, y, txt, ty) => arr(x1, y, x2, y) + `<text x="${(x1 + x2) / 2}" y="${ty ?? y - 5}" class="t" text-anchor="middle">${txt}</text>`;
    const dimV2 = (x, y1, y2, txt, dx = 16) => { const tx = x + dx, ty = (y1 + y2) / 2; return arr(x, y1, x, y2) + `<text x="${tx}" y="${ty}" class="t" text-anchor="middle" transform="rotate(-90 ${tx} ${ty})">${txt}</text>`; };
    const call = (x0, y0, x1, y1, txt) => `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" class="e" marker-start="url(#a)"/><line x1="${x1}" y1="${y1}" x2="${x1 + (x1 >= x0 ? 30 : -30)}" y2="${y1}" class="e"/>` +
      `<text x="${x1 + (x1 >= x0 ? 2 : -2)}" y="${y1 - 4}" class="t" text-anchor="${x1 >= x0 ? "start" : "end"}">${txt}</text>`;
    let h = prof;
    // largura total em cima; cota corrida em cima (Ø20 reto atrás → ponta) e embaixo (Ø6,2 atrás → cone 45° até a ponta)
    h += ext(X(0), yT - 4, X(0), yT - 52) + ext(X(L), Y(I.poly[1][1]) - 4, X(L), yT - 52) + dimH(X(0), X(L), yT - 46, f(L));
    const yd = yT - 20; h += ext(X(1), yT - 4, X(1), yd - 6) + dimH(X(0), X(1), yd, f(1)) + dimH(X(1), X(L), yd, f(L - 1));
    const yb = yB + 24; h += ext(X(0), yB + 4, X(0), yb + 6) + ext(X(2), yB + 4, X(2), yb + 6) + ext(X(L), Y(6.514) + 4, X(L), yb + 6);
    h += dimH(X(0), X(2), yb, f(2), yb + 14) + dimH(X(2), X(L), yb, f(L - 2), yb + 14);
    // secção (Ø20 − Ø6,2) / 2 à esquerda, na face de trás
    const xs = X(0) - 34; h += ext(X(0) - 4, yT, xs - 6, yT) + ext(X(0) - 4, yB, xs - 6, yB) + dimV2(xs, yT, yB, f(rmax - rmin), -6);
    // R8 (centro atrás da peça), R1 da ponta e 45° do cone
    const C = [L - I.C[0], I.C[1]], am = Math.atan2(9.249 - C[1], 2.451 - C[0]), pa = [C[0] + 8 * Math.cos(am), C[1] + 8 * Math.sin(am)];
    h += call(X(pa[0]), Y(pa[1]), X(pa[0]) + 40, Y(pa[1]) - 40, "R8");
    const pf = [L - 1 + Math.cos(Math.PI / 8), 6.514 - Math.sin(Math.PI / 8)]; h += call(X(pf[0]), Y(pf[1]), X(L) + 40, Y(pf[1]) - 20, "R1");
    const pc = [3.6, 4.7]; h += call(X(pc[0]), Y(pc[1]), X(L) + 40, yB - 4, "45°");
    h += `<text x="${X(L / 2)}" y="${yB + 62}" class="vt" text-anchor="middle">SECÇÃO (ampliada)</text>`;
    return h + tail; };
  return q;
};
