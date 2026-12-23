// PSH 107 (165.1 X 184.15 X 12.7) com CALÇO na frente (VEDADOR 165.1 X 184.15 X 6.35) — PU, bucha 162 x 207 (usuário 23/12/2026).
// Gaxeta = cód. interno 47194; calço = cód. interno 47193. Montado: 18,25 (o calço tem 6,35 no TOTAL, já contando as pontas de 0,8).
// Gaxeta = PSH 107 do Simulador + chanfro 1 x 45° nos lábios do lado do O-ring (sem ele as pontas do calço não têm onde entrar).
// Calço, Z0 = topo das pontas (face que encosta na gaxeta): plano dos lábios em Z −0,8, pontas a 45°, rebaixo R2,815 (O-ring 5,33 + 0,15).
window.IT107C = { d: 165.1, D: 184.15, tI: 162, tO: 207, r: 0.4, c: 87.3125, hG: 12.7, hC: 6.35, ch: 1, can: 5.33 / 2, pt: 0.8, sBase: 3.565, sPt: 2.765, Rp: 2.815, fundo: 0.78 };
IT107C.zc = IT107C.Rp - IT107C.fundo; IT107C.sIn = Math.sqrt(IT107C.Rp ** 2 - IT107C.zc ** 2);   // centro do rebaixo e meia-boca em Z0
window.linhas107C = (path, fd, r) => path.slice(1).map((it, i) => { const x = fx(2 * it.p[1], 3), z = fx(it.p[0], 3);
  return it.t === "A" ? `G${it.ccw ? 3 : 2} X${x} Z${z} R${fx(it.R ?? r, 3)}` : `G1 X${x} Z${z}` + (i === 0 ? ` F${fd}` : ""); });
const fora107C = (path, fd, r) => [`G0 X${fx(2 * path[0].p[1], 3)} Z3.000`, `G1 X${fx(2 * path[0].p[1], 3)} Z${fx(path[0].p[0], 3)} F1.000`, ...linhas107C(path, fd, r), `G0 X${fx(2 * path[path.length - 1].p[1], 3)} Z3.000`];
window.gax107C = function(num){
  const I = IT107C, r = I.r, p = { tipoGen: "psh107", dint: I.d, dext: I.D, h: I.hG, mat: "PU", bi: I.tI, bo: I.tO, S: "" };
  const L0 = pseFscBuild(p), L = (Array.isArray(L0) ? L0 : String(L0.pit || L0).split("\n")).slice();
  const k = L.findIndex(l => /^G0 X\S+ Z0\.690$/.test(l) && L.indexOf(l) > L.indexOf(";( FINISH )")); if (k < 0) throw new Error("face não achada");
  const a = I.can + I.ch, pts = [[1, I.c + a + 1], [-I.ch, I.c + I.can], [-I.ch, I.c - I.can], [1, I.c - a - 1]], add = [];
  for (const [off, fd, t] of [[0.3, "0.120", ";( CHANFRO 1X45 DOS LABIOS, LADO DO ORING )"], [0, "0.100", ";( FINISH )"]])
    add.push(t, ...fora107C(tipPath(pts, r + off, "left", [-r, -r]).map(q => q.t === "A" ? { ...q, R: r + off } : q), fd, r));
  L.splice(k + 1, 0, ...add);
  L.splice(1, 0, `;PSH 107 (165.1 X 184.15 X 12.7)${num ? " " + num : ""} - CHANFRO 1X45 NOS LABIOS DO LADO DO ORING (CALCO NA FRENTE)`);
  const pit = puOutsideFirst(puRetracts(puOnePass(L))).join("\n"); return { pit, mcs: fagorToMcs(pit) };
};
// centro da ponta da T3D3 no contorno da frente do calço, do Ø de fora para o de dentro (off = sobremetal normal ao perfil)
window.frente107C = off => { const I = IT107C, r = I.r, rho = r + off, v = [-r, -r], c = I.c;
  const meio = s => { const n = [I.zc / I.Rp, -s * I.sIn / I.Rp], q = [n[0] * rho, c + s * I.sIn + n[1] * rho]; return [q[0] + v[0], q[1] + v[1]]; };
  const A = tipPath([[-I.pt, I.tO / 2 + 3], [-I.pt, c + I.sBase], [0, c + I.sPt], [0, c + I.sIn]], rho, "left", v), B = tipPath([[0, c - I.sIn], [0, c - I.sPt], [-I.pt, c - I.sBase], [-I.pt, I.tI / 2 - 2]], rho, "left", v);
  return [...A.map(q => q.t === "A" ? { ...q, R: rho } : q), { t: "A", p: meio(1), ccw: false, R: rho }, { t: "A", p: meio(-1), ccw: true, R: I.Rp - rho }, { t: "A", p: B[0].p, ccw: false, R: rho }, ...B.slice(1).map(q => q.t === "A" ? { ...q, R: rho } : q)]; };
