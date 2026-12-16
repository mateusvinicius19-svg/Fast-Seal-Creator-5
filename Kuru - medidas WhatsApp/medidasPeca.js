'use strict';
// Medidas da peca pelo WhatsApp (Kuru) — v5.258.0 (usuario 14/12/2026: "o pessoal do PCP que separa material precisa analisar a
// OP e o desenho, porem nao tem muita nocao de desenho tecnico; criar algo junto ao bot para eles perguntarem as medidas").
// Modulo isolado, SO LEITURA: usa so 'fs' e 'path' do Node. Nao grava nada na pasta da rede nem no ARGUS.
// O Kuru entrega, se quiser a consulta por OP, a funcao argus.lerOP(op) (rotina que ele ja tem com o ARGUS).
// De onde vem cada coisa (nesta ordem):
//   1. SIMULADOR CNC\Historico\Historico Simulador CNC.csv  (5.318.0; antes Programas_CNC, que fica de reserva) (programas salvos pelo Simulador: perfil, medidas, material, bucha, pecas/ciclo, PDF)
//   2. cabecalho do .PIT  (%PERFIL d/D/h  ;MEDIDAS:  ;MATERIAL:  ;BUCHA AxB  TUBE a/b) e o nome do arquivo (046198 164X205.PIT)
//   3. o que o ARGUS devolver da OP (descricao do item e caminho do PDF: "(d X D X h)")
const fs = require('fs');
const fsp = fs.promises;
const path = require('path');

// 5.318.0 (usuario 15/12/2026: a W: saiu, agora e a I: = \\ad\projetos): a pasta PROJETOS e a primeira desta lista que tem as
// pastas Programas_CNC e DESENHOS (a mesma lista do pasta-rede.json do Simulador; se ele estiver na pasta de cima, vale o dele).
// Quem passar pastaProjetos (ou as pastas) nas opcoes usa essas e nao procura.
const RAIZES = ['\\\\ad\\projetos\\Parts\\PartsSeals\\PROJETOS', '\\\\ad\\projetos\\PartsSeals\\PROJETOS', '\\\\ad\\projetos\\PROJETOS', '\\\\ad\\projetos',
  'I:\\Parts\\PartsSeals\\PROJETOS', 'I:\\PartsSeals\\PROJETOS', 'I:\\PROJETOS', 'I:\\'];
function acharRaiz() {
  let lista = RAIZES;
  try {
    const j = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'pasta-rede.json'), 'utf8').replace(/^\uFEFF/, ''));
    if (Array.isArray(j.raizes) && j.raizes.length) lista = j.raizes;
  } catch (e) { /* sem o arquivo: usa a lista daqui */ }
  for (const r of lista) {
    try { if (fs.existsSync(path.join(r, 'Programas_CNC')) && fs.existsSync(path.join(r, 'DESENHOS'))) return r; } catch (e) { /* proxima */ }
  }
  return lista[0];
}

