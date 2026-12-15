# Medidas da peça pelo WhatsApp (Kuru) — v5.258.0

Este guia é para quem mantém o **Kuru Nuvem**. O pessoal do **PCP**, que separa o material, precisa olhar a OP e o desenho,
mas não tem muita prática com desenho técnico. Com este módulo, eles mandam uma mensagem para o Kuru no WhatsApp e recebem
as medidas explicadas em português simples.

```
PCP:  medidas OP 12345
Kuru: 📏 *Medidas – OP 12345*
      Item 46110 · Programa 047003
      Peça: *PSG 101*  ·  Material: *POM (poliacetal)*

      • Furo (Ø interno): *120 mm*
      • Por fora (Ø externo): *125 mm*
      • Altura: *14,9 mm*
      _(medidas do desenho; peça com aperto ou folga sai um pouco maior ou menor da máquina)_

      🧱 Separar: *tubo de POM (poliacetal) 110 × 130 mm* (furo 110, por fora 130)
      📦 Quantidade da OP: 50 pç
      📄 Desenho: I:\DESENHOS\PSG 101\...\PSG 101 (120 X 125 X 14.9) 47003.pdf
```

Mensagens que o módulo entende (com ou sem acento e em maiúsculas ou minúsculas):

| Mensagem | O que faz |
|---|---|
| `medidas OP 12345` / `medida da op: 12345` | Busca a OP no ARGUS (função `lerOP` do Kuru) e o programa dela |
| `medidas programa 46198` / `medidas prog 046198` | Busca direto pelo número do programa |
| `medidas 12345` | Tenta como OP e, se não achar, como programa |
| `medidas` | Manda a ajuda (o que é Ø, furo, por fora, altura) |
| qualquer outra mensagem | `null`: o módulo não responde, e o Kuru segue como sempre |

## De onde vêm as medidas (só leitura)

1. `SIMULADOR CNC\Historico\Historico Simulador CNC.csv` (desde a 5.289.0; se ainda não estiver lá, lê o antigo em `Programas_CNC`): programas salvos pelo Simulador, com perfil, medidas, material, bucha,
   peças por ciclo e PDF. Desde a v5.259.0 também traz a coluna **Medidas reais**, com a medida da peça usinada já com aperto
   ou folga. Na gaxeta PSH 106 100 × 120 × 12, por exemplo, a peça sai com 98,5 × 121,5 × 12. A resposta mostra a nominal
   (a da OP) e a real, dizendo quanto ficou maior ou menor.
   Para os programas salvos **antes** da v5.259.0, a medida real está em `SIMULADOR CNC\Historico\Medidas reais.csv` (ou no antigo `Programas_CNC`)
   (`Programa;Medidas reais;Fonte`). São 871 programas, recalculados pelo Simulador em 14/12/2026 com os dados do formulário
   guardados no histórico. Ficaram de fora os perfis de conjunto e os programas salvos antes de a regra de aperto do perfil mudar.
   Programas antigos do Fast Seal e do MCS, que não estão no histórico (v5.261.0): a medida real sai dos **movimentos do `.PIT`**.
   Em cada altura, o bot pega o menor Ø que as ferramentas de fora deixaram e o maior que as de dentro deixaram. Face, frontal,
   faca e bedame não entram. Com o cabeçalho cortado (`%PSE105-P 130.000/140`), a altura vem do primeiro corte da faca.
   A resposta avisa que a medida é "tirada do programa antigo, pode variar uns décimos" e arredonda para 0,1 mm.
   Guia, arruela e PSO não têm aperto: a resposta usa a nominal. Quando o programa não dá para ler com segurança (formato antigo
   T2D2/T2D12 com G159, ou cabeçalho sem as medidas), o bot manda conferir no desenho em vez de arriscar um número.
   Conferido com 854 programas de medida conhecida: as gaxetas batem dentro de 0,06 mm (PSE 108 90/90, PSH 106 50/51,
   PSE 106 31/31, PSH 117 29/30). No PSR 102 o furo sai 0,2 a 0,3 mm menor, porque o lábio é cortado com a ponta da ferramenta.
2. Cabeçalho do `.PIT` (`%PERFIL d/D/h`, `;MEDIDAS:`, `;MATERIAL:`, `;BUCHA AxB`, `TUBE a/b`) e nome do arquivo
   (`046198 164X205.PIT` = bucha 164 × 205). Isso cobre os programas antigos do Fast Seal.
