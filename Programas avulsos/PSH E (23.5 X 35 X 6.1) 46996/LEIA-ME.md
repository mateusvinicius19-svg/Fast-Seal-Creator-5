# PSH E (23.5 X 35 X 6.1) — programa 46996, cód. interno 46980 (UHMW, bucha 18 x 50)

Pedido do usuário (11/12/2026): "faz o programa e desenho deste item" — T7D7, T4D4, T8D8, T2D86 (bedame frontal 3 mm, **zero na face
de cima**); tolerâncias: lábio externo +0,1, lábio interno −0,1, calcanhar externo −0,1, calcanhar interno +0,1, canal ±0,1, altura −0,1.

Secção do STL (`W:\...\DESENHOS\PSH E\PSH E (23.5 X 35 X 6.1) 46996\...stl`), **Z0 = face dos lábios / boca do canal**:
- lábio interno Ø23,3 (chanfro 0,2 x 45° na face) → cone até o calcanhar interno Ø23,7 a 0,4 de trás → chanfro 0,4 x 30° (Ø24,16);
- lábio externo Ø35 (chanfro 0,2 x 45°) → cone até o calcanhar externo Ø33,9 → chanfro 0,4 x 45° (Ø33,1);
- canal frontal reto Ø26,1 a Ø32,5 (3,2 no raio), fundo Z −3,3. Altura 6,1.

| Arquivo | Onde foi gravado (11/12/2026, pelo servidor do Simulador) |
|---|---|
| `046996.PIT` | `Programas_CNC` (Fagor) — cópia aqui |
| `46996.txt` | `Programas_CNC\MCS 500` — cópia aqui |
| `PSH E (23.5 X 35 X 6.1) 46996.pdf` | `DESENHOS\PSH E\PSH E (23.5 X 35 X 6.1) 46996\` + ARGUS item 46980 (Anexo 1 + programa 46996) |

**Programa** (`item.js`, `prog46996()`), S2000, raio 0,4 compensado nas coordenadas (sem G41/G42, como os avulsos de PEAD):
face **T7D7** (X54 → X16) → canal **T2D86** em 2 mergulhos (X32,5 e X32,1 = parede de fora do corte, zero em cima; Z −3,3, F0,05) →
externo **T7D7**: passe reto X42 + passe de contorno (+1 no Ø) até Z −7,1, acabamento até o fim do chanfro de trás →
interno **T4D4**: passe de contorno (−1 no Ø) da bucha Ø18 até Z −7,1, acabamento (recuo em X22,3, 1 abaixo do lábio Ø23,3) →
corte **T8D8** em Z −6,1 até X23,2, F0,1. G92 Z22,65.

## Conferir na máquina
- T2D86: se o zero for no centro da lâmina, os X do canal viram 29,5 / 29,1.
- Interno em 1 passe de contorno: tira até 2,8 por lado (bucha Ø18 → Ø23,6).

**Desenho** (`des46996()`): padrão do desenho do 3D; Ø no corte A-A com as tolerâncias (frente: Ø23,3 −0,1 · Ø26,1 ±0,1 ·
Ø32,5 ±0,1 · Ø35 +0,1; trás, à mão: Ø23,7 +0,1 · Ø33,9 −0,1), altura 6,1 −0,1, profundidade do canal 3,3 ±0,1 (dentro do canal),
Secção 5,85, isométrica; UHMW com "Bucha Ø18 x Ø50" embaixo do material; ferramentas no carimbo.
