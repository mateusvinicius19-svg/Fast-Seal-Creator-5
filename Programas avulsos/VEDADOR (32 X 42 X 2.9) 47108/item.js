// VEDADOR (32 X 42 X 2.9) 47108 — NBR, bucha 10 x 50, cód. interno 47086 (usuário 17/12/2026: "faz para mim programa e desenho
// deste item"; ferramentas T7D7 / T2D1 / T3D3 / T5D5).
// Perfil do DXF do Inventor (I:\PROJETOS\DESENHOS\VEDADOR\VEDADOR (32 X 42 X 2.9) 47108\VEDADOR (32 X 42 X 2.9).dxf, dxfProfile),
// a = 0 face da esquerda, a = 2,9 face da direita (Z0); o STL confirma Ø31,4 x Ø42,25:
//   interno Ø31,4 com canal em V 90° (de a = 0,3 a 2,6, fundo Ø33,7 em a = 1,45);
//   externo Ø40 nas faces, sobe a 45° até a ponta arredondada R0,75 (Ø42,3 em a = 1,45). Peça simétrica.
// O "32 x 42" do nome é a medida do item: carimbo e pasta com ela; Ø31,4 / Ø42,3 reais cotados no desenho.
// Programa = gerador do 🧊 Desenho do 3D (prog3DBuild) com as ferramentas do usuário (face T3D3, externo T7D7, interno T2D1,
// corte T5D5) e o interno até 45° (T2D1 = interno H200, VCGT 35°, "INTERNO 45 GRAUS"; a T4D4 do gerador vai só a 30°).
window.ITEM47108 = {
  poly: [[2.9,15.7],[2.9,20],[1.9834,20.9273],[1.9558,20.9538],[1.9269,20.9789],[1.8967,21.0024],[1.8654,21.0245],[1.833,21.0448],[1.7996,21.0635],[1.7653,21.0805],[1.7302,21.0957],[1.6943,21.1091],[1.6578,21.1206],[1.6208,21.1303],[1.5833,21.1381],[1.5454,21.1439],[1.5074,21.1478],[1.4691,21.1498],[1.4309,21.1498],[1.3926,21.1478],[1.3546,21.1439],[1.3167,21.1381],[1.2792,21.1303],[1.2422,21.1206],[1.2057,21.1091],[1.1698,21.0957],[1.1347,21.0805],[1.1004,21.0635],[1.067,21.0448],[1.0346,21.0245],[1.0033,21.0024],[0.9731,20.9789],[0.9442,20.9538],[0.9166,20.9273],[0,20],[0,15.7],[0.3,15.7],[1.45,16.85],[2.6,15.7]],
  L: 2.9, MAT: "NBR", PROG: "47108", COD: "47086", BUCHA: [10, 50], TOOLS: { face: "T3D3", ext: "T7D7", int: "T2D1", cut: "T5D5" }
};
window.des47108 = function(){
  const I = ITEM47108;
  const q = rev3DParams("VEDADOR (32 X 42 X 2.9).dxf", I.poly, I.L); q.desc = "VEDADOR"; q.mat = I.MAT; q.cotas3D = {};
  q.dint = 32; q.dext = 42;   // carimbo / nome com a medida do item
  q.buchaProg = I.BUCHA; q.customTools = ["T3D3", "T7D7", "T2D1", "T5D5"];
  drawingSVG(q);
  for (const c of (q.cotasM.cotas || [])) q.cotas3D[c.key] = { ts: "+0,1", ti: "-0,1" };   // sem tolerância pedida: ±0,1
  return q;
};
window.prog47108 = function(){
  const I = ITEM47108;
  let src = prog3DBuild.toString();
  src = src.replace("T30 = Math.tan(30 * Math.PI / 180)", "T30 = Math.tan(45 * Math.PI / 180)")
           .replace('const TL = pse138Tools(mk, dIn, { tInt: "" })', 'const TL = Object.assign({}, pse138Tools(mk, dIn, { tInt: "" }), o.tools || {})')
           .replace(/^function prog3DBuild/, "function prog3DBuildFerr");
  const fn = (0, eval)("(" + src + ")");
  const p = rev3DParams("VEDADOR (32 X 42 X 2.9).dxf", I.poly, I.L); p.desc = "VEDADOR"; p.mat = I.MAT;
  return fn(p, { mat: I.MAT, frente: "D", bucha: I.BUCHA, tools: I.TOOLS });   // { text, avisos, tube, ferr }
};
