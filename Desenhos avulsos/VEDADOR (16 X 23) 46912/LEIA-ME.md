# VEDADOR (16 X 23) — programa 46912, cód. interno 46906 (TEFLON PURO)

Pedido do usuário (09/12/2026): "faz para mim esse desenho, não consegui fazer ele no Simulador, ficou diferente".
Ferramentas informadas: T7D17 externo afiado, T2D31 broca; rosca M6.

**Por que o 🧊 do Simulador errou:** a peça é MACIÇA (furo cego). O `rev3DSection` lê anel e saiu "Ø0,01 x Ø15,914 x 23",
sem a ponta da broca. A secção aqui foi tirada do STL do Inventor
(`W:\...\DESENHOS\VEDADOR\VEDADOR (16 X 23)\VEDADOR (16 X 23).stl`, cópia nesta pasta). Z0 = face do furo (à direita no desenho):
- furo Ø5 (rosca M6) até 19,3; ponta de broca 118° até 20,74
- face com chanfro 0,4 x 45° (Ø11,1 → Ø11,9)
- cone de 6,32° do Ø11,9 até **Ø16 em 18,9** (canto teórico com a esfera, em traço fino); R1 no encontro (Ø máx. real 15,91)
- ponta esférica SR 9,87 até 23

**Desenho**: vista frontal (lado do furo) + CORTE A-A inteiro (peça maciça). Cotas: 23 ±0,1, 18,9, Ø16 ±0,1, Ø11,9, 19,3, 20,74,
0,4 x 45°, R1, SR 9,87, "ROSCA M6 · FURO Ø5 · BROCA 118°". Carimbo "Ø16 x 23" (sem Ø interno / secção).
Rosca M6 (5.224.5, usuário: "faltou colocar a rosca"): filetes passo 1 (Ø5 → Ø6) desenhados em todo o furo reto até 19,3 + cota M6 —
a profundidade útil da rosca não está no 3D; se for outra, mude `TL` no `desenho.js`.

| Arquivo | Onde foi gravado (09/12/2026) |
|---|---|
| `VEDADOR (0 X 16 X 23) 46912.pdf` | `DESENHOS\VEDADOR\VEDADOR (16 X 23)\` (pasta do STL). O 0 no lugar do Ø interno é a regra do tarugo (peça maciça) para o ARGUS aceitar o nome |
| `46906_046912.json` | `DESENHOS\_PEDIDOS ARGUS` — gravado pelo Simulador: Anexo 1 + programa 046912.PIT |

Gerado no Simulador (navegador) com `desenho.js`: `state.genParams = des46912(); rerenderDrawing(); openPreview();` e
`drawingPdfBytes(state.genParams)`.
