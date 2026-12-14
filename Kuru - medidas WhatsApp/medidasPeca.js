'use strict';
// Medidas da peca pelo WhatsApp (Kuru) — v5.258.0 (usuario 14/12/2026: "o pessoal do PCP que separa material precisa analisar a
// OP e o desenho, porem nao tem muita nocao de desenho tecnico; criar algo junto ao bot para eles perguntarem as medidas").
// Modulo isolado, SO LEITURA: usa so 'fs' e 'path' do Node. Nao grava nada no W: nem no ARGUS.
// O Kuru entrega, se quiser a consulta por OP, a funcao argus.lerOP(op) (rotina que ele ja tem com o ARGUS).
// De onde vem cada coisa (nesta ordem):
//   1. Programas_CNC\Historico Simulador CNC.csv  (programas salvos pelo Simulador: perfil, medidas, material, bucha, pecas/ciclo, PDF)
//   2. cabecalho do .PIT  (%PERFIL d/D/h  ;MEDIDAS:  ;MATERIAL:  ;BUCHA AxB  TUBE a/b) e o nome do arquivo (046198 164X205.PIT)
//   3. o que o ARGUS devolver da OP (descricao do item e caminho do PDF: "(d X D X h)")
const fs = require('fs');
const fsp = fs.promises;
const path = require('path');

const PADRAO = {
  pastaProjetos: 'W:\\Parts\\PartsSeals\\PROJETOS',
  pastaProgramas: 'W:\\Parts\\PartsSeals\\PROJETOS\\Programas_CNC',
  historico: 'Historico Simulador CNC.csv',
  reaisAntigos: 'Medidas reais.csv',   // 5.260.0: medida real dos programas salvos antes da 5.259.0
  limiteMs: 20000,          // W: que nao responde em 20 s -> responde "tente de novo" em vez de deixar o bot esperando
  listaMaxMs: 30 * 60000    // lista dos ~50 mil .PIT fica guardada 30 min (so usada quando NNNNNN.PIT nao existe)
};

const AJUDA = [
  '📏 *Medidas da peça*',
  'Mande uma destas mensagens:',
  '• *medidas OP 12345*  (número da OP)',
  '• *medidas programa 46198*  (número do programa)',
  '',
  'Ø = diâmetro: a medida de um lado ao outro da peça, passando pelo centro.',
  '• *Furo* (Ø interno): o buraco do meio.',
  '• *Por fora* (Ø externo): a borda de fora.',
  '• *Altura*: a espessura da peça deitada na mesa.'
].join('\n');