const PADRAO = {
  // pastaProjetos, pastaProgramas e pastaHistorico (SIMULADOR CNC\\Historico): achadas por acharRaiz() quando nao vierem nas opcoes
  historico: 'Historico Simulador CNC.csv',
  reaisAntigos: 'Medidas reais.csv',   // 5.260.0: medida real dos programas salvos antes da 5.259.0
  limiteMs: 20000,          // rede que nao responde em 20 s -> responde "tente de novo" em vez de deixar o bot esperando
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

// ---------- 5.261.0: medida real tirada dos MOVIMENTOS do programa (programas antigos do Fast Seal / MCS, fora do historico) ----------
// Os programas trazem o contorno da peca (G41/G42 ou ponta da ferramenta no Ø): o Ø externo real e o ponto mais alto que as
// ferramentas de FORA deixam (em cada Z, o menor raio que elas cortaram; da peca toda, o maior desses), o Ø interno real o mais
// baixo que as de DENTRO deixam. Ferramentas de face, frontal, faca e bedame nao entram. Z limitado a altura da peca (0 a -h).
// Lado de cada ferramenta: pelo comentario (EXTERNO/OUTSIDE/EXTERNA, INTERNO/INSIDE/INTERNA) ou, sem ele, pelo raio medio dos
// cortes comparado com o meio da parede nominal. Devolve null quando nao da para ter certeza.
function movimentosDoPrograma(txt) {
  // cada troca de ferramenta = um "uso" (a mesma T2D2 pode facear e depois tornear o externo)
  const cortes = [], lados = {}, decl = {};
  let x = null, z = null, g = 0, inc = false, tool = '', rotulo = '', nUso = 0;
  const nume = s => +String(s).replace(/^([+-]?)\./, '$10.');
  const ROT = /\bOUTSIDE\b|EXTERN|\bINSIDE\b|INTERN|FRONTAL|FACEAR|FACING|\bFACA\b|BEDAME|CORTE|CUTTING|PART/;
  for (const raw of String(txt).split(/\r?\n/)) {
    if (/^\s*%/.test(raw)) continue;
    const coment = ((raw.match(/\(([^)]*)\)/g) || []).join(' ') + ' ' + (raw.split(';').slice(1).join(';'))).toUpperCase();
    let l = raw.replace(/\([^)]*\)/g, ' ').replace(/;.*$/, '').replace(/:/g, ' ').toUpperCase();
    // cabecalho ";T7D7 (EXTERNO) CUTA ...": o lado declarado da ferramenta
    const td = /^\s*;\s*T\s*(\d+)\s*D\s*(\d+)/i.exec(raw);
    if (td && ROT.test(coment)) decl['T' + +td[1] + 'D' + +td[2]] = coment;
    const t = /\bT\s*(\d+)\s*D\s*(\d+)/.exec(l);
    // rotulo: o da propria linha da ferramenta ou o de um bloco SO de comentario antes dela ("( OUTSIDE )");
    // comentario numa linha de movimento ("G0 X50.8 Z3; (DIAMETRO EXTERNO)") nao passa para a ferramenta seguinte
    if (t) { const nm = 'T' + +t[1] + 'D' + +t[2]; tool = nm + '#' + (++nUso);
      lados[tool] = { rot: (ROT.test(coment) ? coment : '') || rotulo || decl[nm] || '' }; rotulo = ''; }
    else if (ROT.test(coment) && !/[XZ]\s*[+-]?\.?\d/.test(l)) rotulo = coment;
    const gs = [...l.matchAll(/G\s*0*(\d+)/g)].map(m => +m[1]);
    let especial = false;
    for (const v of gs) { if (v <= 3) g = v; else if (v === 90) inc = false; else if (v === 91) inc = true; else if (v === 4 || v === 92 || v === 159 || v === 53 || v === 54) especial = true; }
    const val = {}; for (const m of l.matchAll(/\b([XZRIK])\s*([+-]?\d*\.?\d+)/g)) val[m[1]] = nume(m[2]);
    if (!('X' in val) && !('Z' in val)) continue;
    if (especial && gs.includes(4)) continue;
    const nx = 'X' in val ? (inc && x !== null ? x + val.X : val.X) : x, nz = 'Z' in val ? (inc && z !== null ? z + val.Z : val.Z) : z;
    if (especial && gs.includes(92)) { x = nx; z = nz; continue; }   // G92 X/Z = troca a origem, nao move
    if (x !== null && z !== null && nx !== null && nz !== null && g >= 1 && tool) {
      const a = [z, x / 2], b = [nz, nx / 2];
      if (g === 1) cortes.push({ tool, a, b });
      else {
        let c = null;
        if ('R' in val) {
          const R = Math.abs(val.R), dz = b[0] - a[0], dr = b[1] - a[1], d = Math.hypot(dz, dr);
          if (d > 1e-9 && R >= d / 2 - 1e-6) {
            const h = Math.sqrt(Math.max(0, R * R - d * d / 4)), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], n = [-dr / d, dz / d];   // n = esquerda
            const ladoEsq = (g === 3) === (val.R >= 0);   // G3 (anti-horario, Z p/ direita e R p/ cima) arco menor: centro a esquerda
            c = ladoEsq ? [m[0] + n[0] * h, m[1] + n[1] * h] : [m[0] - n[0] * h, m[1] - n[1] * h];
          }
        } else if ('I' in val || 'K' in val) c = [a[0] + (val.K || 0), a[1] + (val.I || 0)];
        if (!c) cortes.push({ tool, a, b });
        else {
          const R = Math.hypot(a[0] - c[0], a[1] - c[1]);
          let t0 = Math.atan2(a[1] - c[1], a[0] - c[0]), t1 = Math.atan2(b[1] - c[1], b[0] - c[0]);
          if (g === 3) { while (t1 <= t0) t1 += 2 * Math.PI; } else { while (t1 >= t0) t1 -= 2 * Math.PI; }
          const nP = Math.max(4, Math.ceil(Math.abs(t1 - t0) / (Math.PI / 36)));
          let p = a;
          for (let k = 1; k <= nP; k++) { const tt = t0 + (t1 - t0) * k / nP, q = k === nP ? b : [c[0] + R * Math.cos(tt), c[1] + R * Math.sin(tt)]; cortes.push({ tool, a: p, b: q }); p = q; }
        }
      }
    }
    x = nx; z = nz;
  }
  return { cortes, lados };
}
const ROT_CORTE = /\bFACA\b|BEDAME|CORTE|CUTTING|PART/;
function reaisDoPrograma(txt, nom) {
  if (!nom || !(nom[1] > 0)) return null;
  const { cortes, lados } = movimentosDoPrograma(txt);
  if (!cortes.length) return null;
  let h = nom[2] > 0 ? nom[2] : 0;
  if (!h) {   // cabecalho cortado ("%PSE105-P 130.000/140"): altura = Z do PRIMEIRO corte da faca/bedame (bloco CUTTING;
    h = Infinity;   // varias pecas por ciclo cortam mais fundo depois)
    for (const c of cortes) if (ROT_CORTE.test(lados[c.tool].rot) && Math.abs(c.a[0] - c.b[0]) < 1e-6 && Math.abs(c.a[1] - c.b[1]) > 1 && -c.a[0] > 0.3) h = Math.min(h, -c.a[0]);
    if (!isFinite(h)) return null;
  }
  const meio = (nom[0] + nom[1]) / 4;
  const lado = {};
  for (const [tk, o] of Object.entries(lados)) {
    const r = o.rot;
    if (/FRONTAL|FACEAR|FACING/.test(r) || ROT_CORTE.test(r)) lado[tk] = '';
    else if (/\bOUTSIDE\b|EXTERN/.test(r)) lado[tk] = 'E';
    else if (/\bINSIDE\b|INTERN/.test(r)) lado[tk] = 'I';
    else {   // sem comentario: pelo raio medio dos cortes ao longo de Z dentro da peca
      let s = 0, w = 0;
      for (const c of cortes) if (c.tool === tk) { const dz = Math.abs(c.b[0] - c.a[0]); const zm = (c.a[0] + c.b[0]) / 2; if (dz > 1e-3 && zm <= 0 && zm >= -h) { s += dz * (c.a[1] + c.b[1]) / 2; w += dz; } }
      lado[tk] = w < Math.min(1, h / 3) ? '' : (s / w > meio ? 'E' : 'I');
    }
  }
  let ext = -Infinity, int = Infinity, nE = 0, nI = 0;
  // Z de amostra: uma grade + os cantos dos cortes (o bico do labio fica exato num canto)
  const passo = Math.min(0.05, h / 40), zs = new Set();
  for (let zz = -0.02; zz >= -h + 0.02; zz -= passo) zs.add(+zz.toFixed(4));
  for (const c of cortes) if (lado[c.tool]) for (const p of [c.a, c.b]) if (p[0] <= -0.02 && p[0] >= -h + 0.02) zs.add(p[0]);
  for (const zz of zs) {
    let mE = Infinity, mI = -Infinity;
    for (const c of cortes) {
      const L = lado[c.tool]; if (!L) continue;
      const z0 = Math.min(c.a[0], c.b[0]), z1 = Math.max(c.a[0], c.b[0]);
      if (zz < z0 || zz > z1 || z1 - z0 < 1e-6) continue;
      const r = c.a[1] + (c.b[1] - c.a[1]) * (zz - c.a[0]) / (c.b[0] - c.a[0]);
      if (L === 'E') mE = Math.min(mE, r); else mI = Math.max(mI, r);
    }
    if (mE < Infinity) { ext = Math.max(ext, mE); nE++; }
    if (mI > -Infinity) { int = Math.min(int, mI); nI++; }
  }
  if (!nE) return null;
  const de = 2 * ext, di = nI ? 2 * int : 0;
  if (!nI && nom[0] > 0.5) return null;   // tinha furo e nao achei o interno
  if (Math.abs(de - nom[1]) > Math.max(3, 0.04 * nom[1]) || (nom[0] > 0.5 && Math.abs(di - nom[0]) > Math.max(3, 0.04 * nom[0]))) return null;
  return [Math.round(di * 1000) / 1000, Math.round(de * 1000) / 1000, h];
}

