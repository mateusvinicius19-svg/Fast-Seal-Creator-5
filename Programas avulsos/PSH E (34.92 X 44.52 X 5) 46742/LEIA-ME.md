# PSH E (34.92 X 44.52 X 5) — programa 46742, cód. interno 46602 (TEFLON + BR)

Pedido do usuário (08/12/2026): programa e desenho pelo DXF do esboço
(`W:\...\DESENHOS\PSH E\PSH E (34.92 X 44.52 X 5) 46742\PSH E (34.92 X 44.52 X 5) 46742.dxf`), com tolerâncias:
lábio ext. +0,1 · lábio int. −0,1 · calcanhar ext. −0,1 · calcanhar int. +0,1 · altura −0,1 (as duas: 5 e 4,7) ·
secção do lábio +0,1 · secção do calcanhar −0,1 · cotas nas paredes do canal.

Secção do DXF (Z0 = face do lábio interno):
- lábio int. Ø34,29 (chanfro 0,2 x 45° na face) → cone até o calcanhar int. Ø34,65 atrás;
- lábio ext. Ø45,71 a 0,5 da face (face do lábio externo recuada 0,3, chanfro 0,2 x 45°) → cone até o calcanhar ext. Ø44,38
  (chanfro 0,2 x 45° atrás);
- canal em V: paredes Ø36,13 (em Z0) e Ø42,37 (em Z−0,3), flancos 26,5° / 27,3° com o eixo, fundo R0,6 (centro Ø39,37) a 2,5 da face.

| Arquivo | Onde foi gravado (08/12/2026, pelo servidor do Simulador) |
|---|---|
| `046742.PIT` | `Programas_CNC` (Fagor) — **substituiu** o 046742 antigo (PSH105-P, PTFE, lábio interno recuado, de 01/12) |
| `46742.txt` | `Programas_CNC\MCS 500` |
| `PSH E (34.92 X 44.52 X 5) 46742.pdf` | `DESENHOS\PSH E\PSH E (34.92 X 44.52 X 5) 46742\` + ARGUS item 46602 (Anexo 1 + programa, botão 🔌) |

O programa antigo está guardado em `antigo (PSH105-P de 01-12-2026)/`.

**Programa** (`gerar_programa.js`, `gerar46742()` no Simulador): gerador dos PSE/PSH (`pseFscBuild`) com a geometria do DXF.
T3D3 face em Z−0,3 + rampa até a parede do lábio interno em Z0 + canal V (nível Z−1,5 e acabamento Z−2,5) → T4D4 interno →
T7D7 externo (passe único, bucha 32,29 x 47,71) → T8D8 corte F0,1 até Ø34,19. G92 Z21,333.

**Desenho** (`item.js`, `des46742()` no Simulador): desenho do 3D (DXF) com face Z0 à direita; Ø com tolerância no corte A-A
(trás: Ø34,65 +0,1 / Ø44,38 −0,1; frente: Ø34,29 −0,1, Ø36,13, Ø42,37, Ø45,71 +0,1); secção com alturas 4,7 e 5 (−0,1),
secção do calcanhar 4,865 −0,1, paredes do canal em cadeia (0,92 · 3,12 · 1,67), secção do lábio 5,71 +0,1 e profundidade 2,5.
