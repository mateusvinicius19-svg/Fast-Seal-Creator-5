// VEDADOR (22.2 X 30.5 X 5.9) 42006 — CONJUNTO, cód. interno 41926 (usuário 04/12/2026: "faz um desenho, essa peça é um conjunto").
// 1 = VITON, programa 042006 · 2 = PTFE+BR, programa 042006A (anel encaixado dentro, no rebaixo de trás).
// Secção tirada do STL do Inventor (W:\...\DESENHOS\VEDADOR\VEDADOR (22.2 X 30.5 X 5.9)\, 2 corpos):
//  Viton: Ø29 na face do Z0 (0,75), Ø30,5 até atrás (5,15); interno Ø24,8 na face (0,75), duas nervuras em V Ø22,2 / Ø23,2
//  (passo 1,525) até 3,8 da face e rebaixo Ø24,8 de 2,1 atrás;
//  anel PTFE+BR: Ø22,4 x Ø24,8 x 2,1 com chanfros 0,2 x 45° nos 4 cantos, no rebaixo de trás.
// Desenho com a face do Z0 (frente da usinagem do 042006) à DIREITA. Roda dentro do Simulador CNC.html: des42006().
(function(){
  const L = 5.9, cv = P => P.map(([a, r]) => [+(L - a).toFixed(4), r]);   // a = profundidade a partir da face do Z0 → x = a partir de trás
  window.ITEM42006 = {
    L,
    viton: cv([[0, 14.5], [0.75, 14.5], [0.75, 15.25], [5.9, 15.25], [5.9, 12.4], [3.8, 12.4], [3.8, 11.6], [3.037, 11.1], [2.275, 11.6], [1.512, 11.1], [0.75, 11.6], [0.75, 12.4], [0, 12.4]]),
    anel: cv([[3.8, 12.2], [4.0, 12.4], [5.7, 12.4], [5.9, 12.2], [5.9, 11.4], [5.7, 11.2], [4.0, 11.2], [3.8, 11.4]]),
    // contorno do conjunto montado (vista frontal, corte A-A e isométrica)
    uniao: cv([[0, 14.5], [0.75, 14.5], [0.75, 15.25], [5.9, 15.25], [5.9, 11.4], [5.7, 11.2], [4.0, 11.2], [3.8, 11.4], [3.8, 11.6], [3.037, 11.1], [2.275, 11.6], [1.512, 11.1], [0.75, 11.6], [0.75, 12.4], [0, 12.4]])
  };
})();
window.des42006 = function(){
  const I = ITEM42006, L = I.L, MAT = "VITON + PTFE+BR";
  const set = (k, v) => { const e = document.querySelector(`#dwgFields input[data-d="${k}"]`); if (e) e.value = v; }; set("prog", "42006"); set("mat", MAT); set("cod", "41926");
  const q = rev3DParams("VEDADOR (22.2 X 30.5 X 5.9).stl", I.uniao, L); q.desc = "VEDADOR"; q.mat = MAT; q.dint = 22.2; q.dext = 30.5;
  const rmax = 15.25, rmin = 11.1;
  q.corteD = [11.1, 11.2, 11.6, 12.4, 14.5, rmax];
  Object.defineProperty(q, "customNotes", { value: "CONJUNTO · VITON (prog. 42006) + PTFE+BR (prog. 42006A, anel Ø22,4 x Ø24,8 x 2,1 encaixado atrás, chanfros 0,2 x 45°) · gerado do 3D · cotas em mm", writable: true });
  const orig = q.customViews;
  q.customViews = (pp, PT) => { let g = orig(pp, PT);
    g = g.replace(/<line[^>]*class="e"\/><line[^>]*class="e"\/><line[^>]*class="d"[^>]*\/><text[^>]*rotate\(-90[^>]*>Ø[^<]*<\/text>/g, "");
    const f = v => fv3(v), H2 = `<defs><pattern id="hatch2" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><rect width="5" height="5" fill="#fff"/><line x1="0" y1="0" x2="0" y2="5" stroke="#333" stroke-width="0.7"/></pattern></defs>`;
    const pth = (P, X, Y, cls) => `<path d="${P.map(([a, r], i) => `${i ? "L" : "M"}${X(a).toFixed(2)},${Y(r).toFixed(2)}`).join("")}Z" ${cls}/>`;
    const arr = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="d" marker-start="url(#a)" marker-end="url(#a)"/>`;
    const ext = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="e"/>`;
    // seta com o material em cada peça (usuário 04/12/2026): texto e seta encostando na peça
    const seta = (x, y, tx, ty, txt) => { const dx = x - tx, dy = y - ty, n = Math.hypot(dx, dy), ux = dx / n, uy = dy / n, bx = x - 9 * ux, by = y - 9 * uy;
      return `<line x1="${tx}" y1="${ty}" x2="${bx}" y2="${by}" class="e"/><path d="M${x},${y}L${bx - 3 * uy},${by + 3 * ux}L${bx + 3 * uy},${by - 3 * ux}Z" fill="#111"/><text x="${tx - 4}" y="${ty + 4}" class="t" text-anchor="end" style="fill:#111;font-weight:700">${txt}</text>`; };
    // ---- corte A-A: anel com a outra hachura + Ø (trás à esquerda, frente / Z0 à direita) ----
    const sc = 300 / (2 * rmax), cy = 238, ox2 = 540, sc2 = Math.min(sc, 180 / L), X2 = a => ox2 + (a - L / 2) * sc2, Y2 = r => cy - r * sc;
    g += H2 + pth(I.anel, X2, Y2, 'fill="url(#hatch2)" stroke="#111" stroke-width="1.2"') + pth(I.anel, X2, r => Y2(-r), 'fill="url(#hatch2)" stroke="#111" stroke-width="1.2"');
    const dimV = (x, y1, y2, txt) => { const tx = x - 5, ty = (y1 + y2) / 2; return arr(x, y1, x, y2) + `<text x="${tx}" y="${ty}" class="t" text-anchor="middle" transform="rotate(-90 ${tx} ${ty})">${txt}</text>`; };
    // trás: Ø22,4 (anel), Ø24,8 (rebaixo / anel), Ø30,5 · frente: Ø22,2 e Ø23,2 (nervuras), Ø24,8 (face), Ø29
    for (const [sd, list] of [[-1, [[11.2, 1], [12.4, 0.3], [rmax, 2]]], [1, [[11.1, 2.863], [11.6, 3.625], [12.4, L], [14.5, L]]]]) list.forEach(([r, a], k) => { const xe = X2(a), xx = sd < 0 ? X2(0) - 20 * (k + 1) : X2(L) + 22 * (k + 1);
      g += ext(xe + sd * 3, Y2(r), xx + sd * 5, Y2(r)) + ext(xe + sd * 3, Y2(-r), xx + sd * 5, Y2(-r)) + dimV(xx, Y2(r), Y2(-r), "Ø " + f(2 * r)); });
    // ---- secção ampliada: Viton (1) e anel PTFE+BR (2) ----
    const T = "SECÇÃO (ampliada)</text>", iT = g.indexOf(T), tail = g.slice(iT + T.length);
    const Hh = rmax - rmin, bx0 = 170, bx1 = 600, by0 = 520, by1 = 715, s = Math.min((bx1 - bx0) / L, (by1 - by0) / Hh, 60);
    const ox = (bx0 + bx1) / 2 - L * s / 2, oy = (by0 + by1) / 2 + Hh * s / 2, X = a => ox + a * s, Y = r => oy - (r - rmin) * s, yT = Y(rmax), yB = Y(rmin);
    const dimH = (x1, x2, y, txt, ty) => arr(x1, y, x2, y) + `<text x="${(x1 + x2) / 2}" y="${ty ?? y - 5}" class="t" text-anchor="middle">${txt}</text>`;
    const dimV2 = (x, y1, y2, txt, dx = 16) => { const tx = x + dx, ty = (y1 + y2) / 2; return arr(x, y1, x, y2) + `<text x="${tx}" y="${ty}" class="t" text-anchor="middle" transform="rotate(-90 ${tx} ${ty})">${txt}</text>`; };
    let h = pth(I.viton, X, Y, 'class="p"') + pth(I.anel, X, Y, 'fill="url(#hatch2)" stroke="#111" stroke-width="1.6"');
    // em cima: total 5,9 e corrida 5,15 / 0,75 (degrau do Ø29 na face)
    h += ext(X(0), yT - 4, X(0), yT - 52) + ext(X(L), Y(14.5) - 4, X(L), yT - 52) + dimH(X(0), X(L), yT - 46, f(L));
    h += ext(X(5.15), yT - 4, X(5.15), yT - 26) + ext(X(0), yT - 4, X(0), yT - 26) + ext(X(L), Y(14.5) - 4, X(L), yT - 26) + dimH(X(0), X(5.15), yT - 20, f(5.15)) + dimH(X(5.15), X(L), yT - 20, f(0.75));
    // embaixo: rebaixo / anel 2,1 · nervuras 3,05 · face 0,75
    const yb = yB + 30;
    h += ext(X(0), Y(11.4) + 4, X(0), yb + 6) + ext(X(2.1), Y(11.2) + 4, X(2.1), yb + 6) + ext(X(5.15), Y(11.6) + 4, X(5.15), yb + 6) + ext(X(L), Y(12.4) + 4, X(L), yb + 6);
    h += dimH(X(0), X(2.1), yb, f(2.1), yb + 14) + dimH(X(2.1), X(5.15), yb, f(3.05), yb + 14) + dimH(X(5.15), X(L), yb, f(0.75), yb + 14);
    // à direita (frente): 2,1 (Ø24,8 → Ø29) e 0,75 (Ø29 → Ø30,5)
    const x1 = X(L) + 30;
    h += ext(X(L) + 4, Y(12.4), x1 + 6, Y(12.4)) + ext(X(L) + 4, Y(14.5), x1 + 6, Y(14.5)) + ext(X(5.15) + 4, yT, x1 + 6, yT);
    h += dimV2(x1, Y(14.5), Y(12.4), f(2.1)) + dimV2(x1, yT, Y(14.5), f(0.75));
    // à esquerda (trás): secção do Viton atrás 2,85 (Ø24,8 → Ø30,5 — usuário 04/12), do anel 1,2 e total 4,15 (Ø22,2 → Ø30,5)
    const xa = X(0) - 30, xc = X(0) - 64;
    h += ext(X(0) - 4, Y(12.4), xa - 6, Y(12.4)) + ext(X(0) - 4, Y(11.2), xa - 6, Y(11.2)) + ext(X(0) - 4, yT, xc - 6, yT) + ext(X(2.863) - 4, yB, xc - 6, yB);
    h += dimV2(xa, Y(12.4), Y(11.2), f(1.2), -6) + dimV2(xa, yT, Y(12.4), f(rmax - 12.4), -6) + dimV2(xc, yT, yB, f(rmax - rmin), -6);
    // setas com o material: Viton (42006) e anel PTFE+BR (42006A)
    h += seta(X(0.7), yT, X(0) - 22, yT - 30, "VITON (42006)") + seta(X(0.6), Y(11.2), X(0) - 22, yB + 26, "PTFE+BR (42006A)");
    h += `<text x="${X(L / 2)}" y="${yB + 64}" class="vt" text-anchor="middle">SECÇÃO (ampliada)</text>`;
    return h + tail; };   // a secção automática (antes do título) sai inteira: fica a do conjunto
  return q;
};
