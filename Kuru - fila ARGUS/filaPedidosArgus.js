'use strict';
// Fila de pedidos do Simulador CNC -> cadastro do item no ARGUS (Anexo 1 + Codigo do programa).
// v5.124.0: item com o Anexo 1 ja ocupado por outro PDF -> o PDF vai para o Anexo 2 (se estiver livre).
// Modulo isolado: so usa 'fs' e 'path' do Node. Nao importa nada do Kuru; o Kuru entrega as funcoes do ARGUS em "argus".
// v5.87.0: a varredura automatica (a cada 45 s e a cada pedido novo) acessa o W: sem travar o Kuru (fs.promises):
// se o W: ficar lento ou sumir, so a fila espera; a janela do Kuru continua respondendo. Os botoes (listar, reprocessar,
// descartar, conferir) continuam do mesmo jeito de antes, para nao mudar nada no Kuru.
const fs = require('fs');
const fsp = fs.promises;
const path = require('path');

const PADRAO = {
  pasta: 'W:\\Parts\\PartsSeals\\PROJETOS\\DESENHOS\\_PEDIDOS ARGUS',
  pastaProgramas: 'W:\\Parts\\PartsSeals\\PROJETOS\\Programas_CNC',
  intervaloMs: 45000,      // varredura (o fs.watch em pasta de rede falha as vezes)
  esperaArquivoMs: 2000,   // arquivo mais novo que isso: o Simulador ainda pode estar escrevendo
  lockMaxMs: 5 * 60000,    // lock mais velho que isso = sobra de um travamento
  presaMs: 10 * 60000,     // varredura rodando ha mais que isso = W: nao responde (so avisa no log)
  simular: true            // true = so confere e registra o que faria; nao grava no ARGUS nem move arquivo
};

