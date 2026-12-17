// Desenho do 3D - ANEL TC Ø60,5 x Ø77,5 x 5 - prog 31824, cod. interno 21026, PTFE PURO (usuario 17/12/2026).
// Fonte: I:\PROJETOS\DESENHOS\ANEL TC\ANEL TC (60.5 X 77.5 X 5.5) CONF AMOSTRA RP SEALS\...CONF AMOSTRA.ipt.dxf (esboco do Inventor).
// O DXF traz as pontas como arco (bulge 0,7332 = 145°, R1,1135, centro no Ø70, tangente as rampas de 17,5°); o perfil abaixo
// e o mesmo com o ponto da ponta exato (Z0 e Z5) - lido direto do DXF a largura dava 4,999.
// Ø67,5 e Ø72,5 (pontas das rampas, encostam no raio) vao no CORTE A-A por p.corteDExtra (5.324.0), como no esboco.
// 5.324.1 (usuario: "faltou a cota de seccao do centro"): 2,5 (do Ø67,5 ao Ø72,5) na seccao ampliada por p.secExtra.
// Uso: carregar no Simulador -> state.genParams = window.ANEL31824; openPreview().
(() => {
const R = 1.1135484161907934, zc = R, a = 107.5 * Math.PI / 180, L = 5;
const arc = (cx, a0, a1, n = 24) => Array.from({ length: n + 1 }, (_, k) => { const t = a0 + (a1 - a0) * k / n;
  return [Math.round((cx + R * Math.cos(t)) * 1e6) / 1e6, Math.round((35 + R * Math.sin(t)) * 1e6) / 1e6]; });
const poly = [[1.375, 30.25], [3.625, 30.25], [3.625, 33.75], ...arc(L - zc, -(Math.PI - a), Math.PI - a), [3.625, 36.25], [3.625, 38.75],
  [1.375, 38.75], [1.375, 36.25], ...arc(zc, a, 2 * Math.PI - a), [1.375, 33.75]];
const p = rev3DParams("ANEL TC (60.5 X 77.5 X 5.5) CONF AMOSTRA.ipt.dxf", poly, L);
Object.assign(p, { mat: "PTFE PURO", cotas3D: {}, corteDExtra: [{ d: 67.5, z: 3.625 }, { d: 72.5, z: 3.625 }], secExtra: [{ r0: 33.75, r1: 36.25, z: 1.375 }],
  notas3D: "PONTAS ARREDONDADAS R1,11 TANGENTES ÀS RAMPAS (CENTRO NO Ø70)" });
window.ANEL31824 = p; state.genParams = p;
})();
