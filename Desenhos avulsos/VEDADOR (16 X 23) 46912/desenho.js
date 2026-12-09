// VEDADOR (16 X 23) 46912 — TEFLON PURO, cód. interno 46906 (usuário 09/12/2026: "faz para mim esse desenho, não consegui fazer
// no Simulador, ficou diferente"). Ferramentas: T7D17 externo afiado, T2D31 broca; rosca M6.
// A peça é MACIÇA (furo cego) e o rev3DSection lê anel: saía "Ø0,01 x Ø15,914 x 23" sem a ponta da broca. Aqui a secção vem do
// STL do Inventor (W:\...\DESENHOS\VEDADOR\VEDADOR (16 X 23)\), a = 0 na face do furo (frente, Z0, à DIREITA no desenho):
//   furo Ø5 (rosca M6) até 19,3, ponta de broca 118° até 20,743; face com chanfro 0,4 x 45° (Ø11,1 → Ø11,9);
//   cone 6,32° até Ø16 em 18,91 (canto teórico com a esfera), R1 no encontro (Ø máx. real 15,91);
//   ponta esférica SR 9,87 (centro no eixo em a = 13,13) até a = 23.
// Roda dentro do Simulador CNC.html (rev3DParams, fv3, tolMk): des46912().
window.des46912 = function(){
  const L = 23, RH = 2.5, DF = 19.3, DT = 20.743, CH = 0.4, R0 = 5.55, R1c = 5.95, SR = 9.87, SC = L - SR;
  const sl = Math.tan(6.322 * Math.PI / 180), cone = a => R1c + (a - CH) * sl, sph = a => Math.sqrt(Math.max(0, SR * SR - (a - SC) ** 2));
  let aX = 18.91; for (let i = 0; i < 40; i++){ const m = cone(aX) - sph(aX); aX -= m / (sl + (aX - SC) / sph(aX)); }   // canto teórico (Ø16)
  // R1 tangente ao cone e à esfera (por fora dos dois): centro a 1 do cone e a SR − 1 do centro da esfera
  const rf = 1, n = [-sl / Math.hypot(1, sl), 1 / Math.hypot(1, sl)];   // normal do cone (para fora)
  let fc = null;
  { // resolve: centro C = P(t) − rf·n com P(t) no cone; |C − (SC,0)| = SR − rf
    let t = 18.6; for (let i = 0; i < 60; i++){ const C = [t - rf * n[0], cone(t) - rf * n[1]], g = Math.hypot(C[0] - SC, C[1]) - (SR - rf);
      const t2 = t + 1e-6, C2 = [t2 - rf * n[0], cone(t2) - rf * n[1]], g2 = Math.hypot(C2[0] - SC, C2[1]) - (SR - rf); t -= g / ((g2 - g) / 1e-6); }
    fc = { t, C: [t - rf * n[0], cone(t) - rf * n[1]] }; }
  const C = fc.C, P1 = [fc.t, cone(fc.t)], u = [(C[0] - SC), C[1]], ul = Math.hypot(u[0], u[1]), P2 = [SC + u[0] / ul * SR, u[1] / ul * SR];
  const arcPts = (cx, cy, r, a0, a1, k) => { const P = []; for (let i = 0; i <= k; i++){ const t = a0 + (a1 - a0) * i / k; P.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]); } return P; };
  const f1 = arcPts(C[0], C[1], rf, Math.atan2(P1[1] - C[1], P1[0] - C[0]), Math.atan2(P2[1] - C[1], P2[0] - C[0]), 8);
  const dome = arcPts(SC, 0, SR, Math.atan2(P2[1], P2[0] - SC), 0, 24);
  // contorno de meia secção (a, r), r ≥ 0
  // rosca M6 (passo 1, filete 60°) desenhada no furo — usuário 09/12: "faltou colocar a rosca". Profundidade da rosca não está no
  // 3D: vai em todo o furo reto (até 19,3). Dente: Ø5 (menor) → Ø6 (maior), 0,29 de cada lado do pico.
  const TL = DF, PAS = 1, tw = 0.5 * Math.tan(Math.PI / 6), teeth = [];
  for (let a = TL - PAS / 2; a > PAS / 2 - 1e-9; a -= PAS) teeth.push([a + tw, RH], [a, 3], [a - tw, RH]);
  const half = [[0, RH], [0, R0], [CH, R1c], ...f1, ...dome.slice(1), [DT, 0], [DF, RH], ...teeth];
  const rmax = Math.max(...half.map(q => q[1]));
  window.ITEM46912 = { half, aX, rX: cone(aX), rmax, fc: P1, P2, C };

  const MAT = "TEFLON PURO";
  const set = (k, v) => { const e = document.querySelector(`#dwgFields input[data-d="${k}"]`); if (e) e.value = v; const pv = document.querySelector(`#pvSide [data-dd="${k}"]`); if (pv) pv.value = v; };
  set("prog", "046912"); set("mat", MAT); set("cod", "46906");
  const q = rev3DParams("VEDADOR (16 X 23) 46912.stl", half, L);
  q.desc = "VEDADOR"; q.mat = MAT; q.dint = 5; q.dext = 16; q.customTools = ["T7D17", "T2D31"];
  Object.defineProperty(q, "customNotes", { value: "VEDADOR Ø16 x 23 maciço · furo Ø5 com rosca M6 · desenho gerado do 3D (VEDADOR (16 X 23).stl) · cotas em mm", writable: true });

  q.customViews = (pp, PT) => {
    const f = v => fv3(v), s = 17, ox = 612, cy = 520;   // corte A-A: face do furo (a = 0) à direita
    const X = a => ox - a * s, Y = r => cy - r * s;
    const arr = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="d" marker-start="url(#a)" marker-end="url(#a)"/>`;
    const ext = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="e"/>`;
    const thin = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="o" style="stroke-width:.6"/>`;
    const dimH = (a1, a2, y, txt, below) => arr(X(a1), y, X(a2), y) + `<text x="${(X(a1) + X(a2)) / 2}" y="${below ? y + 14 : y - 5}" class="t" text-anchor="middle">${txt}</text>`;
    const dimV = (x, r1, r2, txt) => { const tx = x + 14, ty = (Y(r1) + Y(r2)) / 2; return arr(x, Y(r1), x, Y(r2)) + `<text x="${tx}" y="${ty}" class="t" text-anchor="middle" transform="rotate(-90 ${tx} ${ty})">${txt}</text>`; };
    const call = (x0, y0, x1, y1, txt, right = true) => `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" class="e" marker-start="url(#a)"/><line x1="${x1}" y1="${y1}" x2="${x1 + (right ? 1 : -1) * (8 + 7.2 * txt.length)}" y2="${y1}" class="e"/>` +
      `<text x="${x1 + (right ? 3 : -3)}" y="${y1 - 4}" class="t" text-anchor="${right ? "start" : "end"}">${txt}</text>`;
    const path = sg => "M" + half.map(([a, r]) => `${X(a).toFixed(2)},${Y(sg * r).toFixed(2)}`).join("L") + "Z";
    let g = `<path d="${path(1)}" class="p"/><path d="${path(-1)}" class="p"/>`;
    // fundo do furo e da broca (linhas de contorno que o corte vê) + rosca M6 (Ø maior em traço fino)
    // rosca M6 (usuário 09/12: "faltou colocar a rosca"): Ø maior 6 em traço fino escuro até o fim da rosca + linha de fim de rosca
    // M6 cotado na boca do furo (dentro do furo, à direita), pelos picos dos filetes
    { const xm = X(1.5); g += arr(xm, Y(3), xm, Y(-3)) + `<text x="${xm - 6}" y="${cy}" class="t" text-anchor="middle" transform="rotate(-90 ${xm - 6} ${cy})">M6</text>`; }
    g += `<line x1="${X(-0.8)}" y1="${cy}" x2="${X(L + 0.8)}" y2="${cy}" class="ax"/>`;
    // ---- cotas ----
    const yT = Y(rmax) - 18;
    g += ext(X(0), Y(R0) - 4, X(0), yT - 34) + ext(X(L), cy - 4, X(L), yT - 34) + dimH(0, L, yT - 28, tolMk(f(L), "+0.1", "-0.1"));
    g += ext(X(aX), Y(rX()) - 4, X(aX), yT - 6) + dimH(0, aX, yT, f(+aX.toFixed(1)));
    // canto teórico do Ø16 (cone x esfera) em traço fino
    g += thin(X(P1[0]), Y(P1[1]), X(aX), Y(rX())) + thin(X(P2[0]), Y(P2[1]), X(aX), Y(rX())) + thin(X(P1[0]), Y(-P1[1]), X(aX), Y(-rX())) + thin(X(P2[0]), Y(-P2[1]), X(aX), Y(-rX()));
    const xv1 = X(0) + 30, xv2 = X(0) + 62, xv3 = X(L) - 34;
    g += ext(X(CH) + 3, Y(R1c), xv1 + 6, Y(R1c)) + ext(X(CH) + 3, Y(-R1c), xv1 + 6, Y(-R1c)) + dimV(xv1, R1c, -R1c, "Ø " + f(2 * R1c));
    g += ext(X(aX) + 3, Y(rX()), xv2 + 6, Y(rX())) + ext(X(aX) + 3, Y(-rX()), xv2 + 6, Y(-rX())) + dimV(xv2, rX(), -rX(), tolMk("Ø 16", "+0.1", "-0.1"));
    // furo: profundidade e ponta da broca embaixo
    const yB = Y(-rmax) + 22;
    g += ext(X(0), Y(-R0) + 4, X(0), yB + 26) + ext(X(DF), Y(-RH) + 4, X(DF), yB + 6) + ext(X(DT), cy + 4, X(DT), yB + 26);
    g += dimH(0, DF, yB, f(DF), true) + dimH(0, DT, yB + 22, f(+DT.toFixed(2)), true);
    // chamadas
    g += call(X(4), Y(-RH), X(4) + 46, yB + 60, "ROSCA M6 · FURO Ø5 · BROCA 118°", false);
    g += call(X(CH / 2), Y(R0 + 0.2), X(CH / 2) + 34, Y(rmax) - 58, "0,4 x 45°");
    const am = Math.atan2(P1[1] - C[1], P1[0] - C[0]) / 2 + Math.atan2(P2[1] - C[1], P2[0] - C[0]) / 2, pr = [C[0] + rf * Math.cos(am), C[1] + rf * Math.sin(am)];
    g += call(X(pr[0]), Y(pr[1]), X(pr[0]) + 40, Y(rmax) - 62, "R1");
    const ad = 0.55, pd = [SC + SR * Math.cos(-ad), SR * Math.sin(-ad)];
    g += call(X(pd[0]), Y(pd[1]), X(pd[0]) - 36, Y(-rmax) + 6, "SR " + f(SR), false);
    g += `<text x="${X(L / 2)}" y="${yB + 84}" class="vt" text-anchor="middle">CORTE A-A</text>`;
    // ---- VISTA FRONTAL (lado do furo) ----
    const s2 = 11, fx = 205, fy = 205, Rr = r => r * s2;
    g += `<circle cx="${fx}" cy="${fy}" r="${Rr(rX())}" class="pl" style="fill:none"/><circle cx="${fx}" cy="${fy}" r="${Rr(P1[1])}" class="o" style="fill:none;stroke-width:.6"/>`;
    g += `<circle cx="${fx}" cy="${fy}" r="${Rr(R1c)}" class="pl" style="fill:none"/><circle cx="${fx}" cy="${fy}" r="${Rr(R0)}" class="pl" style="fill:none"/>`;
    g += `<circle cx="${fx}" cy="${fy}" r="${Rr(RH)}" class="pl" style="fill:none"/><path d="M${fx + Rr(3)},${fy}A${Rr(3)},${Rr(3)} 0 1 1 ${fx},${fy + Rr(3)}" style="fill:none;stroke:#111;stroke-width:1"/>`;
    g += `<line x1="${fx - Rr(9.2)}" y1="${fy}" x2="${fx + Rr(9.2)}" y2="${fy}" class="ax"/><line x1="${fx}" y1="${fy - Rr(9.2)}" x2="${fx}" y2="${fy + Rr(9.2)}" class="ax"/>`;
    const yA1 = fy - Rr(9.2) - 8, yA2 = fy + Rr(9.2) + 8;
    g += `<line x1="${fx}" y1="${yA1 - 10}" x2="${fx}" y2="${yA1}" class="pl"/><line x1="${fx}" y1="${yA2}" x2="${fx}" y2="${yA2 + 10}" class="pl"/>`;
    g += `<line x1="${fx}" y1="${yA1 - 10}" x2="${fx + 16}" y2="${yA1 - 10}" class="pl" marker-end="url(#a)"/><line x1="${fx}" y1="${yA2 + 10}" x2="${fx + 16}" y2="${yA2 + 10}" class="pl" marker-end="url(#a)"/>`;
    g += `<text x="${fx + 22}" y="${yA1 - 6}" class="t">A</text><text x="${fx + 22}" y="${yA2 + 14}" class="t">A</text>`;
    g += `<text x="${fx}" y="${yA2 + 40}" class="vt" text-anchor="middle">VISTA FRONTAL</text>`;
    return g;
    function rX(){ return cone(aX); }
  };
  q.solido46912 = true;
  // peça maciça: o carimbo não tem Ø interno nem secção — troca só neste desenho ("Ø5 x Ø16 x 23 · secção 5,5" → "Ø16 x 23")
  if (!window.__core46912){ window.__core46912 = drawingSVGCore;
    drawingSVGCore = pp => { const s = window.__core46912(pp); if (!pp || !pp.solido46912) return s;
      return s.split("Ø5 x Ø16 x 23  ·  secção 5,5").join("Ø16 x 23 (maciço · furo Ø5 rosca M6)")
        .split("Ø5 x Ø16 x 23").join("Ø16 x 23")
        .replace(/Ø interno 5\s*·\s*/g, "").replace(/\s*·\s*secção 5,5/g, " · furo Ø5 rosca M6"); }; }
  return q;
};
