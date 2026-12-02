// VEDADOR (6.2 X 20 X 5) 36435 — NYLON PRETO, tarugo Ø25, cód. interno 35929 (usuário 02/12/2026: "faz um desenho para mim").
// Só o desenho: o programa 036435.PIT já existe no Programas_CNC (T7D7 / T4D14 / T8D8 — as mesmas ferramentas do pedido).
// Secção tirada do STL do Inventor (W:\...\DESENHOS\VEDADOR\VEDADOR (6.2 X 20 X 5)\, STL refeito pelo usuário em 02/12/2026 07:29),
// Z0 = ponta (como no 036435.PIT). A 1ª versão tinha um retinho de 0,37 na face entre o R8 e o R1 ("degrau"); no STL novo:
//   ponta R0,5 (centro Z −0,5, Ø13,45) tangente ao R8 (que vai até Ø20 em Z −4) e à reta do interno; Ø20 até Z −4,8, chanfro 0,2 atrás
//   interno: reta da ponta até Ø6,2 em Z −3 (≈ 48,9° com o eixo, sai da tangência), Ø6,2 até Z −4,8, chanfro 0,2 x 30° atrás
// Roda dentro do Simulador CNC.html (usa rev3DParams, rev3DFlip, tolMk, fv3...): des36435().
(function(){
  // a = 0 na ponta (frente da usinagem), para trás
  const R = 8, rt = 0.5, T = [4, 10], Tc = [rt, 6.725], Q = [3, 3.1];
  // centro do R8: passa em T e é tangente por dentro à ponta (|C − Tc| = R − rt), o do lado de trás
  const d = Math.hypot(Tc[0] - T[0], Tc[1] - T[1]), aa = (R * R - (R - rt) ** 2 + d * d) / (2 * d), hh = Math.sqrt(R * R - aa * aa);
  const ex = [(Tc[0] - T[0]) / d, (Tc[1] - T[1]) / d], C = [[T[0] + aa * ex[0] - hh * ex[1], T[1] + aa * ex[1] + hh * ex[0]], [T[0] + aa * ex[0] + hh * ex[1], T[1] + aa * ex[1] - hh * ex[0]]].sort((p, q) => q[0] - p[0])[0];
  const aL2 = Math.atan2(Tc[1] - C[1], Tc[0] - C[0]), aT = Math.atan2(T[1] - C[1], T[0] - C[0]);   // ponta ↔ R8
  const dq = Math.hypot(Tc[0] - Q[0], Tc[1] - Q[1]), th = Math.atan2(Tc[1] - Q[1], Tc[0] - Q[0]) + Math.asin(rt / dq);   // reta tangente (lado de baixo)
  const aL1 = th + Math.PI / 2, tip = [], arc = [];
  for (let i = 0; i <= 12; i++){ const t = aL1 + ((aL2 + 2 * Math.PI) % (2 * Math.PI) - aL1) * i / 12; tip.push([Tc[0] + rt * Math.cos(t), Tc[1] + rt * Math.sin(t)]); }
  for (let i = 1; i < 16; i++){ const t = aL2 + (aT - aL2) * i / 16; arc.push([C[0] + R * Math.cos(t), C[1] + R * Math.sin(t)]); }
  window.ITEM36435 = {
    poly: [...tip, ...arc, T, [4.8, 10], [5, 9.8], [5, 3.215], [4.8, 3.1], Q],
    C, Tc, rt, D_INT: 6.2, D_EXT: 20, H: 5, ang: (th * 180 / Math.PI)
  };
})();
window.des36435 = function(){
  const I = ITEM36435, MAT = "NYLON PRETO";
  const set = (k, v) => { const e = document.querySelector(`#dwgFields input[data-d="${k}"]`); if (e) e.value = v; };
  set("prog", "36435"); set("mat", MAT); set("cod", "35929"); set("obs", "TARUGO Ø25");
  const p0 = rev3DParams("VEDADOR (6.2 X 20 X 5) 36435.stl", I.poly, I.H); p0.desc = "VEDADOR"; p0.mat = MAT;
  const q = rev3DFlip(p0); q.desc = "VEDADOR"; q.mat = MAT; q.dint = I.D_INT; q.dext = I.D_EXT; q.customTools = ["T7D7", "T4D14", "T8D8"];
  // padrão aprovado (46310 / 46707 / 46499 / 46569): Ø só no CORTE A-A; secção ampliada só com o contorno, cotas corridas, largura
  // total e a secção. Aqui o R8 e o R0,5 da ponta ficam, porque são eles que fazem a forma.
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
      g += ext(xe - 3, Y2(r), xx - 5, Y2(r)) + ext(xe - 3, Y2(-r), xx - 5, Y2(-r)) + dimV(xx, Y2(r), Y2(-r), tolMk("Ø " + f(2 * r), "+0.1", "-0.1")); });   // usuário 02/12: Ø6,2 ±0,1 e Ø20 ±0,1
    const Tt = "SECÇÃO (ampliada)</text>", iT = g.indexOf(Tt), head = g.slice(0, iT);
    let tail = g.slice(iT + Tt.length);
    { const iC = tail.indexOf("CORTE A-A"), i5 = tail.lastIndexOf(">" + f(L) + "</text>", iC); if (i5 >= 0) tail = tail.slice(0, i5) + ">" + tolMk(f(L), "+0.1", "-0.1") + tail.slice(i5 + f(L).length + 1); }   // 5 ±0,1 no corte A-A
    const prof = head.match(/<path d="[^"]*" class="p"\/>/)[0];
    const Hh = rmax - rmin, bx0 = 170, bx1 = 600, by0 = 530, by1 = 715, s = Math.min((bx1 - bx0) / L, (by1 - by0) / Hh, 60);
    const ox = (bx0 + bx1) / 2 - L * s / 2, oy = (by0 + by1) / 2 + Hh * s / 2, X = a => ox + a * s, Y = r => oy - (r - rmin) * s, yT = Y(rmax), yB = Y(rmin);
    const dimH = (x1, x2, y, txt, ty) => arr(x1, y, x2, y) + `<text x="${(x1 + x2) / 2}" y="${ty ?? y - 5}" class="t" text-anchor="middle">${txt}</text>`;
    const dimV2 = (x, y1, y2, txt, dx = 16) => { const tx = x + dx, ty = (y1 + y2) / 2; return arr(x, y1, x, y2) + `<text x="${tx}" y="${ty}" class="t" text-anchor="middle" transform="rotate(-90 ${tx} ${ty})">${txt}</text>`; };
    const call = (x0, y0, x1, y1, txt) => `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" class="e" marker-start="url(#a)"/><line x1="${x1}" y1="${y1}" x2="${x1 + (x1 >= x0 ? 30 : -30)}" y2="${y1}" class="e"/>` +
      `<text x="${x1 + (x1 >= x0 ? 2 : -2)}" y="${y1 - 4}" class="t" text-anchor="${x1 >= x0 ? "start" : "end"}">${txt}</text>`;
    let h = prof;
    // largura total em cima; cota corrida em cima (Ø20 reto atrás → ponta) e embaixo (Ø6,2 atrás → reta até a ponta)
    h += ext(X(0), yT - 4, X(0), yT - 52) + ext(X(L), Y(I.Tc[1]) - 4, X(L), yT - 52) + dimH(X(0), X(L), yT - 46, tolMk(f(L), "+0.1", "-0.1"));
    const yd = yT - 20; h += ext(X(1), yT - 4, X(1), yd - 6) + dimH(X(0), X(1), yd, f(1)) + dimH(X(1), X(L), yd, f(L - 1));
    const yb = yB + 24; h += ext(X(0), yB + 4, X(0), yb + 6) + ext(X(2), yB + 4, X(2), yb + 6) + ext(X(L), Y(I.Tc[1]) + 4, X(L), yb + 6);
    h += dimH(X(0), X(2), yb, f(2), yb + 14) + dimH(X(2), X(L), yb, f(L - 2), yb + 14);
    // secção (Ø20 − Ø6,2) / 2 à esquerda, na face de trás
    const xs = X(0) - 34; h += ext(X(0) - 4, yT, xs - 6, yT) + ext(X(0) - 4, yB, xs - 6, yB) + dimV2(xs, yT, yB, f(rmax - rmin), -6);
    // R8 (centro atrás da peça) e R0,5 da ponta (a reta do interno sai das tangências: sem ângulo)
    const C = [L - I.C[0], I.C[1]], am = Math.atan2(9.249 - C[1], 2.451 - C[0]), pa = [C[0] + 8 * Math.cos(am), C[1] + 8 * Math.sin(am)];
    h += call(X(pa[0]), Y(pa[1]), X(pa[0]) + 40, Y(pa[1]) - 40, "R8");
    const pf = [L - I.Tc[0] + I.rt * Math.cos(-Math.PI / 5), I.Tc[1] + I.rt * Math.sin(-Math.PI / 5)]; h += call(X(pf[0]), Y(pf[1]), X(L) + 40, Y(pf[1]) + 30, "R0,5");
    h += `<text x="${X(L / 2)}" y="${yB + 62}" class="vt" text-anchor="middle">SECÇÃO (ampliada)</text>`;
    return h + tail; };
  return q;
};
