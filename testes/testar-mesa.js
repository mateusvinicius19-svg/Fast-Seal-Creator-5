// Teste da Mesa de desenho (cotas que mandam, restrições, equações, canal, espelhar, cotar tudo, folha). Rodar: node testes/testar-mesa.js [pasta p/ fotos]
const path = require("path"); const { chromium } = require("playwright"); const fotos = process.argv[2];
(async () => {
  const b = await chromium.launch(), pg = await b.newPage({ viewport: { width: 1600, height: 950 } }), errs = []; let falhou = 0, resp = [];
  pg.on("pageerror", e => errs.push(e.message)); pg.on("dialog", d => { const r = resp.shift(); if (r === undefined || r === true) d.accept(d.defaultValue()); else if (r === false) d.dismiss(); else d.accept(r); });
  pg.setDefaultTimeout(5000); await pg.goto("file://" + path.resolve(__dirname, "..", "Simulador CNC.html"));
  await pg.addStyleTag({ content: "#semServidor{display:none!important}" });   // aviso de "aberto sem o servidor"
  const ok = (n, c, x) => { console.log((c ? "ok      " : "FALHOU  ") + n + (c ? "" : "  → " + JSON.stringify(x))); if (!c) falhou++; };
  const G = (f, a) => pg.evaluate(f, a), perto = (a, b, t = 2e-3) => Math.abs(a - b) < t, foto = async n => { if (fotos) await pg.screenshot({ path: path.join(fotos, n + ".png") }); };
  const novo = async (pts, ex) => { await G(([p, e]) => { mesaAbrir(); mesaGeo.carregar(p, "TESTE", true, e); mesaGeo.modo("sel"); }, [pts, ex || null]); await pg.waitForTimeout(80); };
  const P = () => G(() => mesaGeo.M.pts.map(v => ({ id: v.id, a: v.a, r: v.r, ar: v.ar, rd: v.rd })));
  const tela = (a, r) => G(([a, r]) => { const q = document.getElementById("mesa2D").getBoundingClientRect(); return [q.left + mesaGeo.X(a), q.top + mesaGeo.Y(r)]; }, [a, r]);
  const clica = async (a, r, o) => { const [x, y] = await tela(a, r); await pg.mouse.move(x, y); await pg.mouse.click(x, y, o); };
  const digita = async t => { await pg.fill("#mesaCedV", t); await pg.press("#mesaCedV", "Enter"); await pg.waitForTimeout(30); };
  const ret = [[-10, 20], [0, 20], [0, 30], [-10, 30]].map(([a, r]) => ({ a, r }));
  // 1. cota numa linha manda no comprimento; a face Z0 fica
  await novo(ret); await pg.click('[data-modo="cota"]'); await pg.waitForTimeout(60); await clica(-5, 30); await clica(-5, 32); await digita("12"); let p = await P();
  ok("comprimento 10 → 12 pela cota, face em Z0", perto(p[0].a, -12) && perto(p[3].a, -12) && perto(p[1].a, 0) && perto(p[3].r, 30), p);
  // 2. Ø
  await pg.click('[data-cd="1"]'); await clica(-3, 30); await clica(1.5, 28); await digita("64 "); p = await P(); ok("Ø externo 64", perto(p[2].r, 32) && perto(p[3].r, 32), p);
  await clica(-3, 20); await clica(1.5, 19); await digita("furo=41"); p = await P(); ok("Ø interno 41 com nome", perto(p[0].r, 20.5) && perto(p[1].r, 20.5), p);
  ok("totalmente cotado", await G(() => mesaGeo.livAtual().n) === 0, await G(() => mesaGeo.livAtual().n));
  // 3. cota a mais vira referência
  await pg.click('[data-cd="0"]'); await clica(0, 25); await clica(2, 25); await digita("11,5"); ok("cota a mais = referência", await G(() => mesaGeo.M.cts.filter(c => c.ref).length) === 1, await G(() => mesaGeo.M.cts));
  // 4. equação
  const nEx = await G(() => mesaGeo.M.cts.find(c => c.t === "dia" && c.id !== "furo").id);
  let e = await G(n => mesaGeo.mudarCota(mesaGeo.M.cts.find(c => c.id === n), { ex: "furo + 2*7,5" }, false), nEx); p = await P(); ok("equação Ø ext = furo + 2·7,5 = 56", !e && perto(p[2].r, 28), [e, p]);
  await G(() => mesaGeo.mudarCota(mesaGeo.M.cts.find(c => c.id === "furo"), { ex: "50" }, false)); p = await P(); ok("muda furo → Ø ext. acompanha (65)", perto(p[2].r, 32.5) && perto(p[0].r, 25), p);
  e = await G(() => mesaGeo.mudarCota(mesaGeo.M.cts.find(c => c.id === "furo"), { ex: "furo+1" }, false)); ok("equação que depende dela mesma é recusada", !!e && perto((await P())[0].r, 25), e);
  await pg.click("[data-ab=fx]"); await foto("1-cotas"); await pg.click("[data-ab=pts]"); const n0 = await G(() => mesaGeo.M.cts.length); await pg.keyboard.press("Escape"); await pg.keyboard.press("Control+z"); await pg.keyboard.press("Control+y"); p = await P(); ok("desfazer / refazer com as cotas", perto(p[2].r, 32.5) && await G(() => mesaGeo.M.cts.length) === n0, p);
  // 5. ângulo entre duas linhas e com o eixo
  await novo([[-10, 20], [0, 20], [0, 26], [-4, 30], [-10, 30]].map(([a, r]) => ({ a, r }))); await pg.click('[data-modo="cota"]'); await pg.waitForTimeout(60); await clica(-2, 28); await clica(-7, 30); await clica(-5, 27.5); await digita("150"); p = await P();
  const an = (u, v) => Math.atan2(Math.abs(v.r - u.r), Math.abs(v.a - u.a)) * 180 / Math.PI; ok("ângulo de 150° entre a rampa e a de cima = 30° com o eixo", perto(an(p[2], p[3]), 30, .01), an(p[2], p[3]));
  // 6. ângulo tira a parede do esquadro (85°)
  await novo(ret); await pg.click('[data-modo="cota"]'); await pg.waitForTimeout(60); await clica(-5, 30); await clica(-10, 25); await clica(-7, 27); await digita("85"); p = await P(); ok("parede a 85° (solta o esquadro só dela)", perto(an(p[3], p[0]), 85, .01) && perto(p[2].r, p[3].r), p);
  // 7. distância entre paralelas inclinadas, restrições
  await novo([[-10, 20], [0, 20], [0, 26], [-3, 29], [-8, 30], [-10, 27]].map(([a, r]) => ({ a, r }))); await pg.click('[data-modo="restr"]'); await pg.click('[data-tr="par"]'); await clica(-1.5, 27.5); await clica(-9, 28.5); p = await P(); const di = (u, v) => Math.atan2(v.r - u.r, v.a - u.a); let s = Math.sin(di(p[2], p[3]) - di(p[4], p[5])); ok("restrição paralela", Math.abs(s) < 1e-4, s);
  await pg.click('[data-tr="h"]'); await clica((p[3].a + p[4].a) / 2, (p[3].r + p[4].r) / 2); p = await P(); s = Math.sin(di(p[2], p[3]) - di(p[4], p[5])); ok("horizontal mantendo a paralela", perto(p[3].r, p[4].r, 1e-6) && Math.abs(s) < 1e-4, p); ok("os outros pontos não saem do lugar", [1, 2, 3].every(i => perto(p[i].a, [0, 0, 0, -3][i]) && perto(p[i].r, [0, 20, 26, 29][i])) && perto(p[0].r, 20), p); await foto("2-restricoes");
  // 8. arco: tangente e raio
  await novo([{ a: -10, r: 20 }, { a: 0, r: 20 }, { a: 0, r: 26 }, { a: -4, r: 30, ar: 0 }, { a: -10, r: 30 }]); await G(() => { mesaGeo.M.pts[2].ar = 5; mesaGeo.tudo(true); }); await pg.click('[data-modo="restr"]'); await pg.click('[data-tr="tan"]');
  { const q = await G(() => mesaGeo.expandir(mesaGeo.M.pts).segs[2].arc.mid); await clica(q[0], q[1]); await clica(-7, 30); const r = await G(() => { const a = mesaGeo.expandir(mesaGeo.M.pts).segs[2].arc, v = mesaGeo.M.pts[3]; return [a.c[0] - v.a, a.R, a.c[1] - v.r]; }); ok("tangente: centro do arco embaixo do ponto", Math.abs(r[0]) < 2e-3, r); }
  { await pg.click('[data-modo="cota"]'); await pg.waitForTimeout(60); const q = await G(() => mesaGeo.expandir(mesaGeo.M.pts).segs[2].arc.mid); await clica(q[0], q[1]); await clica(q[0] + 1, q[1] + 1.5); await digita("6"); const r = await G(() => { const a = mesaGeo.expandir(mesaGeo.M.pts).segs[2].arc, v = mesaGeo.M.pts[3]; return [a.R, a.c[0] - v.a]; }); ok("cota de raio R6 mantendo a tangente", perto(r[0], 6) && Math.abs(r[1]) < 3e-3, r); }
  // 9. canal
  for (const [t, n] of [["reto", 8], ["v", 7], ["redondo", 6]]){ await novo(ret); await pg.click('[data-modo="canal"]'); await pg.selectOption("#mesaKaT", t); await pg.fill("#mesaKaL", "3"); await pg.fill("#mesaKaP", "1,5"); await pg.fill("#mesaKaD", "2"); await clica(-2, 30); p = await P(); const v = await G(() => { const q = mesaGeo.validar(); return q.erro || [q.rmin, q.rmax, q.L]; });
    ok("canal " + t + " (da ponta certa, para dentro)", p.length === n && Array.isArray(v) && p.some(q => perto(q.a, -2) && perto(q.r, 30)) && p.some(q => perto(q.a, -5) && perto(q.r, 30)) && (t === "redondo" ? p.some(q => perto(q.ar, -1.5)) : p.some(q => perto(q.r, 28.5))), [p, v]);
    if (t === "reto"){ const i = await G(() => mesaGeo.M.cts.find(c => c.v === 3).id); await G(i => mesaGeo.mudarCota(mesaGeo.M.cts.find(c => c.id === i), { ex: "4" }, false), i); p = await P(); ok("largura do canal 3 → 4 pela cota", p.some(q => perto(q.a, -6) && perto(q.r, 30)) && p.some(q => perto(q.a, -2) && perto(q.r, 30)) && perto(Math.min(...p.map(q => q.a)), -10), p); await foto("3-canal"); } }
  await novo(ret); await G(() => document.getElementById("mesaKaD").value = ""); await pg.click('[data-modo="canal"]'); await pg.selectOption("#mesaKaT", "reto"); await clica(-5, 20); p = await P(); ok("canal por dentro, no meio", p.some(q => perto(q.a, -3.5) && perto(q.r, 21.5)), p);
  // 10. raio, espelhar
  await novo(ret); await pg.click('[data-modo="raio"]'); await pg.fill("#mesaRaR", "2"); await clica(0, 30); p = await P(); ok("raio no canto", perto(p[2].rd, 2), p); await pg.click("#mesaBEsp"); p = await P(); const vv = await G(() => mesaGeo.validar()); ok("espelhar: 20 de comprimento, 2 raios, 4 pontos", !vv.erro && perto(vv.L, 20) && p.length === 4 && p.filter(q => q.rd === 2).length === 2, [vv.erro, vv.L, p]);
  // 11. arrastar mantém o esquadro e as cotas
  await novo(ret); await pg.keyboard.press("Escape"); { const [x, y] = await tela(-10, 30), [x2, y2] = await tela(-12, 31); await pg.mouse.move(x, y); await pg.mouse.down(); await pg.mouse.move((x + x2) / 2, (y + y2) / 2); await pg.mouse.move(x2, y2); await pg.mouse.up(); p = await P(); ok("arrastar o canto leva as retas junto", perto(p[3].a, -12, .06) && perto(p[0].a, p[3].a) && perto(p[2].r, p[3].r) && perto(p[3].r, 31, .06), p); }
  // 12. cotar tudo em todos os perfis: nada se mexe e fica totalmente cotado
  const R = await G(() => { const o = []; for (const el of document.querySelectorAll("#genType option")){ const t = el.value; try { document.getElementById("genType").value = t; document.getElementById("genType").dispatchEvent(new Event("change")); state.src = ""; generate(true); document.getElementById("mesaBTela").click(); } catch(e){ o.push([t, "erro " + e.message]); continue; }
      const M = mesaGeo.M, a = JSON.stringify(M.pts), t0 = performance.now(); mesaGeo.cotarTudo(); const n = mesaGeo.livAtual().n, r = mesaGeo.resolver(M.pts, M.cts), d = r.ok ? Math.max(...r.P.map((v, i) => Math.hypot(v.a - M.pts[i].a, v.r - M.pts[i].r))) : 9; o.push([t, n, a === JSON.stringify(M.pts), d, Math.round(performance.now() - t0), M.pts.length]); } return o; });
  { const m = R.filter(r => r[1] !== 0 || !r[2] || r[3] > 1e-3); ok(`cotar tudo em ${R.length} perfis (mais lento ${Math.max(...R.map(r => r[4] || 0))} ms)`, !m.length, m); }
  // 13. perfil sem mexer continua "igual" (sai no desenho padrão)
  ok("peça do perfil sem mudança continua padrão", await G(() => { document.getElementById("mesaBTela").click(); return JSON.stringify(mesaGeo.M.pts) === mesaGeo.M.perfil.pts; }), 0);
  // 14. linha digitada fecha cotada; guardar / abrir com as cotas
  await novo(ret); await G(() => { const M = mesaGeo.M; M.pts = []; M.cts = []; }); await pg.click('[data-modo="linha"]'); await clica(-3, 24); await pg.mouse.move(...(await tela(-1, 24))); await pg.keyboard.type("8"); await pg.keyboard.press("Enter"); await pg.mouse.move(...(await tela(5, 26))); await pg.keyboard.type("4"); await pg.keyboard.press("Enter"); await clica(-3, 28); await clica(-3, 24);
  ok("medidas digitadas na Linha viram cotas de verdade", await G(() => mesaGeo.M.cts.filter(c => !c.ref).length) === 2 && !(await G(() => mesaGeo.M.aberto)), await G(() => [mesaGeo.M.aberto, mesaGeo.M.pts, mesaGeo.M.cts]));
  await G(() => localStorage.removeItem("fsc_mesa_projetos")); await pg.fill("#mesaNome", "PECA X"); await pg.click("#mesaBSalvar"); await pg.waitForTimeout(100); await novo(ret); await pg.selectOption("#mesaSalvos", "PECA X"); ok("abre a peça guardada com as cotas", await G(() => mesaGeo.M.cts.length) === 2, 0);
  // 15. folha: cotas do esboço, medida automática
  await novo([[-10, 20], [0, 20], [0, 26], [-4, 30], [-10, 30]].map(([a, r]) => ({ a, r, ch: a === -10 && r === 30 ? 0.5 : 0 }))); await pg.click("#mesaBAuto"); await G(() => { const c = mesaGeo.M.cts.find(c => c.t === "dia" && c.v === 60); c.tol = "±0,1"; mesaGeo.tudo(true); }); await foto("4-cotar-tudo"); await pg.click("#mesaBIr"); await pg.waitForTimeout(500);
  const nb = await pg.locator("[data-cmesa]").count(); ok("folha lista as cotas do esboço", nb >= 5, nb); ok("tolerância da Mesa vai na cota da folha", await G(() => (state.genParams.cotas3D["D:60.000"] || {}).ts) === "+0,1", await G(() => state.genParams.cotas3D));
  for (let i = 0; i < nb; i++) await pg.locator("[data-cmesa]").nth(i).check(); ok("cotas marcadas entram na folha", await pg.locator("#pvPage [data-cm]").count() === nb, await pg.locator("#pvPage [data-cm]").count()); await foto("5-folha"); await pg.locator('#pvPage').screenshot({ path: (fotos || require('os').tmpdir()) + '/5b.png' });
  const med = await G(() => { const p = state.genParams, v = p.cotasM.vist, s = v[0], c = v[1], q = (a, r) => ({ x: s.X(a), y: s.Y(r) }); return [cmMedir(p, q(0, 20), q(10, 20), "h"), cmMedir(p, q(6, 30), q(10, 26), "v"), cmMedir(p, q(6, 30), q(10, 26), "a"), c.n]; }); ok("cota à mão já medida (10 · 4 · 5,657)", med[0] === "10" && med[1] === "4" && med[2] === "5,657", med);
  { const g = pg.locator("#pvPage [data-cm] text").first(), q = await g.boundingBox(), a = await G(() => JSON.stringify(state.genParams.cotasMan)); await pg.mouse.move(q.x + q.width / 2, q.y + q.height / 2); await pg.mouse.down(); await pg.mouse.move(q.x + 30, q.y - 25, { steps: 4 }); await pg.mouse.up(); ok("arrastar a cota na folha", a !== await G(() => JSON.stringify(state.genParams.cotasMan)), 0); }
  // 16. STEP / DXF sem erro
  await G(() => mesaEditarTela()); ok("volta para a Mesa com as cotas", await G(() => mesaGeo.M.cts.length) >= 5, 0); { const [d] = await Promise.all([pg.waitForEvent("download"), pg.click("#mesaBStp")]); ok("STEP", /\.stp$/.test(d.suggestedFilename()), 0); }
  ok("sem erro de script", !errs.length, errs); await b.close(); console.log(falhou ? `\n${falhou} falha(s)` : "\nMesa: tudo certo."); process.exit(falhou ? 1 : 0);
})();