3. O que o ARGUS devolver da OP: descrição do item e caminho do Anexo 1 com `(d X D X h)`.

O módulo **não grava nada**: nem na pasta da rede (I:), nem no ARGUS. Ele usa só `fs` e `path` do Node e não importa nada do Kuru.
Se a pasta da rede não responder em 20 s, a resposta é "tente de novo em 1 minuto", e o bot não fica travado.

## Arquivos

| Arquivo | O que é |
|---|---|
| `medidasPeca.js` | O módulo. **Copiar o arquivo inteiro, sem editar.** |
| `teste-medidas.js` | Teste com uma pasta temporária e um ARGUS de mentira. Tem que dar **`TESTE OK`**. |

```bash
node --check medidasPeca.js
```

```bash
node teste-medidas.js
```

Para ver respostas reais lendo a pasta da rede (só leitura):

```bash
node teste-medidas.js --real 47003 "medidas programa 20000"
```

## Como ligar no Kuru

### 1. A OP no ARGUS (adaptador)
Use a rotina que o Kuru já tem para ler a OP. Não abra conexão nova e não coloque senha no código.

```js
// devolve null se a OP nao existe. Os nomes abaixo sao EXEMPLOS: use os reais do Kuru.
const medidasArgus = {
  async lerOP(op) {
    const o = await kuruArgus.buscarOP(op);                    // <- rotina existente do Kuru
    if (!o) return null;
    const it = await kuruArgus.buscarItemCatalogo(o.ITEM);      // <- a mesma do Catálogo de Itens
    return {
      item: o.ITEM,                                             // codigo do item
      programa: o.PROGRAMA || (it && it.CODIGO_PROGRAMA) || '', // programa da OP ou do item (PS_ID_CODPROGRAMA)
      descricao: it ? it.DESCRICAO : '',                        // ex.: "PSG 101 (120 X 125 X 14.9)"
      quantidade: o.QUANTIDADE,
      anexo1: it ? it.ANEXO1 || '' : '',                        // PDF do desenho
      anexo2: it ? it.ANEXO2 || '' : ''
    };
  }
};
```

Sem `lerOP`, o módulo funciona só com o número do programa. Quando alguém pedir por OP, ele responde que a consulta por OP
ainda não está ligada.

### 2. Criar uma vez, no processo principal

```js
let medidas = null;
try {
  const { criarMedidas } = require('./medidasPeca.js');
  medidas = criarMedidas({ argus: medidasArgus, log: msg => registrarLog('medidas', msg) });
} catch (e) { registrarLog('medidas', 'nao iniciou: ' + e.message); }
```

### 3. Na chegada de cada mensagem do WhatsApp
Coloque isto **antes** das outras respostas automáticas do Kuru. Se o módulo devolver `null`, siga como hoje.

```js
try {
  const r = medidas && await medidas.responder(textoDaMensagem);
  if (r) {
    await enviarTexto(contato, r.texto);                          // <- funcao do Kuru que ja manda mensagem
    if (r.desenho) await enviarArquivo(contato, r.desenho);       // opcional: manda o PDF do desenho junto
    return;                                                       // mensagem respondida
  }
} catch (e) { registrarLog('medidas', e.message); }
// ... resto do tratamento de mensagens do Kuru, sem mudar nada
```

Se quiser, restrinja `contato` aos números do PCP.

### Outras funções

| Chamada | Devolve |
|---|---|
| `await medidas.consultar({ op })` ou `({ programa })` | Objeto com `perfil`, `medidas [furo, fora, altura]`, `material`, `bucha [furo, fora]` (furo 0 = barra maciça), `pecasCiclo`, `desenho`, `quantidade`, `item` ou `erro`. Serve para uma tela do Kuru. |
| `medidas.AJUDA` | O texto de ajuda |

## Teste de aceite

1. `node teste-medidas.js`: tem que dar **TESTE OK**.
2. No WhatsApp, mandar `medidas programa 47003`. A resposta tem que trazer PSG 101, 120 / 125 / 14,9 e o tubo 110 × 130.
3. Mandar `medidas OP <uma OP do dia>` e conferir com o desenho e o cadastro.
4. Mandar `bom dia`: o módulo não pode responder.
5. Desligar a rede (I: fora) e mandar `medidas programa 47003`. A resposta tem que ser "tente de novo", sem travar o Kuru.