// bucha = [interno, externo] (sem ela: 162 x 207); as outras que o usuário passou para o calço: 152x192, 157x198, 159x198
window.calco107C = function(num, bucha){
  if (bucha){ const a = [IT107C.tI, IT107C.tO]; [IT107C.tI, IT107C.tO] = bucha; try { return calco107C(num); } finally { [IT107C.tI, IT107C.tO] = a; } }
  const I = IT107C, f3 = v => fx(v, 3), r = I.r, H = I.hC, pad = n => String(n).padStart(2, "0"), n = new Date();
  const date = `${pad(n.getDate())}/${pad(n.getMonth() + 1)}/${n.getFullYear()} @ ${pad(n.getHours())}:${pad(n.getMinutes())}:${pad(n.getSeconds())}`;
  const sec = t => [";( *********************** )", ";( " + t.padEnd(24, " ").slice(0, 24) + ")", ";( *********************** )"];
  const p = { dext: I.D, mat: "PU" }, ab = deepAbove(p, I.tO), xf = I.D + FACA_MIN;
  const L = [`%VEDADOR ${f3(I.d)}/${f3(I.D)}/${f3(H)},MX,`, `;VEDADOR (165.1 X 184.15 X 6.35)${num ? " " + num : ""} - CALCO DA PSH 107 - Z0 = FACE DAS PONTAS (LADO DA GAXETA)`,
    `;MATERIAL: USER DEFINED PU ${f3(I.tI)}/${f3(I.tO)} - TUBE ${f3(I.tI)}/${f3(I.tO)}`, `;DATE OF FILE: ${date}`, ";INTERVALO    MM", "G90 ", "G95 ", "G54", `G97S${gen15(rpmLookup(I.tO, RPM_TABLE))}M3`, "N10", "", "",
    ...sec("FACING DOWNWARD"), "G0 Z100", "T3D3", `G0 X${f3(I.tO + 4)} Z0.690`, `G1 X${f3(I.tO + 4)} Z0.000`, ";( FINISH )", `G1 X${f3(I.tI - 4)} Z0.000 F0.150`, `G0 X${f3(I.tI - 4)} Z0.690`, "", ...sec("FRONT CONTOUR"),
    ...fora107C(frente107C(0.3), "0.120", r), ";( FINISH )", ...fora107C(frente107C(0), "0.100", r), ""];
  const ze = -H - 0.5, pin = tipPath([[1, I.d / 2], [ze, I.d / 2]], r, "left", [-r, r]), pout = tipPath([[1, I.D / 2], [ze, I.D / 2]], r, "right", [-r, -r]);
  L.push(...sec("INSIDE"), "G0 Z70", "T2D12", ";", ";", ...roughPasses(pin, I.tI, "id", "0.140", 3, 3, r), ";( FINISH )", `G0 X${f3(2 * pin[0].p[1])} Z3.000`, `G1 X${f3(2 * pin[0].p[1])} Z${f3(pin[0].p[0])}`, ...tipLines(pin, r, "0.120"),
    `G0 X${f3(I.d - 4)} Z${f3(pin[1].p[0] + 0.2)}`, `G0 X${f3(I.d - 4)} Z5.000`, "");
  L.push(...sec("OUTSIDE"), "G0 Z70", "T2D2", ";", ";"); const ro = roughPasses(pout, I.tO, "od", "0.160", 3, 3, r, ab); L.push(...ro, ";( FINISH )", `G0 X${f3(2 * pout[0].p[1])} Z3.000`, `G1 X${f3(2 * pout[0].p[1])} Z${f3(pout[0].p[0])}`, ...tipLines(pout, r, "0.130"),
    `G0 X${f3(xf)} Z${f3(pout[1].p[0] + 0.2)}`, `G0 X${f3(xf)} Z5.000`, "");
  L.push(...sec("CUTTING"), "G0 Z70", "T5D5", ";", ";", `G0 X${f3(xf)} Z3.000`, `G0 X${f3(xf)} Z${f3(-H)}`, `G1 X${f3(I.d - 1)} Z${f3(-H)} F0.220`, `G0 X${f3(xf)} Z${f3(-H)}`, `G0 X${f3(xf)} Z15.000`, "", "");
  const g92 = 15 + progMaxZ(L.filter(l => !ro.extraZ.some(z => l.includes(z)))) + 0.15;
  L.push(`G92 Z${f3(g92)}`, "N20 G00 Z100", "(RPT N10,N20)N0", "G54", "G00 X250 Z250", "M05", "M30");
  const pit = puOutsideFirst(puRetracts(puOnePass(L))).join("\n"); return { pit, mcs: fagorToMcs(pit) };
};
// ---- contornos [z, raio] fechados (Z0 = face da frente da usinagem) ----
const arco107C = (z0, r0, R, a, b, n) => Array.from({ length: n + 1 }, (_, i) => { const t = a + (b - a) * i / n; return [z0 + R * Math.cos(t), r0 + R * Math.sin(t)]; });
window.poly107C = function(){ const I = IT107C, c = I.c, a = I.can + I.ch;
  const gax = [[0, 92.045], [-1.03, 93.075], [-4.7625, 92.075], [-12.2, 92.075], [-I.hG, 91.575], [-I.hG, 83.55], [-11.834, 83.05], [-4.7625, 83.05], [-1.03, 81.55], [0, 82.58],
    [0, c - a], [-I.ch, c - I.can], ...arco107C(-(5.5 - I.can), c, I.can, Math.PI * 1.5, Math.PI / 2, 24), [-I.ch, c + I.can], [0, c + a]];
  const t = Math.asin(I.sIn / I.Rp), calco = [[-I.pt, I.D / 2], [-I.hC, I.D / 2], [-I.hC, I.d / 2], [-I.pt, I.d / 2], [-I.pt, c - I.sBase], [0, c - I.sPt], ...arco107C(I.zc, c, I.Rp, Math.PI + t, Math.PI - t, 24), [0, c + I.sPt], [-I.pt, c + I.sBase]];
  return { gax, calco }; };