function criarFila(opcoes) {
  const cfg = Object.assign({}, PADRAO, opcoes || {});
  const argus = cfg.argus;
  if (!argus || typeof argus.lerItem !== 'function' || typeof argus.gravarItem !== 'function') {
    throw new Error('filaPedidosArgus: informe argus.lerItem(item) e argus.gravarItem(item, campos)');
  }
  const log = typeof cfg.log === 'function' ? cfg.log : () => {};
  const feitos = path.join(cfg.pasta, 'feitos');
  let timer = null, watcher = null, rodando = false, deNovo = false, inicioVarredura = 0, avisouPresa = false;

  const agora = () => new Date().toISOString();
  const semZero = p => String(p || '').replace(/\D/g, '').replace(/^0+/, '');
  const existe = async f => { try { await fsp.access(f); return true; } catch (e) { return false; } };

  // ---- usados pelos botoes (iguais a antes) ----
  function lerJson(arq) {
    const txt = fs.readFileSync(arq, 'utf8').replace(/^\uFEFF/, '');
    return JSON.parse(txt);
  }
  function gravarJson(arq, obj) {
    const tmp = arq + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify(obj, null, 2), 'utf8');
    fs.renameSync(tmp, arq);
  }

  // ---- usados pela varredura automatica (nao travam o Kuru) ----
  async function lerJsonA(arq) {
    const txt = (await fsp.readFile(arq, 'utf8')).replace(/^\uFEFF/, '');
    return JSON.parse(txt);
  }
  async function gravarJsonA(arq, obj) {
    const tmp = arq + '.tmp';
    await fsp.writeFile(tmp, JSON.stringify(obj, null, 2), 'utf8');
    await fsp.rename(tmp, arq);
  }
  async function pegarLock(arq) {
    const lk = arq + '.lock';
    try {
      await fsp.writeFile(lk, JSON.stringify({ estacao: cfg.estacao || '', em: agora() }), { flag: 'wx' });
      return lk;
    } catch (e) {
      if (e.code !== 'EEXIST') throw e;
      let velho = false;
      try { velho = Date.now() - (await fsp.stat(lk)).mtimeMs > cfg.lockMaxMs; } catch (e2) { return null; }
      if (!velho) return null;
      try { await fsp.unlink(lk); } catch (e3) { return null; }
      return pegarLock(arq);
    }
  }
  async function soltarLock(lk) { try { if (lk) await fsp.unlink(lk); } catch (e) { /* ja saiu */ } }

  // Confere o pedido. Devolve { erro } ou { ped, prog }. conferir = botoes (sincrono), conferirA = varredura.
  function conferirBase(ped) {
    if (!ped || typeof ped !== 'object') return { erro: 'JSON nao e um objeto' };
    const item = String(ped.item || '').trim();
    if (!/^\d+$/.test(item)) return { erro: 'item "' + item + '" nao e numero' };
    if (typeof ped.anexo1 !== 'string' || !ped.anexo1.trim()) return { erro: 'anexo1 vazio' };
    let prog = semZero(ped.programa);
    // v5.313.0 (usuario 16/12/2026: pecas acima de 440 mm sao feitas no convencional, sem maquina CNC): medida do nome do PDF
    // acima de 440 -> grava so o Anexo; o Codigo do programa do item no ARGUS fica como esta.
    const mPdf = /\(([\d.,\sxX×]+)\)\s*\d+\.pdf$/i.exec(String(ped.anexo1).trim());
    if (prog && mPdf && mPdf[1].split(/\s*[xX×]\s*/).some(t => parseFloat(t.replace(',', '.')) > 440)) prog = '';
    // v5.88.0: "arquivoPrograma" = nome real do .PIT (ex.: "046198 164X205.PIT"); sem ele, NNNNNN.PIT
    const n6 = prog.padStart(6, '0'), a = String(ped.arquivoPrograma || '').trim();
    const nomePit = a.startsWith(n6) && /\.PIT$/i.test(a) && !/[\\/]/.test(a) ? a : n6 + '.PIT';
    const pit = prog ? path.join(cfg.pastaProgramas, nomePit) : '';
    return { ped: Object.assign({}, ped, { item: item }), prog: prog, pit: pit };
  }
  function conferir(ped) {
    const c = conferirBase(ped);
    if (c.erro) return c;
    if (!fs.existsSync(c.ped.anexo1)) return { erro: 'PDF do anexo1 nao existe: ' + c.ped.anexo1 };
    if (c.pit && !fs.existsSync(c.pit)) return { erro: 'programa nao existe: ' + c.pit };
    return { ped: c.ped, prog: c.prog };
  }
  // v5.108.0: PDF que nao existe nao barra mais o programa -> devolve { ped, prog, erroAnexo } (o programa ainda pode ser gravado)
  async function conferirA(ped) {
    const c = conferirBase(ped);
    if (c.erro) return c;
    if (c.pit && !(await existe(c.pit))) return { erro: 'programa nao existe: ' + c.pit };
    const erroAnexo = (await existe(c.ped.anexo1)) ? '' : 'PDF do anexo1 nao existe: ' + c.ped.anexo1;
    if (erroAnexo && !c.prog) return { erro: erroAnexo };
    return { ped: c.ped, prog: c.prog, erroAnexo: erroAnexo };
  }

  // Um pedido. Devolve 'feito' | 'simulado' | 'conflito' | 'erro' | 'ocupado' | 'ignorado'.
  async function aplicar(arq) {
    const lk = await pegarLock(arq);
    if (!lk) return 'ocupado';
    try {
      let bruto;
      try { bruto = await lerJsonA(arq); } catch (e) {
        // JSON quebrado: nao reescreve (guarda o original como .invalido, fora da fila) e avisa
        log(path.basename(arq) + ' -> JSON invalido: ' + e.message);
        if (!cfg.simular) await fsp.rename(arq, arq + '.invalido');
        return 'erro';
      }
      if (bruto.status === 'erro' || bruto.status === 'conflito') return 'ignorado';   // so volta com Reprocessar
      const c = await conferirA(bruto);
      if (c.erro) return await marcar(arq, Object.assign(bruto, { status: 'erro', erro: c.erro }));
      const ped = c.ped, prog = c.prog;

      const atual = await argus.lerItem(ped.item);
      if (!atual) return await marcar(arq, Object.assign(bruto, { status: 'erro', erro: 'item ' + ped.item + ' nao existe no ARGUS' }));
      const anexoAtual = String(atual.anexo1 || '').trim();
      const progAtual = semZero(atual.programa);
      const conflitos = [];
      const mesmo = (a, b) => String(a || '').trim().toLowerCase() === String(b || '').trim().toLowerCase();
      // v5.124.0 (usuario 02/12/2026: "os que tiverem ocupado no Anexo 1, utilizar Anexo 2"): Anexo 1 com OUTRO PDF e o
      // Anexo 2 vazio (ou ja com este PDF) -> o PDF vai para o Anexo 2 e o Anexo 1 atual fica como esta. So quando o
      // adaptador devolve o campo anexo2 (adaptador antigo, sem anexo2 = como antes). Os dois ocupados = conflito como antes.
      const temAnexo2 = atual.anexo2 !== undefined && atual.anexo2 !== null;
      const anexo2Atual = temAnexo2 ? String(atual.anexo2).trim() : '';
      const campoAnexo = anexoAtual && !mesmo(anexoAtual, ped.anexo1) && temAnexo2 && (!anexo2Atual || mesmo(anexo2Atual, ped.anexo1)) ? 'anexo2' : 'anexo1';
      const conflitoAnexo = campoAnexo === 'anexo1' && !!(anexoAtual && !mesmo(anexoAtual, ped.anexo1));
      const conflitoProg = !!(prog && progAtual && progAtual !== prog);
      if (conflitoAnexo) conflitos.push('Anexo 1 atual: ' + anexoAtual + (temAnexo2 ? '; Anexo 2 atual: ' + anexo2Atual : ''));
      if (conflitoProg) conflitos.push('programa atual: ' + progAtual);
      // v5.108.0 (usuario 30/11/2026: "preciso que ao menos o programa seja salvo"): problema SO no Anexo 1 (PDF nao existe,
      // ou o item ja tem outro Anexo 1) e o item sem programa (ou com o mesmo) -> grava so o Codigo do programa e o pedido
      // continua na fila (erro / conflito) para revisar o Anexo 1. Item com OUTRO programa: continua pedindo confirmacao.
      const soAnexo = (c.erroAnexo || (conflitoAnexo && !bruto.confirmado)) && !(conflitoProg && !bruto.confirmado);
      if (soAnexo && prog) {
        const st = c.erroAnexo ? 'erro' : 'conflito', motivo = c.erroAnexo || conflitos.join('; ');
        if (progAtual === prog) {
          return await marcar(arq, Object.assign(bruto, { status: st, atual: { anexo1: anexoAtual, programa: progAtual }, erro: motivo + ' (o item ja tem o programa ' + prog + '; falta so o Anexo 1)' }));
        }
        if (cfg.simular) { log('[SIMULAR] gravaria so o programa no item ' + ped.item + ': ' + prog + ' (' + motivo + ')'); return 'simulado'; }
        await argus.gravarItem(ped.item, { programa: prog });
        const dep = await argus.lerItem(ped.item);
        if (!dep || semZero(dep.programa) !== prog) {
          return await marcar(arq, Object.assign(bruto, { status: 'erro', erro: motivo + '; tentou gravar so o programa, mas a releitura do ARGUS nao confere' }));
        }
        if (typeof cfg.auditoria === 'function') {
          try { cfg.auditoria({ item: ped.item, antes: { anexo1: anexoAtual, programa: progAtual }, depois: { programa: prog }, em: agora() }); } catch (e) { log('auditoria: ' + e.message); }
        }
        return await marcar(arq, Object.assign(bruto, { status: st, programaGravado: agora(), atual: { anexo1: anexoAtual, programa: prog }, erro: motivo + ' (programa ' + prog + ' JA GRAVADO; falta so o Anexo 1)' }));
      }
      if (c.erroAnexo) return await marcar(arq, Object.assign(bruto, { status: 'erro', erro: c.erroAnexo }));
      if (conflitos.length && !bruto.confirmado) {
        return await marcar(arq, Object.assign(bruto, { status: 'conflito', atual: { anexo1: anexoAtual, programa: progAtual }, erro: conflitos.join('; ') }));
      }

      const campos = {};
      campos[campoAnexo] = ped.anexo1;
      if (prog) campos.programa = prog;
      if (cfg.simular) { log('[SIMULAR] gravaria item ' + ped.item + ': ' + JSON.stringify(campos)); return 'simulado'; }

      await argus.gravarItem(ped.item, campos);
      const depois = await argus.lerItem(ped.item);
      if (!depois || !mesmo(depois[campoAnexo], ped.anexo1) || (prog && semZero(depois.programa) !== prog)) {
        return await marcar(arq, Object.assign(bruto, { status: 'erro', erro: 'gravou, mas a releitura do ARGUS nao confere' }));
      }
      if (typeof cfg.auditoria === 'function') {
        try { cfg.auditoria({ item: ped.item, antes: { anexo1: anexoAtual, anexo2: anexo2Atual, programa: progAtual }, depois: campos, em: agora() }); } catch (e) { log('auditoria: ' + e.message); }
      }
      await fsp.mkdir(feitos, { recursive: true });
      const fim = Object.assign(bruto, { status: 'feito', gravado: agora(), estacao: cfg.estacao || '' });
      if (campoAnexo === 'anexo2') fim.gravadoNoAnexo = 2;
      delete fim.erro;
      await gravarJsonA(path.join(feitos, path.basename(arq)), fim);
      await fsp.unlink(arq);
      log('feito: ' + path.basename(arq) + (campoAnexo === 'anexo2' ? ' (PDF no Anexo 2; Anexo 1 ja ocupado)' : ''));
      return 'feito';
    } catch (e) {
      try { const b = await lerJsonA(arq); return await marcar(arq, Object.assign(b, { status: 'erro', erro: e.message })); } catch (e2) { log('erro em ' + arq + ': ' + e.message); return 'erro'; }
    } finally {
      await soltarLock(lk);
    }
  }

  async function marcar(arq, obj) {
    obj.atualizado = agora();
    if (cfg.simular) { log('[SIMULAR] ' + path.basename(arq) + ' -> ' + obj.status + (obj.erro ? ' (' + obj.erro + ')' : '')); return obj.status; }
    await gravarJsonA(arq, obj);
    log(path.basename(arq) + ' -> ' + obj.status + (obj.erro ? ' (' + obj.erro + ')' : ''));
    return obj.status;
  }

  const ehPedido = n => /^\d+_[\w-]+\.json$/i.test(n);
  function listar() {
    if (!fs.existsSync(cfg.pasta)) return [];
    return fs.readdirSync(cfg.pasta).filter(ehPedido).map(n => path.join(cfg.pasta, n));
  }
  async function listarA() {
    let nomes;
    try { nomes = await fsp.readdir(cfg.pasta); } catch (e) { if (e.code === 'ENOENT') return []; throw e; }
    return nomes.filter(ehPedido).map(n => path.join(cfg.pasta, n));
  }

  // Uma varredura. Nunca roda duas ao mesmo tempo.
  async function varrer() {
    if (rodando) {
      deNovo = true;
      if (!avisouPresa && Date.now() - inicioVarredura > cfg.presaMs) {
        avisouPresa = true;
        log('varredura esperando o W: ha ' + Math.round((Date.now() - inicioVarredura) / 60000) + ' min (rede lenta ou fora?). O Kuru segue normal; a fila continua sozinha quando o W: voltar.');
      }
      return [];
    }
    rodando = true; inicioVarredura = Date.now(); avisouPresa = false;
    const res = [];
    try {
      do {
        deNovo = false;
        for (const arq of await listarA()) {
          let novo = false;
          try { novo = Date.now() - (await fsp.stat(arq)).mtimeMs < cfg.esperaArquivoMs; } catch (e) { continue; }
          if (novo) { deNovo = true; continue; }
          res.push({ pedido: path.basename(arq), resultado: await aplicar(arq) });
        }
        if (deNovo) await new Promise(r => setTimeout(r, cfg.esperaArquivoMs));
      } while (deNovo && timer);
    } catch (e) {
      log('varredura: ' + e.message);
    } finally {
      rodando = false;
    }
    return res;
  }

  // Botao Reprocessar: volta para pendente (com confirmar=true aceita trocar o que ja estava no cadastro).
  function reprocessar(nome, confirmar) {
    const arq = path.join(cfg.pasta, path.basename(nome));
    const b = lerJson(arq);
    b.status = 'pendente';
    delete b.erro; delete b.atual;
    if (confirmar) b.confirmado = true;
    gravarJson(arq, b);
  }
  // Botao Descartar: move para feitos\ como descartado (nao apaga).
  function descartar(nome) {
    const arq = path.join(cfg.pasta, path.basename(nome));
    const b = lerJson(arq);
    b.status = 'descartado'; b.descartado = agora();
    fs.mkdirSync(feitos, { recursive: true });
    gravarJson(path.join(feitos, path.basename(arq)), b);
    fs.unlinkSync(arq);
  }

  function iniciar() {
    if (timer) return;
    timer = setInterval(() => { varrer(); }, cfg.intervaloMs);
    try {
      watcher = fs.watch(cfg.pasta, () => { setTimeout(() => { varrer(); }, cfg.esperaArquivoMs); });
      watcher.on('error', e => { log('watch: ' + e.message); try { watcher.close(); } catch (e2) { /* */ } watcher = null; });
    } catch (e) { log('watch indisponivel (fica so a varredura): ' + e.message); }
    varrer();
  }
  function parar() {
    if (timer) { clearInterval(timer); timer = null; }
    if (watcher) { try { watcher.close(); } catch (e) { /* */ } watcher = null; }
  }

  return { iniciar, parar, varrer, listar, reprocessar, descartar, conferir, config: cfg };
}

module.exports = { criarFila };
