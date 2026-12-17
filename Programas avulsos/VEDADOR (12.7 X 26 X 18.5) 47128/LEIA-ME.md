# VEDADOR (12.7 X 26 X 18.5) — programa 47128, cód. interno 47110 (PTFE + BRONZE, bucha Ø10,7 x Ø28, 1 operação)

Pedido do usuário (17/12/2026): "faz para mim o programa e desenho deste item — teflon+br, cód. int 47110, prog 47128,
T7D7 exter, T4D45 int, T2D74 canal externo bdm 1 mm, T8D8 corte; colocar o recuo em 12 mm saindo em G1 até Z0 depois G0 Z3".

Secção do DXF/STL do Inventor (`DESENHOS\VEDADOR\VEDADOR (12.7 X 26 X 18.5) 47128\`; os dois batem), **Z0 = face do cone
interno / colar Ø26**:
- externo: face Ø16–Ø24, chanfro 1 x 45° até Ø26, Ø26 até Z −3,2, chanfro 0,3 (Ø25,4), canal de 1,7 (Z −3,5 a −5,2, fundo
  Ø21,8), Ø22,2 até Z −18,2, chanfro 0,3 atrás
- interno: cone Ø16 na face até Ø12,7 em Z −2,2, Ø12,7 até Z −18,2, chanfro 0,3 x 30° atrás
- o DXF tem uma linha a 45° do fim do chanfro 0,3 (Z −3,5) até o Ø22,2 (Z −5,1): virou o caminho da T7D7 no canal (como no 46569)

**Programa (`047128`)**, raio 0,4 compensado nas coordenadas (sem G41/G42), S2600, bucha Ø10,7 x Ø28 (regra do Teflon: Ø int − 2 x Ø ext + 2):
face **T7D7** (o usuário não passou ferramenta de face; X32 → X9,7) → externo **T7D7** em **1 passe só** (usuário), da bucha Ø28
direto no contorno (chanfro 1, Ø26, chanfro 0,3, descida a 45° até o Ø22,2, Ø22,2, chanfro de trás até Z −19,53), F0,13 → interno
**T4D45** em **1 passe só** (usuário), da bucha Ø10,7 direto no contorno (cone, Ø12,7, chanfro 30° de trás), F0,12, e o **recuo do
usuário**: `G1 X12` → `G1 Z0` → `G0 Z3` → canal **T2D74** (bedame 1 mm, referência = lado da frente da lâmina): G0 em X38, G1 F0,2 até X28,
mergulho F0,05 até Ø21,8 em Z −3,5 e em Z −4,2 → corte **T8D8** em Z −18,5 até X9,7, F0,100. G92 Z34,75 (intervalo 19,75).

**Desenho**: o automático do 3D (padrão aprovado): Ø12,7 / Ø22,2 atrás e Ø16 / Ø21,8 / Ø26 na frente, só no corte A-A; secção
ampliada com 13,3 / 15 / 18,5 em cima, 16,3 embaixo, 4,75 atrás e secção 6,65; face do Z0 à direita. Carimbo: PTFE + BRONZE,
obs. BUCHA 10.7 X 28, ferramentas T7D7 / T4D45 / T2D74 / T8D8, cód. interno 47110. Nota: chanfro 1 x 45° e demais 0,3.

Gerado pelo Simulador no navegador com `item.js` (`prog47128()` / `des47128()` + `drawingPdfBytes`).

## Conferir na máquina
- 1 passe só: o externo tira até 2,9 por lado no Ø22,2 (bucha Ø28); o interno até 2,65 por lado no cone (Ø10,7 → Ø16).
- T4D45 (trabalha a partir de Ø12) entrando na bucha Ø10,7; o recuo X12 deixa 0,35 por lado no Ø12,7.
- T2D74 como bedame externo de 1 mm com referência no lado da frente da lâmina (como a T8D8).
- Faceamento com a T7D7.