const dentro107C = (q, P) => { let s = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > q[1]) !== (P[j][1] > q[1]) && q[0] < (P[j][0] - P[i][0]) * (q[1] - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) s = !s; return s; };
const dist107C = (q, P) => { let m = 1e9; for (let i = 0, j = P.length - 1; i < P.length; j = i++){ const [az, ar] = P[j], dz = P[i][0] - az, dr = P[i][1] - ar, L = dz * dz + dr * dr, t = L ? Math.max(0, Math.min(1, ((q[0] - az) * dz + (q[1] - ar) * dr) / L)) : 0; m = Math.min(m, Math.hypot(q[0] - az - t * dz, q[1] - ar - t * dr)); } return m; };
// conferência: centro da ponta (raio 0,4) em todo G1/G2/G3 e G0 ≥ 0,4 do contorno; e quanto falta em cada ponto do contorno usinado pela ponta
window.confere107C = function(pit, P){
  const V = { T3D3: [.4, .4], T2D2: [.4, .4], T2D12: [.4, -.4] }; let T = "", x = 0, z = 0; const out = { menorCorte: 9, menorG0: 9, onde: "", ondeG0: "" }, C = [];
  for (const l0 of pit.split("\n")){ const l = l0.replace(/;.*/, "").trim(); const mt = /^T\d+D\d+/.exec(l); if (mt){ T = mt[0]; continue; } const g = /^G0?([0-3])\b/.exec(l); if (!g || /G92/.test(l)) continue;
    const X = /X(-?[\d.]+)/.exec(l), Z = /Z(-?[\d.]+)/.exec(l), R = /R([\d.]+)/.exec(l), x1 = X ? +X[1] : x, z1 = Z ? +Z[1] : z, v = V[T];
    if (v){ const a = [z, x / 2], b = [z1, x1 / 2], d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.min(4000, Math.ceil(d / .01)); let ce = null, a0, da;
      if (R && d > 1e-9){ const r = +R[1], h = Math.sqrt(Math.max(0, r * r - d * d / 4)), u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d], s = g[1] === "3" ? 1 : -1; ce = [(a[0] + b[0]) / 2 - s * u[1] * h, (a[1] + b[1]) / 2 + s * u[0] * h]; a0 = Math.atan2(a[1] - ce[1], a[0] - ce[0]); da = Math.atan2(b[1] - ce[1], b[0] - ce[0]) - a0; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI; }
      for (let k = 1; k <= n; k++){ const q = ce ? [ce[0] + +R[1] * Math.cos(a0 + da * k / n), ce[1] + +R[1] * Math.sin(a0 + da * k / n)] : [a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n], c = [q[0] + v[0], q[1] + v[1]];
        if (c[0] > 6) continue; const e = dist107C(c, P) * (dentro107C(c, P) ? -1 : 1) - .4; if (g[1] === "0"){ if (e < out.menorG0){ out.menorG0 = e; out.ondeG0 = T + " " + l; } } else { C.push(c); if (e < out.menorCorte){ out.menorCorte = e; out.onde = T + " " + l; } } } }
    x = x1; z = z1; }
  out.sobra = P.map(q => [q[0].toFixed(3), (2 * q[1]).toFixed(3), (Math.min(...C.map(c => Math.hypot(c[0] - q[0], c[1] - q[1]))) - .4).toFixed(3)].join(" ")); return out; };
