// VEDADOR (100 X 116.5 X 2 X 6.5) 46725 — PTFE+GR, bucha Ø98 x Ø121, cód. interno 46591 (usuário 01/12/2026).
// Desenho: secção do STL pelo "Desenho do 3D", invertido (face dos lábios = Z0 do programa à direita), padrão aprovado dos avulsos
// (Ø só no CORTE A-A, secção ampliada com alturas e secções). Ø ext 116,5 > 100: sem isométrica.
// Roda dentro do Simulador CNC.html: drawingPdfBytes(des46725()) → DESENHOS\VEDADOR\VEDADOR (100 X 116.5 X 2 X 6.5) 46725\.
// O programa (046725.PIT) foi montado à mão a partir do PSH 107 e das pedidas do usuário — ver LEIA-ME.md.
window.des46725 = function(){
  const H = 6.8;
  // contorno [a, r], a = 0 na face dos lábios (Z0 do programa)
  const P0 = [[0,54.9],[0.6,55.5],[4,55],[5,55],[5,58],[5.25,58.25],[6.55,58.25],[6.8,58],[6.8,50.394],[6.55,50.25],[4,50.25],[0.6,49.5],[0,50.1],[0,51.25],[0.5,51.25],[0.5,51],[4,51],[4,54.25],[0,54.25]];
  const set = (k, v) => { const e = document.querySelector(`#dwgFields input[data-d="${k}"]`); if (e) e.value = v; }; set("prog", "46725"); set("mat", "PTFE + GRAFITE"); set("cod", "46591");
  const p0 = rev3DParams("VEDADOR (100 X 116.5 X 2 X 6.5) 46725.stl", P0, H); p0.desc = "VEDADOR"; p0.mat = "PTFE + GRAFITE";
  const q = rev3DFlip(p0); q.desc = "VEDADOR"; q.mat = "PTFE + GRAFITE"; q.dint = 100.5; q.dext = 116.5; q.buchaProg = [98, 121];
  const poly = q.customProfile.map(([z, r]) => [-z, r]), L = q.h, rmax = 58.25, rmin = 49.5;
  q.corteD = [...new Set(poly.map(v => v[1]))];
  Object.defineProperty(q, "customNotes", { value: "VEDADOR Ø100,5 x Ø116,5 x 6,8 · desenho gerado do 3D (VEDADOR (100 X 116.5 X 2 X 6.5) 46725.stl) · chanfros 0,6 x 45° nos lábios e 0,25 no externo · cotas em mm", writable: true });
  const orig = q.customViews;
  q.customViews = (pp, PT) => { let g = orig(pp, PT);
    g = g.replace(/<line[^>]*class="e"\/><line[^>]*class="e"\/><line[^>]*class="d"[^>]*\/><text[^>]*rotate\(-90[^>]*>Ø[^<]*<\/text>/g, "");
    const sc = 300 / (2 * rmax), cy = 238, ox2 = 540, sc2 = Math.min(sc, 180 / L), X2 = a => ox2 + (a - L / 2) * sc2, Y2 = r => cy - r * sc, f = v => fv3(v);
    const arr = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="d" marker-start="url(#a)" marker-end="url(#a)"/>`;
    const ext = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="e"/>`;
    const dimV = (x, y1, y2, txt) => { const tx = x - 5, ty = (y1 + y2) / 2; return arr(x, y1, x, y2) + `<text x="${tx}" y="${ty}" class="t" text-anchor="middle" transform="rotate(-90 ${tx} ${ty})">${txt}</text>`; };
    // a = 0 face de trás (esquerda), a = L face dos lábios / Z0 (direita)
    // trás: Ø100,5 (furo), Ø102 (rebaixo), Ø110 (lábio ext.), Ø116,5; frente: Ø99, Ø102,5, Ø108,5, Ø111
    for (const [sd, list] of [[-1, [[50.25, 1.8], [51, 4.8], [55, 2.3], [58.25, 0.8]]], [1, [[49.5, L - 0.6], [51.25, L - 0.25], [54.25, L - 1], [55.5, L - 0.6]]]]) list.forEach(([r, a], k) => { const xe = X2(a), xx = sd < 0 ? X2(0) - 20 * (k + 1) : X2(L) + 24 * (k + 1);
      g += ext(xe + sd * 3, Y2(r), xx + sd * 5, Y2(r)) + ext(xe + sd * 3, Y2(-r), xx + sd * 5, Y2(-r)) + dimV(xx, Y2(r), Y2(-r), "Ø " + f(2 * r)); });
    const T = "SECÇÃO (ampliada)</text>", iT = g.indexOf(T), head = g.slice(0, iT), tail = g.slice(iT + T.length);
    const prof = head.match(/<path d="[^"]*" class="p"\/>/)[0];
    const Hh = rmax - rmin, bx0 = 170, bx1 = 600, by0 = 520, by1 = 715, s = Math.min((bx1 - bx0) / L, (by1 - by0) / Hh, 60);
    const ox = (bx0 + bx1) / 2 - L * s / 2, oy = (by0 + by1) / 2 + Hh * s / 2, X = a => ox + a * s, Y = r => oy - (r - rmin) * s, yT = Y(rmax), yB = Y(rmin);
    const dimH = (x1, x2, y, txt, ty) => arr(x1, y, x2, y) + `<text x="${(x1 + x2) / 2}" y="${ty ?? y - 5}" class="t" text-anchor="middle">${txt}</text>`;
    const dimV2 = (x, y1, y2, txt, dx = 16) => { const tx = x + dx, ty = (y1 + y2) / 2; return arr(x, y1, x, y2) + `<text x="${tx}" y="${ty}" class="t" text-anchor="middle" transform="rotate(-90 ${tx} ${ty})">${txt}</text>`; };
    let h = prof;
    // largura total
    h += ext(X(0), yT - 4, X(0), yT - 52) + ext(X(L), Y(55.5) - 4, X(L), yT - 52) + dimH(X(0), X(L), yT - 46, f(L));
    // externo (em cima): calcanhar 1,8 (trás até o degrau) e lábio externo 5 (degrau até a face)
    const zt = [0, 1.8, L], yd = yT - 20;
    h += ext(X(1.8), Y(58) - 4, X(1.8), yd - 6) + ext(X(0), yT - 4, X(0), yd - 6) + ext(X(L), Y(55.5) - 4, X(L), yd - 6);
    for (let i = 1; i < zt.length; i++) h += dimH(X(zt[i - 1]), X(zt[i]), yd, f(zt[i] - zt[i - 1]));
    // interno (embaixo): furo Ø100,5 2,8 e lábio interno 4
    const zb = [0, 2.8, L], yb = yB + 28;
    h += ext(X(0), Y(50.394) + 4, X(0), yb + 6) + ext(X(2.8), Y(50.25) + 4, X(2.8), yb + 6) + ext(X(L), yB + 4, X(L), yb + 6);
    for (let i = 1; i < zb.length; i++) h += dimH(X(zb[i - 1]), X(zb[i]), yb, f(zb[i] - zb[i - 1]), yb + 14);
    // canal: profundidade 4 (no meio do canal)
    h += dimH(X(L - 4), X(L), Y(52.75), f(4));
    // secções na frente (direita): lábio interno 1,75 / canal 3 / lábio externo 1,25 / total 8,75
    const x1 = X(L) + 28, x2 = X(L) + 58, x3 = X(L) + 88;
    h += ext(X(L) + 4, yB, x3 + 6, yB) + ext(X(L) + 4, Y(51.25), x1 + 6, Y(51.25)) + ext(X(L) + 4, Y(54.25), x2 + 6, Y(54.25)) + ext(X(L - 0.6) + 4, Y(55.5), x2 + 6, Y(55.5)) + ext(X(1.8), yT, x3 + 6, yT);
    h += dimV2(x1, Y(51.25), yB, f(51.25 - 49.5)) + dimV2(x2, Y(54.25), Y(51.25), f(3)) + dimV2(x2, Y(55.5), Y(54.25), f(1.25), -6) + dimV2(x3, yT, yB, f(rmax - rmin));
    // atrás (esquerda): degrau do externo 3,25 (Ø110 → Ø116,5) e secção do calcanhar 8 (Ø100,5 → Ø116,5)
    const xa = X(0) - 30, xc = X(0) - 62;
    h += ext(X(1.8) - 4, Y(55), xa - 6, Y(55)) + ext(X(0) - 4, yT, xc - 6, yT) + ext(X(0) - 4, Y(50.25), xc - 6, Y(50.25));
    h += dimV2(xa, yT, Y(55), f(58.25 - 55), -6) + dimV2(xc, yT, Y(50.25), f(58.25 - 50.25), -6);
    // rebaixo do canal 0,25 (Ø102 sob a borda Ø102,5), com chamada no degrau
    const xr0 = X(L - 0.5) - 1, yR = Y(51.125);
    h += `<line x1="${xr0}" y1="${yR}" x2="${xr0 - 22}" y2="${Y(51.75)}" class="e"/><text x="${xr0 - 24}" y="${Y(51.75) + 4}" class="t" text-anchor="end">${f(0.25)}</text>`;
    h += `<text x="${X(L / 2)}" y="${yB + 62}" class="vt" text-anchor="middle">SECÇÃO (ampliada)</text>`;
    return h + tail; };
  return q;
};
