# VEDADOR (26 X 92 X 30) — programa 47047, cód. interno 47036 (POM, bucha Ø22 x Ø100, USINAGEM EM 2 LADOS)

Pedido do usuário (14/12/2026): programa e desenho; ferramentas T7D7 / T4D4 / T6D76; perfil mais próximo PSG 104;
Ø47 x 16 usinado no segundo lado; tolerâncias: **todos os Ø internos (Ø26 e Ø47) +0,05 / 0**, o resto ±0,1.

Secção tirada do STL do Inventor (`W:\...\DESENHOS\VEDADOR\VEDADOR (26 X 92 X 30)\`), a = 0 na face do cone:
- externo: cone 24° do Ø61,75 (face) ao Ø76 em 16, Ø76 até 22, degrau até o colar Ø92 x 8 (chanfros 0,3 nos dois cantos)
- interno: chanfro 0,3, Ø47 x 8, degrau até Ø26 (chanfro 0,3 x 45°), Ø26, chanfro 0,3 x 30° (Ø26,35), Ø47 x 16 na face do colar

| Arquivo | Onde foi gravado (14/12/2026) |
|---|---|
| `047047.PIT` (lado 1) e `047047A.PIT` (lado 2) | `Programas_CNC` (Fagor) |
| `47047.txt` e `47047A.txt` | `Programas_CNC\MCS 500` |
| `VEDADOR (26 X 92 X 30) 47047.pdf` | `DESENHOS\VEDADOR\VEDADOR (26 X 92 X 30)\` |
| `47036_047047.json` | `DESENHOS\_PEDIDOS ARGUS` (Anexo 1 + programa 047047.PIT) |

**Lado 1 (`047047`)**, Z0 = face do cone, raio 0,4 compensado nas coordenadas, S2000 (como o PSG 104 em POM):
T7D7 face (X104 → X18) → externo T7D7: Ø93 até Z −33,7 (corte + lâmina), frente do colar Ø87/81/77 até Z −21,7, Ø70 até o
cone, contorno +1 no Ø, acabamento (cone, Ø76, parede, chanfro 0,3, Ø92, chanfro 0,3 de trás em Z −29,7 a −30 e Ø91,4 até Z −31 — usuário 14/12: chanfro de trás no 1º lado) → interno T4D4: Ø25 até Z −33,7, Ø33/40/46
até Z −7,7, acabamento (chanfro, Ø47 x 8, chanfro, Ø26) → T6D76 (lâmina 3,2, referência = frente da lâmina) corta em
**Z −30,5** (0,5 para facear no lado 2), S1000 no corte (POM, metade da rotação). G92 Z48,85.

**Lado 2 (`047047A`)**, peça virada, Z0 = face do colar acabada (peça chega com 30,5), sem repetição:
T7D7 faceia 0,5 (X96 → X44; o chanfro do Ø92 já vem do lado 1) → T4D4: Ø33/40/46 até Z −15,7, acabamento Ø47 x 16, parede em Z −16,
chanfro 0,3 x 30° até o Ø26.

**Desenho**: padrão do 🧊 Desenho do 3D (Ø só no corte A-A, secção com 30 / 14 / 8 em cima, 16 / 22 embaixo, Secção 33,
secção da face 22,5, vista isométrica), Ø26 e Ø47 +0,05/0, resto ±0,1; carimbo POM, Bucha Ø22 x Ø100, obs. USINAGEM EM 2 LADOS; nota embaixo da secção: "1º LADO: CORTAR COM 30,5 (0,5 A MAIS PARA FACEAR NO 2º LADO)" e "2º LADO: FACEAR 0,5 E USINAR O Ø47 x 16" (usuário 14/12).

## Conferir
- Fixação do lado 2 (pelo Ø76 de 6 mm + cone).
- Ø26 e Ø47 programados no nominal (limite de baixo da tolerância +0,05/0).

Gerado pelo Simulador no navegador com `item.js` (`prog47047()` / `des47047()` + `drawingPdfBytes`).
