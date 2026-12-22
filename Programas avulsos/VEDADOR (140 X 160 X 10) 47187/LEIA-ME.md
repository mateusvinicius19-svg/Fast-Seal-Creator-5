# VEDADOR (140 X 160 X 10) — programa 47187, cód. interno 47160 (vedação de haste em 4 peças)

Pedido do usuário (22/12/2026): "preciso fazer o desenho e programa deste item, são 4 peças diferentes; a central será de teflon mais
bronze, ferramentas padrão e a D74 para o canal interno na parte de trás; as do canto serão de POM (duas iguais); o anel de fora não
vamos usinar; cód. interno 47160". 3D: `Desktop\DESENHOS\VEDADOR\VEDADOR (140 X 160 X 10)\` (.ipt + .stl), alojamento Ø140 x Ø160 x 10.
Número 47187 reservado no `numero.json` da nuvem (último era 47186).

Secção tirada do STL (corte pelo eixo):
| Peça | Medidas | Programa |
|---|---|---|
| 1 ANEL CENTRAL — PTFE+BR | corpo Ø142,2 x Ø148,2 x 7; nariz interno Ø138,6 x 4 no meio (rebaixos Ø142,2 x 1,5 dos dois lados); canal do O-ring por fora em arco R6,357 de Z −0,6 a −6,4 (fundo Ø146,8); chanfro 0,2 x 45° nos 2 cantos do Ø148,2 (usuário 22/12/2026) | `047187.PIT` (item.js `prog140160`) |
| 2 ARRUELA (2 iguais) — POM | em L: Ø140 x Ø160 x 2,7, aba Ø140 x Ø142,2 x 1,5 (flange 1,2) = PSG 104 com corte 45° (usuário 22/12/2026), sem chanfros (como o 3D) | `047187A.PIT` (Simulador, PSG 104) |
| 3 O-RING secção 7, Ø int. ~146,6 | não usinado | — |

**047187** (bucha PTFE+BR 135,1 x 151,7, S1200): T7D7 face (Ø155,7 → Ø131,1) e já o externo com o arco (usuário 22/12/2026: "no Teflon faceia com a T7 e já faz o externo", sem a T3D3) → T4D4 interno (Ø142,2 até Z −1,5, degrau, Ø138,6 até Z −9) →
T4D74 bedame interno no rebaixo de trás (encosta em Z −5,5, desce até Ø142,2, vai até Z −7; F0,1)
→ T8D8 corte em Z −7 até Ø138,5. G92 Z24,15. Conferido: nenhum passe entra na peça.
**047187A**: Simulador PSG 104 — dint 140, dext 160, h 2,7, dReb 142,2, hReb 1,5, corte S, angC 45, POM, chR/chE/chI 0 (POM com corte: usinado 0,9 maior nos Ø por causa da serra 1,8 — Ø140,9 / Ø160,9 / rebaixo Ø143,1; desenho com a medida nominal).

Desenho: `VEDADOR (140 X 160 X 10) 47187.pdf` (folha única: vista frontal + corte A-A do anel, secções do anel e da arruela, conjunto
montado com balões), gravado na pasta do 3D na área de trabalho; programas em `Desktop\PROGRAMAS SEM REDE` (sem a rede I:).
Regerar no Simulador (navegador): carregar `item.js` e rodar `prog140160("47187")` e `desConj140160("47187")` (campos do carimbo
prog 47187 / cod 47160).
