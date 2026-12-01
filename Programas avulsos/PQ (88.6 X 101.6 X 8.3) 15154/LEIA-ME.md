# PQ (88.6 X 101.6 X 8.3) — desenho 15154, só do anel (sem os O-rings)

Usuário (01/12/2026) mandou a imagem do Inventor do perfil ("quero apenas esse perfil da parte de cima") e o STL do conjunto
(`W:\...\DESENHOS\PQ\PQ (88.6 X 101.6 X 8.3)\`, anel + 3 O-rings). O desenho é **só do anel**, secção tirada do STL:
- Ø93,2 x Ø101,6 x 8; chanfros 0,75 x 45° nos dois cantos do externo
- canal no externo, centrado: 2,75 de largura, 2,321 de fundo (Ø96,958)
- dois alojamentos em raio no interno (embaixo dos O-rings de baixo): R2,5, 3 de largura (0,5–3,5 e 4,5–7,5), topo a 3,7 do externo (Ø94,2)

Tolerâncias da imagem do usuário: altura 8 +0/−0,1; secção 4,2 +0,1/−0,05; canal 2,75 +0,1/0; fundo do canal 2,321 0/−0,1
(na imagem está "−0,1" em cima e "−0" embaixo — desenhado como 0/−0,1).

| Arquivo | Onde foi gravado (01/12/2026) |
|---|---|
| `PQ (88.6 X 101.6 X 8.3) 15154.pdf` | `DESENHOS\PQ\PQ (88.6 X 101.6 X 8.3)\` |

Desenho com o nº 15154 (usuário). **Material e cód. interno não informados no desenho** — no carimbo saiu "—".
Gerado no Simulador com `item.js` (`des15154()` + `drawingPdfBytes`).

## Programa `015154 101.6` (01/12/2026)
O `015154.PIT` já existia no Programas_CNC (outro anel, Ø125) — usuário: "salva com o número do programa mas coloca 101,6 na frente"
→ variante com o mesmo número: `015154 101.6.PIT` (Programas_CNC) e `15154 101.6.txt` (MCS 500). Cabeçalho `%PQ 101.600/93.200/8.000`.
PTFE+BR, bucha Ø91 x Ø103, S1500, raio 0,4 compensado nas coordenadas, G92 Z24,55:
face **T7D7** (X107 → X87) → externo **T7D7** em 1 passe (chanfros 0,75, Ø101,6, até Z −9) → interno **T4D4** em 1 passe (Ø93,2 com os
dois alojamentos R2,5 até Ø94,2, até Z −9) → **T8D8** (bedame 1 mm, referência = lado da frente da lâmina): canal 2,75 em 3 mergulhos
(Z −2,625 / −4,375 / −3,5) até Ø96,958, corte em Z −8 até X93,1, F0,100. Externo antes do interno (bucha deixa 1,4 no Ø externo).

Conferir: a entrada de cada alojamento sobe a ~34° (início do raio R2,5), um pouco acima dos 30° da T4D4 pelas costas.
