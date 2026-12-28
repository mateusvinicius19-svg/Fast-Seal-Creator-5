'use strict';
// Teste do filaPedidosArgus.js numa pasta temporaria, com um ARGUS de mentira (nao toca no W: nem no ARGUS).
// Rodar:  node teste-fila.js      -> tem que terminar com "TESTE OK"
const fs = require('fs'), path = require('path'), os = require('os'), assert = require('assert');
const { criarFila } = require('./filaPedidosArgus.js');
(async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), 'fila-')), q = path.join(raiz, 'fila'), progs = path.join(raiz, 'progs');
  fs.mkdirSync(q); fs.mkdirSync(progs);
  const pdf = path.join(raiz, 'a.pdf'); fs.writeFileSync(pdf, 'x'); fs.writeFileSync(path.join(progs, '046198.PIT'), 'x');
  const velho = f => { const t = new Date(Date.now() - 10000); fs.utimesSync(f, t, t); };
  const ped = (nome, o) => { const f = path.join(q, nome); fs.writeFileSync(f, '﻿' + JSON.stringify(Object.assign({ status: 'pendente' }, o))); velho(f); };
  ped('46110_046198.json', { item: '46110', programa: '046198', anexo1: pdf });          // normal
  ped('24119_046198.json', { item: '24119', programa: '046198', anexo1: pdf });          // item ja tem outro programa
  ped('1_046199.json', { item: '1', programa: '046199', anexo1: pdf });                  // .PIT nao existe
  ped('2_sem-programa.json', { item: '2', programa: '', anexo1: path.join(raiz, 'x.pdf') }); // PDF nao existe
  fs.writeFileSync(path.join(q, '3_x.json'), '{quebrado'); velho(path.join(q, '3_x.json')); // JSON quebrado
  const db = { '46110': {}, '24119': { programa: '25650' }, '1': {} };
  const argus = { lerItem: async i => (db[i] ? Object.assign({}, db[i]) : null), gravarItem: async (i, c) => { Object.assign(db[i], c); } };
  const res = r => Object.fromEntries(r.map(x => [x.pedido, x.resultado]));

  // 1) modo simular: nada muda
  let f = criarFila({ pasta: q, pastaProgramas: progs, argus });
  let r = res(await f.varrer());
  assert.strictEqual(r['46110_046198.json'], 'simulado');
  assert.strictEqual(r['24119_046198.json'], 'conflito');
  assert.strictEqual(r['1_046199.json'], 'erro');
  assert.strictEqual(r['2_sem-programa.json'], 'erro');
  assert.deepStrictEqual(db['46110'], {});
  assert.strictEqual(fs.existsSync(path.join(q, 'feitos')), false);

  // 2) modo real
  const aud = [];
  f = criarFila({ pasta: q, pastaProgramas: progs, argus, simular: false, auditoria: a => aud.push(a) });
  r = res(await f.varrer());
  assert.strictEqual(r['46110_046198.json'], 'feito');
  assert.deepStrictEqual(db['46110'], { anexo1: pdf, programa: '46198' });
  assert.strictEqual(db['24119'].programa, '25650');                         // conflito nao sobrescreve
  assert.ok(fs.existsSync(path.join(q, 'feitos', '46110_046198.json')));
  assert.ok(fs.existsSync(path.join(q, '3_x.json.invalido')));               // JSON quebrado guardado, fora da fila
  assert.strictEqual(lerStatus(q, '24119_046198.json'), 'conflito');
  assert.strictEqual(aud.length, 1);

  // 3) Reprocessar com confirmacao troca o programa do 24119
  f.reprocessar('24119_046198.json', true);
  fs.readdirSync(q).filter(n => n.endsWith('.json')).forEach(n => velho(path.join(q, n)));
  r = res(await f.varrer());
  assert.strictEqual(r['24119_046198.json'], 'feito');
  assert.strictEqual(db['24119'].programa, '46198');
  assert.strictEqual(r['1_046199.json'], 'ignorado');                        // erro nao fica tentando em loop

  // 4) Descartar move para feitos\ (nao apaga)
  f.descartar('2_sem-programa.json');
  assert.ok(fs.existsSync(path.join(q, 'feitos', '2_sem-programa.json')));

  // 5) v5.87.0: W: lento (cada acesso demora 0,4 s) -> a varredura espera, mas o Kuru (o resto do programa) nao trava
  ped('46111_046198.json', { item: '46110', programa: '046198', anexo1: pdf });
  const fsp = fs.promises, orig = {};
  for (const k of ['readdir', 'readFile', 'writeFile', 'stat', 'access', 'rename', 'unlink', 'mkdir']) {
    orig[k] = fsp[k]; fsp[k] = (...a) => new Promise(ok => setTimeout(ok, 400)).then(() => orig[k].apply(fsp, a));
  }
  let pior = 0, ult = Date.now();
  const tic = setInterval(() => { const t = Date.now(); pior = Math.max(pior, t - ult); ult = t; }, 20);
  const t0 = Date.now();
  r = res(await f.varrer());
  clearInterval(tic); Object.assign(fsp, orig);
  assert.strictEqual(r['46111_046198.json'], 'feito');
  assert.ok(Date.now() - t0 > 2000, 'o W: lento nao foi simulado');
  assert.ok(pior < 300, 'o Kuru travou ' + pior + ' ms esperando o W:');
  // 6) v5.88.0: programa com sufixo no nome ("046300 50X70.PIT") vem em "arquivoPrograma"
  fs.writeFileSync(path.join(progs, '046300 50X70.PIT'), 'x'); db['7'] = {};
  ped('7_046300.json', { item: '7', programa: '046300', arquivoPrograma: '046300 50X70.PIT', anexo1: pdf });
  ped('8_046300.json', { item: '7', programa: '046300', anexo1: pdf });   // sem o campo: procura 046300.PIT e nao acha
  r = res(await f.varrer());
  assert.strictEqual(r['7_046300.json'], 'feito');
  assert.strictEqual(db['7'].programa, '46300');
  assert.strictEqual(r['8_046300.json'], 'erro');
  // 7) v5.108.0: problema so no Anexo 1 -> grava ao menos o programa (item sem programa); item com OUTRO programa nao muda
  db['9'] = { anexo1: 'outro.pdf' }; db['10'] = {}; db['11'] = { anexo1: 'outro.pdf', programa: '25650' };
  ped('9_046198.json', { item: '9', programa: '046198', anexo1: pdf });                              // ja tem outro Anexo 1
  ped('10_046198.json', { item: '10', programa: '046198', anexo1: path.join(raiz, 'nao.pdf') });     // PDF nao existe
  ped('11_046198.json', { item: '11', programa: '046198', anexo1: pdf });                             // outro Anexo 1 e outro programa
  r = res(await f.varrer());
  assert.strictEqual(r['9_046198.json'], 'conflito');
  assert.deepStrictEqual(db['9'], { anexo1: 'outro.pdf', programa: '46198' });
  assert.strictEqual(r['10_046198.json'], 'erro');
  assert.deepStrictEqual(db['10'], { programa: '46198' });
  assert.strictEqual(r['11_046198.json'], 'conflito');
  assert.deepStrictEqual(db['11'], { anexo1: 'outro.pdf', programa: '25650' });
  const j9 = JSON.parse(fs.readFileSync(path.join(q, '9_046198.json'), 'utf8'));
  assert.ok(j9.programaGravado && /JA GRAVADO/.test(j9.erro));
  // ... e depois "Confirmar troca" grava o Anexo 1 tambem
  f.reprocessar('9_046198.json', true); velho(path.join(q, '9_046198.json'));
  r = res(await f.varrer());
  assert.strictEqual(r['9_046198.json'], 'feito');
  assert.deepStrictEqual(db['9'], { anexo1: pdf, programa: '46198' });
  // 8) v5.124.0: Anexo 1 ocupado por outro PDF -> usa o Anexo 2 (se o adaptador devolve anexo2 e ele esta livre)
  db['12'] = { anexo1: 'outro.pdf', anexo2: '' };                                   // Anexo 2 livre
  db['13'] = { anexo1: 'outro.pdf', anexo2: 'mais-um.pdf' };                        // os dois ocupados
  db['14'] = { anexo1: 'outro.pdf', anexo2: '', programa: '25650' };                // Anexo 2 livre, mas OUTRO programa
  db['15'] = { anexo1: pdf, anexo2: '' };                                           // Anexo 1 ja e este PDF
  ped('12_046198.json', { item: '12', programa: '046198', anexo1: pdf });
  ped('13_046198.json', { item: '13', programa: '046198', anexo1: pdf });
  ped('14_046198.json', { item: '14', programa: '046198', anexo1: pdf });
  ped('15_046198.json', { item: '15', programa: '046198', anexo1: pdf });
  r = res(await f.varrer());
  assert.strictEqual(r['12_046198.json'], 'feito');
  assert.deepStrictEqual(db['12'], { anexo1: 'outro.pdf', anexo2: pdf, programa: '46198' });
  assert.strictEqual(JSON.parse(fs.readFileSync(path.join(q, 'feitos', '12_046198.json'), 'utf8')).gravadoNoAnexo, 2);
  assert.strictEqual(r['13_046198.json'], 'conflito');                       // os dois ocupados: grava so o programa (5.108.0)
  assert.deepStrictEqual(db['13'], { anexo1: 'outro.pdf', anexo2: 'mais-um.pdf', programa: '46198' });
  assert.strictEqual(r['14_046198.json'], 'conflito');                       // outro programa continua pedindo confirmacao
  assert.deepStrictEqual(db['14'], { anexo1: 'outro.pdf', anexo2: '', programa: '25650' });
  f.reprocessar('14_046198.json', true); velho(path.join(q, '14_046198.json'));
  r = res(await f.varrer());
  assert.strictEqual(r['14_046198.json'], 'feito');                          // confirmado: Anexo 2 + programa novo
  assert.deepStrictEqual(db['14'], { anexo1: 'outro.pdf', anexo2: pdf, programa: '46198' });
  assert.strictEqual(r['15_046198.json'], undefined);                         // ja tinha saido como feito na varredura anterior
  assert.deepStrictEqual(db['15'], { anexo1: pdf, anexo2: '', programa: '46198' });

  // 9) v5.404.0: programa com letra (166A)
  fs.writeFileSync(path.join(progs, '000166A.PIT'), 'x');
  db['16'] = {}; db['17'] = { programa: '166A' }; db['18'] = { programa: '166' };
  for (const i of ['16', '17', '18']) ped(i + '_000166A.json', { item: i, programa: '000166A', anexo1: pdf, arquivoPrograma: '000166A.PIT' });
  r = res(await f.varrer());
  assert.strictEqual(r['16_000166A.json'], 'feito');
  assert.strictEqual(db['16'].programa, '166A');
  assert.strictEqual(r['17_000166A.json'], 'feito');
  assert.strictEqual(r['18_000166A.json'], 'conflito');                      // 166 e 166A sao programas diferentes: pergunta
  assert.strictEqual(db['18'].programa, '166');
  db['20'] = { programa: '46198.' }; ped('20_046198.json', { item: '20', programa: '046198', anexo1: pdf });
  r = res(await f.varrer());
  assert.strictEqual(r['20_046198.json'], 'feito');                          // ponto no fim (PCP) nao conta

  // 10) v5.405.0: o mesmo PDF escrito com outra letra / caminho da rede nao vai repetido para o Anexo 2
  const pd = path.join(raiz, 'DESENHOS', 'PSA 108', 'b.pdf'); fs.mkdirSync(path.dirname(pd), { recursive: true }); fs.writeFileSync(pd, 'x');
  if (path.sep === '\\') {
    db['19'] = { anexo1: 'I:\\PROJETOS\\DESENHOS\\PSA 108\\b.pdf', anexo2: '', programa: '46198' };
    ped('19_046198.json', { item: '19', programa: '046198', anexo1: pd });
    r = res(await f.varrer());
    assert.strictEqual(r['19_046198.json'], 'feito');
    assert.strictEqual(db['19'].anexo2, '');
  }
  fs.rmSync(raiz, { recursive: true, force: true });
  console.log('TESTE OK');
})().catch(e => { console.error('TESTE FALHOU:', e.message); process.exit(1); });
function lerStatus(q, n) { return JSON.parse(fs.readFileSync(path.join(q, n), 'utf8').replace(/^﻿/, '')).status; }
