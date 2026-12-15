// VEDADOR (90 X 105 X 10) 47078 — NBR, bucha Ø76 x Ø114 (usuário 15/12/2026), cód. interno 47059.
// Ferramentas do usuário: T3D3 face, T7D17 externo (D7 afiada sem as costas — desce a parte de trás do cordão), T4D4 interno,
// T5D5 faca (corte). Secção do STL/DXF do Inventor (W:\...\DESENHOS\VEDADOR\VEDADOR (90 X 105 X 10)\), Z0 = face da direita:
//   Ø90 x Ø101 x 10, chanfros 0,2 x 45° nos 4 cantos, cordão R2,75 no externo centrado em Z −5 (centro no raio 49,75: Ø105 no topo,
//   nasce no Ø101 em Z −2,355 e −7,645).
// Base: o programa do 🧊 Desenho do 3D (prog3DBuild: face T3D3, interno T4D4, corte T5D5, S1500 como o NBR); o EXTERNO é trocado:
// T7D17 segue o cordão inteiro (G3 R3,15 no centro da ponta), sem o limite de 45° da T7D7 e sem o bedame T8D8 do canal.
// Roda dentro do Simulador CNC.html: prog47078() devolve o texto Fagor; des47078() o desenho.
window.ITEM47078 = { D_INT: 90, D_EXT: 105, H: 10, tI: 76, tO: 114, r: 0.4, CZ: -5, CR: 49.75, R: 2.75, OD: 50.5, CH: 0.2,
  stl: "DESENHOS\\VEDADOR\\VEDADOR (90 X 105 X 10)\\VEDADOR (90 X 105 X 10).stl" };
window.ext47078 = function(dx, feed){   // contorno do externo com a ponta R0,4 compensada (dx = sobra no Ø)
  const I = ITEM47078, r = I.r, s = Math.SQRT1_2, f3 = v => fx(v, 3), top = I.OD + r, Ro = I.R + r;
  const dz = Math.sqrt(Ro * Ro - (top - I.CR) ** 2), zEnd = -(I.H + 1);
  const q = [["L", 1 + r * s, I.OD - I.CH - 1 + r * s], ["L", -I.CH + r * s, I.OD + r * s], ["A", -I.CH, top, r],
    ["L", I.CZ + dz, top], ["A", I.CZ - dz, top, Ro], ["L", -(I.H - I.CH), top], ["A", -(I.H - I.CH) - r * s, I.OD + r * s, r]];
  const b = q[q.length - 1], t = (b[2] - (I.OD - I.CH + r)) / s;   // chanfro de trás até a reta do Ø100,6 (além do corte)
  q.push(["L", b[1] - t * s, I.OD - I.CH + r], ["L", zEnd, I.OD - I.CH + r]);
  const X = rad => f3(2 * (rad - r) + dx), Z = z => f3(z - r);
  const L = [`G0 X${X(q[0][2])} Z3.000`, `G1 X${X(q[0][2])} Z${Z(q[0][1])} F1.000`];
  q.slice(1).forEach((it, i) => L.push(it[0] === "L" ? `G1 X${X(it[2])} Z${i ? f3(it[1] - r) : Z(it[1])}` + (i ? "" : ` F${feed}`) : `G3 X${X(it[2])} Z${Z(it[1])} R${f3(it[3])}`));
  L[L.length - 1] = L[L.length - 1].replace(/Z-?[\d.]+/, `Z${f3(zEnd)}`);
  return L;
};
window.prog47078 = function(p){
  const I = ITEM47078, f3 = v => fx(v, 3);
  const b = prog3DBuild(p, { mat: "NBR", frente: "D", bucha: [I.tI, I.tO] });
  let L = b.text.split("\n");
  const blk = name => { const i = L.findIndex((l, k) => l === ";( " + name.padEnd(24, " ") + ")" && L[k - 1] === ";( *********************** )"); if (i < 0) return null;
    let j = i + 2; while (j < L.length && L[j] !== ";( *********************** )") j++; return [i - 1, j]; };
  const g = blk("OUTSIDE GROOVE"); if (g) L.splice(g[0], g[1] - g[0]);
  const o = blk("OUTSIDE"); if (!o) throw new Error("bloco OUTSIDE não achado");
  const ob = L.slice(o[0], o[1]), lvl = ob.find(l => /^G1 X[\d.]+ Z-/.test(l));   // passe reto da bucha (Ø114 → nível)
  const xl = +lvl.match(/X([\d.]+)/)[1], zl = lvl.match(/Z(-?[\d.]+)/)[1], XS = f3(I.tO + 2);
  const novo = [";( *********************** )", ";( OUTSIDE                 )", ";( *********************** )", "G0 Z70", "T7D17", ";", ";",
    `G0 X${XS} Z3.000`, `G0 X${f3(xl)} Z3.000`, `G1 X${f3(xl)} Z${zl} F0.160`, `G0 X${f3(xl + 0.6)} Z${f3(+zl + 0.3)}`, `G0 X${XS} Z${f3(+zl + 0.3)}`, `G0 X${XS} Z3.000`,
    ";( CONTORNO +1 NO D )", ...ext47078(1, "0.160"), `G0 X${f3(+ext47078(1, "0")[ext47078(1, "0").length - 1].match(/X([\d.]+)/)[1] + 0.6)} Z-10.700`, `G0 X${XS} Z-10.700`, `G0 X${XS} Z3.000`,
    ";( FINISH )", ...ext47078(0, "0.120")];
  const fin = ext47078(0, "0"), xu = +fin[fin.length - 1].match(/X([\d.]+)/)[1];
  novo.push(`G0 X${f3(xu + 1)} Z-10.800`, `G0 X${XS} Z-10.800`, `G0 X${XS} Z5.000`, "");
  L.splice(o[0], o[1] - o[0], ...novo);
  L = L.map(l => l.replace(/^;VEDADOR - PROGRAMA GERADO DO DESENHO DO 3D.*$/, ";VEDADOR (90 X 105 X 10) 47078 - CORDAO R2.75 NO EXTERNO - Z0 = FACE DA DIREITA DO DESENHO"));
  const iD = L.findIndex(l => l.startsWith(";DATE OF FILE"));
  L.splice(iD, 0, ";T3D3 (FACEAR)  T7D17 (EXTERNO - D7 AFIADA SEM AS COSTAS)  T4D4 (INTERNO)  T5D5 (FACA)");
  const iG = L.findIndex(l => /^G92 Z/.test(l)); L.splice(iG, 1);
  const g92 = 15 + progMaxZ(L.slice(0, iG)) + 0.15; L.splice(iG, 0, `G92 Z${f3(g92)}`);
  return { text: L.join("\n"), avisos: b.avisos.filter(a => !/bedame|canal/.test(a)), tube: b.tube };
};
window.des47078 = function(p){
  const I = ITEM47078, q = Object.assign({}, p);
  q.desc = "VEDADOR"; q.mat = "NBR"; q.buchaProg = [I.tI, I.tO]; q.customTools = ["T3D3", "T7D17", "T4D4", "T5D5"];
  q.notas3D = "CORDÃO R2,75 NO EXTERNO, CENTRADO NA LARGURA (5 DA FACE) · CHANFROS 0,2 x 45° NOS 4 CANTOS";
  return q;
};
