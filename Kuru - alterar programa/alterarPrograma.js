/*
 * Kuru - "Alterar programa" (tela das maquinas / operadores do CNC)
 * Fast Seal Creator 5 - Parts Seals - 16/12/2026
 *
 * Popup com as duas opcoes do Simulador CNC:
 *   - Alterar bucha  : troca a bucha (O interno x O externo) de um programa que ja existe. Salva NNNNNN BIxBO.
 *   - Alterar bedame : troca a espessura do bedame e/ou as pecas por ciclo. Refaz pelo perfil com o mesmo numero.
 *
 * O Kuru so coleta o pedido; quem refaz e salva o programa e o Simulador (no PC da maquina, http://localhost:8765).
 * O popup abre o Simulador ja no "Alterar programa", com o numero buscado e os valores novos preenchidos;
 * o operador confere e clica em "Refazer e salvar" la.
 *
 * Uso (sem dependencias, JS puro):
 *   <script src="alterarPrograma.js"></script>
 *   KuruAlterar.botao(document.getElementById("barraMaquina"));      // poe o botao "ALTERAR PROGRAMA" (estilo do PAINEL PROJETO)
 *   KuruAlterar.abrir({ programa: "046048" });                        // ou abre o popup direto (programa da OP e opcional)
 *   KuruAlterar.config.simulador = "http://localhost:8765/";          // endereco do Simulador (padrao)
 *
 * Endereco que o popup abre (se preferir montar no proprio Kuru):
 *   http://localhost:8765/#alterar=046048&o=bucha&bi=20&bo=40     (bi 0 = tarugo)
 *   http://localhost:8765/#alterar=046048&o=bedame&bed=3&n=4      (campo vazio = nao muda)
 */
