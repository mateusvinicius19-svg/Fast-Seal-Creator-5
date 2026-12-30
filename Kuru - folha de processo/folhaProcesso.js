/*
 * Kuru - "Folha de processo" (listagem diaria dos operadores do CNC)
 * Fast Seal Creator 5 - Parts Seals - 30/12/2026
 *
 * Poe um botao em cada linha da listagem. Clicou: abre a folha de processo do programa, no Simulador do proprio PC
 * (http://localhost:8765). O Kuru nao le nem grava nada na pasta da rede: e so um endereco.
 *
 * Uso (sem dependencias, JS puro):
 *   <script src="folhaProcesso.js"></script>
 *   KuruFolha.botao(celulaDaLinha, "046587");      // botao na linha (sem programa valido, nao poe nada)
 *   KuruFolha.abrir("046587");                      // ou abre direto
 *   KuruFolha.url("046587");                        // so o endereco, para montar o link no proprio Kuru
 *   KuruFolha.config.simulador = "http://localhost:8765/";
 */
(function (global) {
  "use strict";
  var config = { simulador: "http://localhost:8765/", janela: "FolhaProcesso", texto: "Folha de processo" };
  // 46587 -> 046587; peca de conjunto 46587A -> 046587A; "46140 CICLO 5 P\u00c7" fica com o complemento
  function norm(v) {
    var m = String(v == null ? "" : v).trim().replace(/\.(pit|txt)$/i, "").match(/^(\d{1,6})\s*([A-Za-z](?![A-Za-z]))?(\s+[^\\\/:*?"<>|]+)?$/);
    return m ? ("000000" + m[1]).slice(-6) + (m[2] || "").toUpperCase() + (m[3] ? " " + m[3].trim() : "") : "";
  }
  function url(programa) { var n = norm(programa); return n ? config.simulador.replace(/#.*$/, "") + "#folha=" + encodeURIComponent(n) : ""; }
  function abrir(programa) {
    var u = url(programa);
    if (!u) { global.alert("Esta linha n\u00e3o tem um n\u00famero de programa v\u00e1lido."); return null; }
    var w = global.open(u, config.janela);
    if (!w) global.alert("O navegador bloqueou a janela da folha. Permita pop-ups para o Kuru e clique de novo.");
    else try { w.focus(); } catch (e) {}
    return w;
  }
  function botao(onde, programa, opts) {
    if (!norm(programa)) return null;
    var b = document.createElement("button"); b.type = "button"; b.className = (opts && opts.classe) || "kfolha-btn";
    b.textContent = (opts && opts.texto) || config.texto; b.title = "Ferramentas, medidas e fixa\u00e7\u00e3o do programa " + norm(programa);
    if (!(opts && opts.classe)) b.style.cssText = "padding:6px 12px;border:1px solid #2e9a64;border-radius:8px;background:#fff;color:#1f7a4c;font:600 13px 'Segoe UI',Arial,sans-serif;cursor:pointer;white-space:nowrap";
    b.onclick = function (e) { if (e && e.stopPropagation) e.stopPropagation(); abrir(programa); };
    if (onde) onde.appendChild(b);
    return b;
  }
  global.KuruFolha = { botao: botao, abrir: abrir, url: url, norm: norm, config: config };
})(window);
