# VEDADOR (100 X 116.5 X 2 X 6.5) — programa 46725, cód. interno 46591 (PTFE+GR, bucha 98 x 121, 1 operação)

Secção tirada do STL do Inventor (`W:\...\DESENHOS\VEDADOR\VEDADOR (100 X 116.5 X 2 X 6.5) 46725\`). **Altura do STL 6,8**
(o nome da pasta diz 6,5 — usuário: seguir o STL). **Z0 = face dos lábios / boca do canal**:
- lábio interno: Ø100,2 na face, chanfro 0,6 x 45° até Ø99, cone até Ø100,5 em Z −4, Ø100,5 até Z −6,55, chanfro até Ø100,788 (Z −6,8)
- canal frontal: Ø102,5 a Ø108,5 na boca (3 mm), fundo Z −4; **rebaixo** Ø102 de Z −0,5 até o fundo (0,25 por lado embaixo da borda do lábio interno)
- lábio externo: Ø109,8 na face, chanfro 0,6 x 45° até Ø111, cone até Ø110 em Z −4, Ø110 até Z −5, degrau até Ø116 / chanfro 0,25, Ø116,5 até Z −6,55, chanfro 0,25

| Arquivo | Onde foi gravado (01/12/2026) |
|---|---|
| `046725.PIT` | `Programas_CNC` (Fagor) |
| `46725.txt` | `Programas_CNC\MCS 500` (convertido pelo `fagorToMcs` do Simulador) |
| `VEDADOR (100 X 116.5 X 2 X 6.5) 46725.pdf` | `DESENHOS\VEDADOR\VEDADOR (100 X 116.5 X 2 X 6.5) 46725\` |

Cópias nesta pasta; `conferir 046725.html` = secção com os caminhos das ferramentas (G1 cheio / G0 tracejado).

**Programa (`046725`)**, ferramentas do usuário, raio 0,4 compensado nas coordenadas, S1500:
face **T7D7** (usuário: "facear com a T7D7"; X125 → X94) → canal **T6D86** (bedame frontal 3 mm, zero em cima e na face: X108,5 = parede
de fora, Z −4, F0,05) → rebaixo **T4D97** (gancho em L 2,5 x 1,6 — desenho do usuário: pé de 1,6 em Z, sai 1,5 da haste de 1,0; zero na
aresta de dentro e na ponta): desce em X103 até Z −4, entra até X102, sobe até Z −2,1 (topo do pé na borda Z −0,5) → externo **T7D7** e
interno **T4D4** em **1 passe só** cada (usuário), externo antes do interno (usuário), os dois até **Z −7,8** (1 mm além da peça —
usuário) → corte **T8D8** em Z −6,8 até X100,4, F0,100. G92 Z23,35.

## Conferir na máquina
- T6D86: se o zero for no centro da lâmina e não em cima, o X do canal vira 105,5.
- T4D97: zero assumido na aresta que corta o Ø102 e na cara de baixo do pé.
- Externo em 1 passe tira até 5,5 por lado no lábio (bucha Ø121 → Ø110).
- Lábio interno fica com 0,75 de parede entre o Ø100,5 e o rebaixo Ø102 (como o STL).

**Desenho**: padrão aprovado (Ø 100,5 / 102 / 110 / 116,5 atrás e 99 / 102,5 / 108,5 / 111 na frente, só no corte A-A; secção com 6,8,
1,8 / 5 em cima, 2,8 / 4 embaixo, canal 4 de fundo, secções 1,75 / 3 / 1,25 / 8,75 na frente e 3,25 / 8 atrás, rebaixo 0,25), face dos
lábios (Z0) à direita, material PTFE + GRAFITE, bucha Ø98 x Ø121 no carimbo, cód. interno 46591. Sem isométrica (Ø ext > 100).
Gerado no Simulador com `item.js` (`des46725()` + `drawingPdfBytes`).

Sem pedido ARGUS por enquanto.
