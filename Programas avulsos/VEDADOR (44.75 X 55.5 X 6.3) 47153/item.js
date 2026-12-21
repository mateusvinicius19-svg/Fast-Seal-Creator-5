// VEDADOR (44.75 X 55.5 X 6.3) 47153 — PU, bucha 32 x 62 (usuário 21/12/2026), 1 operação, cód. interno 47132.
// Medidas do DXF/STL do Inventor (I:\PROJETOS\DESENHOS\VEDADOR\VEDADOR (44.75 X 55.5 X 6.3)\ — a pasta diz 55.5, o 3D tem Ø52).
// Usuário 21/12/2026: "vai ser salvo pela medida que o cliente pediu" → nome da pasta/PDF, carimbo e ARGUS com 44.75 x 55.5 x 6.3
// (medida nominal do item 47132, q.cotas3D); a peça e o programa continuam com o Ø52 do 3D.
// Z0 = face do degrau (frente da usinagem; o degrau de 0,3 só sai por este lado, atrás a face é plana):
//   frente: face Z0 do Ø44,75 ao Ø45,15, 45° até Ø45,75 em Z −0,3, face Z −0,3 até Ø51,6, chanfro 0,2 até Ø52
//   externo: Ø52 com canal em arco R2,75 (centro Z −3,3, fundo Ø50, boca de Z −1,179 a Z −5,421), chanfro 0,2 atrás
//   interno: Ø44,75 reto (sem chanfro na frente), chanfro 0,2 x 30° atrás (no 3D é 45°: a T1D45 faz no máximo 30° nas costas)
// Roda dentro do Simulador CNC.html (usa tipPath, roughPasses, fagorToMcs, rev3DParams...): prog47153() e des47153().
(function(){
  const R = 2.75, ac = 3.3, rc = 27.75, h = Math.sqrt(R * R - (rc - 26) ** 2), arc = [];   // canal: boca em r 26, a = 3,3 ∓ 2,121
  for (let k = 1; k < 16; k++){ const t = Math.PI + Math.asin((rc - 26) / R) + (Math.PI - 2 * Math.asin((rc - 26) / R)) * k / 16;   // de 219,5° a 320,5° (por baixo)
    arc.push([+(ac + R * Math.cos(t)).toFixed(4), +(rc + R * Math.sin(t)).toFixed(4)]); }
  const T30 = Math.tan(30 * Math.PI / 180);
  window.ITEM47153 = {
    // contorno fechado [a, raio], a = 0 na face do degrau (frente da usinagem)
    poly: [[0, 22.575], [0.3, 22.875], [0.3, 25.8], [0.5, 26], [+(ac - h).toFixed(4), 26], ...arc, [+(ac + h).toFixed(4), 26], [6.1, 26], [6.3, 25.8],
           [6.3, +(22.375 + 0.2 * T30).toFixed(4)], [6.1, 22.375], [0, 22.375]],
    arc, R, ac, rc, h, T30, D_INT: 44.75, D_EXT: 52, H: 6.3, tI: 32, tO: 62, r: 0.4
  };
})();
window.prog47153 = function(){
  const I = ITEM47153, f3 = v => fx(v, 3), now = new Date(), pad = n => String(n).padStart(2, "0");
  const date = `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()} @ ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  const sec = name => [";( *********************** )", ";( " + name.padEnd(24, " ").slice(0, 24) + ")", ";( *********************** )"];
  const { D_INT, D_EXT, H, tI, tO, r, R, ac, rc, h, T30 } = I, SOB = 1, ZE = -(H + 1);          // desbaste deixa 1 no Ø; passes até a face de trás + 1
  const S = rpmLookup(Math.max(D_EXT, tO), RPM_TABLE), XF = Math.max(tO + 0.2, D_EXT + FACA_MIN);   // faca aproxima/recua acima da bucha
  const L = [`%VEDADOR ${f3(D_INT)}/${f3(D_EXT)}/${f3(H)},MX,`, ";VEDADOR (44.75 X 52 X 6.3) - FRENTE = FACE DO DEGRAU D45.15/D45.75 - CANAL R2.75 - SECCAO DO DXF",
    `;MATERIAL: USER DEFINED PU ${f3(tI)}/${f3(tO)} - TUBE ${f3(tI)}/${f3(tO)}`, `;DATE OF FILE: ${date}`, ";INTERVALO    MM", "G90 ", "G95 ", "G54", `G97S${gen15(S)}M3`, "N10", "", ""];
  // ---- faceamento (T3D3): bucha Ø32 ≥ 20, até Ø28 ----
  L.push(...sec("FACING DOWNWARD"), "G0 Z100", "T3D3", `G0 X${f3(tO + 4)} Z0.690`, `G1 X${f3(tO + 4)} Z0.000`, ";( FINISH )", `G1 X${f3(tI - 4)} Z0.000 F0.150`, `G0 X${f3(tI - 4)} Z0.690`, "");
  // ---- externo (T2D2, PU, raio 0,4 compensado nas coordenadas) ----
  // pré-acabamento (+1 no Ø): não passa na face de Z −0,3 (fica na face Z0 já faceada, chanfro 45° até o Ø52 — regra do 46498: dois
  // passes no mesmo lugar estragam o acabamento) e no canal segue o arco 0,5 acima; até Z −7,3
  const arcM = I.arc.map(([a, q]) => [-a, q]);
  const outerR = [[0, 25.5], [-0.5, 26], [-(ac - h), 26], ...arcM, [-(ac + h), 26], [-6.1, 26], [-H, 25.8], [-6.6, 25.5], [ZE + r, 25.5]];
  L.push(...sec("OUTSIDE"), "G0 Z70", "T2D2", ";", ";");
  L.push(...roughPasses(tipPath(extendStart(outerR, 1.0), r, "right", [-r, -r]), tO, "od", "0.160", 4, SOB / 2, r));
  // acabamento: degrau da frente, face Z −0,3, chanfro, Ø52, canal (G2 R2,35 no centro da ponta = R2,75 − 0,4), Ø52, chanfro de trás
  // e segue o 45° até Ø51 (Z −6,6) e reto até Z −7,3. Ponta = centro do raio − (0,4; 0,4).
  const d1 = [-(rc - 26) / R, -h / R];                                    // tangente do arco na boca da frente (Z, r), descendo
  const p1 = tipPath(extendStart([[0, 22.575], [-0.3, 22.875], [-0.3, 25.8], [-0.5, 26], [-(ac - h), 26], [-(ac - h) + d1[0] * 0.1, 26 + d1[1] * 0.1]], 1.0), r, "right", [-r, -r]);
  p1.pop();                                                                // fica no fim do arco R0,4 em volta da boca (centro no arco R2,35)
  const pB = [-ac - (R - r) * h / R, rc - (R - r) * (rc - 26) / R];        // centro da ponta na boca de trás
  const arcIt = { t: "A", p: [pB[0] - r, pB[1] - r], ccw: false, R: R - r };
  const p2 = tipPath([[-(ac + h) - d1[0] * 0.1, 26 + d1[1] * 0.1], [-(ac + h), 26], [-6.1, 26], [-H, 25.8], [-6.6, 25.5], [ZE + r, 25.5]], r, "right", [-r, -r]);
  // p2[0] = início da tangente (fora), p2[1] = fim do arco R2,35 (= arcIt), p2[2] = arco R0,4 em volta da boca de trás
  const pout = [...p1, arcIt, ...p2.slice(2)], lo = pout[pout.length - 1].p;
  const xTop = Math.max(...pout.map(it => 2 * it.p[1]));
  const fin = pout.slice(1).map((it, i) => it.t === "A" ? `G${it.ccw ? 3 : 2} X${f3(2 * it.p[1])} Z${f3(it.p[0])} R${f3(it.R ?? r)}`
    : `G1 X${f3(2 * it.p[1])} Z${f3(it.p[0])}` + (i === 0 ? " F0.130" : ""));
  L.push(";( FINISH )", `G0 X${f3(2 * pout[0].p[1])} Z3.000`, `G1 X${f3(2 * pout[0].p[1])} Z${f3(pout[0].p[0])}`, ...fin,
         `G1 X${f3(2 * lo[1] + 1)}`, `G0 X${f3(xTop + 3)} Z${f3(lo[0] + 0.2)}`, `G0 X${f3(tO + 1)} Z5.000`, "");
  // ---- interno (T1D45, PU: o menor Ø trabalhado é o furo da bucha, Ø32 → 11–40), passes retos Ø40 e Ø43,75 até Z −7,3,
  //      acabamento: Ø44,75 reto, chanfro 0,2 x 30° atrás (a DCGT faz no máximo 30° nas costas); recuo 3 no Ø ----
  L.push(...sec("INSIDE"), "G0 Z70", "T1D45", ";", ";");
  for (const x of [tI + 8, D_INT - SOB]) L.push(`G0 X${f3(x)} Z3.000`, `G1 X${f3(x)} Z${f3(ZE)} F0.140`, `G1 X${f3(x - 3)}`, `G0 X${f3(x - 3)} Z3.000`);
  const inner = [[0, 22.375], [-6.1, 22.375], [-H, 22.375 + 0.2 * T30], [-6.6, 22.375 + 0.5 * T30], [ZE + r, 22.375 + 0.5 * T30]];
  const pin = tipPath(extendStart(inner, 1.0), r, "left", [-r, r]), li = pin[pin.length - 1].p;
  L.push(";( FINISH )", `G0 X${f3(2 * pin[0].p[1])} Z3.000`, `G1 X${f3(2 * pin[0].p[1])} Z${f3(pin[0].p[0])}`, ...tipLines(pin, r, "0.150"),
         `G0 X${f3(D_INT - 3)} Z${f3(li[0] + 0.2)}`, `G0 X${f3(D_INT - 3)} Z5.000`, "");
  // ---- corte com a faca T5D5 (PU só corta com a faca) ----
  L.push(...sec("CUTTING"), "G0 Z70", "T5D5", ";", ";", `G0 X${f3(XF)} Z3.000`, `G0 X${f3(XF)} Z${f3(-H)}`, `G1 X${f3(D_INT - 1)} Z${f3(-H)} F0.220`,
         `G0 X${f3(XF)} Z${f3(-H)}`, `G0 X${f3(XF)} Z15.000`, "", "");
  const g92 = 15 + progMaxZ(L) + 0.15;   // como o 46498 / PSE 120: 15 + Z mais fundo (−7,3) + 0,15
  L.push(`G92 Z${f3(g92)}`, "N20 G00 Z100", "(RPT N10,N20)N0", "G54", "G00 X250 Z250", "M05", "M30");
  const dd = A => A.filter((l, i) => !(l.startsWith("G1 ") && i > 0 && A[i - 1].slice(3).startsWith(l.slice(3)))); L.splice(0, L.length, ...dd(L));
  const pit = L.join("\n"), mcs = fagorToMcs(pit);
  return { pit, mcs: typeof mcs === "string" ? mcs : JSON.stringify(mcs) };
};
// desenho: secção do DXF pelo "Desenho do 3D", invertido (face do degrau = Z0 do programa à direita), material PU
window.des47153 = function(){
  const I = ITEM47153;
  const set = (k, v) => { const e = document.querySelector(`#dwgFields input[data-d="${k}"]`); if (e) e.value = v; };
  set("prog", "047153"); set("mat", "PU"); set("cod", "47132"); set("obs", "BUCHA 32 X 62");
  const p0 = rev3DParams("VEDADOR (44.75 X 55.5 X 6.3) 47153.stl", I.poly, I.H); p0.desc = "VEDADOR"; p0.mat = "PU";
  const q = rev3DFlip(p0); q.desc = "VEDADOR"; q.mat = "PU"; q.dint = I.D_INT; q.dext = I.D_EXT;
  q.cotas3D = Object.assign({}, q.cotas3D, { "D:52.000": { v: "55.5" } });   // nome / carimbo / ARGUS pela medida do cliente (Ø ext. 55,5)
  Object.defineProperty(q, "customNotes", { value: "VEDADOR Ø44,75 x Ø55,5 x 6,3 (medida do cliente) · peça usinada Ø52 com canal R2,75 · degrau 0,3 x 45° na frente · chanfros 0,2 · cotas em mm", writable: true });
  // padrão aprovado (46498 / 46399): Ø só no CORTE A-A (trás à esquerda, frente à direita); secção ampliada com cotas em cadeia,
  // largura total, secção, o raio do canal e o degrau da frente
  const poly = q.customProfile.map(([z, r]) => [-z, r]), L = q.h, rmax = 26, rmin = 22.375;
  const orig = q.customViews;
  q.customViews = (pp, PT) => { let g = orig(pp, PT);
    g = g.replace(/<line[^>]*class="e"\/><line[^>]*class="e"\/><line[^>]*class="d"[^>]*\/><text[^>]*rotate\(-90[^>]*>Ø[^<]*<\/text>/g, "");
    const sc = 300 / (2 * rmax), cy = 238, ox2 = 540, sc2 = Math.min(sc, 180 / L), X2 = a => ox2 + (a - L / 2) * sc2, Y2 = r => cy - r * sc, f = v => fv3(v);
    const arr = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="d" marker-start="url(#a)" marker-end="url(#a)"/>`;
    const ext = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="e"/>`;
    const dimV = (x, y1, y2, txt) => { const tx = x - 5, ty = (y1 + y2) / 2; return arr(x, y1, x, y2) + `<text x="${tx}" y="${ty}" class="t" text-anchor="middle" transform="rotate(-90 ${tx} ${ty})">${txt}</text>`; };
    const edge = (r, sd) => { const a = poly.filter(v => Math.abs(v[1] - r) < 1e-6).map(v => v[0]); return sd < 0 ? Math.min(...a) : Math.max(...a); };
    // esquerda = trás (Ø44,75, fundo do canal Ø50, Ø52); direita = frente / Z0 (Ø45,75 do degrau)
    for (const [sd, rs] of [[-1, [22.375, 25, 26]], [1, [22.875]]]) rs.forEach((r, k) => { const xe = X2(edge(r, sd)), xx = sd < 0 ? X2(0) - 20 * (k + 1) : X2(L) + 24 * (k + 1);
      g += ext(xe + sd * 3, Y2(r), xx + sd * 5, Y2(r)) + ext(xe + sd * 3, Y2(-r), xx + sd * 5, Y2(-r)) + dimV(xx, Y2(r), Y2(-r), "Ø " + f(2 * r)); });
    const T = "SECÇÃO (ampliada)</text>", iT = g.indexOf(T), head = g.slice(0, iT), tail = g.slice(iT + T.length);
    const prof = head.match(/<path d="[^"]*" class="p"\/>/)[0];
    const Hh = rmax - rmin, bx0 = 170, bx1 = 600, by0 = 530, by1 = 715, s = Math.min((bx1 - bx0) / L, (by1 - by0) / Hh, 60);
    const ox = (bx0 + bx1) / 2 - L * s / 2, oy = (by0 + by1) / 2 + Hh * s / 2, X = a => ox + a * s, Y = r => oy - (r - rmin) * s, yT = Y(rmax), yB = Y(rmin);
    const dimH = (x1, x2, y, txt, ty) => arr(x1, y, x2, y) + `<text x="${(x1 + x2) / 2}" y="${ty ?? y - 5}" class="t" text-anchor="middle">${txt}</text>`;
    const dimV2 = (x, y1, y2, txt, dx = 16) => { const tx = x + dx, ty = (y1 + y2) / 2; return arr(x, y1, x, y2) + `<text x="${tx}" y="${ty}" class="t" text-anchor="middle" transform="rotate(-90 ${tx} ${ty})">${txt}</text>`; };
    const rTop = z => Math.max(...poly.filter(v => Math.abs(v[0] - z) < 0.051).map(v => v[1])), rBot = z => Math.min(...poly.filter(v => Math.abs(v[0] - z) < 0.051).map(v => v[1]));
    let h = prof;
    h += ext(X(0), Y(rTop(0)) - 4, X(0), yT - 52) + ext(X(L), Y(rTop(L)) - 4, X(L), yT - 52) + dimH(X(0), X(L), yT - 46, f(L));
    // externo (cota corrida em cima): Ø52 atrás, boca do canal, Ø52 da frente
    const zt = [0, L - (ITEM47153.ac + ITEM47153.h), L - (ITEM47153.ac - ITEM47153.h), L], yd = yT - 20;
    zt.forEach(z => h += ext(X(z), Y(rTop(z)) - 4, X(z), yd - 6));
    for (let i = 1; i < zt.length; i++) h += dimH(X(zt[i - 1]), X(zt[i]), yd, f(+(zt[i] - zt[i - 1]).toFixed(2)));
    // raio do canal: texto dentro do canal, seta até o arco (ponto a 305°)
    const ac = L - ITEM47153.ac, t = 305 * Math.PI / 180, pa = [ac + 2.75 * Math.cos(t), 27.75 + 2.75 * Math.sin(t)];
    h += `<line x1="${X(ac) + 17}" y1="${Y(25) - 20}" x2="${X(pa[0])}" y2="${Y(pa[1])}" class="d" marker-end="url(#a)"/><text x="${X(ac)}" y="${Y(25) - 17}" class="t" text-anchor="middle">R2,75</text>`;
    // degrau da frente: profundidade 0,3 (embaixo, à direita) e "0,3 x 45°"
    const yb = yB + 28;
    [L - 0.3, L].forEach(z => h += ext(X(z), Y(rBot(z)) + 4, X(z), yb + 6));
    h += arr(X(L - 0.3) - 22, yb, X(L - 0.3), yb) + arr(X(L) + 22, yb, X(L), yb) + `<text x="${X(L) + 26}" y="${yb + 4}" class="t">0,3 x 45°</text>`;
    // secção total à direita (o fundo do canal vai no corte A-A: Ø50)
    const xs = X(L) + 40;
    h += ext(X(L) - 10, yT, xs + 6, yT) + ext(X(L) + 4, yB, xs + 6, yB) + dimV2(xs, yT, yB, "Secção " + f(rmax - rmin));
    h += `<text x="${X(L / 2)}" y="${yB + 74}" class="vt" text-anchor="middle">SECÇÃO (ampliada)</text>`;
    return h + tail; };
  return q;
};
