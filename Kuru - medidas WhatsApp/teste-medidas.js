'use strict';
// Teste do medidasPeca.js com pasta temporaria e ARGUS de mentira (nao toca na pasta da rede nem no ARGUS).
//   node teste-medidas.js            -> tem que terminar com TESTE OK
//   node teste-medidas.js --real 47003 "medidas programa 20000"   -> so LE a pasta da rede de verdade e mostra a resposta
const fs = require('fs'), os = require('os'), path = require('path'), assert = require('assert');
const { criarMedidas } = require('./medidasPeca.js');

async function real(args) {
  const m = criarMedidas({ log: console.log });
  for (const a of args) { const r = await m.responder(/\D/.test(a) ? a : 'medidas programa ' + a); console.log('\n> ' + a + '\n' + (r ? r.texto : '(nao respondeu)')); }
}

async function teste() {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), 'medidas-'));
  const prog = path.join(raiz, 'Programas_CNC'); fs.mkdirSync(prog);
  const latin1 = s => Buffer.from(s, 'latin1');
  // historico do Simulador (Windows-1252); 5.289.0: mora em SIMULADOR CNC\\Historico (o Medidas reais.csv fica no Programas_CNC
  // para testar a reserva: arquivo que ainda nao foi copiado e lido do lugar antigo)
  const hist = path.join(raiz, 'SIMULADOR CNC', 'Historico'); fs.mkdirSync(hist, { recursive: true });
  fs.writeFileSync(path.join(hist, 'Historico Simulador CNC.csv'), latin1([
    'Data;Programa;Perfil;Nominais;Comentario;Pecas/ciclo;Custo peca (R$);Material;Bucha I;Bucha E;Maquina;Arquivo Fagor;Arquivo MCS;Desenho;Parametros;Medidas reais',
    '14-Dez-2026 07:08;047003 110X130;PSG 101;100.000/105.000/10.000;;1;1;POM (poliacetal);100.000;120.000;FAGOR 1;047003 110X130.PIT;;;',
    '14-Dez-2026 07:09;047003 110X130;PSG 101;120.000/125.000/14.900;;1;22,64;POM (poliacetal);110.000;130.000;FAGOR 1 / MCS 500;047003 110X130.PIT;47003 110X130.txt;DESENHOS\\PSG 101\\PSG 101 (120 X 125 X 14.9) 47003\\PSG 101 (120 X 125 X 14.9) 47003.pdf;"{""type"":""psg101""}";120.000/125.000/14.900',
    '14-Dez-2026 07:20;047010;PSA 108 (ciclo 4 pç);20.000/30.000/2.000;;4;0,5;PU;0.000;35.000;FAGOR 1 / MCS 500;047010.PIT;;;',
    '14-Dez-2026 07:30;047011;PSG 101;70.000/76.000/10.000;;1;;Celeron (T2D54 · T2D64 · T6D16);;;FAGOR 1;047011.PIT;;;',
    '08-Dez-2026 09:34;046885 114X142;PSH106-P;130.000/140.000/7.000;;1;;PU;114.000;142.000;FAGOR 1 / MCS 500;046885 114X142.PIT;;;',
    '20-Nov-2026 10:00;11842 30X40;PSA 108;33.710/38.070/1.350;;1;;PU;30.000;40.000;FAGOR 1;11842 30X40.PIT;;;',
    '14-Dez-2026 08:00;047020 95X125;PSH 106;100.000/120.000/12.000;;1;5,10;PU;95.000;125.000;FAGOR 1 / MCS 500;047020 95X125.PIT;;;;98.500/121.500/12.000'
  ].join('\r\n') + '\r\n'));
  // 5.260.0: medida real dos programas salvos antes da 5.259.0
  fs.writeFileSync(path.join(prog, 'Medidas reais.csv'), 'Programa;Medidas reais;Fonte\r\n011842;33.710/38.070/1.350;recalculado 14/12/2026\r\n046885;128.500/141.500/7.000;recalculado 14/12/2026\r\n');
  // .PIT de varios jeitos (cabecalhos reais do Programas_CNC)
  const pits = {
    '047003 110X130.PIT': '%PSG101 120.000/125.000/14.900,MX,\r\n;MATERIAL: POM\r\n;BUCHA 110X130\r\nG90\r\n',
    '020000.PIT': '%PSE 105BP 30X45X11.5,MX---,\r\n;PS05BP-1-PS_30.000/45.000/11.000\r\n;PERFIL: PS05BP-1-PS\r\n;MEDIDAS: 30.000/45.000/11.000\r\n;MATERIAL: USER DEFINED PU 22.000/49.000 - TUBE 22.000/49.000\r\nG90\r\n',
    '035000.PIT': '%PSH117-P 340.000/370,MX---,\r\n;MATERIAL: USER DEFINED PU 320.000/386.000 - TUBE 320.000/386.000\r\nG90\r\n',
    '046500.PIT': '%PSG101 70.000/76.000/10.000,MX,\r\n;MATERIAL: Celeron\r\n;BUCHA ----\r\nG90\r\n',
    '046198 164X205.PIT': '%,MX---,\r\nG90\r\n',
    // 5.261.0: programa antigo do Fast Seal (G41/G42 = contorno da peca): faceamento e externo com a MESMA T2D2, frontal com arco,
    // desbaste, labio externo a X61 (aperto), interno a X53, faca no fim
    '005900.PIT': ['%PSE 101 54X60X4.5,MX---,', ';T7D7 (EXTERNO) CUTA 93', 'G95', 'T2D2; (FACEAR) PECA 1', 'G0 X80 Z3', 'G1 Z-0.1 F.15', 'X40', 'G0 Z3',
      'T3D3; (FRONTAL) PECA 1', 'G0 X57 Z3', 'G1 Z-1.7', 'G0 Z3', 'X59.218', 'G1 Z0', 'G41 X58.219 Z-1.373', 'G3 X55.781 Z-1.373 R0.648', 'G0 Z3',
      'T2D2; (EXTERNo)PECA 1', 'G0 X63.5 Z3', 'G1 Z-5.9', 'X65', 'G0 Z3', 'X59.2', 'G1 Z0', 'G42 X61 Z-0.9', 'X59.5 Z-2.1', 'Z-4.3', 'X57.5 Z-5.3', 'Z-5.9', 'X64', 'G0 G40 Z3',
      'T2D12; (INTERNo) PECA 1', 'G0 X50 Z3', 'G1 Z-5.9', 'X48', 'G0 Z3', 'X55', 'G1 Z0', 'G41 X53 Z-0.9', 'X54.5 Z-2.1', 'Z-5.9', 'X50', 'G0 G40 Z3',
      'T5D5; (FACA)', 'G0 X70 Z-4.5', 'G1 X40', 'M30'].join('\r\n') + '\r\n',
    // guia antiga: sem aperto (a peca pronta fica na nominal)
    '001700.PIT': '%PSG 101 40X45X5.6 ,MX---,\r\nG95\r\nT7D7\r\nG0 X46 Z3\r\nG1 Z-6\r\n'
  };
  for (const [n, t] of Object.entries(pits)) fs.writeFileSync(path.join(prog, n), latin1(t));
  const pdf = path.join(raiz, 'DESENHOS', 'PSG 101', 'PSG 101 (120 X 125 X 14.9) 47003');
  fs.mkdirSync(pdf, { recursive: true }); fs.writeFileSync(path.join(pdf, 'PSG 101 (120 X 125 X 14.9) 47003.pdf'), 'pdf');

  const ops = {
    '12345': { item: '46110', programa: '47003', descricao: 'PSG 101 (120 X 125 X 14.9)', quantidade: 50 },
    '22222': { item: '40000', programa: '', descricao: 'VEDADOR (10 X 16 X 6)', anexo1: 'W:\\x\\VEDADOR (10 X 16 X 6) 46310.pdf' },
    '33333': { item: '40001', programa: '', descricao: 'PECA ESPECIAL' }
  };
  const argus = { async lerOP(op) { return ops[op] || null; } };
  const m = criarMedidas({ pastaProjetos: raiz, argus });
  const sem = criarMedidas({ pastaProjetos: raiz });
  let n = 0; const ok = (c, msg) => { assert.ok(c, msg); n++; };

  // 1. entender a mensagem
  ok(m.entender('bom dia') === null, '1a sem "medida" nao responde');
  ok(m.entender('Medidas da OP 12345').op === '12345', '1b OP');
  ok(m.entender('medida op: 12345').op === '12345', '1c OP com dois pontos');
  ok(m.entender('medidas programa 046198').programa === '046198', '1d programa');
  ok(m.entender('medidas prog. 47003').programa === '47003', '1e prog.');
  ok(m.entender('medidas 47003').qualquer === '47003', '1f so o numero');
  ok(m.entender('medidas').ajuda, '1g ajuda');
  ok((await m.responder('oi tudo bem')) === null, '1h outra mensagem: null');

  // 2. programa do Simulador: o historico mais recente manda
  let r = await m.responder('medidas programa 47003');
  ok(/Furo \(Ø interno\): \*120 mm\*/.test(r.texto), '2a furo 120 ' + r.texto);
  ok(/Por fora \(Ø externo\): \*125 mm\*/.test(r.texto), '2b fora 125');
  ok(/Altura: \*14,9 mm\*/.test(r.texto), '2c altura 14,9');
  ok(/tubo de POM \(poliacetal\) 110 × 130 mm/.test(r.texto), '2d tubo 110x130');
  ok(r.desenho && r.desenho.endsWith('47003.pdf'), '2e PDF existe e vai junto');
  ok(/sem aperto nem folga/.test(r.texto), '2f real igual a nominal: avisa que nao tem aperto');

  // 2b. gaxeta com aperto (PSH 106): a OP traz a nominal; mostra a real da peca usinada
  r = await m.responder('medidas programa 47020');
  ok(/Medida nominal \(a da OP\): 100 × 120 × 12 mm/.test(r.texto), '2g nominal ' + r.texto);
  ok(/Furo \(Ø interno\): \*98,5 mm\*  \(1,5 menor\)/.test(r.texto), '2h furo real 98,5');
  ok(/Por fora \(Ø externo\): \*121,5 mm\*  \(1,5 maior\)/.test(r.texto), '2i fora real 121,5');
  ok(/Altura: \*12 mm\*  \(igual\)/.test(r.texto), '2j altura igual');
  r = await m.responder('medidas programa 46885');
  ok(/\*128,5 mm\*  \(1,5 menor\)/.test(r.texto) && /\*141,5 mm\*  \(1,5 maior\)/.test(r.texto), '2k programa antigo: real pelo Medidas reais.csv ' + r.texto);
  r = await m.responder('medidas programa 5900');
  ok(/Medida nominal \(a da OP\): 54 × 60 × 4,5 mm/.test(r.texto) && /\*53 mm\*  \(1 menor\)/.test(r.texto) && /\*61 mm\*  \(1 maior\)/.test(r.texto) && /programa antigo/.test(r.texto), '2m programa antigo: real pelos movimentos ' + r.texto);
  r = await m.responder('medidas programa 1700');
  ok(/\*40 mm\*/.test(r.texto) && /sem aperto nem folga/.test(r.texto), '2n guia antiga: sem aperto ' + r.texto);
  r = await m.responder('medidas programa 11842');
  ok(/programa 011842/.test(r.texto) && /\*33,71 mm\*/.test(r.texto) && /sem aperto nem folga/.test(r.texto), '2l nome sem zeros na frente ' + r.texto);

  // 3. programa antigo: so o .PIT
  r = await m.responder('medidas programa 20000');
  ok(/\*PS05BP-1-PS\*/.test(r.texto) && /Material: \*PU\*/.test(r.texto), '3a perfil e material do .PIT ' + r.texto);
  ok(/\*30 mm\*/.test(r.texto) && /\*45 mm\*/.test(r.texto) && /\*11 mm\*/.test(r.texto), '3b medidas ;MEDIDAS:');
  ok(/tubo de PU 22 × 49 mm/.test(r.texto), '3c TUBE 22/49');
  r = await m.responder('medidas programa 35000');
  ok(/\*PSH117-P\*/.test(r.texto) && /não achei no programa/.test(r.texto) && /320 × 386/.test(r.texto), '3d cabecalho cortado: sem medidas, com tubo');
  r = await m.responder('medidas programa 46500');
  ok(/\*70 mm\*/.test(r.texto) && /Celeron/.test(r.texto) && !/Separar/.test(r.texto), '3e Celeron sem bucha');
  r = await m.responder('medidas programa 47011');
  ok(/Material: \*Celeron\*$/m.test(r.texto), '3e2 material sem as ferramentas ' + r.texto);
  r = await m.responder('medidas programa 46198');
  ok(/164 × 205/.test(r.texto), '3f bucha pelo nome do arquivo (busca na lista)');
  r = await m.responder('medidas programa 47010');
  ok(/barra maciça de PU Ø 35 mm/.test(r.texto) && /4 peças por ciclo/.test(r.texto), '3g tarugo e pecas por ciclo');
  r = await m.responder('medidas programa 99999');
  ok(/Não achei o programa 099999/.test(r.texto), '3h programa que nao existe');

  // 4. por OP (ARGUS de mentira)
  r = await m.responder('medidas OP 12345');
  ok(/OP 12345/.test(r.texto) && /Item 46110 · Programa 047003/.test(r.texto) && /Quantidade da OP: 50/.test(r.texto) && /\*120 mm\*/.test(r.texto), '4a OP completa ' + r.texto);
  r = await m.responder('medidas OP 22222');
  ok(/\*10 mm\*/.test(r.texto) && /\*16 mm\*/.test(r.texto) && /VEDADOR/.test(r.texto), '4b OP sem programa: medidas da descricao');
  r = await m.responder('medidas OP 33333');
  ok(/ainda não tem programa nem medidas/.test(r.texto), '4c OP sem nada');
  r = await m.responder('medidas OP 77777');
  ok(/Não achei a OP 77777/.test(r.texto), '4d OP que nao existe');
  r = await m.responder('medidas 47003');
  ok(/programa 047003/.test(r.texto) && /\*120 mm\*/.test(r.texto), '4e so o numero: nao e OP -> programa');
  r = await m.responder('medidas 12345');
  ok(/OP 12345/.test(r.texto), '4f so o numero: e OP');
  r = await sem.responder('medidas OP 12345');
  ok(/ainda não está ligada/.test(r.texto), '4g Kuru sem lerOP');

  // 5. W: que nao responde nao trava o bot
  const lento = criarMedidas({ pastaProjetos: raiz, limiteMs: 200, argus: { lerOP: () => new Promise(() => {}) } });
  r = await lento.responder('medidas OP 12345');
  ok(/Tente de novo/.test(r.texto), '5a limite de tempo');

  fs.rmSync(raiz, { recursive: true, force: true });
  console.log(n + ' conferencias\nTESTE OK');
}

const a = process.argv.slice(2);
(a[0] === '--real' ? real(a.slice(1)) : teste()).catch(e => { console.error('FALHOU: ' + e.message); process.exit(1); });
