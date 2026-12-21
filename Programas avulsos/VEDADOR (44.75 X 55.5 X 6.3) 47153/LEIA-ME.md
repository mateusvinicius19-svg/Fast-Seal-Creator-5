# VEDADOR (44.75 X 55.5 X 6.3) — programa 47153, cód. interno 47132 (PU, bucha 32 x 62, 1 operação)

Pedido do usuário (21/12/2026): "fazer programa e desenho — cod interno 47132, prog 47153, pu 32x62", com o DXF, o IPT e o STL
de `I:\PROJETOS\DESENHOS\VEDADOR\VEDADOR (44.75 X 55.5 X 6.3)\`.

**Medidas do DXF (o STL bate): Ø44,75 x Ø52 x 6,3.** O nome da pasta/arquivo diz 55.5, mas o 3D exportado em 21/12 tem Ø externo 52
(canal com fundo Ø50); o item 47132 no ARGUS é 44,75 x 55,5 x 6,3. Usuário (21/12/2026): "vai ser salvo pela medida que o
cliente pediu" → pasta, PDF, carimbo e ARGUS com **44.75 X 55.5 X 6.3** (medida nominal, `q.cotas3D`); a peça, as vistas e o
programa continuam com o Ø52 do 3D (nota do desenho: "medida do cliente · peça usinada Ø52").

Secção, **Z0 = face do degrau** (o degrau só sai por este lado; atrás a face é plana):
- frente: face Z0 do Ø44,75 ao Ø45,15, 45° até Ø45,75 em Z −0,3, face Z −0,3 até Ø51,6, chanfro 0,2 até o Ø52
- externo: Ø52 com canal em arco R2,75 (centro Z −3,3, fundo Ø50, boca de Z −1,179 a Z −5,421), chanfro 0,2 atrás
- interno: Ø44,75 reto, sem chanfro na frente; atrás chanfro 0,2 **x 30°** (no 3D é 45°: a T1D45 faz no máximo 30° nas costas,
  como no 46498)

| Arquivo | Onde foi gravado (21/12/2026, no I:) |
|---|---|
| `047153.PIT` | `Programas_CNC` (Fagor) |
| `47153.txt` | `Programas_CNC\MCS 500` |
| `VEDADOR (44.75 X 55.5 X 6.3) 47153.pdf` | `DESENHOS\VEDADOR\VEDADOR (44.75 X 55.5 X 6.3) 47153\` — ARGUS item 47132: Anexo 1 + programa 47153 gravados |

A 1ª gravação (com Ø52 no nome) deixou a pasta `DESENHOS\VEDADOR\VEDADOR (44.75 X 52 X 6.3) 47153\` — sobra, pode apagar.

**Programa (`047153`)**, ferramentas de PU, raio 0,4 compensado nas coordenadas, S2000:
T3D3 face até Ø28 → OUTSIDE T2D2: passe Ø54 até Z −7,3, passada de contorno (+1 no Ø, não passa na face de Z −0,3 — regra do
46498; no canal segue o arco 0,5 acima) e acabamento: degrau 45°, face Z −0,3, chanfro, Ø52, canal (G2 R2,35 = R2,75 − 0,4),
Ø52, chanfro de trás até Ø51 → INSIDE T1D45 (furo da bucha Ø32 → faixa 11–40): Ø40 e Ø43,75 até Z −7,3, acabamento Ø44,75 e
chanfro 0,2 x 30° → CUTTING T5D5 (faca) em Z −6,3, F0,220, aproxima em X62,2. G92 Z22,45 (MCS: intervalo 7,45).

## Conferir antes de rodar
- **Entrada do canal com a T2D2**: a parede da frente do canal desce a ~50° do eixo (tangente do R2,75 na boca) — está no limite
  das costas da pastilha 35° (V). Se a T2D2 raspar, fazer a metade da frente do canal com outra ferramenta.
- Chanfro interno de trás a 30° (desenho também a 30°), não 45° como no 3D.

**Desenho**: padrão aprovado (Ø só no corte A-A: Ø44,75 · Ø50 · Ø52 atrás, Ø45,75 do degrau na frente; secção ampliada com 6,3,
cadeia 0,88 / 4,24 / 1,18, R2,75, secção 3,625 e degrau 0,3 x 45°), face do Z0 à direita, material PU, obs. BUCHA 32 X 62.

Regerar: `node "Programas avulsos/VEDADOR (44.75 X 52 X 6.3) 47153/gerar.js"` (o Simulador no navegador também roda o `item.js`).