(function (global) {
  "use strict";
  var config = { simulador: "http://localhost:8765/", janela: "FastSealSimulador" };
  var CSS_ID = "kuruAltCss";
  var CSS = [
    ".kalt-btn{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;min-width:170px;padding:16px 18px 14px;",
    "background:#fff;border:1.5px solid #2e9a64;border-radius:16px;cursor:pointer;font:700 13px 'Segoe UI',Arial,sans-serif;letter-spacing:2px;color:#222;text-transform:uppercase}",
    ".kalt-btn:hover{background:#f3faf6}.kalt-btn .ic{width:44px;height:44px;border-radius:10px;background:#dceee4;display:flex;align-items:center;justify-content:center;color:#2e7d55}",
    ".kalt-ov{position:fixed;inset:0;z-index:99990;background:rgba(40,40,40,.55);display:flex;align-items:center;justify-content:center;padding:16px;font:14px 'Segoe UI',Arial,sans-serif;color:#222}",
    ".kalt-box{background:#fff;border-radius:14px;width:min(680px,100%);box-shadow:0 14px 48px rgba(0,0,0,.35);overflow:hidden}",
    ".kalt-head{display:flex;align-items:center;justify-content:space-between;padding:16px 22px;border-bottom:1px solid #eceef1}",
    ".kalt-head b{font-size:17px}.kalt-x{border:0;background:none;font-size:22px;line-height:1;cursor:pointer;color:#777;padding:4px 8px;border-radius:6px}.kalt-x:hover{background:#f0f0f0}",
    ".kalt-body{padding:18px 22px 22px}",
    ".kalt-cards{display:grid;grid-template-columns:1fr 1fr;gap:16px}@media(max-width:560px){.kalt-cards{grid-template-columns:1fr}}",
    ".kalt-card{display:flex;gap:16px;align-items:flex-start;text-align:left;padding:18px;border:1px solid #e1e3e6;border-radius:12px;background:#f5f5f5;cursor:pointer;font:inherit;color:inherit}",
    ".kalt-card:hover,.kalt-card:focus-visible{outline:none}.kalt-card.bucha:hover,.kalt-card.bucha:focus-visible{border-color:#c2570c;background:#fff}",
    ".kalt-card.bedame:hover,.kalt-card.bedame:focus-visible{border-color:#7c3aed;background:#fff}",
    ".kalt-card .ic{flex:none;width:44px;height:44px;border-radius:9px;display:flex;align-items:center;justify-content:center;color:#fff}",
    ".kalt-card.bucha .ic{background:#c2570c}.kalt-card.bedame .ic{background:#7c3aed}",
    ".kalt-card b{display:block;font-size:15px;margin-bottom:6px}.kalt-card small{font-size:13px;line-height:1.55;color:#555}",
    ".kalt-form{display:grid;gap:14px}.kalt-tag{display:inline-flex;align-items:center;gap:8px;font-weight:700;font-size:15px}",
    ".kalt-tag .ic{width:30px;height:30px;border-radius:7px;display:flex;align-items:center;justify-content:center;color:#fff}",
    ".kalt-row{display:grid;grid-template-columns:1fr 1fr;gap:12px}",
    ".kalt-form label{display:grid;gap:5px;font-size:13px;color:#444}",
    ".kalt-form input{padding:10px 12px;border:1px solid #c9ced4;border-radius:8px;font:16px 'Segoe UI',Arial,sans-serif;width:100%;box-sizing:border-box}",
    ".kalt-form input:focus{outline:2px solid #2e9a64;border-color:#2e9a64}",
    ".kalt-help{font-size:12.5px;color:#666;line-height:1.5}.kalt-err{color:#b2221f;font-weight:600;min-height:18px}",
    ".kalt-acts{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap}",
    ".kalt-b{padding:10px 18px;border-radius:8px;border:1px solid #c9ced4;background:#fff;font:600 14px 'Segoe UI',Arial,sans-serif;cursor:pointer}",
    ".kalt-b.ok{background:#2e9a64;border-color:#2e9a64;color:#fff}.kalt-b.ok:hover{background:#26845a}"
  ].join("\n");

  var SVG = {
    tela: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
    gear: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    lapis: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>'
  };

  function css() {
    if (document.getElementById(CSS_ID)) return;
    var s = document.createElement("style"); s.id = CSS_ID; s.textContent = CSS; document.head.appendChild(s);
  }
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  // numero do programa: 46048 -> 046048; peca A/B fica (46595A -> 046595A)
  function normNum(v) {
    var m = String(v || "").trim().replace(/\.pit$/i, "").match(/^(\d{1,6})\s*([A-Za-z])?$/);
    return m ? ("000000" + m[1]).slice(-6) + (m[2] || "").toUpperCase() : "";
  }
  function num(v) { var t = String(v || "").trim().replace(",", "."); return t === "" ? "" : (/^\d+(\.\d+)?$/.test(t) ? t : null); }

  function montarUrl(p) {
    var q = "alterar=" + encodeURIComponent(p.programa) + "&o=" + p.opcao;
    ["bi", "bo", "bed", "n"].forEach(function (k) { if (p[k] !== undefined && p[k] !== "") q += "&" + k + "=" + encodeURIComponent(p[k]); });
    return config.simulador.replace(/#.*$/, "") + "#" + q;
  }

  function abrir(opts) {
    opts = opts || {}; css(); fechar();
    var ov = document.createElement("div"); ov.className = "kalt-ov"; ov.id = "kuruAltOv";
    ov.innerHTML = '<div class="kalt-box" role="dialog" aria-modal="true" aria-labelledby="kaltTit">' +
      '<div class="kalt-head"><b id="kaltTit">Alterar programa</b><button type="button" class="kalt-x" aria-label="Fechar">&times;</button></div>' +
      '<div class="kalt-body"></div></div>';
    document.body.appendChild(ov);
    ov.addEventListener("click", function (e) { if (e.target === ov) fechar(); });
    ov.querySelector(".kalt-x").onclick = fechar;
    document.addEventListener("keydown", escFecha);
    if (opts.opcao === "bucha" || opts.opcao === "bedame") formulario(opts.opcao, opts); else escolher(opts);
    return ov;
  }
  function escFecha(e) { if (e.key === "Escape") fechar(); }
  function fechar() {
    var ov = document.getElementById("kuruAltOv"); if (ov) ov.remove();
    document.removeEventListener("keydown", escFecha);
  }

  function escolher(opts) {
    var body = document.querySelector("#kuruAltOv .kalt-body");
    body.innerHTML = '<div class="kalt-cards">' +
      '<button type="button" class="kalt-card bucha" data-o="bucha"><span class="ic">' + SVG.gear + '</span><span><b>Alterar bucha</b>' +
      '<small>Troca a bucha (&Oslash; interno &times; &Oslash; externo) de um programa que j&aacute; existe. Salva NNNNNN BIxBO, sem mexer no programa padr&atilde;o.</small></span></button>' +
      '<button type="button" class="kalt-card bedame" data-o="bedame"><span class="ic">' + SVG.lapis + '</span><span><b>Alterar bedame</b>' +
      '<small>Troca a espessura do bedame e as pe&ccedil;as por ciclo de um programa salvo pelo Simulador. Refaz pelo perfil com o mesmo n&uacute;mero.</small></span></button>' +
      '</div>';
    body.querySelectorAll(".kalt-card").forEach(function (b) { b.onclick = function () { formulario(b.getAttribute("data-o"), opts); }; });
    body.querySelector(".kalt-card").focus();
  }

  function formulario(o, opts) {
    var body = document.querySelector("#kuruAltOv .kalt-body"), bucha = o === "bucha";
    var campos = bucha
      ? '<div class="kalt-row"><label>Bucha &Oslash; interno (0 = tarugo)<input data-k="bi" inputmode="decimal" autocomplete="off" placeholder="ex.: 20" value="' + esc(opts.bi) + '"></label>' +
        '<label>Bucha &Oslash; externo<input data-k="bo" inputmode="decimal" autocomplete="off" placeholder="ex.: 40" value="' + esc(opts.bo) + '"></label></div>'
      : '<div class="kalt-row"><label>Espessura do bedame (mm)<input data-k="bed" inputmode="decimal" autocomplete="off" placeholder="vazio = n&atilde;o muda" value="' + esc(opts.bed) + '"></label>' +
        '<label>Pe&ccedil;as por ciclo<input data-k="n" inputmode="numeric" autocomplete="off" placeholder="vazio = n&atilde;o muda" value="' + esc(opts.n) + '"></label></div>';
    body.innerHTML = '<form class="kalt-form" novalidate>' +
      '<span class="kalt-tag"><span class="ic" style="background:' + (bucha ? "#c2570c" : "#7c3aed") + '">' + (bucha ? SVG.gear : SVG.lapis) + '</span>' + (bucha ? "Alterar bucha" : "Alterar bedame") + '</span>' +
      '<label>N&uacute;mero do programa<input data-k="programa" autocomplete="off" placeholder="ex.: 046048 (pe&ccedil;a A / B: 046595A)" value="' + esc(opts.programa) + '"></label>' +
      campos +
      '<div class="kalt-help">Abre o Simulador CNC neste computador j&aacute; no <b>Alterar programa</b>, com o programa buscado e os valores novos em amarelo. ' +
      'Confira l&aacute; e clique em <b>Refazer e salvar</b>.' + (bucha ? "" : " Se o programa n&atilde;o foi salvo pelo Simulador, d&aacute; para trocar s&oacute; a bucha.") + '</div>' +
      '<div class="kalt-err" aria-live="polite"></div>' +
      '<div class="kalt-acts"><button type="button" class="kalt-b" data-a="voltar">&larr; Voltar</button><button type="submit" class="kalt-b ok">Abrir no Simulador</button></div>' +
      '</form>';
    var f = body.querySelector("form"), err = body.querySelector(".kalt-err"), g = function (k) { return f.querySelector('[data-k="' + k + '"]').value; };
    f.querySelector('[data-a="voltar"]').onclick = function () { escolher(opts); };
    (opts.programa ? f.querySelector('[data-k="' + (bucha ? "bi" : "bed") + '"]') : f.querySelector('[data-k="programa"]')).focus();
    f.onsubmit = function (e) {
      e.preventDefault();
      var p = { opcao: o, programa: normNum(g("programa")) };
      if (!p.programa) { err.textContent = "Digite o n\u00famero do programa (ex.: 046048)."; return; }
      if (bucha) {
        p.bi = num(g("bi")); p.bo = num(g("bo"));
        if (!p.bi || !p.bo || p.bi === null || p.bo === null || !(+p.bo > +p.bi)) { err.textContent = "Preencha a bucha: \u00d8 interno e \u00d8 externo (externo maior que o interno; 0 = tarugo)."; return; }
      } else {
        p.bed = num(g("bed")); p.n = num(g("n"));
        if (p.bed === null || p.n === null) { err.textContent = "Use s\u00f3 n\u00fameros (ex.: 3 ou 2,5)."; return; }
        if (p.n !== "" && !(+p.n >= 1 && /^\d+$/.test(p.n))) { err.textContent = "Pe\u00e7as por ciclo: n\u00famero inteiro (1, 2, 3...)."; return; }
        if (p.bed === "" && p.n === "") { err.textContent = "Preencha o bedame ou as pe\u00e7as por ciclo."; return; }
      }
      var url = montarUrl(p), w = global.open(url, config.janela);
      if (!w) { err.innerHTML = 'O navegador bloqueou a janela. Abra: <a href="' + esc(url) + '" target="' + config.janela + '">' + esc(url) + "</a>"; return; }
      try { w.focus(); } catch (x) {}
      if (typeof opts.aoEnviar === "function") opts.aoEnviar(p, url);
      fechar();
    };
  }

  // botao no estilo do "PAINEL PROJETO" da tela das maquinas
  function botao(onde, opts) {
    css();
    var b = document.createElement("button"); b.type = "button"; b.className = "kalt-btn";
    b.innerHTML = '<span class="ic">' + SVG.lapis + "</span><span>Alterar programa</span>";
    b.onclick = function () { abrir(typeof opts === "function" ? opts() : opts); };
    if (onde) onde.appendChild(b);
    return b;
  }

  global.KuruAlterar = { abrir: abrir, fechar: fechar, botao: botao, montarUrl: montarUrl, config: config };
})(window);
