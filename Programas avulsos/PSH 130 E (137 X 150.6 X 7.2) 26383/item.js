// PSH 130 E (137 X 150.6 X 7.2) 26383 — PU, tarugo 136 x 166, cód. interno 25008 (usuário 11/12/2026: "faz para mim esse desenho
// no simulador e coloca o canal igual do outro lado; essa peça será usinada em dois lados").
// Secção do "NOVO PROJETO" do Mastor (DFS01 137,5/150/7,2, 12/11/2026) — a = 0 na face da esquerda, a = 7,2 na face da direita (Z0):
//   externo em V: Ø150,6 nas pontas (chanfro 0,65 x 45° nas duas faces), vale Ø149,1 com fundo reto de 0,6 terminando a 3,36 da
//   face da direita; interno em V: Ø137 nas pontas (chanfro 0,7 x 45° nas duas faces), vale Ø138,5 a 3,56 da face da direita;
//   canal em V na face: bordas Ø147,35 / Ø140,14 (1,62 abaixo do Ø150,6, boca 3,61), fundo R0,75 centrado no Ø143,75, 2 de
//   profundidade. O Mastor só tem o canal na face da direita; o usuário pediu o MESMO canal na face da esquerda (espelhado).
// Rodar no Simulador: des26383() devolve o perfil do desenho.
(function(){
  const L = 7.2, RI = 68.5, RE = 75.3, CE = 0.65, CI = 0.7, RVE = 74.55, RVI = 69.25;
  const G_HI = 147.35 / 2, G_LO = 140.14 / 2, G_C = (G_HI + G_LO) / 2, G_R = 0.75, G_P = 2;   // bordas como no Mastor (1,62 / 3,61)
  // canal da face da direita (a = L), de cima (G_HI) para baixo (G_LO), passando pelo fundo R0,75
  const canal = () => { const C = [L - G_P + G_R, G_C], P = [L, G_HI], dx = P[0] - C[0], dy = P[1] - C[1], D = Math.hypot(dx, dy);
    // ângulo (em torno do centro) do ponto de tangência da reta que sai da borda de cima
    const t0 = Math.atan2(dy, dx) + Math.acos(G_R / D), t1 = 2 * Math.PI - t0, n = 16, pts = [P];
    for (let k = 0; k <= n; k++){ const t = t0 + (t1 - t0) * k / n; pts.push([C[0] + G_R * Math.cos(t), C[1] + G_R * Math.sin(t)]); }
    pts.push([L, G_LO]); return pts; };
  const rd = ([a, r]) => [Math.round(a * 1e4) / 1e4, Math.round(r * 1e4) / 1e4];
  const cD = canal(), cE = canal().map(([a, r]) => [L - a, r]);   // esquerda = espelho (de cima para baixo também)
  window.ITEM26383 = {
    // contorno fechado [a, raio]: face da esquerda descendo, interno, face da direita subindo, externo voltando
    poly: [[0, RE - CE], ...cE, [0, RI + CI], [CI, RI], [L - 3.56, RVI], [L - CI, RI], [L, RI + CI], ...cD.slice().reverse(),
      [L, RE - CE], [L - CE, RE], [L - 3.36, RVE], [L - 3.36 - 0.6, RVE], [CE, RE]].map(rd),
    L, RI, RE, RVE, RVI, G_HI, G_LO, G_C, G_R, G_P,
    D_INT: 137, D_EXT: 150.6, MAT: "PU", PROG: "26383", COD: "25008", OBS: "BUCHA 136X166 · USINAGEM EM 2 LADOS"
  };
})();
window.des26383 = function(){
  const I = ITEM26383, L = I.L;
  const set = (k, v) => { const e = document.querySelector(`#dwgFields input[data-d="${k}"]`); if (e) e.value = v; };
  set("prog", I.PROG); set("mat", I.MAT); set("cod", I.COD); set("obs", I.OBS);
  const q = rev3DParams("PSH 130 E (137 X 150.6 X 7.2).mastor", I.poly, L); q.desc = "PSH 130 E"; q.mat = I.MAT; q.dint = I.D_INT; q.dext = I.D_EXT;
  // tolerâncias do Mastor: largura 7,2 ±0,2 · secção 6,8 ±0,22 · vale do externo Ø149,1 ±1,2
  q.cotas3D = { L: { ts: "0.2", ti: "-0.2" }, S: { ts: "0.22", ti: "-0.22" }, "D:149.100": { ts: "1.2", ti: "-1.2" } };
  Object.defineProperty(q, "customNotes", { value: "PSH 130 E Ø137 x Ø150,6 x 7,2 · PU · canal em V com fundo R0,75 igual nas duas faces (usinagem em 2 lados) · cotas em mm", writable: true });
  // secção ampliada: chamadas do R0,75 (os dois canais) e dos chanfros (iguais nas duas faces) — mesma escala do rev3DViews
  const orig = q.customViews;
  q.customViews = (pp, PT) => { let g = orig(pp, PT);
    const rmin = I.RI, rmax = I.RE, Hh = rmax - rmin, bx0 = PT ? 170 : 650, bx1 = PT ? 600 : 970, by0 = PT ? 530 : 150, by1 = PT ? 715 : 390;
    const s = Math.min((bx1 - bx0) / L, (by1 - by0) / Hh, 60), ox = (bx0 + bx1) / 2 - L * s / 2, oy = (by0 + by1) / 2 + Hh * s / 2;
    const X = a => ox + a * s, Y = r => oy - (r - rmin) * s, D = Math.PI / 180;
    const call = (a, r, x1, y1, txt, below) => { const x0 = X(a), y0 = Y(r), dir = x1 >= x0 ? 1 : -1;
      return `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" class="e" marker-start="url(#a)"/><line x1="${x1}" y1="${y1}" x2="${x1 + dir * (txt.length * 5.6 + 4)}" y2="${y1}" class="e"/>` +
        `<text x="${x1 + dir * 2}" y="${below ? y1 + 11 : y1 - 4}" class="t" text-anchor="${dir > 0 ? "start" : "end"}">${txt}</text>`; };
    let h = "";
    // R0,75 (os dois canais): no canal da esquerda, ponto do arco a 40° abaixo do meio, chamada saindo pela boca do canal (abaixo
    // da cota 2 da profundidade); à direita fica a cota da secção
    const aC = I.G_P - I.G_R;   // centro do fundo do canal da esquerda
    h += call(aC + I.G_R * Math.cos(-40 * D), I.G_C + I.G_R * Math.sin(-40 * D), X(0) - 22, Y(I.G_C - 0.8), "R0,75 (2x)", true);
    // chanfros (os da face da direita são iguais): 0,65 x 45° no externo, 0,7 x 45° no interno
    h += call(0.325, rmax - 0.325, X(0) - 18, Y(rmax) - 14, "0,65 x 45° (2x)");
    h += call(0.35, rmin + 0.35, X(0) - 18, Y(rmin) + 14, "0,7 x 45° (2x)", true);
    const T = "SECÇÃO (ampliada)</text>", iT = g.indexOf(T); if (iT < 0) return g + h;
    const i0 = g.lastIndexOf("<text", iT); return g.slice(0, i0) + h + g.slice(i0); };
  return q;
};
