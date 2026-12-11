// PSH E (23.5 X 35 X 6.1) 46996 — UHMW, bucha 18 x 50, cód. interno 46980 (usuário 11/12/2026: "faz o programa e desenho deste item";
// T7D7 / T4D4 / T8D8 / T2D86 bedame frontal 3 mm com o zero na face de cima; tolerâncias: lábio ext. +0,1 / int. −0,1,
// calcanhar ext. −0,1 / int. +0,1, canal ±0,1, altura −0,1).
// Secção do STL do Inventor (W:\...\DESENHOS\PSH E\PSH E (23.5 X 35 X 6.1) 46996\), a = 0 face de trás, a = 6,1 face dos lábios
// (Z0 do programa, à direita no desenho):
//   lábio int. Ø23,3 a 0,2 da face (chanfro 0,2 x 45°) → cone até o calcanhar int. Ø23,7 a 0,4 de trás → chanfro 0,4 x 30° (Ø24,162);
//   lábio ext. Ø35 a 0,2 da face (chanfro 0,2 x 45°) → cone até o calcanhar ext. Ø33,9 a 0,4 de trás → chanfro 0,4 x 45° (Ø33,1);
//   canal frontal reto Ø26,1 a Ø32,5 (3,2 de largura no raio), fundo a 3,3 da face.
// Roda dentro do Simulador CNC.html: prog46996() devolve { pit, mcs }; des46996() devolve o perfil do desenho.
(function(){
  window.ITEM46996 = {
    poly: [[0, 12.0809], [0, 16.55], [0.4, 16.95], [5.9, 17.5], [6.1, 17.3], [6.1, 16.25], [2.8, 16.25], [2.8, 13.05], [6.1, 13.05],
      [6.1, 11.85], [5.9, 11.65], [0.4, 11.85]],
    D_INT: 23.5, D_EXT: 35, H: 6.1, tI: 18, tO: 50, r: 0.4,
    G_IN: 13.05, G_OUT: 16.25, G_P: 3.3, BDM: 3,
    MAT: "UHMW", PROG: "46996", COD: "46980"
  };
})();
// programa pelo gerador do Simulador para peça do desenho do 3D (prog3DBuild, 5.189.0 — mesmas regras e parâmetros do botão
// "Gerar o programa" do desenho do 3D: face, desbaste por níveis, acabamento, recuos pelo Ø seguro, corte, G92) com UHMW e bucha 18 x 50.
// O gerador não faz canal na face: o canal frontal entra depois da face com a T2D86 (usuário 11/12/2026: "por que não usou os
// parâmetros para fazer o programa igual ao simulador?").
window.prog46996 = function(){
  const I = ITEM46996, f3 = v => fx(v, 3);
  const R = prog3DBuild(des46996(), { mat: I.MAT, frente: "D", bucha: [I.tI, I.tO] });
  const L = R.text.split("\n");
  L[0] = L[0].replace(/^%PSH E /, "%PSHE ");   // nome do programa Fagor sem espaço (como o 046742)
  L[1] = ";PSH E (23.5 X 35 X 6.1) 46996 - Z0 = FACE DOS LABIOS / CANAL FRONTAL T2D86 - GERADO DO DESENHO DO 3D - CONFERIR ANTES DE RODAR";
  // canal frontal com a T2D86 (bedame frontal 3 mm, zero na face de cima = X na parede de fora do corte): canal de 3,2 no raio
  // → 2 mergulhos: X32,5 (corta Ø32,5 → Ø26,5) e X32,1 (corta Ø32,1 → Ø26,1), fundo Z −3,3, F0,05 (como o 046725)
  const xG1 = 2 * I.G_OUT, xG2 = 2 * (I.G_IN + I.BDM);
  const G = [";( *********************** )", ";( FRONT GROOVE            )", ";( *********************** )", "G0 Z70", "T2D86; (BDM FRONTAL 3MM - ZERO NA FACE DE CIMA)", ";", ";"];
  for (const x of [xG1, xG2]) G.push(`G0 X${f3(x)} Z3.000`, `G1 X${f3(x)} Z${f3(-I.G_P)} F0.050`, `G0 X${f3(x)} Z3.000`);
  G.push("");
  const iO = L.findIndex(l => /^;\( OUTSIDE/.test(l)) - 1;   // antes do bloco do externo (logo depois da face)
  L.splice(iO, 0, ...G);
  const pit = L.join("\n"), mcs = fagorToMcs(pit);
  return { pit, mcs: typeof mcs === "string" ? mcs : JSON.stringify(mcs), avisos: R.avisos.filter(a => !/FACE DA FRENTE/.test(a)) };   // canal da face: feito pela T2D86
};
// desenho: padrão do desenho do 3D (rev3DViews) — Ø no corte A-A, secção só com alturas, canal e Secção; face dos lábios (Z0) à direita
window.des46996 = function(){
  const I = ITEM46996;
  const set = (k, v) => { const e = document.querySelector(`#dwgFields input[data-d="${k}"]`); if (e) e.value = v; };
  set("prog", I.PROG); set("mat", I.MAT); set("cod", I.COD); set("obs", "");
  const q = rev3DParams("PSH E (23.5 X 35 X 6.1).stl", I.poly, I.H); q.desc = "PSH E"; q.mat = I.MAT; q.dint = I.D_INT; q.dext = I.D_EXT;
  q.buchaProg = [I.tI, I.tO];   // "Bucha Ø18 x Ø50" embaixo do material
  q.customTools = ["T7D7", "T2D86", "T4D4", "T8D8"];
  const T = (ts, ti) => ({ ts, ti });
  q.cotas3D = { L: T("0", "-0.1"),
    "D:35.000": T("0.1", "0"), "D:23.300": T("0", "-0.1"),     // lábios: externo +0,1 · interno −0,1
    "D:33.900": T("0", "-0.1"), "D:23.700": T("0.1", "0"),     // calcanhares: externo −0,1 · interno +0,1
    "D:26.100": T("0.1", "-0.1"), "D:32.500": T("0.1", "-0.1"),   // canal ±0,1: paredes
    "FC:6.100:13.050": { hide: true } };   // profundidade 3,3 ±0,1: refeita abaixo dentro do canal (a automática encostava na Secção)
  Object.defineProperty(q, "customNotes", { value: "PSH E Ø23,5 x Ø35 x 6,1 · UHMW · secção do 3D (Inventor) · canal frontal reto 3,2 x 3,3 · cotas em mm", writable: true });
  // calcanhares Ø23,7 +0,1 e Ø33,9 −0,1: o desenho do 3D não cota Ø que termina em chanfro — vão à mão no CORTE A-A, lado de trás
  // (esquerda; os Ø da frente ficam à direita). Mesma escala do rev3DViews (folha em pé, corte inteiro: Ø ext ≤ 100).
  const orig = q.customViews;
  q.customViews = (pp, PT) => { let g = orig(pp, PT);
    const L = I.H, rmax = 17.5, sc = (PT ? 300 : 250) / (2 * rmax), cy = PT ? 238 : 270, ox2 = PT ? 540 : 410, sc2 = Math.min(sc, (PT ? 180 : 140) / L);
    const X2 = a => ox2 + (a - L / 2) * sc2, Y2 = r => cy - r * sc;
    const arr = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="d" marker-start="url(#a)" marker-end="url(#a)"/>`;
    const ext = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="e"/>`;
    [[11.85, tolMk("Ø 23,7", "0.1", "0")], [16.95, tolMk("Ø 33,9", "0", "-0.1")]].forEach(([r, txt], k) => {
      const xx = X2(0) - 6 - 26 * (k + 1), xe = X2(0.4), tx = xx - 5;
      g += ext(xe - 3, Y2(r), xx - 6, Y2(r)) + ext(xe - 3, Y2(-r), xx - 6, Y2(-r)) + arr(xx, Y2(r), xx, Y2(-r)) +
        `<text x="${tx}" y="${cy}" class="t" text-anchor="middle" transform="rotate(-90 ${tx} ${cy})">${txt}</text>`; });
    // profundidade do canal 3,3 ±0,1 dentro do canal (secção ampliada, mesma escala do rev3DViews)
    const rmin = 11.65, Hh = rmax - rmin, bx0 = PT ? 170 : 650, bx1 = PT ? 600 : 970, by0 = PT ? 530 : 150, by1 = PT ? 715 : 390;
    const s = Math.min((bx1 - bx0) / L, (by1 - by0) / Hh, 60), ox = (bx0 + bx1) / 2 - L * s / 2, oy = (by0 + by1) / 2 + Hh * s / 2;
    const X = a => ox + a * s, Y = r => oy - (r - rmin) * s, yc = Y(I.G_IN + 0.8), xa = X(L - I.G_P), xb = X(L);
    // profundidade 3,3 na parte de baixo do canal; largura (secção do canal) 3,2 ±0,1 em pé perto do fundo, texto na parte de cima
    // (usuário 11/12/2026: "acrescenta a cota da secção do canal também")
    const xv = xa + 12, yv = Y(I.G_OUT - 1), yi = Y(I.G_IN), yo = Y(I.G_OUT);
    const h = arr(xa, yc, xb, yc) + `<text x="${(xa + xb) / 2 + 6}" y="${yc - 5}" class="t" text-anchor="middle">${tolMk("3,3", "0.1", "-0.1")}</text>` +
      arr(xv, yi, xv, yo) + `<text x="${xv + 13}" y="${yv}" class="t" text-anchor="middle" transform="rotate(-90 ${xv + 13} ${yv})">${tolMk("3,2", "0.1", "-0.1")}</text>`;
    const T = "SECÇÃO (ampliada)</text>", iT = g.indexOf(T); if (iT < 0) return g + h;
    const i0 = g.lastIndexOf("<text", iT); return g.slice(0, i0) + h + g.slice(i0); };
  return q;
};
