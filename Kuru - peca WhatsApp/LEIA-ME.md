# Peça pela mensagem do WhatsApp (Kuru) — v5.356.1

Este guia é para quem mantém o **Kuru Nuvem**. A pessoa manda a medida no WhatsApp e o Kuru responde com um link que abre o
Simulador com a peça já preenchida e gerada. **Quem confere e toca em 💾 Salvar é a pessoa**: o Kuru não gera nem grava programa.

```
Pessoa:  PSE 105 100x120x12 PU
Kuru:    📲 *PSE 105* · PU
         • Ø interno: *100 mm*
         • Ø externo: *120 mm*
         • Altura: *12 mm*

         Abra, confira o desenho e toque em 💾 Salvar:
         https://…github.io/Fast-Seal-Creator-5/#peca=PSE%20105%20100x120x12%20PU
```

## O que a mensagem pode ter

| Parte | Exemplos |
|---|---|
| Perfil (no começo) | `PSE 105`, `psh106`, `PSE 102 R`, `PSH 110 30°`, `arruela`, `tarugo`, `o-ring`, `dual seal` |
| Medidas (Ø int × Ø ext × altura) | `100x120x12`, `100/120/12`, `interno 100 externo 120 altura 12` |
| Medidas de outros perfis | PSO 109: `47,22 x 3,53` (Ø int × secção) · tarugo: `30x10` (Ø × altura) · PSR 211: `corpo 6,5` · PSG 103: `rebaixo 54x4` |
| Material | `PU`, `NBR`, `viton`, `teflon`, `teflon com bronze`, `POM`, `nylon`… |
| Opcionais | `bucha 95x130`, `3 por ciclo`, `rpt 5`, `50 pç`, `item 46110`, `medidas do alojamento` |

O que falta ou não deu para entender **não é inventado**: o Kuru avisa, e o Simulador abre a janela com o campo em amarelo.
Uma peça por mensagem. Medidas em milímetros.

## Como ligar

```js
const { pecaWhatsApp } = require("./pecaWhatsApp.js");

// ao receber uma mensagem de texto, depois do módulo "medidas":
const resposta = pecaWhatsApp(mensagem.texto, {
  numero: mensagem.numero,
  autorizados: ["55DDDNUMERO"],                    // SÓ este número é atendido. Sem a lista, não responde a ninguém
  linkPC: false                                    // true = manda também o link http://localhost:8765 (PC da empresa)
});
if (resposta) await enviar(mensagem.numero, resposta);   // null = não é pedido de peça: o Kuru segue como sempre
```

**Só o número autorizado pede peça** (pedido do usuário, 22/12/2026). O número fica na configuração do Kuru, **nunca neste
repositório, que é público**. Em grupo, `numero` é o telefone de **quem escreveu**, não o do grupo. Se o Kuru receber um código
(`…@lid`) no lugar do telefone, troque pelo telefone antes: com o código o módulo não responde. Responda no privado, não no grupo.

O módulo não usa rede, banco nem arquivos. A medida vai depois do `#` do link, parte que o navegador não envia ao site.

## No celular de quem usa
- Para salvar, o celular precisa do token em **📤 Fila → ⚙ Nuvem da fila** (uma vez), no **mesmo navegador** em que o link abre.
- O 💾 Salvar guarda na fila; um PC da empresa grava na rede (confere a cada 10 minutos).

## Teste

```bash
node teste-peca.js
```

Tem que dar **`TESTE OK`**. O leitor da mensagem é o mesmo do `Simulador CNC.html`; se mudar um, mude o outro (o teste confere).
