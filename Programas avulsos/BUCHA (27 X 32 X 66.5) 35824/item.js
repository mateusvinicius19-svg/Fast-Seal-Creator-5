// BUCHA (27 X 32 X 66.5) 35824 — "Revestimento Eixo", TEFLON PURO, cód. interno 33567 (usuário 30/11/2026: "faz o desenho deste item").
// Medidas do croqui do usuário (W:\...\DESENHOS\BUCHA\BUCHA (27 X 32 X 66.5) 35824\...pptx): tubo Ø27 x Ø32 x 66,5 com um
// furo passante Ø6,5 no meio (a 33,25 da face, 1 furo só que atravessa o tubo, pelas duas paredes — usuário confirmou). Chanfros 0,5 x 45° nas
// 4 quinas, como no 035824.PIT (30/01/2026, T7D7 / T2D1 / T8D8), que não faz o furo (furação fora do torno).
// Roda dentro do Simulador CNC.html: des35824().
window.ITEM35824 = { DI: 27, DE: 32, L: 66.5, CH: 0.5, FURO: 6.5, AF: 33.25 };
window.des35824 = function(){
  const I = ITEM35824, ri = I.DI / 2, re = I.DE / 2, L = I.L, c = I.CH, a0 = I.AF - I.FURO / 2, a1 = I.AF + I.FURO / 2, f = v => fv3(v);
  const set = (k, v) => { const e = document.querySelector(`#dwgFields input[data-d="${k}"]`); if (e) e.value = v; }; set("prog", "35824"); set("mat", "TEFLON PURO"); set("cod", "33567");
  const poly = [[0, ri + c], [0, re - c], [c, re], [L - c, re], [L, re - c], [L, ri + c], [L - c, ri], [c, ri]];
  const q = rev3DParams("BUCHA (27 X 32 X 66.5)", poly, L, "do croqui (pptx)"); q.desc = "BUCHA"; q.mat = "TEFLON PURO"; q.isoPropria = true;   // já tem a isométrica própria (sem a automática da 5.110.0)
  Object.defineProperty(q, "customNotes", { value: `BUCHA Ø27 x Ø32 x 66,5 (revestimento de eixo) · furo passante Ø6,5 no meio (atravessa as 2 paredes) · chanfros 0,5 x 45° (4x) · cotas em mm`, writable: true });
  q.customViews = (pp, PT) => {
    let g = "";
    const arr = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="d" marker-start="url(#a)" marker-end="url(#a)"/>`;
    const ext = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="e"/>`;
    const dimH = (x1, x2, y, txt) => arr(x1, y, x2, y) + `<text x="${(x1 + x2) / 2}" y="${y - 5}" class="t" text-anchor="middle">${txt}</text>`;
    const dimV = (x, y1, y2, txt) => { const tx = x + 16, ty = (y1 + y2) / 2; return arr(x, y1, x, y2) + `<text x="${tx}" y="${ty}" class="t" text-anchor="middle" transform="rotate(-90 ${tx} ${ty})">${txt}</text>`; };
    const path = P => `<path d="${P.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(2)},${y.toFixed(2)}`).join("")}Z" class="p"/>`;
    // ---------- VISTA FRONTAL (em cima, à esquerda) ----------
    const sc = 6, cx = 230, cy = 235, ring = r => `M${cx - r},${cy}A${r},${r} 0 1 0 ${cx + r},${cy}A${r},${r} 0 1 0 ${cx - r},${cy}Z`;
    g += `<path d="${ring(re * sc)}${ring(ri * sc)}" class="p" fill-rule="evenodd"/>`;
    g += `<line x1="${cx - re * sc - 14}" y1="${cy}" x2="${cx + re * sc + 14}" y2="${cy}" class="ax"/><line x1="${cx}" y1="${cy - re * sc - 14}" x2="${cx}" y2="${cy + re * sc + 14}" class="ax"/>`;
    // furo passante (vertical) escondido nas duas paredes
    for (const s of [-1, 1]) for (const sg of [-1, 1]){ const x = cx + s * I.FURO / 2 * sc, yi = Math.sqrt(ri * ri - (I.FURO / 2) ** 2), ye = Math.sqrt(re * re - (I.FURO / 2) ** 2);
      g += `<line x1="${x}" y1="${cy + sg * yi * sc}" x2="${x}" y2="${cy + sg * ye * sc}" class="det"/>`; }
    const yA = cy - re * sc - 24, yA2 = cy + re * sc + 24;
    g += `<line x1="${cx}" y1="${yA}" x2="${cx}" y2="${yA + 10}" class="p"/><line x1="${cx}" y1="${yA2 - 10}" x2="${cx}" y2="${yA2}" class="p"/>`;
    g += `<line x1="${cx}" y1="${yA}" x2="${cx + 16}" y2="${yA}" class="p" marker-end="url(#a)"/><line x1="${cx}" y1="${yA2}" x2="${cx + 16}" y2="${yA2}" class="p" marker-end="url(#a)"/>`;
    g += `<text x="${cx + 22}" y="${yA + 4}" class="t">A</text><text x="${cx + 22}" y="${yA2 + 4}" class="t">A</text><text x="${cx}" y="${yA2 + 26}" class="vt" text-anchor="middle">VISTA FRONTAL</text>`;
    // ---------- VISTA ISOMÉTRICA (em cima, à direita) — usuário 30/11/2026 ----------
    { const si = 3.1, ux = 575, vy = 235, c30 = Math.cos(Math.PI / 6);
      // eixo do tubo em x; y para cima; observador em (+1,+1,+1): face x = L e a parede de cima (furo) ficam à vista
      const P = (x, y, z) => [ux + si * (x - L / 2 - z) * c30, vy + si * (0.5 * (x - L / 2 + z) - y)];
      const N = 96, circ = (x, R) => Array.from({ length: N }, (_, i) => { const t = 2 * Math.PI * i / N; return P(x, R * Math.cos(t), R * Math.sin(t)); });
      const pl = (A, cls, extra = "") => `<path d="${A.map(([u, v], i) => `${i ? "L" : "M"}${u.toFixed(2)},${v.toFixed(2)}`).join("")}Z" class="${cls}"${extra}/>`;
      // silhueta: pontos extremos na direção perpendicular ao eixo projetado
      const nrm = [-0.5, c30], dot = ([u, v]) => u * nrm[0] + v * nrm[1];
      const ext0 = circ(0, re), extL = circ(L, re), iMax = ext0.reduce((b, q, i) => dot(q) > dot(ext0[b]) ? i : b, 0), iMin = ext0.reduce((b, q, i) => dot(q) < dot(ext0[b]) ? i : b, 0);
      const arcIdx = (a, b) => { const r = []; for (let i = a; ; i = (i + 1) % N){ r.push(i); if (i === b) break; } return r; };
      // contorno externo = elipse da face L inteira unida à metade "de trás" da elipse da face 0
      const hullA = arcIdx(iMax, iMin).map(i => ext0[i]), hullB = arcIdx(iMin, iMax).map(i => extL[i]);
      const h1 = pl([...hullA, ...hullB], "pl", ` style="fill:#e9e9e9"`), h2 = pl([...arcIdx(iMin, iMax).map(i => ext0[i]), ...arcIdx(iMax, iMin).map(i => extL[i])], "pl", ` style="fill:#e9e9e9"`);
      // escolhe o contorno que contém a face L inteira (maior área)
      const area = A => Math.abs(A.reduce((s, q, i) => { const r = A[(i + 1) % A.length]; return s + q[0] * r[1] - r[0] * q[1]; }, 0)) / 2;
      const hb1 = [...hullA, ...hullB], hb2 = [...arcIdx(iMin, iMax).map(i => ext0[i]), ...arcIdx(iMax, iMin).map(i => extL[i])];
      g += area(hb1) >= area(hb2) ? h1 : h2;
      // furo Ø6,5 na parede de cima (contorno da boca no Ø externo)
      const fr = I.FURO / 2, hole = Array.from({ length: N }, (_, i) => { const t = 2 * Math.PI * i / N, x = I.AF + fr * Math.cos(t), z = fr * Math.sin(t); return P(x, Math.sqrt(re * re - z * z), z); });
      g += pl(hole, "pl", ` style="fill:#8a8a8a"`);
      // face da frente (x = L): anel com o furo do tubo
      g += pl(extL, "pl", ` style="fill:#f7f7f7"`) + pl(circ(L, ri), "pl", ` style="fill:#7a7a7a"`);
      g += `<text x="${ux}" y="${vy + 140}" class="vt" text-anchor="middle">VISTA ISOMÉTRICA</text>`; }
    // ---------- CORTE A-A (embaixo, pelo eixo do furo) ----------
    const ox = 380 - L / 2 * sc, oy = 615, X = a => ox + a * sc, Y = r => oy - r * sc;
    for (const sg of [1, -1]){   // parede de cima (sg 1) e de baixo (sg -1), cortadas pelo furo
      const W = (p0, p1, chL, chR) => [...(chL ? [[p0, ri + c], [p0, re - c], [p0 + c, re]] : [[p0, ri], [p0, re]]),
        ...(chR ? [[p1 - c, re], [p1, re - c], [p1, ri + c], [p1 - c, ri]] : [[p1, re], [p1, ri]]), ...(chL ? [[p0 + c, ri]] : [])].map(([a, r]) => [X(a), oy - sg * r * sc]);
      g += path(W(0, a0, true, false)) + path(W(a1, L, false, true));
    }
    // eixos do tubo e do furo
    g += `<line x1="${X(-2)}" y1="${oy}" x2="${X(L + 2)}" y2="${oy}" class="ax"/><line x1="${X(I.AF)}" y1="${Y(re) - 14}" x2="${X(I.AF)}" y2="${Y(-re) + 14}" class="ax"/>`;
    // arestas dos chanfros internos vistas no fundo do furo
    for (const a of [c, L - c]) g += `<line x1="${X(a)}" y1="${Y(ri)}" x2="${X(a)}" y2="${Y(-ri)}" class="o"/>`;
    // cotas: comprimento e furo em cima, posição do furo embaixo, Ø à direita
    const yT = Y(re);
    g += ext(X(0), yT - 4, X(0), yT - 52) + ext(X(L), yT - 4, X(L), yT - 52) + dimH(X(0), X(L), yT - 46, f(L));
    g += ext(X(a0), yT - 4, X(a0), yT - 26) + ext(X(a1), yT - 4, X(a1), yT - 26) + dimH(X(a0), X(a1), yT - 20, "Ø " + f(I.FURO) + " PASSANTE");
    const yB = Y(-re);
    g += ext(X(0), yB + 4, X(0), yB + 32) + ext(X(I.AF), yB + 14, X(I.AF), yB + 32) + arr(X(0), yB + 26, X(I.AF), yB + 26) + `<text x="${(X(0) + X(I.AF)) / 2}" y="${yB + 42}" class="t" text-anchor="middle">${f(I.AF)}</text>`;
    [[ri, 1], [re, 2]].forEach(([r, k]) => { const xx = X(L) + 30 * k; g += ext(X(L) + 4, Y(r), xx + 6, Y(r)) + ext(X(L) + 4, Y(-r), xx + 6, Y(-r)) + dimV(xx, Y(r), Y(-r), "Ø " + f(2 * r)); });
    // chamada do chanfro
    const mx = X(c / 2), my = Y(re - c / 2);
    g += `<line x1="${mx}" y1="${my}" x2="${mx - 40}" y2="${my - 30}" class="e"/><text x="${mx - 44}" y="${my - 26}" class="tn" text-anchor="end">0,5 x 45° (4x)</text>`;
    g += `<text x="380" y="${yB + 70}" class="vt" text-anchor="middle">CORTE A-A</text>`;
    return g; };
  return q;
};
