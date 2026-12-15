# VEDADOR (90 X 105 X 10) — programa 47078, cód. interno 47059 (NBR, bucha Ø76 x Ø114)

Pedido do usuário (15/12/2026): programa e desenho; ferramentas **T7D17** (externo, D7 afiada sem as costas), **T4D4**
(interno), **T3D3** (face), **T5D5** (faca). 3D/DXF do Inventor em `W:\...\DESENHOS\VEDADOR\VEDADOR (90 X 105 X 10)\`
(cópia do STL nesta pasta).

Secção (conferida no STL e no DXF), Z0 = face da direita (peça simétrica):
- Ø90 x Ø101 x 10, chanfros 0,2 x 45° nos 4 cantos
- cordão R2,75 no externo, centro em Z −5 no raio 49,75: Ø105 no topo, nasce no Ø101 em Z −2,355 e −7,645

**Programa (`047078.PIT`)**: base do 🧊 Desenho do 3D (`prog3DBuild`, NBR: S1500, face T3D3, interno T4D4 Ø83,817 + contorno
+ acabamento, corte T5D5 em Z −10 F0,22). O EXTERNO foi trocado: T7D17 passe reto Ø106,683 até Z −11, contorno +1 no Ø e
acabamento seguindo o cordão inteiro (`G3 ... R3.150` = R2,75 + ponta R0,4; R0,4 compensado como o resto do Simulador).
Sem o bedame T8D8 que o automático punha para a parte de trás do cordão. G92 Z26,15.

**Desenho**: padrão do 🧊 (Ø90 / Ø101 / Ø105 no corte A-A, secção 7,5, 5,5, largura 10), nota "CORDÃO R2,75 NO EXTERNO,
CENTRADO NA LARGURA (5 DA FACE) · CHANFROS 0,2 x 45°", material NBR, BUCHA 76 X 114, ferramentas T3D3 / T7D17 / T4D4 / T5D5,
desenhado MATEUS, cód. interno 47059. Pasta: `DESENHOS\VEDADOR\VEDADOR (90 X 105 X 10) 47078\`.

## Conferir
- A parte de trás do cordão desce até ~74° (encontro com o Ø101 em Z −7,645): confirmar no simulador que a T7D17 passa sem
  as costas encostarem.
- Chanfro 0,2 do interno na face do corte: o interno sobe no máx. 30° indo para trás — fica um chanfro menor (aviso do automático).

Gerado no Simulador (navegador) com `item.js`: `prog47078(state.genParams)` depois de abrir o STL com `rev3DOpen`,
`des47078(p)` para o desenho.
