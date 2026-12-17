# PSH E (18.5 X 25.4 X 5) — programa 47103, cód. interno 47084 (NBR, bucha 10 x 50)

Pedido do usuário (17/12/2026): "faz o programa e desenho deste item" — COD INT 47084, PROG 47103, NBR 10X50, T1D27 bedame frontal 0,7.

Secção do STL (`I:\PROJETOS\DESENHOS\PSH E\PSH E (18.5 X 25.4 X 5) 47103\...stl`), altura real **5,2**, **Z0 = face da frente**
(aro Ø21,5–21,7, à direita no desenho):
- externo: cone Ø21,7 (Z0) → Ø23,9 em Z −0,8 → degrau até o lábio Ø25,5 → cone até Ø24,9 em Z −2,6 → Ø24,9 → chanfro 0,2 (Ø24,5) atrás;
- interno: Ø21,5 da face até Z −2,2; **canal 0,7 no raio** (Ø20,1 a Ø21,5, fundo Z −2,2) = largura do bedame;
- lábio interno recuado: topo Z −1,3 (Ø18,7 a Ø20,1), chanfro 0,2 até Ø18,3 (Z −1,5), cone de 32,7° até Ø19,2 (Z −2,2), Ø19,2 até
  atrás, chanfro até Ø19,43 na face de trás.

| Arquivo | Onde foi gravado (17/12/2026, pelo servidor do Simulador) |
|---|---|
| `047103.PIT` | `I:\PROJETOS\Programas_CNC` (Fagor) — cópia aqui |
| `47103.txt` | `I:\PROJETOS\Programas_CNC\MCS 500` — cópia aqui |
| `PSH E (18.5 X 25.4 X 5) 47103.pdf` | `DESENHOS\PSH E\PSH E (18.5 X 25.4 X 5) 47103\` (pasta que já existia, com o STL) + ARGUS item 47084 (Anexo 1 + programa 47103, gravado direto) |

**Programa** (`prog47103()`): gerador do desenho do 3D (`prog3DBuild`) com NBR e bucha 10 x 50: T3D3 face → T7D7 externo →
T4D4 interno (abre o Ø21,5 até Z −1,3 e faz o lábio interno) → **T1D27** canal (um mergulho em X21,5 até Z −2,2, F0,05; G0 só até Z1,
G1 até Z −1,1) → T5D5 corte em Z −5,2. G92 Z21,35.
Correção sobre o gerador: no cone do lábio interno ele passava do Ø19,2 e voltava (X19.292 Z-2.866 → X19.200 Z-2.776, 0,05 no Ø dentro
do furo); trocado por X19.200 Z-2.787 (fim da reta de 30°), também no desbaste.

5.318.4 (usuário 17/12: "no externo todos os passos estão subindo lá para cima… o passe antes do acabamento está em conflito… o passe
antes do acabamento e o passe final estão indo na mesma medida" — regras do PSE 22 de 16/12, 5.291.0/5.293.0): externo e interno
refeitos a partir do acabamento do gerador (`refaz` no item.js):
- passe reto recua só no X (0,6 no externo, 1 no interno) e sobe em Z ali — não vai mais para X52 / X9;
- passe antes do acabamento = acabamento +1 no Ø e **+0,3 em Z** (face do lábio externo em Z −0,5, acabamento em −0,8; topo do lábio
  interno em −1,0, acabamento em −1,3), entrando G0 em Z3 e G1 até o início como o acabamento; antes o contorno ia e voltava;
- recuo depois do contorno/acabamento por um Ø já limpo (X27,8 fora; X16,8 / X17,43 dentro) e direto para Z3.

## Conferir na máquina
- **T1D27**: programada com o zero na **aresta de fora** da lâmina (X21,5 = parede de fora do canal, como o D86 "zero cima e face").
  Na lista de corretores o D27 é "T7D27 BDM FRONTAL 1.8": se o zero for na aresta de dentro, o X vira 20,1.
- Cone do lábio interno tem 32,7°; a T4D4 vai no máx. 30° pelas costas: fica uma lasca de ~0,03 mm entre Z −1,8 e −2,2 (aviso do gerador).

**Desenho** (`des47103()`): padrão do 🧊 desenho do 3D (Ø só no corte A-A, secção com alturas e Secção 3,6), ±0,1 em tudo (o pedido
não trouxe tolerância, como o 47082); carimbo Ø18,5 x Ø25,4 x 5,2 · NBR · Bucha Ø10 x Ø50; ferramentas T3D3 / T7D7 / T4D4 / T1D27
("Bedame frontal 0,7", trocado só neste desenho por `com47103`) / T5D5.
5.318.3 (usuário 17/12: "melhora esse desenho, já alinhamos sobre isso"): canal cotado como no PSH E 46996 — profundidade 2,2 ±0,1
dentro do canal e largura (secção do canal) 0,7 ±0,1 em pé à direita da face; PDF e ARGUS regravados. Gerado no navegador com `item.js` + `saveDrawingPdf` (ver o fim do item.js).
