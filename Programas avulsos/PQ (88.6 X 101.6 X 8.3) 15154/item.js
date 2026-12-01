// PQ (88.6 X 101.6 X 8.3) 15154 — desenho SÓ DO ANEL (sem os O-rings), usuário 01/12/2026: "quero apenas esse perfil da parte de cima".
// Secção do STL do conjunto (W:\...\DESENHOS\PQ\PQ (88.6 X 101.6 X 8.3)\) + cotas e tolerâncias da imagem do Inventor do usuário.
// Roda dentro do Simulador CNC.html: drawingPdfBytes(des15154()). Material e cód. interno não informados ("—").
window.des15154 = function(){
  const H = 8, RO = 50.8, RI = 46.6, RG = 50.8 - 2.321, C = 0.75, G1 = (8 - 2.75) / 2, G2 = G1 + 2.75;
  // alojamentos dos O-rings de baixo no interno: R2,5, topo a 3,7 do externo (Ø94,2), de 0,5 a 3,5 e de 4,5 a 7,5
  const RT = RO - 3.7, RR = 2.5, arc = (a0, a1) => { const ac = (a0 + a1) / 2, cr = RT - RR, o = []; for (let k = 1; k < 16; k++){ const a = a0 + (a1 - a0) * k / 16; o.push([a, cr + Math.sqrt(RR * RR - (a - ac) ** 2)]); } return o; };
  const P0 = [[0, RI], [0, RO - C], [C, RO], [G1, RO], [G1, RG], [G2, RG], [G2, RO], [H - C, RO], [H, RO - C], [H, RI], [7.5, RI], ...arc(7.5, 4.5), [4.5, RI], [3.5, RI], ...arc(3.5, 0.5), [0.5, RI]];
  const set = (k, v) => { const e = document.querySelector(`#dwgFields input[data-d="${k}"]`); if (e) e.value = v; }; set("prog", "15154"); set("mat", ""); set("cod", "");
  const p0 = rev3DParams("PQ (88.6 X 101.6 X 8.3).stl", P0, H); p0.desc = "PQ"; p0.mat = "";
  const q = p0; q.mat = "—"; q.dint = 93.2; q.dext = 101.6;
  const poly = q.customProfile.map(([z, r]) => [-z, r]), L = q.h, rmax = RO, rmin = RI;
  q.corteD = [...new Set(poly.map(v => v[1]))];
  Object.defineProperty(q, "customNotes", { value: "PQ - ANEL Ø93,2 x Ø101,6 x 8 (sem os O-rings) · desenho gerado do 3D (PQ (88.6 X 101.6 X 8.3).stl) · alojamentos do interno em R2,5 · chanfros 0,75 x 45° · cotas em mm", writable: true });
  const orig = q.customViews;
  q.customViews = (pp, PT) => { let g = orig(pp, PT);
    g = g.replace(/<line[^>]*class="e"\/><line[^>]*class="e"\/><line[^>]*class="d"[^>]*\/><text[^>]*rotate\(-90[^>]*>Ø[^<]*<\/text>/g, "");
    const sc = 300 / (2 * rmax), cy = 238, ox2 = 540, sc2 = Math.min(sc, 180 / L), X2 = a => ox2 + (a - L / 2) * sc2, Y2 = r => cy - r * sc, f = v => fv3(v);
    const arr = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="d" marker-start="url(#a)" marker-end="url(#a)"/>`;
    const ext = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="e"/>`;
    const dimV = (x, y1, y2, txt) => { const tx = x - 5, ty = (y1 + y2) / 2; return arr(x, y1, x, y2) + `<text x="${tx}" y="${ty}" class="t" text-anchor="middle" transform="rotate(-90 ${tx} ${ty})">${txt}</text>`; };
    // tolerância empilhada: número + (sup / inf) menores
    const tol = (x, y, txt, up, lo, rot) => { const t = `<text x="${x}" y="${y}" class="t" text-anchor="end">${txt}</text><text x="${x + 2}" y="${y - 6}" class="t" style="font-size:8px">${up}</text><text x="${x + 2}" y="${y + 3}" class="t" style="font-size:8px">${lo}</text>`;
      return rot ? `<g transform="rotate(-90 ${x} ${y})">${t}</g>` : t; };
    // Ø no corte A-A: esquerda Ø93,2 e Ø101,6; direita Ø94,2 (topo dos alojamentos) e Ø96,958 (fundo do canal)
    for (const [sd, list] of [[-1, [[RI, 0.25], [RO, 1]]], [1, [[RT, 2], [RG, H / 2]]]]) list.forEach(([r, a], k) => { const xe = X2(a), xx = sd < 0 ? X2(0) - 20 * (k + 1) : X2(L) + 24 * (k + 1);
      g += ext(xe + sd * 3, Y2(r), xx + sd * 5, Y2(r)) + ext(xe + sd * 3, Y2(-r), xx + sd * 5, Y2(-r)) + dimV(xx, Y2(r), Y2(-r), "Ø " + f(2 * r)); });
    const T = "SECÇÃO (ampliada)</text>", iT = g.indexOf(T), head = g.slice(0, iT), tail = g.slice(iT + T.length);
    const prof = head.match(/<path d="[^"]*" class="p"\/>/)[0];
    const Hh = rmax - rmin, bx0 = 170, bx1 = 600, by0 = 520, by1 = 715, s = Math.min((bx1 - bx0) / L, (by1 - by0) / Hh, 60);
    const ox = (bx0 + bx1) / 2 - L * s / 2, oy = (by0 + by1) / 2 + Hh * s / 2, X = a => ox + a * s, Y = r => oy - (r - rmin) * s, yT = Y(rmax), yB = Y(rmin);
    let h = prof;
    // altura total 8 +0/−0,1 (em cima)
    const yA = yT - 50;
    h += ext(X(0), Y(RO - C) - 4, X(0), yA - 6) + ext(X(L), Y(RO - C) - 4, X(L), yA - 6) + arr(X(0), yA, X(L), yA) + tol(X(L / 2) + 4, yA - 5, f(8), "+0", "−0,1");
    // canal: 2,625 / 2,75 / 2,625 (cota corrida)
    const yd = yT - 22;
    h += ext(X(G1), yT - 4, X(G1), yd - 6) + ext(X(G2), yT - 4, X(G2), yd - 6);
    h += arr(X(0), yd, X(G1), yd) + `<text x="${X(G1 / 2)}" y="${yd - 5}" class="t" text-anchor="middle">${f(G1)}</text>`;
    h += arr(X(G1), yd, X(G2), yd) + tol(X(L / 2) + 6, yd - 5, f(2.75), "+0,1", "0");
    h += arr(X(G2), yd, X(L), yd) + `<text x="${X((G2 + L) / 2)}" y="${yd - 5}" class="t" text-anchor="middle">${f(G1)}</text>`;
    // direita: fundo do canal 2,321 0/−0,1 e secção 4,2 +0,1/−0,05
    const x1 = X(L) + 34, x2 = X(L) + 84;
    h += ext(X(G2) + 4, Y(RG), x1 + 6, Y(RG)) + ext(X(G2) + 4, yT, x2 + 6, yT) + ext(X(L) + 4, yB, x2 + 6, yB);
    h += arr(x1, yT, x1, Y(RG)) + tol(x1 - 6, (yT + Y(RG)) / 2 + 14, f(2.321), "0", "−0,1", true);
    h += arr(x2, yT, x2, yB) + tol(x2 - 6, (yT + yB) / 2 + 12, f(4.2), "+0,1", "−0,05", true);
    // interno (cota corrida embaixo): 0,5 / 3 / 1 / 3 / 0,5
    const zb = [0, 0.5, 3.5, 4.5, 7.5, L], yb = yB + 26;
    zb.forEach(z => h += ext(X(z), yB + 4, X(z), yb + 6));
    for (let i = 1; i < zb.length; i++) h += arr(X(zb[i - 1]), yb, X(zb[i]), yb) + `<text x="${X((zb[i - 1] + zb[i]) / 2)}" y="${yb + 14}" class="t" text-anchor="middle">${f(zb[i] - zb[i - 1])}</text>`;
    // 3,7 do externo até o topo do alojamento (esquerda)
    const xa = X(0) - 34;
    h += ext(X(C) - 4, yT, xa - 6, yT) + ext(X(2) - 4, Y(RT), xa - 6, Y(RT)) + arr(xa, yT, xa, Y(RT)) + `<text x="${xa - 6}" y="${(yT + Y(RT)) / 2}" class="t" text-anchor="middle" transform="rotate(-90 ${xa - 6} ${(yT + Y(RT)) / 2})">${f(3.7)}</text>`;
    h += `<text x="${X(L / 2)}" y="${yB + 58}" class="vt" text-anchor="middle">SECÇÃO (ampliada)</text>`;
    return h + tail; };
  return q;
};
// Programa 015154 101.6 (usuário 01/12/2026: "faz um programa pra o PQ também" / "salva com o número do programa mas coloca 101,6 na frente":
// o 015154.PIT já existia — outro anel — então variante com o mesmo número). PTFE+BR, bucha Ø91 x Ø103, S1500, raio 0,4 compensado.
// Face T7D7 → externo T7D7 (1 passe, chanfros 0,75, até Z −9) → interno T4D4 (1 passe, Ø93,2 com os dois alojamentos R2,5, até Z −9)
// → T8D8 (bedame 1 mm, referência = lado da frente da lâmina): canal 2,75 em 3 mergulhos até Ø96,958 e corte em Z −8 (F0,100).
window.prog15154 = function(){
  const f3 = v => fx(v, 3), now = new Date(), pad = n => String(n).padStart(2, "0");
  const date = `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()} @ ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  const sec = name => [";( *********************** )", ";( " + name.padEnd(24, " ").slice(0, 24) + ")", ";( *********************** )"];
  const H = 8, RO = 50.8, RI = 46.6, C = 0.75, DG = 96.958, G1 = 2.625, G2 = 5.375, tI = 91, tO = 103, r = 0.4, ZE = -(H + 1);
  const RT = RO - 3.7, RR = 2.5, arc = (a0, a1) => { const ac = (a0 + a1) / 2, cr = RT - RR, o = []; for (let k = 1; k < 16; k++){ const a = a0 + (a1 - a0) * k / 16; o.push([-a, cr + Math.sqrt(RR * RR - (a - ac) ** 2)]); } return o; };
  const S = rpmLookup(tO, RPM_TABLE), XF = tO + FACA_MIN, XA = RO * 2 + 2;
  const L = [`%PQ 101.600/93.200/8.000,MX,`, ";PQ 101.6 X 93.2 X 8 (PQ 88.6 X 101.6 X 8.3) 15154 - SO O ANEL (SEM O-RINGS) - SECCAO DO STL",
    `;MATERIAL: USER DEFINED PTFE+BR ${f3(tI)}/${f3(tO)} - TUBE ${f3(tI)}/${f3(tO)}`, `;DATE OF FILE: ${date}`, ";INTERVALO    MM", "G90 ", "G95 ", "G54", `G97S${gen15(S)}M3`, "N10", "", ""];
  L.push(...sec("FACING DOWNWARD"), "G0 Z100", "T7D7", `G0 X${f3(tO + 4)} Z0.690`, `G1 X${f3(tO + 4)} Z0.000`, ";( FINISH )", `G1 X${f3(tI - 4)} Z0.000 F0.150`, `G0 X${f3(tI - 4)} Z0.690`, "");
  const outer = [[0, RO - C], [-C, RO], [-(H - C), RO], [-H, RO - C], [ZE + 0.4, RO - C - 0.6]];
  const pout = tipPath(extendStart(outer, 1.0), r, "right", [-r, -r]), lo = pout[pout.length - 1].p;
  L.push(...sec("OUTSIDE"), "G0 Z70", "T7D7", ";", ";", ";( FINISH )", `G0 X${f3(2 * pout[0].p[1])} Z3.000`, `G1 X${f3(2 * pout[0].p[1])} Z${f3(pout[0].p[0])} F0.130`, ...tipLines(pout, r, ""),
         `G0 X${f3(tO + 2)} Z${f3(lo[0] + 0.2)}`, `G0 X${f3(tO + 2)} Z5.000`, "");
  const inner = [[0, RI], [-0.5, RI], ...arc(0.5, 3.5), [-3.5, RI], [-4.5, RI], ...arc(4.5, 7.5), [-7.5, RI], [ZE, RI]];
  const pin = tipPath(extendStart(inner, 1.0), r, "left", [-r, r]);
  L.push(...sec("INSIDE"), "G0 Z70", "T4D4", ";", ";", ";( FINISH )", `G0 X${f3(2 * pin[0].p[1])} Z3.000`, `G1 X${f3(2 * pin[0].p[1])} Z${f3(pin[0].p[0])} F0.120`, ...tipLines(pin, r, ""),
         `G1 X${f3(tI - 2)}`, `G0 X${f3(tI - 2)} Z5.000`, "");
  const pl = (z, t) => [`; (${t})`, `G0 X${f3(XA)} Z${f3(z)}`, `G1 X${f3(DG)} Z${f3(z)} F0.100`, `G0 X${f3(XA)} Z${f3(z)}`];
  L.push(...sec("GROOVING / CUTTING"), "G0 Z70", "T8D8", ";", ";", `G0 X${f3(XF)} Z3.000`, `G0 X${f3(XF)} Z${f3(-G1)}`,
    ...pl(-G1, "CANAL - PAREDE DA FRENTE"), ...pl(-(G2 - 1), "CANAL - PAREDE DE TRAS"), ...pl(-(G1 + G2 - 1) / 2, "CANAL - MEIO"),
    "; (CORTE)", `G0 X${f3(XA)} Z${f3(-H)}`, `G1 X${f3(2 * RI - 0.1)} Z${f3(-H)} F0.100`, `G0 X${f3(XF)} Z${f3(-H)}`, `G0 X${f3(XF)} Z15.000`, "", "");
  const g92 = 15 + Math.max(progMaxZ(L), H + 1 + 0.4) + 0.15;
  L.push(`G92 Z${f3(g92)}`, "N20 G00 Z100", "(RPT N10,N20)N0", "G54", "G00 X250 Z250", "M05", "M30");
  const dd = A => A.filter((l, i) => !(l.startsWith("G1 ") && i > 0 && A[i - 1].slice(3).startsWith(l.slice(3)))); L.splice(0, L.length, ...dd(L));
  return L.join("\n");
};