// ---- desenhos ----
const nota107C = (p, t) => Object.defineProperty(p, "customNotes", { value: t, writable: true, configurable: true, enumerable: true });
window.des107C = function(qual){ const I = IT107C, P = poly107C(), g = qual === "gax", H = g ? I.hG : I.hC;
  const p = rev3DParams(g ? "PSH 107 (165.1 X 184.15 X 12.7) COM CALCO" : "VEDADOR (165.1 X 184.15 X 6.35)", P[g ? "gax" : "calco"].map(([z, r]) => [+(H + z).toFixed(6), r]), H, "pelo Simulador");
  p.desc = g ? "PSH 107" : "VEDADOR"; p.mat = "PU"; p.buchaProg = [I.tI, I.tO]; p.customTools = g ? ["T3D3", "T4D72", "T2D2", "T2D12", "T5D5"] : ["T3D3", "T2D2", "T2D12", "T5D5"]; p.dint = I.d; p.dext = I.D;
  if (g) p.cotas3D = { L: { ts: "0", ti: "-0.4" }, S: { ts: "0.4", ti: "-0.4" }, "D:186.150": { ts: "0.53", ti: "-0.53" }, "D:163.100": { ts: "0.53", ti: "-0.53" }, "D:166.100": { ts: "0.47", ti: "-0.47" } };   // as do PSH 107 do Simulador
  nota107C(p, g ? "Igual à PSH 107, com chanfro 1 x 45° nos dois lábios do lado do O-ring (encaixe do calço) · O-ring 5,33 x Ø int. 169,3 · canal R2,665 · cotas em mm"
    : "Pontas: 0,8 de altura, chanfro 45°, face reta Ø169,095 a Ø170,735 e Ø178,515 a Ø180,155 · rebaixo R2,815 no Ø174,625 · altura 6,35 já com as pontas · cotas em mm"); return p; };
