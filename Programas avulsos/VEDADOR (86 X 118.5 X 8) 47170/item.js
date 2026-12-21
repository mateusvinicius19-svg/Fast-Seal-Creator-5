// VEDADOR (86 X 118.5 X 8) 47170 — PU, bucha 82 x 129 (usuário 21/12/2026), 1 operação, cód. interno 47164.
// Ferramentas do usuário: T3D3 (face + canal da face), T7D17 (externo, D7 afiada sem as costas: desce atrás do lábio),
// T1D11 (interno O-ring, sem costas: sobe atrás do lábio), T5D5 (faca — PU só corta com a faca).
// Secção do DXF do Inventor (I:\PROJETOS\DESENHOS\VEDADOR\VEDADOR (86 X 118.5 X 8)\), Z0 = face dos lábios (com o canal),
// que é a frente da usinagem (os lábios ficam por fora/por dentro do canal; atrás deles a peça afina — rebaixo dos dois lados):
//   externo: Ø119 na face → Ø118 em Z −2,2 → cone até Ø111,4 em Z −4 → Ø111,4 até Z −6,5 → degrau até Ø113 → chanfro até Ø111 em Z −8
//   interno: Ø85 na face → Ø86 em Z −2,2 → cone até Ø92,6 em Z −4 → Ø92,6 até Z −6,5 → degrau até Ø92 → chanfro até Ø94 em Z −8
//   canal da face: boca Ø90,4 / Ø113,6, fundo Ø91,492 / Ø112,508 em Z −1,5 (paredes a 20°)
// Roda dentro do Simulador CNC.html (tipPath, extendStart, fagorToMcs, rpmLookup...): prog86118() e des86118().
window.ITEM86118 = {
  D_INT: 85, D_EXT: 119, H: 8, tI: 82, tO: 129, r: 0.4, NOM: [86, 118.5, 8],
  ext: [[0, 59.5], [-2.2, 59.0], [-4, 55.7], [-6.5, 55.7], [-6.5, 56.5], [-8, 55.5]],
  int: [[0, 42.5], [-2.2, 43.0], [-4, 46.3], [-6.5, 46.3], [-6.5, 46.0], [-8, 47.0]],
  gr: [[0, 56.8], [-1.5, 56.25404464860069], [-1.5, 45.7459553513993], [0, 45.2]]
};
window.prog86118 = function(numero){
  const I = ITEM86118, f3 = v => fx(v, 3), r = I.r, now = new Date(), pad = n => String(n).padStart(2, "0");
  const date = `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()} @ ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  const sec = name => [";( *********************** )", ";( " + name.padEnd(24, " ").slice(0, 24) + ")", ";( *********************** )"];
  const { D_INT, D_EXT, H, tI, tO } = I, ZE = -(H + 1);                  // passes até a face de trás + 1
  const S = rpmLookup(Math.max(D_EXT, tO), RPM_TABLE), XF = Math.max(tO + 0.2, D_EXT + FACA_MIN);
  // contorno → linhas Fagor, com o Ø limitado (clip): externo não passa de xMax, interno não fica abaixo de xMin
  const linhas = (path, lim, od, feed) => {
    const q = path.map(it => ({ t: it.t, z: it.p[0], x: 2 * it.p[1], ccw: it.ccw, R: it.R }));
    const fora = x => od ? x > lim + 1e-9 : x < lim - 1e-9, cl = x => od ? Math.min(x, lim) : Math.max(x, lim);
    const s = [{ t: "L", z: q[0].z, x: cl(q[0].x) }];
    for (let i = 1; i < q.length; i++){ const a = q[i - 1], b = q[i];
      if (!fora(a.x) && !fora(b.x)){ s.push(b.t === "A" ? { t: "A", z: b.z, x: b.x, ccw: b.ccw, R: b.R ?? r } : { t: "L", z: b.z, x: b.x }); continue; }
      if (fora(a.x) !== fora(b.x)){ const t = (lim - a.x) / (b.x - a.x); s.push({ t: "L", z: a.z + (b.z - a.z) * t, x: lim }); }
      s.push({ t: "L", z: b.z, x: cl(b.x) }); }
    const o = [s[0]];   // tira pontos repetidos e os do meio de trechos retos no limite
    for (let i = 1; i < s.length; i++){ const p = o[o.length - 1], c = s[i];
      if (Math.abs(c.z - p.z) < 5e-4 && Math.abs(c.x - p.x) < 5e-4) continue;
      if (o.length > 1 && c.t === "L" && p.t === "L" && Math.abs(p.x - lim) < 1e-6 && Math.abs(c.x - lim) < 1e-6 && Math.abs(o[o.length - 2].x - lim) < 1e-6){ o[o.length - 1] = c; continue; }
      o.push(c); }
    const L = o.slice(1).map((it, i) => it.t === "A" ? `G${it.ccw ? 3 : 2} X${f3(it.x)} Z${f3(it.z)} R${f3(it.R)}` : `G1 X${f3(it.x)} Z${f3(it.z)}` + (i === 0 ? ` F${feed}` : ""));
    return { ini: o[0], fim: o[o.length - 1], L, xs: o.map(it => it.x) };
  };
  // perfil + saída: 1 mm à frente da face (prolonga o 1º trecho); atrás prolonga o chanfro 0,3 além da face de trás e vai reto até Z −9
  const atras = (pts, zEnd) => { const a = pts[pts.length - 2], b = pts[pts.length - 1], k = (b[1] - a[1]) / (b[0] - a[0]);
    const e = [b[0] - 0.3, b[1] - 0.3 * k]; return [...pts.slice(0, -1), e, [zEnd + r, e[1]]]; };
  // contorno do centro da ponta deslocado off do perfil (arcos dos cantos com raio r + off) — canal da face
  const tp = (pts, off, lado, v) => tipPath(pts, r + off, lado, v).map(it => it.t === "A" ? Object.assign({}, it, { R: r + off }) : it);
  // externo / interno: envelope do centro da ponta (raio r + off) rolando no perfil, amostrado a cada 0,02 em Z — não faz laço
  // quando o deslocamento é maior que os degraus (0,8 de fora / 0,3 de dentro). Saída como itens do tipPath (só retas), já com a
  // referência da ferramenta (Z − r; Ø externo − r, interno + r).
  const env = (pts, off, od) => {
    const rho = r + off, nv = [];   // [z, r, vértice (índice) ou -1]
    for (let i = 0; i + 1 < pts.length; i++){ const [a, b] = [pts[i], pts[i + 1]], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.01));
      for (let k = 0; k <= n; k++) nv.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n, k === 0 ? i : k === n ? i + 1 : -1]); }
    const z0 = pts[0][0], z1 = pts[pts.length - 1][0], N = Math.round((z0 - z1) / 0.02), out = [];
    const cAt = z => { let c = od ? -1e9 : 1e9, w = -1;
      for (const [pz, pr, vi] of nv){ const dz = Math.abs(z - pz); if (dz > rho) continue; const h = Math.sqrt(Math.max(0, rho * rho - dz * dz)), cc = od ? pr + h : pr - h;
        if (od ? cc > c + 1e-9 : cc < c - 1e-9){ c = cc; w = vi; } else if (Math.abs(cc - c) <= 1e-9 && vi < 0) w = -1; }
      return [c, w > 0 && w < pts.length - 1 ? w : -1]; };
    // Z das amostras: grade de 0,02 + os Z exatos de cada canto e canto ± raio (onde o caminho sobe/desce na vertical)
    const zs = new Set(); for (let j = 0; j <= N; j++) zs.add(+(z0 - (z0 - z1) * j / N).toFixed(6));
    pts.forEach(q => [q[0], q[0] + rho, q[0] - rho].forEach(z => { if (z <= z0 + 1e-9 && z >= z1 - 1e-9) zs.add(+z.toFixed(6)); }));
    for (const z of [...zs].sort((a, b) => b - a)){
      const A = z < z0 - 1e-9 ? cAt(z + 1e-7) : null, B = z > z1 + 1e-9 ? cAt(z - 1e-7) : null;   // um pouco antes e um pouco depois
      for (const [c, w] of (A && B && Math.abs(A[0] - B[0]) > 1e-6 ? [A, B] : [B || A])) out.push({ q: [z - r, od ? c - r : c + r], v: w }); }
    const dp = (P, tol) => { if (P.length < 3) return P; let im = 0, dm = 0; const [a, b] = [P[0], P[P.length - 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-12;
      for (let i = 1; i < P.length - 1; i++){ const d = Math.abs((b[0] - a[0]) * (P[i][1] - a[1]) - (b[1] - a[1]) * (P[i][0] - a[0])) / L; if (d > dm){ dm = d; im = i; } }
      return dm <= tol ? [a, b] : [...dp(P.slice(0, im + 1), tol).slice(0, -1), ...dp(P.slice(im), tol)]; };
    // grupos: pontos gerados pelo mesmo vértice (≥ 3 amostras) = arco G2/G3 de raio r + off em volta dele; o resto = retas
    const g = []; for (const o of out){ const t = g[g.length - 1]; if (t && t.v === o.v) t.P.push(o.q); else g.push({ v: o.v, P: [o.q] }); }
    const it = [{ t: "L", p: out[0].q }];
    for (let k = 0; k < g.length; k++){ const G = g[k];
      if (G.v >= 0 && G.P.length >= 3){ const V = pts[G.v], cz = V[0] - r, cr = od ? V[1] - r : V[1] + r, a = G.P[0], b = G.P[G.P.length - 1];
        if (Math.hypot(a[0] - it[it.length - 1].p[0], a[1] - it[it.length - 1].p[1]) > 1e-4) it.push({ t: "L", p: a });
        const cr2 = (a[0] - cz) * (b[1] - cr) - (a[1] - cr) * (b[0] - cz); it.push({ t: "A", p: b, ccw: cr2 > 0, R: rho }); }
      else { const P = [it[it.length - 1].p, ...G.P]; dp(P, 0.002).slice(1).forEach(q => it.push({ t: "L", p: q })); } }
    // tira as retinhas (< 0,03) da amostragem nas emendas: o ponto antes de uma reta sai; antes de um arco sai o anterior (o início do arco fica)
    const d = (u, w) => Math.hypot(u.p[0] - w.p[0], u.p[1] - w.p[1]);
    for (let mud = true; mud;){ mud = false;
      for (let k = 1; k < it.length - 1; k++){ if (it[k].t !== "L" || d(it[k - 1], it[k]) >= 0.03) continue;
        if (it[k + 1].t === "L"){ it.splice(k, 1); mud = true; break; }
        if (k > 1 && it[k - 1].t === "L"){ it.splice(k - 1, 1); mud = true; break; } } }
    return it;
  };
  const L = [`%VEDADOR ${f3(I.NOM[0])}/${f3(I.NOM[1])}/${f3(I.NOM[2])},MX,`,
    ";VEDADOR (86 X 118.5 X 8)" + (numero ? " " + numero : "") + " - Z0 = FACE DOS LABIOS (CANAL NA FACE) - SECCAO DO DXF",
    ";T3D3 (FACE E CANAL DA FACE)  T7D17 (EXTERNO - D7 AFIADA SEM AS COSTAS)  T1D11 (INTERNO ORING)  T5D5 (FACA)",
    `;MATERIAL: USER DEFINED PU ${f3(tI)}/${f3(tO)} - TUBE ${f3(tI)}/${f3(tO)}`, `;DATE OF FILE: ${date}`, ";INTERVALO    MM", "G90 ", "G95 ", "G54", `G97S${gen15(S)}M3`, "N10", "", ""];
  // ---- face (T3D3) do Ø133 ao Ø78 ----
  L.push(...sec("FACING DOWNWARD"), "G0 Z100", "T3D3", `G0 X${f3(tO + 4)} Z0.690`, `G1 X${f3(tO + 4)} Z0.000`, ";( FINISH )", `G1 X${f3(tI - 4)} Z0.000 F0.150`, `G0 X${f3(tI - 4)} Z0.690`, "");
  // ---- canal da face (T3D3): desce pela parede de fora, fundo indo para o centro, sobe pela parede de dentro.
  //      1º passe 0,3 acima (normal ao perfil), depois o acabamento; entra e sai 1 mm à frente da face ----
  L.push(...sec("FRONT GROOVE"));
  const g0 = I.gr, gIn = [[1, g0[0][1] + (g0[0][1] - g0[1][1]) / 1.5], g0[1], g0[2], [1, g0[3][1] - (g0[2][1] - g0[3][1]) / 1.5]];   // paredes prolongadas 1 mm (sem ponto no meio)
  for (const [off, fd, tit] of [[0.3, "0.120", null], [0, "0.100", ";( FINISH )"]]){
    const c = linhas(tp(gIn, off, "left", [-r, -r]), 1e9, true, fd);
    if (tit) L.push(tit);
    L.push(`G0 X${f3(c.ini.x)} Z3.000`, `G1 X${f3(c.ini.x)} Z${f3(c.ini.z)} F1.000`, ...c.L, `G0 X${f3(c.fim.x)} Z3.000`);
  }
  L.push("");
  // ---- externo (T7D17) e interno (T1D11): desbaste no padrão do PU do Simulador (usuário 21/12/2026: "o desbaste do externo
  // preciso aumentar também igual fazemos no PU") = roughPasses do Simulador com apR 3 / alR 3 (passes retos de 6 no Ø a partir da
  // bucha e um contorno 6 no Ø acima do acabamento, limitado no último passe); acabamento pelo envelope da ponta. Entrada e recuo
  // como o Simulador; no fim o puRetracts (recuo do PU +1 no Ø) igual ao botão Gerar.
  const xMin = c => Math.min(...c.xs);
  const pExt = extendStart(atras(I.ext, ZE), 1.0), fE = env(pExt, 0, true), cE = linhas(fE, 1e9, true, "0.120");
  // 5.345.6 (usuário 21/12/2026: "está tirando demais no externo no primeiro passe"): atrás do lábio o contorno +6 no Ø tirava ~6 no
  // raio de uma vez. Antes dele, contornos +12, +18… no Ø (o mesmo roughPasses com sobremetal 6, 9… no raio) enquanto o menor Ø do
  // contorno ficar 1 abaixo da bucha: cada passe tira no máx. 3 no raio (apR do PU). Só o externo.
  const extE = [3]; for (let k = 2; Math.min(...cE.xs) + 6 * k < tO - 1; k++) extE.unshift(3 * k);
  L.push(...sec("OUTSIDE"), "G0 Z70", "T7D17", ";", ";", ...extE.flatMap(a => roughPasses(fE, tO, "od", "0.160", 3, a, r)),
    ";( FINISH )", `G0 X${f3(cE.ini.x)} Z3.000`, `G1 X${f3(cE.ini.x)} Z${f3(cE.ini.z)}`, ...cE.L, `G0 X${f3(tO + 1)} Z${f3(cE.fim.z + 0.2)}`, `G0 X${f3(tO + 1)} Z5.000`, "");
  const pInt = extendStart(atras(I.int, ZE), 1.0), fI = env(pInt, 0, false), cI = linhas(fI, -1e9, false, "0.120");
  L.push(...sec("INSIDE"), "G0 Z70", "T1D11", ";", ";", ...roughPasses(fI, tI, "id", "0.140", 3, 3, r),
    ";( FINISH )", `G0 X${f3(cI.ini.x)} Z3.000`, `G1 X${f3(cI.ini.x)} Z${f3(cI.ini.z)}`, ...cI.L, `G0 X${f3(xMin(cI) - 2.5)} Z${f3(cI.fim.z + 0.2)}`, `G0 X${f3(xMin(cI) - 2.5)} Z5.000`, "");
  // ---- corte com a faca T5D5 em Z −8, aproxima/recua em X ≥ bucha + 0,2 e ≥ Ø + 10; corta até 1 abaixo do Ø94 da face de trás ----
  const xCut = 2 * I.int[I.int.length - 1][1] - 1;
  L.push(...sec("CUTTING"), "G0 Z70", "T5D5", ";", ";", `G0 X${f3(XF)} Z3.000`, `G0 X${f3(XF)} Z${f3(-H)}`, `G1 X${f3(xCut)} Z${f3(-H)} F0.220`,
         `G0 X${f3(XF)} Z${f3(-H)}`, `G0 X${f3(XF)} Z15.000`, "", "");
  const g92 = 15 + progMaxZ(L) + 0.15;   // como o 47153 / 46498: 15 + Z mais fundo + 0,15
  L.push(`G92 Z${f3(g92)}`, "N20 G00 Z100", "(RPT N10,N20)N0", "G54", "G00 X250 Z250", "M05", "M30");
  const pit = puRetracts(L).join("\n"), mcs = fagorToMcs(pit);
  return { pit, mcs: typeof mcs === "string" ? mcs : JSON.stringify(mcs) };
};
// desenho: o padrão do 🧊 Desenho do 3D (Ø só no corte A-A, secção com alturas e secção), face dos lábios = Z0 à direita
window.des86118 = function(numero){
  const I = ITEM86118;
  // contorno fechado [a, raio], a = 0 na face de trás (esquerda do desenho), a = H na face dos lábios (direita = Z0 do programa)
  const poly = [...I.int.slice().reverse(), ...I.gr.slice().reverse(), ...I.ext].map(([z, rr]) => [+(I.H + z).toFixed(6), rr]);
  const p = rev3DParams("VEDADOR (86 X 118.5 X 8).dxf", poly, I.H, "do DXF do Inventor (VEDADOR (86 X 118.5 X 8).dxf)");
  p.desc = "VEDADOR"; p.mat = "PU"; p.buchaProg = [I.tI, I.tO]; p.customTools = ["T3D3", "T7D17", "T1D11", "T5D5"];
  // nome da pasta / PDF / carimbo pela medida do item (86 x 118,5 x 8 = Ø dos lábios em Z −2,2 e a média 118/119); as cotas do
  // desenho continuam as reais do DXF (Ø85 e Ø119 na face) — as vistas já foram montadas pelo contorno
  p.dint = I.NOM[0]; p.dext = I.NOM[1];
  return p;
};

// ---- CONJUNTO (usuário 21/12/2026: "esse item vai mais duas arruelas no interno e externo — faz o desenho do conjunto") ----
// Arruelas dos desenhos do Mastor (DESENHOS\VEDADOR\VEDADOR (86 X 118.5 X 8) 47170\VEDADOR (86 X 118.5 X ) 47170A.pdf / 47170B.pdf):
//  A = BUP04 112,5 / 118,5 / 2,0 (externa): largura 2 no Ø ext., 1,02 no Ø int. (face a 20°), altura 3, chanfros 0,15 x 45°
//  B = BUR04 86,2 / 92,2 / 2,2 (interna): largura 2,2 no Ø int., 0,31 no Ø ext. (face a 35°), altura 3, chanfros 0,15 x 45°
// Montadas no canal atrás de cada lábio (Z −4 a −6,5): face reta apoiada no degrau do calcanhar (Z −6,5, a = 1,5 da face de trás)
// e a face inclinada virada para o lábio; A passa por cima do calcanhar Ø113 (Ø int. 112,5) e B por baixo do Ø92 (Ø ext. 92,2).
window.ARR86118 = {
  A: { nome: "ARRUELA A", cod: "BUP04", di: 112.5, de: 118.5, w: 2, prog: "47170A",
    own: [[0.15, 0], [1.02, 0], [2, 2.7], [2, 2.85], [1.85, 3], [0.15, 3], [0, 2.85], [0, 0.15]],
    tDe: ["0.055", "-0.219"], tDi: null, tW: ["0.1", "-0.1"], tH: ["0.04", "-0.1"], wEstreita: 1.02, estreitaEmCima: false },
  B: { nome: "ARRUELA B", cod: "BUR04", di: 86.2, de: 92.2, w: 2.2, prog: "47170B",
    own: [[0.15, 0], [2.05, 0], [2.2, 0.15], [2.2, 0.3], [0.31, 3], [0.15, 3], [0, 2.85], [0, 0.15]],
    tDe: null, tDi: ["0.25", "-0.038"], tW: ["0.1", "-0.1"], tH: ["0.04", "-0.1"], wEstreita: 0.31, estreitaEmCima: true },
  aSeat: 1.5
};
window.desConj86118 = function(numero, mats){
  const I = ITEM86118, R = ARR86118, f = v => fv3(v), H = I.H;
  const mA = (mats && mats.A) || "", mB = (mats && mats.B) || "";
  const p = des86118(numero), base = p.customViews, poly = p.customProfile.map(([a, r]) => [-a, r]);
  // usuário 21/12/2026 ("ela fica apoiada no outro lado"): a arruela encosta no LÁBIO, não no calcanhar — a partir do degrau (a = 1,5)
  // empurra para a frente até a face inclinada tocar o vedador (maior deslocamento sem cruzar o contorno, 0,001 de precisão)
  const cruza = (P, Q) => { const sg = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    const dentro = (pt, Pl) => { let c = false; for (let i = 0, j = Pl.length - 1; i < Pl.length; j = i++){ const [zi, ri] = Pl[i], [zj, rj] = Pl[j]; if ((ri > pt[1]) !== (rj > pt[1]) && pt[0] < (zj - zi) * (pt[1] - ri) / (rj - ri) + zi) c = !c; } return c; };
    for (let i = 0; i < P.length; i++) for (let j = 0; j < Q.length; j++){ const a = P[i], b = P[(i + 1) % P.length], c = Q[j], d = Q[(j + 1) % Q.length];
      if (sg(a, b, c) * sg(a, b, d) < -1e-12 && sg(c, d, a) * sg(c, d, b) < -1e-12) return true; }
    return P.some(q => dentro(q, Q)) || Q.some(q => dentro(q, P)); };
  const own = (k, a0) => R[k].own.map(([w, h]) => [a0 + w, R[k].di / 2 + h]);
  const S = {}; for (const k of ["A", "B"]){ let lo = R.aSeat + 0.01, hi = H; for (let n = 0; n < 40; n++){ const m = (lo + hi) / 2; if (cruza(own(k, m), poly)) hi = m; else lo = m; } S[k] = Math.floor(lo * 1000) / 1000; }
  window.ARR86118.seat = S;
  const ring = k => own(k, S[k]);
  const views = (pp, PT) => {
    // em cima: VISTA FRONTAL + CORTE A-A do vedador (o desenho de sempre, sem a secção ampliada dele)
    let g = `<defs><clipPath id="cjTop"><rect x="0" y="0" width="794" height="447"/></clipPath>`
      + `<pattern id="hatchA" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#fff"/><path d="M0,6 L6,0" stroke="#1f5fb2" stroke-width=".7"/></pattern>`
      + `<pattern id="hatchB" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#fff"/><path d="M0,0 L6,6" stroke="#2a8a3a" stroke-width=".7"/></pattern></defs>`;
    g += `<g clip-path="url(#cjTop)">${base(pp, PT)}</g>`;
    const path = (pts, X, Y, fill) => `<path d="${pts.map(([a, r], i) => `${i ? "L" : "M"}${X(a).toFixed(2)},${Y(r).toFixed(2)}`).join("")}Z" class="p"${fill ? ` style="fill:url(#${fill})"` : ""}/>`;
    const arr = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="d" marker-start="url(#a)" marker-end="url(#a)"/>`;
    const ext = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="e"/>`;
    const dimH = (x1, x2, y, txt, ty) => arr(x1, y, x2, y) + `<text x="${(x1 + x2) / 2}" y="${ty ?? y - 5}" class="t" text-anchor="middle">${txt}</text>`;
    const vtxt = (tx, ty, txt) => `<text x="${tx}" y="${ty}" class="t" text-anchor="middle" transform="rotate(-90 ${tx} ${ty})">${txt}</text>`;
    const dimV = (x, y1, y2, txt, sd) => arr(x, y1, x, y2) + vtxt(x + (sd < 0 ? -5 : 16), (y1 + y2) / 2, txt);
    const bal = (x, y, tx, ty, n) => `<line x1="${x}" y1="${y}" x2="${tx}" y2="${ty}" class="e"/><circle cx="${tx}" cy="${ty}" r="10" fill="#fff" stroke="#b2221f" stroke-width="1"/><text x="${tx}" y="${ty + 4.5}" class="t" text-anchor="middle">${n}</text>`;
    // ---------- CONJUNTO MONTADO (ampliado) ----------
    { const s = 13, r0 = 42.5, ox = 165, oy = 750, X = a => ox + a * s, Y = r => oy - (r - r0) * s;
      g += path(poly, X, Y, "hatch") + path(ring("A"), X, Y, "hatchA") + path(ring("B"), X, Y, "hatchB");
      g += `<line x1="${X(-0.8)}" y1="${Y(R.A.de / 2)}" x2="${X(H + 0.8)}" y2="${Y(R.A.de / 2)}" class="ax"/><line x1="${X(-0.8)}" y1="${Y(R.B.di / 2)}" x2="${X(H + 0.8)}" y2="${Y(R.B.di / 2)}" class="ax"/>`;
      g += bal(X(5.2), Y(51), X(H) + 40, Y(51), 1) + bal(X(S.A + 0.6), Y(57.8), X(-0.8) - 30, Y(58.8), 2) + bal(X(S.B + 0.6), Y(44.2), X(-0.8) - 30, Y(42.2), 3);
      g += `<text x="${X(H / 2)}" y="${oy + 30}" class="vt" text-anchor="middle">CONJUNTO MONTADO (ampliado)</text>`; }
    // ---------- SECÇÃO DE CADA ARRUELA (ampliada): Ø int. / Ø ext., largura nas duas faces e altura ----------
    const arruela = (k, ox, oy, n, fill) => { const A = R[k], s = 30, X = w => ox + w * s, Y = h => oy - h * s, P = A.own;
      g += path(P, X, Y, fill);
      // Ø ext. (em cima) e Ø int. (embaixo) à esquerda, setas como no corte A-A
      const xl1 = X(0) - 30, xl2 = X(0) - 58;
      g += ext(X(0) - 3, Y(3), xl2 - 6, Y(3)) + ext(X(0) - 3, Y(0), xl1 - 6, Y(0));
      g += dimV(xl2, Y(3), Y(-0.6), A.tDe ? tolMk(`Ø ${f(A.de)}`, A.tDe[0], A.tDe[1]) : `Ø ${f(A.de)}`, -1) + dimV(xl1, Y(0), Y(-0.6), A.tDi ? tolMk(`Ø ${f(A.di)}`, A.tDi[0], A.tDi[1]) : `Ø ${f(A.di)}`, -1);
      // altura 3 à direita
      const xr = X(A.w) + 24; g += ext(X(A.w) + 3, Y(3), xr + 6, Y(3)) + ext(X(A.w) + 3, Y(0), xr + 6, Y(0)) + dimV(xr, Y(3), Y(0), tolMk(f(3), A.tH[0], A.tH[1]), 1);
      // larguras: a cheia e a da face estreita (medidas da face reta, à esquerda)
      const wC = A.w, wE = A.wEstreita, cheiaEmCima = !A.estreitaEmCima;
      const yUp = Y(3) - 20, yDn = Y(0) + 22;
      g += ext(X(0), Y(3) - 3, X(0), yUp - 6) + ext(X(0), Y(0) + 3, X(0), yDn + 6);
      if (cheiaEmCima){ g += ext(X(wC), Y(2.85) - 3, X(wC), yUp - 6) + dimH(X(0), X(wC), yUp, tolMk(f(wC), A.tW[0], A.tW[1])) + ext(X(wE), Y(0) + 3, X(wE), yDn + 6) + dimH(X(0), X(wE), yDn, f(wE), yDn + 13); }
      else { g += ext(X(wE), Y(3) - 3, X(wE), yUp - 6) + dimH(X(0), X(wE), yUp, f(wE)) + ext(X(wC), Y(0.15) + 3, X(wC), yDn + 6) + dimH(X(0), X(wC), yDn, tolMk(f(wC), A.tW[0], A.tW[1]), yDn + 13); }
      g += `<circle cx="${X(A.w / 2)}" cy="${yDn + 34}" r="10" fill="#fff" stroke="#b2221f" stroke-width="1"/><text x="${X(A.w / 2)}" y="${yDn + 38.5}" class="t" text-anchor="middle">${n}</text>`;
      g += `<text x="${X(A.w / 2)}" y="${yDn + 62}" class="vt" text-anchor="middle">${A.nome}</text><text x="${X(A.w / 2)}" y="${yDn + 77}" class="vt" text-anchor="middle">SECÇÃO (${A.cod})</text>`; };
    arruela("A", 470, 650, 2, "hatchA");
    arruela("B", 655, 650, 3, "hatchB");
    // lista das peças
    { const x = 40, y = 470, L = [`1 · VEDADOR Ø86 x Ø118,5 x 8 · PU · PROG. ${numero || "47170"}`,
        `2 · ARRUELA A Ø112,5 x Ø118,5 x 2 (BUP04)${mA ? " · " + mA : ""} · ${R.A.prog}`,
        `3 · ARRUELA B Ø86,2 x Ø92,2 x 2,2 (BUR04)${mB ? " · " + mB : ""} · ${R.B.prog}`];
      L.forEach((t, k) => g += `<text x="${x}" y="${y + 14 * k}" class="t">${esc(t)}</text>`); }
    return g;
  };
  p.customViews = views;
  p.customNotes = `CONJUNTO: 1 vedador PU + 2 arruela A Ø112,5 x Ø118,5 x 2 + 3 arruela B Ø86,2 x Ø92,2 x 2,2 · arruelas encostadas no lábio pela face inclinada · cotas em mm`;
  p.desc = "VEDADOR"; p.mat = "PU" + (mA || mB ? ` / ARRUELAS ${mA === mB ? mA : mA + " / " + mB}` : "");
  return p;
};