function criarMedidas(opcoes) {
  const cfg = Object.assign({}, PADRAO, opcoes || {});
  if (!cfg.pastaProjetos) cfg.pastaProjetos = acharRaiz();
  if (!cfg.pastaProgramas) cfg.pastaProgramas = path.join(cfg.pastaProjetos, 'Programas_CNC');
  if (!cfg.pastaHistorico) cfg.pastaHistorico = path.join(cfg.pastaProjetos, 'SIMULADOR CNC', 'Historico');   // 5.318.0
  const argus = cfg.argus || {};
  const log = typeof cfg.log === 'function' ? cfg.log : () => {};
  let csvCache = null, listaCache = null, reaisCache = null;

  // ---------- utilidades ----------
  const n6 = p => String(p || '').replace(/\D/g, '').replace(/^0+/, '').padStart(6, '0');
  const num = s => { const v = parseFloat(String(s).replace(',', '.')); return isFinite(v) ? v : null; };
  const fmt = v => (Math.round(v * 1000) / 1000).toString().replace('.', ',');
  const existe = async f => { try { await fsp.access(f); return true; } catch (e) { return false; } };
  function comLimite(prom) {
    let t; const lim = new Promise((_, rej) => { t = setTimeout(() => rej(new Error('a pasta da rede nao respondeu')), cfg.limiteMs); });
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
  // 5.318.0: o CSV mora em SIMULADOR CNC\\Historico; se ainda nao estiver la, le o antigo do Programas_CNC
  async function statHist(nome) {
    for (const p of [cfg.pastaHistorico, cfg.pastaProgramas]) { const arq = path.join(p, nome); try { return { arq, st: await fsp.stat(arq) }; } catch (e) { /* proxima */ } }
    return null;
  }
  async function lerHistorico() {
    const h = await statHist(cfg.historico); if (!h) return [];
    const { arq, st } = h;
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
    const h = await statHist(cfg.reaisAntigos); if (!h) return new Map();
    const { arq, st } = h;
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
        else { const par = /(\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)/.exec(t); if (par) d.nomParcial = [num(par[1]), num(par[2])]; }   // cabecalho cortado (5.261.0)
        const p = t.replace(/\s+[\d.,]+(?:\s*[xX\/]\s*[\d.,]*)+\s*$/, '').trim();   // so as medidas (com x ou /): "PSE 101 54X60X4.5" -> "PSE 101"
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
      const txt = cp1252(await fh.readFile());   // inteiro: os movimentos dao a medida real dos programas antigos (5.261.0)
      return Object.assign({ fonte: 'pit', arquivo: nome, _pit: txt }, lerCabecalho(txt.slice(0, 3000), nome));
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
  // 5.261.0: programa antigo (fora do historico e do Medidas reais.csv): medida real pelos movimentos do .PIT.
  // Guia, arruela e PSO nao tem aperto (o .PIT de POM/Celeron usina 0,9 maior por causa da serra; a peca pronta fica na nominal).
  function completarReais(d) {
    const txt = d._pit, par = d.nomParcial; delete d._pit; delete d.nomParcial;
    if (d.reais) return d;
    const semAperto = /\bPS[GAO]\s*-?\d|\bGUIA\b|\bARRUELA\b/i.test(String(d.perfil || '') + ' ' + String(d.descricao || ''));
    if (!d.medidas) {   // cabecalho cortado: so a medida real (Ø pelos movimentos, altura pelo corte da faca) — so nas gaxetas
      if (txt && par && !semAperto) try { const r = reaisDoPrograma(txt, [par[0], par[1], null]); if (r) { d.reais = r.map(v => Math.round(v * 10) / 10); d.reaisAprox = true; } } catch (e) { log('medidas: movimentos ' + d.programa + ': ' + e.message); }
      return d;
    }
    const nome = String(d.perfil || '') + ' ' + String(d.descricao || '');
    if (/\bPS[GAO]\s*-?\d|\bGUIA\b|\bARRUELA\b/i.test(nome)) { d.reais = d.medidas.slice(); return d; }
    if (!txt) return d;
    try { const r = reaisDoPrograma(txt, d.medidas); if (r) { d.reais = r.map(v => Math.round(v * 10) / 10); d.reaisAprox = true; } } catch (e) { log('medidas: movimentos ' + d.programa + ': ' + e.message); }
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
      return completarReais(d);
    }
    if (pedido.programa) {
      const d = await porPrograma(pedido.programa);
      return d ? completarReais(d) : { erro: `Não achei o programa ${n6(pedido.programa)} no Programas_CNC.` };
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
      L.push(d.reaisAprox ? '🔧 *Medida real da peça usinada* (com aperto/folga; tirada do programa antigo, pode variar uns décimos):'
        : '🔧 *Medida real da peça usinada* (com aperto/folga):');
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

module.exports = { criarMedidas, reaisDoPrograma, movimentosDoPrograma };
