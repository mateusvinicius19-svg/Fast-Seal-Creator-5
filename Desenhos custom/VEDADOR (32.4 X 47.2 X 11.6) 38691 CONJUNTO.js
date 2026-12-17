// Desenho CUSTOM - VEDADOR (32,4 x 47,2 x 11,6) 38691 - CONJUNTO de 2 pecas (usuario 17/12/2026):
// "esses dois itens quero que coloque em um desenho junto; o que esta escrito perfil externo e o que muda: manter o desenho normal
//  e acrescentar o externo do outro desenho; o outro desenho e de uma peca que vai montada dentro do canal".
// Materiais (usuario): peca 1 PEAD, peca 2 (38691A) NBR.
// Peca 1 = GR06 32,2/47,4/11,5/41,2/5,5 (38691.pdf) com o EXTERNO do "38691 PERFIL EXTERNO.pdf": Ø45,8 nos 5,8 da esquerda, Ø47,4 no resto.
// Peca 2 = PSR211 30/41/5,35 em NBR (38691A NBR.pdf), montada no canal (Ø41 x 5,4) - a aba de baixo (7,0) passa sob o labio Ø35,4.
// 5.321.2 (usuario: "melhora o padrao do desenho, as cotas, ja falamos sobre"): padrao aprovado (5.184.0, NBR 10126) -
//   todos os Ø so no CORTE A-A (tras a esquerda, frente a direita, o menor perto da peca; metade de cima, seta ate passar a linha
//   de centro); SECCAO ampliada so com o contorno, alturas medidas da face da esquerda, "Secção" - sem Ø, chanfros, raios e angulos.
//   Peca 2 desenhada no sentido em que vai montada (face do entalhe a esquerda), com as cotas do 38691A (2 / 5,35 / 7, 0,5 / 2,2 ...).
// Programas (usuario): peca 1 = 038691.PIT, peca 2 (NBR) = 038691A.PIT. Cod. interno do item no ARGUS: 38310.
// Folhas no I: (17/12/2026): "... 38691 CONJUNTO.pdf" (cod. 38310), "... 38691 - PECA 1 PEAD.pdf", "... 38691A - PECA 2 NBR.pdf"
//   (pecas separadas: desenho padrao do 3D, window.VED38691_P1/_P2) e as 3 juntas em COMPLETO\... 38691.pdf = Anexo 1 do item
//   38310 no ARGUS (programa 38691). Os PDFs do Mastor (38691.pdf, PERFIL EXTERNO, 38691A NBR) ficaram como estavam.
// Uso: carregar no Simulador (addScriptTag) -> state.genParams = window.VED38691; openPreview().
(() => {
const c = 0.4;
// PECA 1 - perfil (a = axial 0..11,5 da esquerda, r = raio)
const B = { L: 11.5, rI1: 32.2 / 2, rI2: 35.4 / 2, rC: 41 / 2, rE1: 45.8 / 2, rE2: 47.4 / 2, l1: 3.8, can: 5.4, stepA: 5.8 };
const a1 = B.l1, a2 = B.l1 + B.can;
const prof1 = [[c, B.rI1], [a1 - c, B.rI1], [a1, B.rI1 + c], [a1, B.rC], [a2, B.rC], [a2, B.rI2 + c], [a2 + c, B.rI2], [B.L - c, B.rI2], [B.L, B.rI2 + c],
  [B.L, B.rE2 - c], [B.L - c, B.rE2], [B.stepA, B.rE2], [B.stepA, B.rE1], [c, B.rE1], [0, B.rE1 - c], [0, B.rI1 + c]];
// PECA 2 - PSR211 NBR no sistema do desenho 38691A (face do entalhe R0,6 em a = 7)
const arc = (cx, cy, R, t0, t1, n = 20) => Array.from({ length: n + 1 }, (_, i) => { const t = t0 + (t1 - t0) * i / n; return [cx + R * Math.cos(t), cy + R * Math.sin(t)]; });
const N = { cx: 5.4, cy: 36.39 / 2, R: 0.6 };
const tA = Math.atan2(18.76 - N.cy, 5.17 - N.cx), tB = Math.atan2(17.73 - N.cy, 5.0 - N.cx);
const p2own = [[1.65, 20.1], [2.15, 20.6], [5.0, 20.6], [6.45, 21.0], [7.0, 20.45], [7.0, 19.435],
  ...arc(N.cx, N.cy, N.R, tA, tB + 2 * Math.PI * (tB < tA ? 1 : 0)), [6.5, 16.555], [6.5, 15.4], [5.85, 14.75], [4.29, 15.5], [3.11, 15.5],
  [0.28, 14.7], [0, 14.98], [0, 16.315], [1.65, 17.085]];
const L2 = 7, q2 = p2own.map(([a, r]) => [L2 - a, r]);   // no sentido de montagem: face do entalhe a esquerda (a = 0)
const prof2 = q2.map(([a, r]) => [a1 + a, r]);            // montado: face do entalhe na parede esquerda do canal (a = 3,8)
const D = r => 2 * r, f = v => fv3(v);

function views(p, PT){
  let g = `<defs><pattern id="hatch2" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#fff"/><path d="M0,0 L6,6 M6,0 L0,6" stroke="#555" stroke-width=".6"/></pattern></defs>`;
  const path = (pts, X, Y, fill) => `<path d="${pts.map(([a, r], i) => `${i ? "L" : "M"}${X(a).toFixed(2)},${Y(r).toFixed(2)}`).join("")}Z" class="p"${fill ? ` style="fill:url(#${fill})"` : ""}/>`;
  const arr = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="d" marker-start="url(#a)" marker-end="url(#a)"/>`;
  const ext = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="e"/>`;
  const dimH = (x1, x2, y, txt, ty) => arr(x1, y, x2, y) + `<text x="${(x1 + x2) / 2}" y="${ty ?? y - 5}" class="t" text-anchor="middle">${txt}</text>`;
  const vtxt = (tx, ty, txt) => `<text x="${tx}" y="${ty}" class="t" text-anchor="middle" transform="rotate(-90 ${tx} ${ty})">${txt}</text>`;
  const dimV = (x, y1, y2, txt, sd) => arr(x, y1, x, y2) + vtxt(x + (sd < 0 ? -5 : 16), (y1 + y2) / 2, txt);
  const bal = (x, y, tx, ty, n) => `<line x1="${x}" y1="${y}" x2="${tx}" y2="${ty}" class="e"/><circle cx="${tx}" cy="${ty}" r="10" fill="#fff" stroke="#b2221f" stroke-width="1"/><text x="${tx}" y="${ty + 4.5}" class="t" text-anchor="middle">${n}</text>`;

  // CORTE A-A (metade de cima): Ø da esquerda [{r, a}] e da direita, do menor para o maior
  const corte = (poly, L, cx, cy, sc, esq, dir, tolL, titulo, fill) => {
    const X = a => cx + (a - L / 2) * sc, Y = r => cy - r * sc, rmax = Math.max(...poly.map(q => q[1]));
    g += path(poly, X, Y, fill) + `<line x1="${X(0) - 14}" y1="${cy}" x2="${X(L) + 14}" y2="${cy}" class="ax"/>`;
    const dimM = (x, y1, txt, sd) => `<line x1="${x}" y1="${y1}" x2="${x}" y2="${cy + 14}" class="d" marker-start="url(#a)"/>` + vtxt(x + (sd < 0 ? -5 : 16), (y1 + cy) / 2, txt);
    esq.forEach((o, k) => { const xx = X(0) - 8 - 20 * (k + 1); g += ext(X(o.a) - 3, Y(o.r), xx - 6, Y(o.r)) + dimM(xx, Y(o.r), o.t || `Ø ${f(D(o.r))}`, -1); });
    dir.forEach((o, k) => { const xx = X(L) + 8 + 20 * (k + 1); g += ext(X(o.a) + 3, Y(o.r), xx + 6, Y(o.r)) + dimM(xx, Y(o.r), o.t || `Ø ${f(D(o.r))}`, 1); });
    const yT = Y(rmax);
    g += ext(X(0), yT - 4, X(0), yT - 26) + ext(X(L), yT - 4, X(L), yT - 26) + dimH(X(0), X(L), yT - 20, tolL);
    g += `<text x="${cx}" y="${cy + 34}" class="vt" text-anchor="middle">${titulo}</text>`;
  };

  // ---------- PEÇA 1 · CORPO PEAD ----------
  corte(prof1, B.L, 175, 262, 7.6,
    [{ r: B.rI1, a: c }, { r: B.rE1, a: c }],
    [{ r: B.rI2, a: B.L - c }, { r: B.rC, a: a2 }, { r: B.rE2, a: B.L - c, t: tolMk(`Ø ${f(D(B.rE2))}`, "0.038", "-0.25") }],
    tolMk(f(B.L), "0.2", "-0.2"), "CORTE A-A · PEÇA 1 · PROG. 38691", "hatch");
  { const s = 22, ox = 440, oy = 250, X = a => ox + a * s, Y = r => oy - (r - B.rI1) * s, yT = Y(B.rE2), yB = Y(B.rI1);
    g += path(prof1, X, Y, "hatch");
    // em cima, medidas da face da esquerda: 5,8 (degrau do externo) e 11,5
    g += ext(X(0), Y(B.rE1) - 4, X(0), yT - 42) + ext(X(B.stepA), yT - 4, X(B.stepA), yT - 26) + ext(X(B.L), Y(B.rE2 - c) - 4, X(B.L), yT - 42);
    g += dimH(X(0), X(B.stepA), yT - 20, f(B.stepA)) + dimH(X(0), X(B.L), yT - 36, tolMk(f(B.L), "0.2", "-0.2"));
    // embaixo: 1ª parede do canal (3,8) e a largura do canal na mesma linha (5,4)
    const yd = yB + 28;
    g += ext(X(0), Y(B.rI1 + c) + 4, X(0), yd + 6) + ext(X(a1), Y(B.rI1 + c) + 4, X(a1), yd + 6) + ext(X(a2), Y(B.rI2 + c) + 4, X(a2), yd + 6);
    g += dimH(X(0), X(a1), yd, f(B.l1), yd + 13) + dimH(X(a1), X(a2), yd, tolMk(f(B.can), "0.1", "-0.1"), yd + 13);
    // secção da face da esquerda (6,8), da face da direita (6,0) e secção total (7,6)
    const xl = X(0) - 34; g += ext(X(0) - 4, Y(B.rE1), xl - 6, Y(B.rE1)) + ext(X(0) - 4, yB, xl - 6, yB) + dimV(xl, Y(B.rE1), yB, f(B.rE1 - B.rI1), -1);
    const xr1 = X(B.L) + 22, xr2 = X(B.L) + 56;
    g += ext(X(B.L) + 4, yT, xr2 + 6, yT) + ext(X(B.L) + 4, Y(B.rI2), xr1 + 6, Y(B.rI2)) + ext(X(B.L - c) - 20, yB, xr2 + 6, yB);
    g += dimV(xr1, yT, Y(B.rI2), tolMk(f(B.rE2 - B.rI2), "0.02", "-0.12"), 1) + dimV(xr2, yT, yB, tolMk(`Secção ${f(B.rE2 - B.rI1)}`, "0.03", "-0.15"), 1);
    g += `<text x="${X(B.L / 2)}" y="${yd + 34}" class="vt" text-anchor="middle">SECÇÃO PEÇA 1 · PEAD · 38691</text>`; }

  // ---------- PEÇA 2 · NBR (no sentido em que vai montada) ----------
  corte(q2, L2, 190, 572, 7.6,
    [{ r: 15.5, a: L2 - 4.29 }, { r: 16.555, a: 0.5 }, { r: 19.435, a: 0 }, { r: 20.6, a: L2 - 5.0, t: tolMk(`Ø ${f(41.2)}`, "0.4", "-0.2") }, { r: 21, a: 0.55 }],
    [{ r: 14.7, a: L2 - 0.28 }, { r: 16.315, a: L2 }, { r: 17.085, a: L2 - 1.65 }],
    tolMk(f(L2), "0.2", "-0.2"), "CORTE A-A · PEÇA 2 · PROG. 38691A", "hatch2");
  { const s = 30, ox = 490, oy = 580, X = a => ox + a * s, Y = r => oy - (r - 14.7) * s, yT = Y(21), yB = Y(14.7);
    g += path(q2, X, Y, "hatch2");
    // em cima, medidas da face da esquerda (face do entalhe): 2 · 5,35 · 7
    const zt = [[2.0, f(2)], [L2 - 1.65, tolMk(f(5.35), "0.1", "-0.1")], [L2, tolMk(f(L2), "0.2", "-0.2")]], yTop = { 2: Y(20.6), [L2 - 1.65]: Y(20.1), [L2]: Y(17.085) };
    zt.forEach(([z, t], k) => { const yd = yT - 20 - 16 * k; g += ext(X(z), (yTop[z] ?? yT) - 4, X(z), yd - 6) + dimH(X(0), X(z), yd, t); });
    g += ext(X(0), Y(20.45) - 4, X(0), yT - 20 - 16 * 2 - 6);
    // embaixo, da mesma face: 0,5 · 2,71 · 3,89
    const zb = [0.5, L2 - 4.29, L2 - 3.11], yBot = { 0.5: Y(15.4), [L2 - 4.29]: Y(15.5), [L2 - 3.11]: Y(15.5) };
    zb.forEach((z, k) => { const yd = yB + 26 + 15 * k; g += ext(X(z), yBot[z] + 4, X(z), yd + 6) + dimH(X(0), X(z), yd, f(z), yd + 12); });
    g += ext(X(0), Y(19.435) + 4, X(0), yB + 26 + 15 * 2 + 6);
    // entalhe aberto na face da esquerda: profundidade 2,2 (do fundo do raio até a face)
    { const y = Y(N.cy), xf = X(0), xd = X(L2 - (N.cx - N.R)); g += arr(xf, y, xd, y) + ext(xf - 30, y, xf, y) + `<text x="${xf - 8}" y="${y - 4}" class="t" text-anchor="end">${f(2.2)}</text>`; }
    // secção do lado do entalhe (6,25, do Ø42 ao Ø29,5) à esquerda e secção da face da direita (5,9) à direita
    const xl = X(0) - 54; g += ext(X(0.55) - 4, yT, xl - 6, yT) + ext(X(L2 - 5.85) - 4, Y(14.75), xl - 6, Y(14.75)) + dimV(xl, yT, Y(14.75), tolMk(`Secção ${f(6.25)}`, "0.2", "-0.2"), -1);
    const xr = X(L2) + 26; g += ext(X(L2 - 2.15) + 4, Y(20.6), xr + 6, Y(20.6)) + ext(X(L2 - 0.28) + 4, yB, xr + 6, yB) + dimV(xr, Y(20.6), yB, f(20.6 - 14.7), 1);
    g += `<text x="${X(L2 / 2)}" y="${yB + 88}" class="vt" text-anchor="middle">SECÇÃO PEÇA 2 · NBR · 38691A</text>`; }

  // ---------- VISTA FRONTAL (conjunto) ----------
  { const sc = 2.3, cx = 130, cy = 712, R = r => r * sc;
    const ring = r => `M${cx - r},${cy}A${r},${r} 0 1 0 ${cx + r},${cy}A${r},${r} 0 1 0 ${cx - r},${cy}Z`;
    g += `<path d="${ring(R(B.rE2))}${ring(R(14.7))}" class="p" fill-rule="evenodd"/>`;
    [B.rE1, B.rC, B.rI2, B.rI1].forEach(r => g += `<circle cx="${cx}" cy="${cy}" r="${R(r)}" class="e" style="fill:none"/>`);
    g += `<line x1="${cx - R(B.rE2) - 10}" y1="${cy}" x2="${cx + R(B.rE2) + 10}" y2="${cy}" class="ax"/><line x1="${cx}" y1="${cy - R(B.rE2) - 10}" x2="${cx}" y2="${cy + R(B.rE2) + 10}" class="ax"/>`;
    const yA = cy - R(B.rE2) - 18, yA2 = cy + R(B.rE2) + 18;
    g += `<line x1="${cx}" y1="${yA}" x2="${cx}" y2="${yA + 8}" class="p"/><line x1="${cx}" y1="${yA2 - 8}" x2="${cx}" y2="${yA2}" class="p"/>`;
    g += `<line x1="${cx}" y1="${yA}" x2="${cx + 14}" y2="${yA}" class="p" marker-end="url(#a)"/><line x1="${cx}" y1="${yA2}" x2="${cx + 14}" y2="${yA2}" class="p" marker-end="url(#a)"/>`;
    g += `<text x="${cx + 20}" y="${yA + 4}" class="t">A</text><text x="${cx + 20}" y="${yA2 + 4}" class="t">A</text><text x="${cx}" y="${yA2 + 22}" class="vt" text-anchor="middle">VISTA FRONTAL</text>`; }

  // ---------- CONJUNTO MONTADO ----------
  { const s = 12, ox = 330, oy = 788, r0 = 14.5, X = a => ox + a * s, Y = r => oy - (r - r0) * s;
    g += path(prof1, X, Y, "hatch") + path(prof2, X, Y, "hatch2");
    g += bal(X(1.8), Y(20), X(0) - 26, Y(23.2), 1) + bal(X(9.6), Y(16.4), X(B.L) + 26, Y(15.2), 2);
    g += `<text x="${X(B.L / 2)}" y="${oy + 20}" class="vt" text-anchor="middle">CONJUNTO MONTADO</text>`; }
  return g;
}

const p = { tipoGen: "custom", desc: "VEDADOR", dint: 32.4, dext: 47.2, h: 11.6, isoPropria: true,
  customProfile: prof1.map(([a, r]) => [-a, r]), customViews: views,
  customNotes: `Peça 1 (programa 38691): corpo PEAD Ø${f(32.2)} x Ø${f(47.4)} x ${f(11.5)} · Peça 2 (programa 38691A): NBR Ø${f(29.4)} x Ø${f(42)} x ${f(7)} montada no canal Ø41 x 5,4 · cotas em mm` };
window.VED38691 = p;
state.genParams = p;
const obs = document.querySelector("#dwgFields input[data-d=obs]"); if (obs && !obs.value) obs.value = "CONJUNTO 2 PEÇAS";
const mat = document.querySelector("#dwgFields input[data-d=mat]"); if (mat) mat.value = "PEÇA 1: PEAD · PEÇA 2: NBR";
const prg = document.querySelector("#dwgFields input[data-d=prog]"); if (prg) prg.value = "38691 / 38691A";
// Pecas separadas (usuario: "faz um desenho das pecas separadas tambem"): desenho padrao do 3D com as tolerancias dos originais.
const T = (ts, ti) => ({ ts, ti });
const p1 = rev3DParams("VEDADOR (32.4 X 47.2 X 11.6).stl", prof1, B.L), p2 = rev3DParams("VEDADOR (32.4 X 47.2 X 11.6) A.stl", q2, L2);
Object.assign(p1, { desc: "VEDADOR", mat: "PEAD", cotas3D: { L: T("0.2", "-0.2"), S: T("0.03", "-0.15"), "D:47.400": T("0.038", "-0.25") },
  notas3D: "CANAL 5,4 ±0,1 (DE 3,8 A 9,2 DA FACE) · SECÇÃO NA FACE DA DIREITA 6 +0,02 / −0,12" });   // prog 38691, obs "PEÇA 1 DO CONJUNTO 38310"
Object.assign(p2, { desc: "VEDADOR", mat: "NBR", cotas3D: { L: T("0.2", "-0.2"), "HT:5.350": T("0.1", "-0.1"), "D:41.200": T("0.4", "-0.2"),
  S: { hide: true }, S0: { hide: true }, "HB:3.890": { hide: true } },
  notas3D: "SECÇÃO 6,25 ±0,2 (Ø42 A Ø29,5) · ENTALHE: PROF. 2,2 DA FACE · Ø31 DE 2,71 A 3,89" });   // prog 38691A, obs "PEÇA 2 DO CONJUNTO 38310"
window.VED38691_P1 = p1; window.VED38691_P2 = p2;
})();
