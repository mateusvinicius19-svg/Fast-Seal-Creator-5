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

**Programa** (`item.js`, `prog46996()`) — **feito pelo gerador do Simulador** para peça do desenho do 3D (`prog3DBuild`, o mesmo do
"Gerar o programa também" do desenho do 3D: mesmos parâmetros e regras), com UHMW (T7D7 / T4D4 / T8D8, S2000) e bucha 18 x 50.
O gerador não faz canal na face, então o canal frontal **T2D86** entra logo depois da face, em 2 mergulhos (X32,5 e X32,1 = parede
de fora do corte, zero em cima; Z −3,3, F0,05). Usuário 11/12/2026: "por que não usou os parâmetros para fazer o programa igual
ao simulador?" — a 1ª versão (5.257.2) foi escrita à mão; trocada na 5.257.3.

## Conferir na máquina
- T2D86: se o zero for no centro da lâmina, os X do canal viram 29,5 / 29,1.

**Desenho** (`des46996()`): padrão do desenho do 3D; Ø no corte A-A com as tolerâncias (frente: Ø23,3 −0,1 · Ø26,1 ±0,1 ·
Ø32,5 ±0,1 · Ø35 +0,1; trás, à mão: Ø23,7 +0,1 · Ø33,9 −0,1), altura 6,1 −0,1, profundidade do canal 3,3 ±0,1 e largura (secção do canal) 3,2 ±0,1 dentro do canal (5.257.4),
Secção 5,85, isométrica; UHMW com "Bucha Ø18 x Ø50" embaixo do material; ferramentas no carimbo.
