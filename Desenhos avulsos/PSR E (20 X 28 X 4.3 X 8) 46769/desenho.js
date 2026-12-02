// PSR E (20 X 28 X 4.3 X 8) 46769 — desenho (sem programa) na folha Parts Seals do Simulador CNC.html (rev3DParams, tipoGen "custom").
// Base: desenho do Mastor (PSR118DR 20/28,8/8 — guardado como "... - MASTOR.pdf"): Ø20 x Ø28 x 8, colar 3,7 com chanfro 0,25 x 45° no externo,
//   raio R0,64 na raiz do lábio (Ø21,8), lábio em cone até Ø22,6 com 0,6 reto na ponta.
// Usuário 02/12/2026: interno RETO Ø20 em todo o comprimento, sem o rebaixo em cone (Ø20 → Ø21,8 embaixo do colar),
//   só chanfro 0,3 x 45° nos dois lados do interno.
// Uso no navegador (página do Simulador): des46769() devolve o p do desenho; drawingPdfBytes(des46769()) gera o PDF.
window.des46769 = function(){
  const L = 8, RI = 10, RE = 14, CI = 0.3, CE = 0.25, LC = 3.7, R = 0.64, RL = 10.9, RT = 11.3, PT = 0.6;
  const set = (k, v) => { const e = document.querySelector(`#dwgFields input[data-d="${k}"]`); if (e) e.value = v; }; set("prog", "46769");
  // contorno [a, r]: a = 0 face do colar (esquerda), a = L ponta do lábio (direita)
  const arc = []; for (let i = 0; i <= 8; i++){ const t = Math.PI + Math.PI / 2 * i / 8; arc.push([LC + R + R * Math.cos(t), RL + R + R * Math.sin(t)]); }
  const poly = [[0, RE - CE], [CE, RE], [LC, RE], ...arc, [L - PT, RT], [L, RT], [L, RI + CI], [L - CI, RI], [CI, RI], [0, RI + CI]]
    .map(([a, r]) => [Math.round(a * 1e4) / 1e4, Math.round(r * 1e4) / 1e4]);
  const p = rev3DParams("PSR E", poly, L, "do desenho do Mastor (PSR118DR), interno reto");
  p.desc = "PSR E"; p.mat = "";
  p.corteD = [RI, RL, RT, RE];   // todos os Ø só no corte A-A (Ø20, Ø21,8 raiz do lábio, Ø22,6 ponta, Ø28)
  // secção ampliada: espessuras radiais — lábio 0,9 na raiz e 1,3 na ponta, secção total 4 (escala tirada do contorno da secção)
  const orig = p.customViews, f = v => fv3(v);
  p.customViews = (pp, PTr) => { const g = orig(pp, PTr);
    const pts = g.match(/<path d="([^"]*)" class="p"\/>/)[1].match(/-?[\d.]+,-?[\d.]+/g).map(s => s.split(",").map(Number));
    const s = (pts[2][0] - pts[0][0]) / LC, ox = pts[0][0], yE = pts[2][1], X = a => ox + a * s, Y = r => yE + (RE - r) * s;
    const arr = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="d" marker-start="url(#a)" marker-end="url(#a)"/>`;
    const ext = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="e"/>`;
    const dimV = (x, y1, y2, txt, dx = 16) => { const tx = x + dx, ty = (y1 + y2) / 2; return arr(x, y1, x, y2) + `<text x="${tx}" y="${ty}" class="t" text-anchor="middle" transform="rotate(-90 ${tx} ${ty})">${txt}</text>`; };
    const x1 = X(L) + 70, x2 = X(L) + 105, xr = X(LC + R + 0.5);
    let h = ext(X(L) + 4, Y(RT), x1 + 6, Y(RT)) + ext(X(L) + 4, Y(RI), x2 + 6, Y(RI)) + ext(X(LC) + 4, Y(RE), x2 + 6, Y(RE));
    h += dimV(x1, Y(RT), Y(RI), f(RT - RI)) + dimV(x2, Y(RE), Y(RI), f(RE - RI));
    h += dimV(xr, Y(RL), Y(RI), f(RL - RI), -6);
    return g + h; };
  Object.defineProperty(p, "customNotes", { value: "PSR E Ø20 x Ø28 x 8 · lábio 4,3 · interno reto Ø20 (sem rebaixo) com chanfro 0,3 x 45° nos dois lados · chanfro 0,25 x 45° no externo · cotas em mm", writable: true });
  return p;
};
