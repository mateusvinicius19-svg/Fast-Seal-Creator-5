// PSH E (34.92 X 44.52 X 5) 46742 — TEFLON + BR (PTFE + bronze), cód. interno 46602 (usuário 08/12/2026: "faz programa e desenhos").
// Secção tirada do DXF do esboço do Inventor (W:\...\DESENHOS\PSH E\PSH E (34.92 X 44.52 X 5) 46742\...dxf), Z0 = face do lábio interno:
//   lábio int. Ø34,29 (chanfro 0,2 x 45° na face) → cone até o calcanhar int. Ø34,65 na face de trás;
//   lábio ext. Ø45,71 a 0,5 da face (chanfro 0,2 x 45°, face do lábio externo recuada 0,3) → cone até o calcanhar ext. Ø44,38
//   (chanfro 0,2 x 45° atrás); canal em V: paredes Ø36,13 (lábio int., em Z0) e Ø42,37 (lábio ext., em Z−0,3), flancos 26,5° / 27,3°
//   com o eixo, fundo R0,6 (centro Ø39,37) a 2,5 da face. Altura 5 (4,7 no lábio externo).
// Tolerâncias (usuário): lábios ext. +0,1 / int. −0,1 · calcanhar ext. −0,1 / int. +0,1 · alturas (5 e 4,7) −0,1 ·
//   secção do lábio +0,1 · secção do calcanhar −0,1 · cotas nas paredes do canal.
// Programa 046742: gerado pelo pseFscBuild do Simulador com esta geometria (ver gerar_programa.js). Desenho: des46742() no Simulador.
(function(){
  const arcPts = [];   // fundo do canal R0,6, centro a = 3,1 (Z −1,9) e raio 19,685; de (a 2,825 · r 20,218) a (a 2,832 · r 19,148) passando pelo fundo a = 2,5
  const C = [3.1, 19.685], R = 0.6, a0 = Math.atan2(20.21828944 - C[1], 2.82504115 - C[0]), a1 = Math.atan2(19.14826248 - C[1], 2.83183432 - C[0]);
  let s = a1 - a0; if (s < 0) s += 2 * Math.PI;   // passa por 180° (o fundo, lado da face de trás)
  for (let k = 0; k <= 24; k++){ const t = a0 + s * k / 24; arcPts.push([+(C[0] + R * Math.cos(t)).toFixed(4), +(C[1] + R * Math.sin(t)).toFixed(4)]); }
  window.ITEM46742 = {
    // contorno fechado [a, raio]: a = 0 face de trás, a = 5 face do lábio interno (Z0 do programa) — igual ao DXF (dxfProfile)
    poly: [[0, 21.99], [0, 17.325], [4.8, 17.145], [5, 17.345], [5, 18.065], ...arcPts.slice().reverse(), [4.7, 21.185], [4.7, 22.655], [4.5, 22.855], [0.2, 22.19]],
    D_INT: 34.92, D_EXT: 44.52, H: 5, MAT: "TEFLON + BR", PROG: "46742", COD: "46602", OBS: "BUCHA 32.29 X 47.71"
  };
})();
window.des46742 = function(){
  const I = ITEM46742, L = I.H, f = v => fv3(v);
  const set = (k, v) => { const e = document.querySelector(`#dwgFields input[data-d="${k}"]`); if (e) e.value = v; };
  set("prog", I.PROG); set("mat", I.MAT); set("cod", I.COD); set("obs", I.OBS);
  const q = rev3DParams("PSH E (34.92 X 44.52 X 5).dxf", I.poly, L); q.desc = "PSH E"; q.mat = I.MAT; q.dint = I.D_INT; q.dext = I.D_EXT;
  q.customTools = ["T3D3", "T4D4", "T7D7", "T8D8"];
  Object.defineProperty(q, "customNotes", { value: "PSH E Ø34,92 x Ø44,52 x 5 · TEFLON + BR · secção do DXF do Inventor · canal em V com fundo R0,6 · cotas em mm", writable: true });
  const orig = q.customViews;
  q.customViews = (pp, PT) => { let g = orig(pp, PT);
    // tira os Ø automáticos do CORTE A-A (refeitos abaixo com tolerância e 26 px entre as cotas)
    g = g.replace(/<line[^>]*class="e"\/><line[^>]*class="e"\/><line[^>]*class="d"[^>]*\/><text[^>]*rotate\(-90[^>]*>Ø[^<]*<\/text>/g, "");
    const arr = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="d" marker-start="url(#a)" marker-end="url(#a)"/>`;
    const ext = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="e"/>`;
    const vt = (x, y, txt) => `<text x="${x}" y="${y}" class="t" text-anchor="middle" transform="rotate(-90 ${x} ${y})">${txt}</text>`;
    // ---- CORTE A-A (mesma escala do rev3DViews) ----
    const rmax = 22.855, sc = 300 / (2 * rmax), cy = 238, ox2 = 540, sc2 = Math.min(sc, 180 / L), X2 = a => ox2 + (a - L / 2) * sc2, Y2 = r => cy - r * sc;
    const dia = (r, a, xx, sd, txt) => { const xe = X2(a); return ext(xe + sd * 3, Y2(r), xx + sd * 6, Y2(r)) + ext(xe + sd * 3, Y2(-r), xx + sd * 6, Y2(-r)) + arr(xx, Y2(r), xx, Y2(-r)) + vt(xx - 5, cy, txt); };
    // trás (esquerda): calcanhar int. Ø34,65 +0,1 e calcanhar ext. Ø44,38 −0,1
    g += dia(17.325, 0, X2(0) - 26, -1, tolMk("Ø 34,65", "0.1", "0")) + dia(22.19, 0.2, X2(0) - 52, -1, tolMk("Ø 44,38", "0", "-0.1"));
    // frente (direita): lábio int. Ø34,29 −0,1 · paredes do canal Ø36,13 / Ø42,37 · lábio ext. Ø45,71 +0,1
    g += dia(17.145, 4.8, X2(L) + 26, 1, tolMk("Ø 34,29", "0", "-0.1")) + dia(18.065, L, X2(L) + 52, 1, "Ø 36,13") +
         dia(21.185, 4.7, X2(L) + 78, 1, "Ø 42,37") + dia(22.855, 4.5, X2(L) + 104, 1, tolMk("Ø 45,71", "0.1", "0"));
    // ---- SECÇÃO ampliada: só o contorno do rev3DViews; cotas refeitas ----
    const T = "SECÇÃO (ampliada)</text>", iT = g.indexOf(T), head = g.slice(0, iT), tail = g.slice(iT + T.length);
    const prof = head.match(/<path d="[^"]*" class="p"\/>/)[0];
    const rmin = 17.145, Hh = rmax - rmin, bx0 = 170, bx1 = 600, by0 = 530, by1 = 715, s = Math.min((bx1 - bx0) / L, (by1 - by0) / Hh, 60);
    const ox = (bx0 + bx1) / 2 - L * s / 2, oy = (by0 + by1) / 2 + Hh * s / 2, X = a => ox + a * s, Y = r => oy - (r - rmin) * s, yT = Y(rmax), yB = Y(rmin);
    const dimH = (x1, x2, y, txt) => arr(x1, y, x2, y) + `<text x="${(x1 + x2) / 2}" y="${y - 5}" class="t" text-anchor="middle">${txt}</text>`;
    let h = prof;
    // em cima: altura do lábio externo 4,7 e altura total 5 (as duas −0,1), medidas da face de trás
    h += ext(X(0), Y(21.99) - 4, X(0), yT - 52) + ext(X(4.7), Y(22.655) - 4, X(4.7), yT - 26) + ext(X(L), Y(18.065) - 4, X(L), yT - 52);
    h += dimH(X(0), X(4.7), yT - 20, tolMk(f(4.7), "0", "-0.1")) + dimH(X(0), X(L), yT - 46, tolMk(f(L), "0", "-0.1"));
    // esquerda: secção do calcanhar 4,865 −0,1 (Ø44,38 → Ø34,65)
    h += ext(X(0.2) - 4, Y(22.19), X(0) - 56, Y(22.19)) + ext(X(0) - 4, Y(17.325), X(0) - 56, Y(17.325)) + arr(X(0) - 50, Y(22.19), X(0) - 50, Y(17.325)) +
         vt(X(0) - 55, (Y(22.19) + Y(17.325)) / 2, tolMk(f(22.19 - 17.325), "0", "-0.1"));
    // direita: paredes do canal em cadeia (lábio int. 0,92 · canal 3,12 · lábio ext. 1,67) e secção do lábio 5,71 +0,1
    const xc = X(L) + 30, xs = X(L) + 66;
    h += ext(X(4.8) + 4, yB, xs + 6, yB) + ext(X(L) + 4, Y(18.065), xc + 6, Y(18.065)) + ext(X(4.7) + 4, Y(21.185), xc + 6, Y(21.185)) + ext(X(4.5) + 4, yT, xs + 6, yT);
    for (const [r0, r1] of [[rmin, 18.065], [18.065, 21.185], [21.185, rmax]]) h += arr(xc, Y(r1), xc, Y(r0)) + vt(xc - 5, (Y(r0) + Y(r1)) / 2, f(r1 - r0));
    h += arr(xs, yT, xs, yB) + vt(xs + 16, (yT + yB) / 2, "Secção " + tolMk(f(rmax - rmin), "0.1", "0"));
    // profundidade do canal: da face do lábio interno (Z0) até o fundo do raio
    { const y = Y(19.685); h += ext(X(L), y - 10, X(L), y + 10) + arr(X(2.5), y, X(L), y) + `<text x="${(X(2.5) + X(L)) / 2 + 6}" y="${y - 5}" class="t" text-anchor="middle">${f(2.5)}</text>`; }
    h += `<text x="${X(L / 2)}" y="${yB + 74}" class="vt" text-anchor="middle">SECÇÃO (ampliada)</text>`;
    return h + tail; };
  return q;
};