// conjunto montado: gaxeta (calcanhar à esquerda) + O-ring 5,33 + calço (pontas 0,8 dentro do canal); a = altura a partir do calcanhar
window.conj107C = function(){ const I = IT107C, P = poly107C(), p = des107C("calco"), T = I.hG + I.hC - I.pt, f = fv3;
  const G = P.gax.map(([z, r]) => [I.hG + z, r]), K = P.calco.map(([z, r]) => [I.hG - I.pt - z, r]), aO = I.hG - (5.5 - I.can);
  p.customViews = () => {
    const arr = (a, b, c, d) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" class="d" marker-start="url(#a)" marker-end="url(#a)"/>`, ext = (a, b, c, d) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" class="e"/>`;
    const dH = (a, b, y, t) => arr(a, y, b, y) + `<text x="${(a + b) / 2}" y="${y - 5}" class="t" text-anchor="middle">${t}</text>`, dV = (x, a, b, t) => arr(x, a, x, b) + `<text x="${x - 5}" y="${(a + b) / 2}" class="t" text-anchor="middle" transform="rotate(-90 ${x - 5} ${(a + b) / 2})">${t}</text>`;
    const path = (Q, X, Y, h) => `<path d="${Q.map(([a, r], i) => `${i ? "L" : "M"}${X(a).toFixed(2)},${Y(r).toFixed(2)}`).join("")}Z" class="p"${h ? ` style="fill:url(#${h})"` : ""}/>`;
    const bal = (x, y, u, v, n) => `<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" class="e"/><circle cx="${u}" cy="${v}" r="11" fill="#fff" stroke="#b2221f"/><text x="${u}" y="${v + 4.5}" class="t" text-anchor="middle">${n}</text>`;
    let g = `<defs><pattern id="hC" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#fff"/><path d="M0,0 L6,6" stroke="#1f5fb2" stroke-width=".7"/></pattern><pattern id="hO" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#fff"/><path d="M0,4 L4,0 M0,0 L4,4" stroke="#444" stroke-width=".5"/></pattern></defs>`;
    { const s = 1.45, ox = 560, cy = 235, X = a => ox + a * s;   // corte A-A do conjunto
      for (const sg of [1, -1]){ const Y = r => cy - sg * r * s; g += path(G, X, Y, "hatch") + path(K, X, Y, "hC") + `<circle cx="${X(aO)}" cy="${Y(I.c)}" r="${I.can * s}" class="p" style="fill:url(#hO)"/>`; }
      for (const r of [81.55, I.d / 2, 93.075, I.D / 2]) for (const [a, b] of [[r === I.d / 2 || r === I.D / 2 ? T : 11.67, 0]]) if (r === I.d / 2 || r === I.D / 2){ const x = X(T) + (r === I.D / 2 ? 50 : 26); g += ext(X(a) + 2, cy - r * s, x + 5, cy - r * s) + ext(X(a) + 2, cy + r * s, x + 5, cy + r * s) + dV(x, cy - r * s, cy + r * s, `Ø ${f(2 * r)}`); }
      g += ext(X(0), cy - 92 * s - 4, X(0), cy - 92 * s - 26) + ext(X(T), cy - 92 * s - 4, X(T), cy - 92 * s - 26) + dH(X(0), X(T), cy - 92 * s - 20, f(T));
      g += `<line x1="${X(0) - 15}" y1="${cy}" x2="${X(T) + 15}" y2="${cy}" class="ax"/><text x="${X(T / 2)}" y="${cy + 92 * s + 28}" class="vt" text-anchor="middle">CORTE DO CONJUNTO</text>`; }
    { const x = 50, y = 130; ["LISTA DE PEÇAS (1 CONJUNTO)", `1 · PSH 107 Ø165,1 x Ø184,15 x 12,7 · PU · cód. interno 47194`, `2 · CALÇO (VEDADOR) Ø165,1 x Ø184,15 x 6,35 · PU · cód. interno 47193`, `3 · O-RING 5,33 (o mesmo da PSH 107)`, "", `Calço: 6,35 no total, com as pontas de 0,8`, `Pontas do calço entram nos lábios (chanfro 1 x 45°)`, `Altura montada: 12,7 + 5,55 = ${f(T)}`].forEach((t, i) => g += `<text x="${x}" y="${y + 20 * i}" class="${i ? "t" : "vt"}">${t}</text>`); }
    { const s = 23, ox = 185, oy = 750, X = a => ox + a * s, Y = r => oy - (r - 81.55) * s, yt = Y(93.075);   // secção ampliada
      g += path(G, X, Y, "hatch") + path(K, X, Y, "hC") + `<circle cx="${X(aO)}" cy="${Y(I.c)}" r="${I.can * s}" class="p" style="fill:url(#hO)"/>`;
      for (const a of [0, I.hG, T]) g += ext(X(a), yt - 2, X(a), yt - (a === I.hG ? 24 : 48));
      g += dH(X(0), X(I.hG), yt - 18, "12,7") + dH(X(I.hG), X(T), yt - 18, "5,55") + dH(X(0), X(T), yt - 42, f(T));
      const yb = Y(I.d / 2) + 42; g += ext(X(I.hG - I.pt), Y(85.4), X(I.hG - I.pt), yb + 6) + ext(X(T), Y(I.d / 2) + 3, X(T), yb + 6) + dH(X(I.hG - I.pt), X(T), yb, "6,35");
      g += bal(X(4), Y(87.5), X(-1) - 50, Y(87.5), 1) + bal(X(T - 2), Y(87.5), X(T) + 50, Y(87.5), 2) + bal(X(aO), Y(I.c), X(-1) - 50, Y(90.5), 3);
      g += `<text x="${X(T / 2)}" y="${yb + 34}" class="vt" text-anchor="middle">SECÇÃO DO CONJUNTO MONTADO (ampliada)</text>`; }
    return g; };
  nota107C(p, "CONJUNTO: 1 PSH 107 + 2 calço (vedador) + 3 O-ring 5,33 · cotas em mm"); p.desc = "PSH 107 + CALÇO"; p.h = +T.toFixed(3); p.customTools = []; p.buchaProg = null; return p; };
// folhas na ordem do PDF junto: conjunto, gaxeta, calço (n = números dos programas; sem número = em branco)
window.pdfs107C = async function(n = {}){ const set = (k, v) => { const e = document.querySelector(`#dwgFields input[data-d=${k}]`); if (e) e.value = v; }, out = [];
  for (const [k, p, prog, cod] of [["conj", conj107C(), [n.gax, n.calco].filter(Boolean).join(" / "), "47194 / 47193"], ["gax", des107C("gax"), n.gax || "", "47194"], ["calco", des107C("calco"), n.calco || "", "47193"]]){
    set("prog", prog); set("cod", cod); set("folha", `${out.length + 1}/3`); out.push({ k, svg: drawingSVG(p), pdf: await drawingPdfBytes(p) }); }
  const J = await pdfJuntar(out.map(o => o.pdf)); return { folhas: out, junto: await J.save() }; };
