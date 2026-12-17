// Desenho CUSTOM - VEDADOR (32,4 x 47,2 x 11,6) 38691 - CONJUNTO de 2 pecas (usuario 17/12/2026):
// "esses dois itens quero que coloque em um desenho junto; o que esta escrito perfil externo e o que muda: manter o desenho normal
//  e acrescentar o externo do outro desenho; o outro desenho e de uma peca que vai montada dentro do canal".
// Materiais (usuario): peca 1 PEAD, peca 2 (38691A) NBR.
// Peca 1 = GR06 32,2/47,4/11,5/41,2/5,5 (38691.pdf) com o EXTERNO do "38691 PERFIL EXTERNO.pdf": Ø45,8 nos 5,8 da esquerda, Ø47,4 no resto.
// Peca 2 = PSR211 30/41/5,35 em NBR (38691A NBR.pdf), montada no canal (Ø41 x 5,4) - a aba de baixo (7,0) passa sob o labio Ø35,4.
// Uso: carregar no Simulador (addScriptTag) -> state.genParams = window.VED38691; openPreview().
(() => {
const c = 0.4;
// PECA 1 - perfil (a = axial 0..11,5 da esquerda, r = raio)
const B = { L: 11.5, rI1: 32.2 / 2, rI2: 35.4 / 2, rC: 41 / 2, rE1: 45.8 / 2, rE2: 47.4 / 2, l1: 3.8, can: 5.4, stepA: 5.8 };
const a1 = B.l1, a2 = B.l1 + B.can;
const prof1 = [[c, B.rI1], [a1 - c, B.rI1], [a1, B.rI1 + c], [a1, B.rC], [a2, B.rC], [a2, B.rI2 + c], [a2 + c, B.rI2], [B.L - c, B.rI2], [B.L, B.rI2 + c],
  [B.L, B.rE2 - c], [B.L - c, B.rE2], [B.stepA, B.rE2], [B.stepA, B.rE1], [c, B.rE1], [0, B.rE1 - c], [0, B.rI1 + c]];
// PECA 2 - PSR211 NBR no proprio sistema (a2 = 0..7 como no desenho 38691A: face do entalhe R0,6 em a = 7)
const arc = (cx, cy, R, t0, t1, n = 20) => Array.from({ length: n + 1 }, (_, i) => { const t = t0 + (t1 - t0) * i / n; return [cx + R * Math.cos(t), cy + R * Math.sin(t)]; });
const N = { cx: 5.4, cy: 36.39 / 2, R: 0.6 };
const tA = Math.atan2(18.76 - N.cy, 5.17 - N.cx), tB = Math.atan2(17.73 - N.cy, 5.0 - N.cx);
const p2own = [[1.65, 20.1], [2.15, 20.6], [5.0, 20.6], [6.45, 21.0], [7.0, 20.45], [7.0, 19.43],
  ...arc(N.cx, N.cy, N.R, tA, tB + 2 * Math.PI * (tB < tA ? 1 : 0)), [6.5, 16.555], [6.5, 15.4], [5.85, 14.75], [4.29, 15.5], [3.11, 15.5],
  [0.28, 14.7], [0, 14.98], [0, 16.315], [1.65, 17.085]];
// montado: face do entalhe (a2 = 7) encostada na parede esquerda do canal (a = 3,8); aba de baixo sob o labio Ø35,4
const prof2 = p2own.map(([a, r]) => [a1 + (7 - a), r]);
const D = r => 2 * r, f = v => fv3(v);

function views(p, PT){
  let g = `<defs><pattern id="hatch2" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#fff"/><path d="M0,0 L6,6 M6,0 L0,6" stroke="#555" stroke-width=".6"/></pattern></defs>`;
  const view = (polys, ox, oy, s, r0) => { const X = a => ox + a * s, Y = r => oy - (r - r0) * s;
    polys.forEach(([pts, fill]) => g += `<path d="${pts.map(([a, r], i) => `${i ? "L" : "M"}${X(a).toFixed(2)},${Y(r).toFixed(2)}`).join("")}Z" class="p" style="fill:url(#${fill})"/>`);
    return { X, Y }; };
  const arr = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="d" marker-start="url(#a)" marker-end="url(#a)"/>`;
  const ext = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="e"/>`;
  const dimH = (x1, x2, y, txt, ty) => arr(x1, y, x2, y) + `<text x="${(x1 + x2) / 2}" y="${ty ?? y - 5}" class="t" text-anchor="middle">${txt}</text>`;
  const dimV = (x, y1, y2, txt, side) => { const tx = x + (side < 0 ? -7 : 16), ty = (y1 + y2) / 2;
    return arr(x, y1, x, y2) + `<text x="${tx}" y="${ty}" class="t" text-anchor="middle" transform="rotate(-90 ${tx} ${ty})">${txt}</text>`; };
  const dia = (xEdge, y, xTxt, txt) => { const L = xTxt < xEdge;
    return `<line x1="${xEdge}" y1="${y}" x2="${xTxt}" y2="${y}" class="e" marker-start="url(#a)"/><text x="${xTxt}" y="${y - 4}" class="t" text-anchor="${L ? "start" : "end"}">${txt}</text>`; };
  const call = (x, y, tx, ty, txt) => `<line x1="${x}" y1="${y}" x2="${tx}" y2="${ty}" class="e"/><text x="${tx + (tx < x ? -4 : 4)}" y="${ty + 4}" class="tn" text-anchor="${tx < x ? "end" : "start"}">${txt}</text>`;
  const bal = (x, y, tx, ty, n) => `<line x1="${x}" y1="${y}" x2="${tx}" y2="${ty}" class="e"/><circle cx="${tx}" cy="${ty}" r="10" fill="#fff" stroke="#b2221f" stroke-width="1"/><text x="${tx}" y="${ty + 4.5}" class="t" text-anchor="middle">${n}</text>`;

  // ---------- PEÇA 1 · CORPO (ampliado) ----------
  { const s = 26, ox = 250, oy = 385, r0 = B.rI1; const { X, Y } = view([[prof1, "hatch"]], ox, oy, s, r0);
    const yT = Y(B.rE2), yB = Y(B.rI1);
    // larguras em cima: 5,8 (degrau do externo) e 11,5
    g += ext(X(0), Y(B.rE1 - c) - 4, X(0), yT - 50) + ext(X(B.L), Y(B.rE2 - c) - 4, X(B.L), yT - 50) + ext(X(B.stepA), yT - 4, X(B.stepA), yT - 26);
    g += dimH(X(0), X(B.L), yT - 44, tolMk(f(B.L), "0.2", "-0.2")) + dimH(X(0), X(B.stepA), yT - 20, f(B.stepA));
    // larguras embaixo: 3,8 / canal 5,4 / 2,3
    const yd = yB + 34;
    g += ext(X(0), Y(B.rI1 + c) + 4, X(0), yd + 6) + ext(X(a1), Y(B.rI1 + c) + 4, X(a1), yd + 6) + ext(X(a2), Y(B.rI2 + c) + 4, X(a2), yd + 6) + ext(X(B.L), Y(B.rI2 + c) + 4, X(B.L), yd + 6);
    g += dimH(X(0), X(a1), yd, f(B.l1), yd + 15) + dimH(X(a1), X(a2), yd, tolMk(f(B.can), "0.1", "-0.1"), yd + 15) + dimH(X(a2), X(B.L), yd, f(B.L - a2), yd + 15);
    // diâmetros: esquerda Ø45,8 e Ø32,2 ; direita Ø47,4, Ø41 (fundo do canal) e Ø35,4
    g += dia(X(c), Y(B.rE1), X(0) - 105, `Ø ${f(D(B.rE1))}`) + dia(X(c), yB, X(0) - 105, `Ø ${f(D(B.rI1))}`);
    g += dia(X(B.L - c), yT, X(B.L) + 135, tolMk(`Ø ${f(D(B.rE2))}`, "0.038", "-0.25")) + dia(X(a2), Y(B.rC), X(B.L) + 135, `Ø ${f(D(B.rC))}`) + dia(X(B.L - c), Y(B.rI2), X(B.L) + 135, `Ø ${f(D(B.rI2))}`);
    g += call(X(c / 2), Y(B.rE1 - c / 2), X(0) - 30, yT - 8, `${fmtN(c, 1)} x 45° (8x)`);
    g += `<text x="${X(B.L / 2)}" y="${yd + 42}" class="vt" text-anchor="middle">PEÇA 1 · CORPO PEAD (ampliado) · externo Ø45,8 / Ø47,4</text>`; }

  // ---------- CONJUNTO MONTADO ----------
  { const s = 13, ox = 245, oy = 790, r0 = 14.5; const { X, Y } = view([[prof1, "hatch"], [prof2, "hatch2"]], ox, oy, s, r0);
    g += bal(X(1.8), Y(20), X(0) - 26, Y(23.5), 1) + bal(X(9.6), Y(16.4), X(B.L) + 24, Y(15.2), 2);
    g += `<text x="${X(B.L / 2)}" y="${Y(14.7) + 30}" class="vt" text-anchor="middle">CONJUNTO MONTADO</text>`; }

  // ---------- PEÇA 2 · NBR (no sentido do desenho 38691A) ----------
  { const s = 26, ox = 490, oy = 740, r0 = 14.7; const { X, Y } = view([[p2own, "hatch2"]], ox, oy, s, r0);
    const yt = Y(21), yb = Y(14.7);
    g += ext(X(0), Y(16.3) - 4, X(0), yt - 50) + ext(X(7), Y(20.45) - 4, X(7), yt - 50) + ext(X(1.65), Y(20.1) - 4, X(1.65), yt - 26);
    g += dimH(X(0), X(7), yt - 44, tolMk(f(7), "0.2", "-0.2")) + dimH(X(1.65), X(7), yt - 20, tolMk(f(5.35), "0.1", "-0.1"));
    const yd = yb + 30;
    g += ext(X(0), Y(14.98) + 4, X(0), yd + 6) + ext(X(3.11), Y(15.5) + 4, X(3.11), yd + 6) + ext(X(4.29), Y(15.5) + 4, X(4.29), yd + 6) + ext(X(6.5), Y(15.4) + 4, X(6.5), yd + 6) + ext(X(7), Y(19.43) + 4, X(7), yd + 6);
    g += dimH(X(0), X(3.11), yd, f(3.11), yd + 15) + dimH(X(4.29), X(6.5), yd, f(2.2), yd + 15) + dimH(X(6.5), X(7), yd, f(0.5), yd + 15);
    g += dia(X(2.15), Y(20.6), X(0) - 70, tolMk(`Ø ${f(41.2)}`, "0.4", "-0.2")) + dia(X(0), Y(16.315), X(0) - 70, `Ø ${f(32.63)}`) + dia(X(0.28), yb, X(0) - 70, `Ø ${f(29.4)}`);
    g += dia(X(6.45), yt, X(7) + 100, `Ø ${f(42)}`) + dia(X(7), Y(19.43), X(7) + 100, `Ø ${f(38.87)}`) + dia(X(4.8), Y(N.cy), X(7) + 100, `Ø ${f(36.39)}`) + dia(X(6.5), Y(16.555), X(7) + 100, `Ø ${f(33.11)}`) + dia(X(4.29), Y(15.5), X(7) + 100, `Ø ${f(31)}`) + dia(X(5.85), Y(14.75), X(7) + 100, `Ø ${f(29.5)}`);
    g += ext(X(7) + 4, yt, X(7) + 22, yt) + ext(X(7) + 4, Y(14.75), X(7) + 22, Y(14.75)) + dimV(X(7) + 16, yt, Y(14.75), tolMk(`Secção ${f(6.25)}`, "0.2", "-0.2"), 1);
    g += call(X(N.cx - N.R * 0.7), Y(N.cy + N.R * 0.7), X(4.2), Y(19.6), `R${fmtN(N.R, 2)} · centro a ${fmtN(2.2, 2)} da face`);
    g += call(X(0.8), Y(16.65), X(0) - 12, Y(17.9), `65°`) + call(X(1.9), Y(20.35), X(0.4), Y(21.9), `${fmtN(0.5, 1)} x 45°`);
    g += `<text x="${X(3.5)}" y="${yd + 34}" class="vt" text-anchor="middle">PEÇA 2 · NBR (vai montada no canal)</text>`; }
  return g;
}

const p = { tipoGen: "custom", desc: "VEDADOR", dint: 32.4, dext: 47.2, h: 11.6,
  customProfile: prof1.map(([a, r]) => [-a, r]), customViews: views,
  customNotes: `Peça 1: corpo PEAD Ø${f(32.2)} x Ø${f(47.4)} x ${f(11.5)} (externo Ø45,8 nos ${f(5.8)} da esquerda) · Peça 2: NBR Ø${f(29.4)} x Ø${f(41.2)} x ${f(7)} montada no canal Ø41 x 5,4 · cotas em mm` };
window.VED38691 = p;
state.genParams = p;
const obs = document.querySelector("#dwgFields input[data-d=obs]"); if (obs && !obs.value) obs.value = "CONJUNTO 2 PEÇAS";
const mat = document.querySelector("#dwgFields input[data-d=mat]"); if (mat) mat.value = "PEÇA 1: PEAD · PEÇA 2: NBR";
})();
