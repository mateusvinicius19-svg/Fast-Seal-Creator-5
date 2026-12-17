# VEDADOR (32 X 42 X 2.9) — programa 47108, cód. interno 47086 (NBR, bucha 10 x 50)

Pedido do usuário (17/12/2026): "faz para mim programa e desenho deste item" — NBR 10x50, ferramentas T7D7, T2D1, T3D3, T5D5.

Origem: `I:\PROJETOS\DESENHOS\VEDADOR\VEDADOR (32 X 42 X 2.9)\` (.ipt, .dxf, .stl do Inventor). A pasta ganhou o número
(`VEDADOR (32 X 42 X 2.9) 47108`), como o Simulador faz com desenho antigo sem número.

Perfil (DXF; STL confere Ø31,4 x Ø42,25): interno Ø31,4 com canal em V 90° (fundo Ø33,7, de a = 0,3 a 2,6); externo Ø40 nas
faces subindo a 45° até a ponta R0,75 (Ø42,3 no meio); largura 2,9; peça simétrica. "32 x 42" = medida do item (carimbo e pasta).

| Arquivo | Onde (17/12/2026, servidor do Simulador) |
|---|---|
| `047108.PIT` (cópia aqui) | `Programas_CNC` |
| `47108.txt` | `Programas_CNC\MCS 500` |
| `VEDADOR (32 X 42 X 2.9) 47108.pdf` | `DESENHOS\VEDADOR\VEDADOR (32 X 42 X 2.9) 47108\` |
| ARGUS item 47086 | Anexo 1 + programa 47108 (novo no ARGUS) gravados direto |

**Programa** (`prog47108()`): gerador do 🧊 Desenho do 3D com as ferramentas do usuário — T3D3 face (X53,2 → X5,2) → T7D7
desbaste Ø44,37 + contorno + acabamento (ponta R0,75) → T2D1 desbastes Ø17,46 / Ø24,91, contorno Ø30,4 e acabamento Ø31,4 com
o canal em V (interno liberado até 45°: T2D1 = H200 VCGT 35°) → T5D5 corta em Z −2,9. S2000, G92 Z19,05 (RPT). Sem avisos.

**Desenho** (`des47108()`): padrão do desenho do 3D, ±0,1 em tudo (sem tolerância pedida); carimbo Ø32 x Ø42 x 2,9, NBR,
"Bucha Ø10 x Ø50", ferramentas T3D3 / T7D7 / T2D1 / T5D5, cód. interno 47086.

Uso: colar o `item.js` no console do Simulador; `state.genParams = des47108(); openPreview();` e
`saveDrawingPdf(state.genParams, "47108", await desDir(false, true), false, "047108.PIT")`; programa: `prog47108().text`.
