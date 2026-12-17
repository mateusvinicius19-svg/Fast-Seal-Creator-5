// PSH 130 E (181.3 X 187 X 5.33) 47107 — NBR, tubo 145 x 190 (do programa do Mastor). Usuário 17/12/2026: "coloca esse canal do
// outro lado desta peça também" (mesmo pedido do PSH 130 E 26383: canal igual nas duas faces).
// Secção do desenho do Mastor (DFS01 181,3/187/5,33, 17/12/2026) — a = 0 na face da esquerda, a = 5,33 na face da direita (Z0):
//   externo em V: Ø187 nas pontas (chanfro 0,3 x 45° nas duas faces), vale Ø186 com fundo reto de 2,37 a 2,96 da esquerda;
//   interno em V: Ø181,3 nas pontas (chanfro 0,3 x 45° nas duas faces), vale Ø182,3 no mesmo trecho (2,37 a 2,96);
//   canal em V na face: bocas Ø185,84 (0,58 abaixo do Ø187) e Ø182,46 (boca 1,69), 1 de profundidade, fundo R0,4 no Ø184,05.
//   O Mastor só tem o canal na face da direita; aqui vai o MESMO canal espelhado na face da esquerda.
// Rodar no Simulador: des47107() devolve o perfil do desenho.
(function(){
  const L = 5.33, RI = 181.3 / 2, RE = 187 / 2, CE = 0.3, CI = 0.3, RVE = 186 / 2, RVI = 182.3 / 2, V0 = 2.37, V1 = L - 2.37;
  const G_HI = 185.84 / 2, G_LO = 182.46 / 2, G_C = 184.05 / 2, G_R = 0.4, G_P = 1;
  // canal da face da direita (a = L), de cima (G_HI) para baixo (G_LO), passando pelo fundo R0,4 (bocas não simétricas)
  const canal = () => { const C = [L - G_P + G_R, G_C], ang = ([x, y]) => { const dx = x - C[0], dy = y - C[1]; return [Math.atan2(dy, dx), Math.acos(G_R / Math.hypot(dx, dy))]; };
    const [aH, bH] = ang([L, G_HI]), [aL, bL] = ang([L, G_LO]);
    const t0 = aH + bH, t1 = aL - bL + 2 * Math.PI, n = 16, pts = [[L, G_HI]];
    for (let k = 0; k <= n; k++){ const t = t0 + (t1 - t0) * k / n; pts.push([C[0] + G_R * Math.cos(t), C[1] + G_R * Math.sin(t)]); }
    pts.push([L, G_LO]); return pts; };
  const rd = ([a, r]) => [Math.round(a * 1e4) / 1e4, Math.round(r * 1e4) / 1e4];
  const cD = canal(), cE = canal().map(([a, r]) => [L - a, r]);   // esquerda = espelho (de cima para baixo também)
  window.ITEM47107 = {
    // contorno fechado [a, raio]: face da esquerda descendo, interno, face da direita subindo, externo voltando
    poly: [[0, RE - CE], ...cE, [0, RI + CI], [CI, RI], [V0, RVI], [V1, RVI], [L - CI, RI], [L, RI + CI], ...cD.slice().reverse(),
      [L, RE - CE], [L - CE, RE], [V1, RVE], [V0, RVE], [CE, RE]].map(rd),
    L, RI, RE, RVE, RVI, G_HI, G_LO, G_C, G_R, G_P,
    D_INT: 181.3, D_EXT: 187, MAT: "NBR", PROG: "47107", COD: "", OBS: "USINAGEM EM 2 LADOS", BUCHA: [145, 190]
  };
})();
window.des47107 = function(cod){
  const I = ITEM47107;
  const set = (k, v) => { const e = document.querySelector(`#dwgFields input[data-d="${k}"]`); if (e) e.value = v; };
  set("prog", I.PROG); set("mat", I.MAT); set("cod", cod || I.COD); set("obs", I.OBS);
  const q = rev3DParams("PSH 130 E (181.3 X 187 X 5.33).mastor", I.poly, I.L); q.desc = "PSH 130 E"; q.mat = I.MAT; q.dint = I.D_INT; q.dext = I.D_EXT;
  q.buchaProg = I.BUCHA;   // "Bucha Ø145 x Ø190" embaixo do material no carimbo (tubo do programa do Mastor)
  // tolerâncias como no PSH 130 E 26383 (padrão aprovado em 11/12/2026): todos os Ø ±0,1; largura e secção do Mastor (5,33 ±0,1 / 2,85 ±0,15)
  const tD = { ts: "0.1", ti: "-0.1" };
  q.cotas3D = { L: { ts: "0.1", ti: "-0.1" }, S: { ts: "0.15", ti: "-0.15" } };
  for (const d of [181.3, 182.3, 182.46, 184.05, 185.84, 186, 187]) q.cotas3D["D:" + d.toFixed(3)] = Object.assign({}, tD);
  Object.defineProperty(q, "customNotes", { value: "PSH 130 E Ø181,3 x Ø187 x 5,33 · NBR · canal em V com fundo R0,4 igual nas duas faces (usinagem em 2 lados) · cotas em mm", writable: true });
  return q;
};
