// PSH E (18.5 X 25.4 X 5) 47103 — NBR, bucha 10 x 50, cód. interno 47084 (usuário 17/12/2026: "faz o programa e desenho deste item";
// T1D27 bedame frontal 0,7).
// Secção do STL do Inventor (W:\...\DESENHOS\PSH E\PSH E (18.5 X 25.4 X 5) 47103\), a = 0 face de trás, a = 5,2 face da frente
// (Z0 do programa, à direita no desenho):
//   frente: aro Ø21,5–21,7 (Z0) → cone até Ø23,9 em Z −0,8 → degrau até o lábio externo Ø25,5 → cone até Ø24,9 em Z −2,6 → Ø24,9 →
//   chanfro 0,2 até Ø24,5 atrás;
//   dentro: Ø21,5 da face até o fundo do canal (Z −2,2); canal 0,7 no raio (Ø20,1 a Ø21,5) = bedame frontal 0,7 (T1D27);
//   lábio interno recuado: topo em Z −1,3 (Ø18,7 a Ø20,1), chanfro 0,2 até Ø18,3 em Z −1,5, cone até Ø19,2 em Z −2,2,
//   Ø19,2 até atrás, chanfro até Ø19,43 na face de trás.
// Roda dentro do Simulador CNC.html: prog47103() devolve { pit, mcs, avisos }; des47103() devolve o perfil do desenho.
(function(){
  window.ITEM47103 = {
    poly: [[0, 9.715], [0, 12.25], [0.2, 12.45], [2.6, 12.45], [4.4, 12.75], [4.4, 11.95], [5.2, 10.85], [5.2, 10.75], [3, 10.75],
      [3, 10.05], [3.9, 10.05], [3.9, 9.35], [3.7, 9.15], [3, 9.6], [0.2, 9.6]],
    D_INT: 18.5, D_EXT: 25.4, H: 5.2, NOME_H: 5, tI: 10, tO: 50,
    G_IN: 10.05, G_OUT: 10.75, G_P: 2.2, LAB: 1.3,   // canal: Ø20,1 a Ø21,5, fundo Z −2,2; topo do lábio interno Z −1,3
    MAT: "NBR", PROG: "47103", COD: "47084"
  };
})();
// programa pelo gerador do Simulador para peça do desenho do 3D (prog3DBuild: face, desbaste, acabamento, corte T5D5 do NBR, G92)
// com NBR e bucha 10 x 50. O gerador não faz o canal: entra a T1D27 (bedame frontal 0,7) depois do interno, um mergulho só
// (canal = largura da lâmina).
window.prog47103 = function(){
  const I = ITEM47103, f3 = v => fx(v, 3);
  const R = prog3DBuild(des47103(), { mat: I.MAT, frente: "D", bucha: [I.tI, I.tO] });
  let L = R.text.split("\n");
  L[0] = L[0].replace(/^%PSH E /, "%PSHE ");   // nome do programa Fagor sem espaço (como o 046996)
  L[1] = ";PSH E (18.5 X 25.4 X 5) 47103 - Z0 = FACE DA FRENTE / CANAL T1D27 BDM FRONTAL 0.7 - GERADO DO DESENHO DO 3D - CONFERIR ANTES DE RODAR";
  // cone do lábio interno (32,7° pelas costas, a T4D4 vai no máx. 30°): o gerador passava do Ø19,2 e voltava
  // (X19.292 Z-2.866 → X19.200 Z-2.776). Termina a reta de 30° direto no Ø do furo.
  const fix = (a, b, novo) => { const i = L.findIndex((l, k) => l === a && L[k + 1] === b); if (i < 0) throw new Error("prog47103: não achei " + a); L.splice(i, 2, novo); };
  fix("G1 X18.200 Z-2.776", "G1 X18.292 Z-2.866", "G1 X18.200 Z-2.787");
  fix("G1 X19.292 Z-2.866", "G1 X19.200 Z-2.776", "G1 X19.200 Z-2.787");
  // 5.318.4 (usuário 17/12/2026, regras do PSE 22 de 16/12 — 5.291.0 / 5.293.0): externo e interno refeitos a partir do acabamento
  // do gerador: (1) passe reto recua só 0,6 no X e sobe em Z ali (não vai mais para X52 / X9); (2) o passe antes do acabamento é o
  // acabamento +1 no Ø e +0,3 em Z (sobra nas faces viradas para a frente; antes o contorno ia e voltava e a face do lábio ficava no
  // mesmo Z do acabamento), entra G0 em Z3 e G1 até o início como o acabamento, e termina no mesmo Z de trás; (3) recuo por um Ø já limpo.
  const num = (l, k) => { const m = l.match(new RegExp(k + "(-?[\\d.]+)")); return m ? +m[1] : null; };
  const mv = (l, dx, dz, F) => { let s = l.replace(/X(-?[\d.]+)/, (_, v) => "X" + f3(+v + dx)).replace(/Z(-?[\d.]+)/, (_, v) => "Z" + f3(+v + dz));
    return F ? s.replace(/F[\d.]+/, "F" + F) : s; };
  const refaz = (nome, sg, retX, Fd, back, retF) => {
    const i0 = L.findIndex(l => l.startsWith(";( " + nome)), j = L.findIndex((l, k) => k > i0 + 1 && l === ";( *********************** )");
    const B = L.slice(i0 + 2, j), out = [], passes = [];
    let k = 0; while (k < B.length && !/^G0 X/.test(B[k])) out.push(B[k++]);   // G0 Z70, T, ;, ;
    for (let n = 0; n + 2 < B.length; n++){ const a = B[n], b = B[n + 1];
      if (/^G0 X[\d.]+ Z3\.000$/.test(a) && /^G1 X/.test(b) && num(a, "X") === num(b, "X") && / F[\d.]+$/.test(b) && !/F1\.000/.test(b) && /^G0/.test(B[n + 2])) passes.push(b); }
    const iF = B.indexOf(";( FINISH )"); let e = iF + 1; while (!/F1\.000$/.test(B[e])) e++;
    const ent = B[e], fin = []; for (let n = e + 1; n < B.length && !/^G0/.test(B[n]); n++) fin.push(B[n]);
    const x0 = num(ent, "X"), z0 = num(ent, "Z"), zEnd = num(fin[fin.length - 1], "Z"), xEnd = num(fin[fin.length - 1], "X");
    for (const p of passes){ const x = num(p, "X"), z = num(p, "Z"), xr = x + sg * back;
      out.push(`G0 X${f3(x)} Z3.000`, p, `G0 X${f3(xr)} Z${f3(z + 0.3)}`, `G0 X${f3(xr)} Z3.000`); }
    const d = sg * 1;   // pré-acabamento: +1 no Ø (para fora no externo, para dentro no interno) e +0,3 em Z
    out.push(`G0 X${f3(x0 + d)} Z3.000`, `G1 X${f3(x0 + d)} Z${f3(z0 + 0.3)} F1.000`, ...fin.map((l, n) => mv(l, d, n === fin.length - 1 ? 0 : 0.3, n ? null : Fd)),   // último (atrás da peça): mesmo Z do acabamento
      `G0 X${f3(retX)} Z${f3(zEnd + 0.2)}`, `G0 X${f3(retX)} Z3.000`);
    out.push(";( FINISH )", `G0 X${f3(x0)} Z3.000`, ent, ...fin, `G0 X${f3(retF)} Z${f3(zEnd + 0.2)}`, `G0 X${f3(retF)} Z3.000`, "");
    L.splice(i0 + 2, j - (i0 + 2), ...out);
  };
  refaz("OUTSIDE", 1, 27.8, "0.160", 0.6, 27.8);   // X27,8: acima do último passe reto (Ø27,215) e do lábio (Ø25,5)
  refaz("INSIDE", -1, 16.8, "0.140", 1, 17.43);   // passes recuam 1 no Ø (PSE 22); contorno X16,8 (abaixo do lábio no desbaste, 17,407); acabamento 2 abaixo do Ø19,43
  // canal com a T1D27 (bedame frontal 0,7, zero na aresta de fora = parede Ø21,5, como o D86): o T4D4 já abriu até Z −1,3
  const xG = 2 * I.G_OUT;
  const G = [";( *********************** )", ";( FRONT GROOVE            )", ";( *********************** )", "G0 Z70", "T1D27; (BDM FRONTAL 0.7 - ZERO NA ARESTA DE FORA)", ";", ";",
    // G0 só até Z1 (a aresta de fora fica em cima da parede Ø21,5); G1 até 0,2 acima do lábio interno; mergulho F0,05
    `G0 X${f3(xG)} Z3.000`, `G0 X${f3(xG)} Z1.000`, `G1 X${f3(xG)} Z${f3(-I.LAB + 0.2)} F0.200`, `G1 X${f3(xG)} Z${f3(-I.G_P)} F0.050`, `G0 X${f3(xG)} Z3.000`, ""];
  const iC = L.findIndex(l => /^;\( CUTTING/.test(l)) - 1;   // antes do corte
  L.splice(iC, 0, ...G);
  const pit = L.join("\n"), mcs = fagorToMcs(pit);
  return { pit, mcs: typeof mcs === "string" ? mcs : JSON.stringify(mcs), avisos: R.avisos };
};
// desenho: padrão do desenho do 3D (rev3DViews) — Ø no corte A-A, secção com alturas; face da frente (Z0) à direita; ±0,1 (sem tolerância no pedido)
window.des47103 = function(){
  const I = ITEM47103;
  const set = (k, v) => { const e = document.querySelector(`#dwgFields input[data-d="${k}"]`); if (e) e.value = v; const pv = document.querySelector(`#pvSide [data-dd="${k}"]`); if (pv) pv.value = v; };
  set("prog", I.PROG); set("mat", I.MAT); set("cod", I.COD); set("obs", "");
  const q = rev3DParams("PSH E (18.5 X 25.4 X 5).stl", I.poly, I.H); q.desc = "PSH E"; q.mat = I.MAT; q.dint = I.D_INT; q.dext = I.D_EXT;
  q.buchaProg = [I.tI, I.tO];   // "Bucha Ø10 x Ø50" embaixo do material
  q.customTools = ["T3D3", "T7D7", "T4D4", "T1D27", "T5D5"];
  Object.defineProperty(q, "customNotes", { value: "PSH E Ø18,5 x Ø25,4 x 5 · NBR · secção do 3D (Inventor) · canal frontal 0,7 x 2,2 · cotas em mm", writable: true });
  q.cotas3D = {}; com47103(() => drawingSVG(q));
  for (const c of (q.cotasM.cotas || [])) q.cotas3D[c.key] = { ts: "+0,1", ti: "-0,1" };   // sem tolerância no pedido: ±0,1 (como o 47082)
  // canal (padrão do PSH E 46996): profundidade 2,2 dentro do canal e largura (secção do canal) 0,7 em pé à direita da face
  const orig = q.customViews;
  q.customViews = (pp, PT) => { let g = orig(pp, PT);
    const L = I.H, rmin = 9.15, Hh = 12.75 - rmin, bx0 = PT ? 170 : 650, bx1 = PT ? 600 : 970, by0 = PT ? 530 : 150, by1 = PT ? 715 : 390;
    const s = Math.min((bx1 - bx0) / L, (by1 - by0) / Hh, 60), ox = (bx0 + bx1) / 2 - L * s / 2, oy = (by0 + by1) / 2 + Hh * s / 2;
    const X = a => ox + a * s, Y = r => oy - (r - rmin) * s;
    const arr = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="d" marker-start="url(#a)" marker-end="url(#a)"/>`;
    const ext = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="e"/>`;
    const a0 = L - I.G_P, yc = Y((I.G_IN + I.G_OUT) / 2), xv = X(L) + 16, yi = Y(I.G_IN), yo = Y(I.G_OUT), tx = xv + 11;
    const h = arr(X(a0), yc + 7, X(L), yc + 7) + `<text x="${(X(a0) + X(L)) / 2 + 8}" y="${yc + 2}" class="t" text-anchor="middle">${tolMk("2,2", "0.1", "-0.1")}</text>` +
      ext(X(L - I.LAB) + 3, yi, xv + 5, yi) + ext(X(L) + 3, yo, xv + 5, yo) + arr(xv, yi, xv, yo) +
      `<text x="${tx}" y="${(yi + yo) / 2}" class="t" text-anchor="middle" transform="rotate(-90 ${tx} ${(yi + yo) / 2})">${tolMk("0,7", "0.1", "-0.1")}</text>`;
    const T = "SECÇÃO (ampliada)</text>", iT = g.indexOf(T); if (iT < 0) return g + h;
    const i0 = g.lastIndexOf("<text", iT); return g.slice(0, i0) + h + g.slice(i0); };
  return q;
};
// a lista de corretores só tem a T7D27 "Bedame frontal 1,8": no desenho deste item a T1D27 é o bedame frontal 0,7
window.com47103 = function(fn){ const fi = ferrInfo; ferrInfo = c => String(c).toUpperCase() === "T1D27" ? Object.assign({}, fi("T7D27"), { c: "T1D27", nome: "Bedame frontal 0,7" }) : fi(c);
  let r; try { r = fn(); } catch(e){ ferrInfo = fi; throw e; }
  if (r && typeof r.then === "function") return r.finally(() => { ferrInfo = fi; });
  ferrInfo = fi; return r; };
// PDF e gravação: pasta que já existe no DESENHOS (nome do item com altura 5; a peça do 3D tem 5,2)
//   const m = await com47103(async () => { const f0 = desenhoFolderName; desenhoFolderName = () => "PSH E (18.5 X 25.4 X 5) 47103";
//     try { return await saveDrawingPdf(q, "47103", dd, false, "047103.PIT"); } finally { desenhoFolderName = f0; } });
