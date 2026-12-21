# VEDADOR (86 X 118.5 X 8) — programa 47170, cód. interno 47164 (PU, bucha 82 x 129, 1 operação)

Pedido do usuário (21/12/2026): "faz a programação para esse item e o desenho — PU 82X129, T7D17, T1D11, T3D3, T5D5", com o DXF,
o IPT e o STL de `I:\PROJETOS\DESENHOS\VEDADOR\VEDADOR (86 X 118.5 X 8)\` (cópia do DXF nesta pasta); cód. interno 47164.

Secção do DXF, **Z0 = face dos lábios (com o canal)** = frente da usinagem:
- externo: Ø119 na face → Ø118 em Z −2,2 → cone (61° do eixo) até Ø111,4 em Z −4 → Ø111,4 até Z −6,5 → degrau até Ø113 → chanfro até Ø111 em Z −8
- interno: Ø85 na face → Ø86 em Z −2,2 → cone até Ø92,6 em Z −4 → Ø92,6 até Z −6,5 → degrau até Ø92 → chanfro até Ø94 em Z −8
- canal da face: boca Ø90,4 / Ø113,6, fundo Ø91,492 / Ø112,508 em Z −1,5 (paredes a 20°)
- nome / carimbo 86 x 118,5 x 8 (medida do item); as cotas do desenho são as reais (Ø85 e Ø119 na face)

| Arquivo | Onde foi gravado (21/12/2026, no I:) |
|---|---|
| `047170.PIT` | `Programas_CNC` (Fagor) + linha no histórico |
| `47170.txt` | `Programas_CNC\MCS 500` |
| `VEDADOR (86 X 118.5 X 8) 47170.pdf` | `DESENHOS\VEDADOR\VEDADOR (86 X 118.5 X 8) 47170\` — ARGUS item 47164: Anexo 1 + programa 47170 gravados |

**Programa (`047170`)**, raio 0,4 compensado nas coordenadas, S1500:
T3D3 face Ø133 → Ø78 e canal da face (passe 0,3 acima + acabamento) → OUTSIDE T7D17 (sem as costas, desce atrás do lábio) e
INSIDE T1D11 (O-ring, sem as costas) com o desbaste do PU do Simulador (5.345.5, `roughPasses` apR 3 / alR 3; por fora antes um contorno 12 no Ø acima, 5.345.6, para cada passe tirar no máx. 3 no raio): um contorno 6 no Ø
acima do acabamento (por fora desde Ø125,455; por dentro limitado no Ø82 da bucha) e o acabamento pelo envelope da ponta. Entrada
G0 Z3,5 + G1 Z3 F1; recuo de um G0 só (+0,2 em Z) com o recuo do PU (`puRetracts`): externo X130,4 / X131, interno X80,6 / X81,045
→ CUTTING T5D5 (faca) em Z −8, entra em X129,2, corta até Ø93, F0,220. G92 Z24,15.

Conferido (21/12/2026): nenhum passe entra na peça (centro da ponta ≥ 0,4 do contorno em todo G1/G2/G3) e nenhum G0 passa a menos
de 0,5 do material da peça.

## Conferir antes de rodar
- Paredes de trás dos lábios a **61°** do eixo (por fora e por dentro): a T7D17 e a T1D11 têm que entrar sem as costas encostarem.
- Canal da face com paredes a 20°: a T3D3 (35°) tem que caber.

Regerar: no Simulador (navegador, logado) carregar `item.js` e rodar `prog86118("47170")` (programa) e `des86118("47170")` (desenho).

## Conjunto com as 2 arruelas (21/12/2026, 5.345.7)
Pedido: "esse item vai mais duas arruelas no interno e externo — faz o desenho do conjunto" (desenhos do Mastor na pasta do item:
`VEDADOR (86 X 118.5 X ) 47170A.pdf` = BUP04 112,5/118,5/2,0 e `… 47170B.pdf` = BUR04 86,2/92,2/2,2). Material das arruelas: POM.
- Montagem: cada arruela fica no canal atrás do lábio, **apoiada no lábio** pela face inclinada (usuário: "ela fica apoiada no outro
  lado"); a posição é o encosto calculado (`ARR86118.seat`: face reta a 4,72 / 4,62 da face dos lábios), sem cota no desenho.
- `desConj86118("47170", { A: "POM", B: "POM" })`: em cima a vista frontal e o corte A-A do vedador; embaixo a lista das peças, o
  CONJUNTO MONTADO (balões 1, 2, 3) e a secção de cada arruela com Ø, larguras e altura dos desenhos do Mastor.
- Gravado: `DESENHOS\VEDADOR\VEDADOR (86 X 118.5 X 8) 47170\VEDADOR (86 X 118.5 X 8) 47170 - CONJUNTO.pdf`; ARGUS item 47164:
  **Anexo 2** (o Anexo 1 já tinha o desenho do vedador) + programa 47170.
- Programas das arruelas (21/12/2026, 5.345.8), gerados pelo Simulador em POM, no lugar dos do Mastor (PTFE, sem MCS):
  `047170A.PIT` = PSA 111 112,5 / 118,5 / 2, chG 0,98 a 70°, cOut 0,15; `047170B.PIT` = PSA 110 86,2 / 92,2 / 2,2, chG 1,89 a 55°,
  cOut 0,15 (+ MCS 500 e histórico). Aviso do Simulador: chanfro grande + 0,15 deixa 0,16 de reto (pede 0,2), como no desenho do Mastor.