function criarMedidas(opcoes) {
  const cfg = Object.assign({}, PADRAO, opcoes || {});
  if (opcoes && opcoes.pastaProjetos && !opcoes.pastaProgramas) cfg.pastaProgramas = path.join(cfg.pastaProjetos, 'Programas_CNC');
  const argus = cfg.argus || {};
  const log = typeof cfg.log === 'function' ? cfg.log : () => {};
  let csvCache = null, listaCache = null, reaisCache = null;

  // ---------- utilidades ----------
  const n6 = p => String(p || '').replace(/\D/g, '').replace(/^0+/, '').padStart(6, '0');
  const num = s => { const v = parseFloat(String(s).replace(',', '.')); return isFinite(v) ? v : null; };
  const fmt = v => (Math.round(v * 1000) / 1000).toString().replace('.', ',');
  const existe = async f => { try { await fsp.access(f); return true; } catch (e) { return false; } };
  function comLimite(prom) {
    let t; const lim = new Promise((_, rej) => { t = setTimeout(() => rej(new Error('W: nao respondeu')), cfg.limiteMs); });
    return Promise.race([prom, lim]).finally(() => clearTimeout(t));
  }
  // .PIT e o CSV sao Windows-1252 (o Simulador grava assim)
  function cp1252(buf) {
    try { return new TextDecoder('windows-1252').decode(buf); } catch (e) { return buf.toString('latin1'); }
  }
  function csvParse(txt) {
    const rows = []; let row = [], cell = '', q = false;
    for (let i = 0; i < txt.length; i++) { const ch = txt[i];
      if (q) { if (ch === '"') { if (txt[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += ch; }
      else if (ch === '"') q = true; else if (ch === ';') { row.push(cell); cell = ''; }
      else if (ch === '\n') { row.push(cell.replace(/\r$/, '')); rows.push(row); row = []; cell = ''; } else cell += ch; }
    if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
    return rows.filter(r => r.some(x => x !== ''));
  }
  // "(120 X 125 X 14.9)" / "30X45X11.5" -> [120, 125, 14.9]
  function tresMedidas(s) {
    const m = /(\d+(?:[.,]\d+)?)\s*[xX]\s*(\d+(?:[.,]\d+)?)\s*[xX]\s*(\d+(?:[.,]\d+)?)/.exec(String(s || ''));
    return m ? [num(m[1]), num(m[2]), num(m[3])] : null;
  }

  // ---------- 1. historico do Simulador ----------
  async function lerHistorico() {
    const arq = path.join(cfg.pastaProgramas, cfg.historico);
    let st; try { st = await fsp.stat(arq); } catch (e) { return []; }
    if (csvCache && csvCache.mtime === st.mtimeMs) return csvCache.linhas;
    const rows = csvParse(cp1252(await fsp.readFile(arq)));
    const cab = rows.shift() || [];
    const linhas = rows.map(r => { const o = {}; cab.forEach((k, i) => { o[k] = r[i] || ''; }); return o; });
    csvCache = { mtime: st.mtimeMs, linhas };
    return linhas;
  }
  // 5.260.0: "Medidas reais.csv" (Programa;Medidas reais;Fonte) = medida real dos programas salvos ANTES da 5.259.0, recalculada
  // pelo Simulador com os dados do formulario guardados no historico
  async function lerReaisAntigos() {
    const arq = path.join(cfg.pastaProgramas, cfg.reaisAntigos);
    let st; try { st = await fsp.stat(arq); } catch (e) { return new Map(); }
    if (reaisCache && reaisCache.mtime === st.mtimeMs) return reaisCache.mapa;
    const mapa = new Map();
    for (const r of csvParse(cp1252(await fsp.readFile(arq))).slice(1)) {
      const v = String(r[1] || '').split('/').map(num);
      if (/^\d+$/.test(r[0] || '') && v.length === 3 && v.every(x => x !== null)) mapa.set(n6(r[0]), v);
    }
    reaisCache = { mtime: st.mtimeMs, mapa };
    return mapa;
  }
  const chaveProg = s => { const m = /^\s*(\d+)/.exec(String(s || '')); return m ? n6(m[1]) : ''; };
  async function doHistorico(n) {
    const linhas = await lerHistorico();
    for (let i = linhas.length - 1; i >= 0; i--) {   // o mais recente vale (programa salvo de novo)
      const r = linhas[i];
      if (chaveProg(r.Programa) !== n) continue;
      const nom = String(r.Nominais || '').split('/').map(num);
      // "Celeron (T2D54 · T2D64 · T6D16)": as ferramentas nao interessam ao PCP
      const mat = String(r.Material || '').replace(/\s*\((?=[^)]*\bT\d+D\d+)[^)]*\)\s*$/, '').trim();
      const d = { fonte: 'historico', perfil: r.Perfil || '', material: mat, arquivo: r['Arquivo Fagor'] || '' };
      if (nom.length >= 3 && nom.every(v => v !== null)) d.medidas = nom.slice(0, 3);
      // 5.259.0: medida da peca USINADA (com aperto/folga), gravada pelo Simulador ao salvar
      const re = String(r['Medidas reais'] || '').split('/').map(num);
      if (re.length === 3 && re.every(v => v !== null)) d.reais = re;
      else { const ant = (await lerReaisAntigos()).get(n); if (ant) d.reais = ant; }
      const bi = num(r['Bucha I']), be = num(r['Bucha E']);
      if (be) d.bucha = [bi || 0, be];
      const pc = parseInt(r['Pecas/ciclo'], 10); if (pc > 1) d.pecasCiclo = pc;
      if (r.Desenho) d.desenho = path.isAbsolute(r.Desenho) ? r.Desenho : path.join(cfg.pastaProjetos, r.Desenho);
      if (!d.medidas) { const t = tresMedidas(r.Desenho); if (t) d.medidas = t; }
      return d;
    }
    return null;
  }

  // ---------- 2. o .PIT ----------
  async function acharPit(n, nomeHist) {
    for (const nm of [nomeHist, n + '.PIT']) if (nm && await existe(path.join(cfg.pastaProgramas, nm))) return nm;
    if (!listaCache || Date.now() - listaCache.em > cfg.listaMaxMs) {
      listaCache = { em: Date.now(), nomes: (await fsp.readdir(cfg.pastaProgramas)).filter(x => /^\d{6}\b.*\.PIT$/i.test(x)) };
    }
    const L = listaCache.nomes.filter(x => x.startsWith(n)).sort((a, b) => a.length - b.length);
    return L[0] || '';
  }
  function lerCabecalho(txt, nome) {
    const d = {}, linhas = txt.split(/\r?\n/).slice(0, 20);
    for (const l of linhas) {
      let m;
      if (/^%/.test(l)) {
        const t = l.replace(/^%/, '').split(',')[0].trim();
        const tri = /(\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/.exec(t);
        const xs = tresMedidas(t);
        if (tri) d.medidas = [num(tri[1]), num(tri[2]), num(tri[3])];
        else if (xs) d.medidas = xs;
        const p = t.replace(/\s+\d[\d.,\/xX\s]*$/, '').trim();
        if (p && !/^MX/i.test(p)) d.perfil = p;
      } else if ((m = /^;MEDIDAS:\s*(\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)/i.exec(l))) {
        d.medidas = [num(m[1]), num(m[2]), num(m[3])];
      } else if ((m = /^;PERFIL:\s*(.+)$/i.exec(l))) {
        d.perfil = m[1].trim();
      } else if ((m = /^;MATERIAL:\s*(.+)$/i.exec(l))) {
        const t = m[1].trim(), tubo = /TUBE\s+(\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)/i.exec(t);
        if (tubo) d.bucha = [num(tubo[1]), num(tubo[2])];
        d.material = t.replace(/^USER DEFINED\s+/i, '').replace(/\s+\d.*$/, '').trim();
      } else if ((m = /^;BUCHA\s+(\d+(?:[.,]\d+)?)\s*[xX]\s*(\d+(?:[.,]\d+)?)/i.exec(l))) {
        d.bucha = [num(m[1]), num(m[2])];
      } else if ((m = /^;TARUGO\D*(\d+(?:[.,]\d+)?)/i.exec(l))) {
        d.bucha = [0, num(m[1])];
      }
    }
    if (!d.bucha) { const b = /^\d{6}\s+(\d+(?:[.,]\d+)?)X(\d+(?:[.,]\d+)?)\b/i.exec(nome || ''); if (b) d.bucha = [num(b[1]), num(b[2])]; }
    return d;
  }
  async function doPit(n, nomeHist) {
    const nome = await acharPit(n, nomeHist);
    if (!nome) return null;
    const fh = await fsp.open(path.join(cfg.pastaProgramas, nome), 'r');
    try {
      const buf = Buffer.alloc(3000); const { bytesRead } = await fh.read(buf, 0, 3000, 0);
      return Object.assign({ fonte: 'pit', arquivo: nome }, lerCabecalho(cp1252(buf.slice(0, bytesRead)), nome));
    } finally { await fh.close(); }
  }

  // ---------- consulta ----------
  async function porPrograma(prog) {
    const n = n6(prog);
    const h = await doHistorico(n);
    let p = null;
    try { p = await doPit(n, h && h.arquivo); } catch (e) { log('medidas: .PIT ' + n + ': ' + e.message); }
    if (!h && !p) return null;
    const d = Object.assign({ programa: n }, p || {});   // o historico (Simulador) manda; o .PIT completa o que faltar
    if (h) for (const k of Object.keys(h)) if (h[k] !== '' && h[k] !== undefined) d[k] = h[k];
    return d;
  }
  async function consultar(pedido) {
    pedido = pedido || {};
    if (pedido.op) {
      if (typeof argus.lerOP !== 'function') return { erro: 'A consulta por OP ainda não está ligada no Kuru. Mande o número do programa.' };
      const op = await argus.lerOP(String(pedido.op));
      if (!op) return { erro: `Não achei a OP ${pedido.op} no ARGUS.` };
      const d = op.programa ? (await porPrograma(op.programa)) || { programa: n6(op.programa) } : {};
      d.op = String(pedido.op);
      for (const k of ['item', 'descricao', 'quantidade', 'cliente']) if (op[k] !== undefined && op[k] !== '') d[k] = op[k];
      if (!d.desenho && (op.anexo1 || op.anexo2)) d.desenho = op.anexo1 || op.anexo2;
      if (!d.medidas) d.medidas = tresMedidas(op.descricao) || tresMedidas(d.desenho) || undefined;
      if (!d.perfil && op.descricao) d.perfil = String(op.descricao).replace(/\s*\(.*$/, '').trim();
      if (!op.programa && !d.medidas) d.erro = `A OP ${pedido.op} (item ${op.item || '?'}) ainda não tem programa nem medidas no cadastro. Fale com o Projeto.`;
      return d;
    }
    if (pedido.programa) {
      const d = await porPrograma(pedido.programa);
      return d || { erro: `Não achei o programa ${n6(pedido.programa)} no Programas_CNC.` };
    }
    return { erro: 'Informe a OP ou o programa.' };
  }

  // ---------- texto do WhatsApp ----------
  function entender(texto) {
    const t = String(texto || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
    if (!/\bmedidas?\b/.test(t)) return null;                // so responde mensagem com "medida"/"medidas"
    const nOp = /\b(?:op|ordem(?: de producao)?)\s*[.:#-]?\s*(?:n[o.º°]*\s*)?(\d{3,9})\b/.exec(t);
    if (nOp) return { op: nOp[1] };
    const nPr = /\b(?:programa|prog|pgm|pit)\s*[.:#-]?\s*(?:n[o.º°]*\s*)?(\d{3,6})\b/.exec(t);
    if (nPr) return { programa: nPr[1] };
    const so = /\b(\d{3,9})\b/.exec(t);
    if (so) return { qualquer: so[1] };
    return { ajuda: true };
  }
  function montar(d) {
    if (d.erro && !d.medidas) return '⚠️ ' + d.erro;
    const L = [];
    L.push('📏 *Medidas' + (d.op ? ' – OP ' + d.op : ' – programa ' + d.programa) + '*');
    const id = [];
    if (d.item) id.push('Item ' + d.item);
    if (d.programa && d.op) id.push('Programa ' + d.programa);
    if (id.length) L.push(id.join(' · '));
    if (d.perfil) L.push('Peça: *' + d.perfil + '*' + (d.material ? '  ·  Material: *' + d.material + '*' : ''));
    else if (d.material) L.push('Material: *' + d.material + '*');
    if (d.descricao && d.op) L.push('Descrição: ' + d.descricao);
    L.push('');
    const igual = d.reais && d.medidas && d.reais.every((v, i) => Math.abs(v - d.medidas[i]) < 0.005);
    if (d.reais && !igual) {
      // gaxeta com aperto/folga: a OP traz a nominal; o PCP precisa da medida da peca que sai da maquina
      const dif = (r, n) => { const x = Math.round((r - n) * 1000) / 1000; return Math.abs(x) < 0.005 ? '(igual)' : '(' + fmt(Math.abs(x)) + (x > 0 ? ' maior' : ' menor') + ')'; };
      const [ri, re, rh] = d.reais, [ni, ne, nh] = d.medidas || [];
      if (d.medidas) L.push('Medida nominal (a da OP): ' + fmt(ni) + ' × ' + fmt(ne) + ' × ' + fmt(nh) + ' mm');
      L.push('🔧 *Medida real da peça usinada* (com aperto/folga):');
      L.push('• Furo (Ø interno): *' + fmt(ri) + ' mm*' + (d.medidas ? '  ' + dif(ri, ni) : ''));
      L.push('• Por fora (Ø externo): *' + fmt(re) + ' mm*' + (d.medidas ? '  ' + dif(re, ne) : ''));
      L.push('• Altura: *' + fmt(rh) + ' mm*' + (d.medidas ? '  ' + dif(rh, nh) : ''));
    } else if (d.medidas) {
      const [di, de, h] = d.medidas;
      if (di) L.push('• Furo (Ø interno): *' + fmt(di) + ' mm*'); else L.push('• Sem furo (peça maciça)');
      L.push('• Por fora (Ø externo): *' + fmt(de) + ' mm*');
      L.push('• Altura: *' + fmt(h) + ' mm*');
      L.push(igual ? '_(sem aperto nem folga: a peça pronta tem estas medidas)_'
        : '_(medidas do desenho/OP; a medida real com aperto/folga não está registrada para este programa: confira no desenho)_');
    } else L.push('• Medidas: não achei no programa. Confira no desenho.');
    if (d.bucha && d.bucha[1]) {
      L.push('');
      const mat = d.material ? ' de ' + d.material : '';
      if (d.bucha[0]) L.push('🧱 Separar: *tubo' + mat + ' ' + fmt(d.bucha[0]) + ' × ' + fmt(d.bucha[1]) + ' mm* (furo ' + fmt(d.bucha[0]) + ', por fora ' + fmt(d.bucha[1]) + ')');
      else L.push('🧱 Separar: *barra maciça' + mat + ' Ø ' + fmt(d.bucha[1]) + ' mm* (sem furo)');
    }
    if (d.pecasCiclo) L.push('🔁 Sai(em) ' + d.pecasCiclo + ' peças por ciclo');
    if (d.quantidade) L.push('📦 Quantidade da OP: ' + d.quantidade + ' pç');
    if (d.desenho) L.push('📄 Desenho: ' + d.desenho);
    if (d.erro) L.push('', '⚠️ ' + d.erro);
    return L.join('\n');
  }
  // devolve null (mensagem nao e para este modulo) ou { texto, desenho } — o Kuru manda o texto e, se quiser, o PDF do desenho
  async function responder(texto) {
    const q = entender(texto);
    if (!q) return null;
    if (q.ajuda) return { texto: AJUDA };
    try {
      let d;
      if (q.qualquer) {   // "medidas 46198": tenta como OP (se ligada) e depois como programa
        d = typeof argus.lerOP === 'function' ? await comLimite(consultar({ op: q.qualquer })) : null;
        if (!d || (d.erro && !d.medidas)) {
          const p = await comLimite(consultar({ programa: q.qualquer }));
          if (!p.erro || !d) d = p;
        }
      } else d = await comLimite(consultar(q));
      return { texto: montar(d), desenho: d.desenho && await existe(d.desenho) ? d.desenho : '' };
    } catch (e) {
      log('medidas: ' + e.message);
      return { texto: '⚠️ Não consegui ler as medidas agora (' + e.message + '). Tente de novo em 1 minuto.' };
    }
  }

  return { responder, consultar, entender, montar, lerCabecalho, AJUDA };
}

module.exports = { criarMedidas };
