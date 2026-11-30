# VEDADOR (8.1 X 17 X 16.6) — programa 46569, cód. interno 46480 (POM / poliacetal, bucha Ø5 x Ø25, 1 operação)

Secção tirada do STL do Inventor (`W:\...\DESENHOS\VEDADOR\VEDADOR (8.1 X 17 X 16.6) 46569\`), **Z0 = face do rebaixo Ø12,7**
(o rebaixo interno Ø12,7 x 3,7 só sai por este lado; do outro a T2D10 teria de alargar atrás do Ø8,1):
- externo: chanfro 0,2, Ø17, canal de 1,9 (Z −7,4 a −9,3, fundo Ø14,1, cantos de cima com chanfro 0,2), Ø17, chanfro 0,2
- interno: rebaixo Ø12,7 até Z −3,7, Ø8,1 até o fim (sem chanfros, como no STL)

| Arquivo | Onde foi gravado (30/11/2026) |
|---|---|
| `046569.PIT` | `Programas_CNC` (Fagor) |
| `46569.txt` | `Programas_CNC\MCS 500` |
| `VEDADOR (8.1 X 17 X 16.6) 46569.pdf` | `DESENHOS\VEDADOR\VEDADOR (8.1 X 17 X 16.6) 46569\` |
| `46480_046569.json` | `DESENHOS\_PEDIDOS ARGUS` (Anexo 1 + programa) |

**Programa (`046569`)**, ferramentas do usuário, raio 0,4 compensado nas coordenadas (sem G41/G42), S2600:
T3D3 face (X29 → X1) → OUTSIDE T7D7: Ø21 e contorno Ø18 até Z −17,6 (face de trás + bedame), acabamento chanfro / Ø17 /
chanfro de trás; v2: o canal sai em V a 45° (os dois chanfros 0,2 do canal seguem até se encontrar em Z −8,35, Ø14,7) → INSIDE T2D10: Ø7,1 até Z −17,6, rebaixo Ø9,4 e Ø11,7 até Z −3,4, acabamento (rebaixo Ø12,7, parede em
Z −3,7, Ø8,1 até Z −17,6) → T8D8 (bedame 1 mm, referência = lado da frente da lâmina): canal em 2 mergulhos retos até o Ø14,1 (Z −7,4 e Z −8,3; os
chanfros e o V já são da T7D7), e corte em Z −16,6, F0,100. G92 Z33,15 (intervalo 18,15).

**Desenho**: padrão aprovado (Ø 8,1 / 17 / 12,7 / 14,1 só no corte A-A; secção com 7,3 / 1,9 / 7,4 em cima, 12,9 / 3,7
embaixo, secções 2,15 / 3 / 4,45), face do Z0 à direita, material POLIACETAL, cód. interno 46480.

## Conferir
- T2D10 entrando na bucha Ø5 (1º passe Ø7,1).
- Cantos de baixo do canal ficam vivos (bedame R0); o fundo do rebaixo Ø12,7 fica com R0,4 da ponta da T2D10.

Gerado pelo Simulador no navegador com `item.js` (`prog46569()` / `des46569()` + `drawingPdfBytes`).
