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
    D_INT: 137, D_EXT: 150.6, MAT: "PU", PROG: "26383", COD: "25008", OBS: "USINAGEM EM 2 LADOS", BUCHA: [136, 166]
  };
})();
window.des26383 = function(){
  const I = ITEM26383, L = I.L;   // largura
  const set = (k, v) => { const e = document.querySelector(`#dwgFields input[data-d="${k}"]`); if (e) e.value = v; };
  set("prog", I.PROG); set("mat", I.MAT); set("cod", I.COD); set("obs", I.OBS);
  const q = rev3DParams("PSH 130 E (137 X 150.6 X 7.2).mastor", I.poly, L); q.desc = "PSH 130 E"; q.mat = I.MAT; q.dint = I.D_INT; q.dext = I.D_EXT;
  q.buchaProg = I.BUCHA;   // "Bucha Ø136 x Ø166" embaixo do material no carimbo (padrão)
  // tolerâncias (usuário 11/12/2026: "tira essa tolerância ±1,2 nos diâmetros e coloca ±0,1; na altura deixa tolerância −0,1"):
  // todos os Ø ±0,1 · largura 7,2 −0,1 · secção 6,8 ±0,22 (do Mastor)
  const tD = { ts: "0.1", ti: "-0.1" };
  q.cotas3D = { L: { ts: "0", ti: "-0.1" }, S: { ts: "0.22", ti: "-0.22" } };
  for (const d of [137, 138.5, 140.14, 147.35, 149.1, 150.6]) q.cotas3D["D:" + d.toFixed(3)] = Object.assign({}, tD);
  Object.defineProperty(q, "customNotes", { value: "PSH 130 E Ø137 x Ø150,6 x 7,2 · PU · canal em V com fundo R0,75 igual nas duas faces (usinagem em 2 lados) · cotas em mm", writable: true });
  // vistas: padrão aprovado do desenho do 3D (rev3DViews) sem nada a mais — Ø só no corte A-A, secção só com alturas, profundidade
  // dos canais e "Secção" (usuário 11/12/2026: "altera o desenho para o padrão que fizemos" — sem chamadas de chanfro e raio)
  return q;
};
