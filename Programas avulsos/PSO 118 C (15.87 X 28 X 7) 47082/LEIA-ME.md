# PSO 118 C (15.87 X 28 X 7) — programa 47082, cód. interno 47015 (PTFE PURO, tarugo Ø30, USINAGEM EM 2 LADOS)

Pedido do usuário (16/12/2026): programa e desenho, 2 lados; Teflon puro Ø30; ferramentas T7D7 / T4D4 (entrar no Ø15, sair no
Ø14,5 e depois passe de acabamento) / T2D74 bedame interno 1 mm para o canal, **rotação M4**, posicionar em **X15,5 Z3** e entrar em
**G1** até a posição (fica muito perto da peça) / T8D8.

Secção tirada do DXF do Inventor (`W:\...\DESENHOS\PSO 118 C\PSO 118 C (15.87 X 28 X 7)\`), a = 0 na face do chanfro 45° do furo:
- furo Ø16,65 (o 15,87 do nome é a haste: o O-ring 1,78 do canal aperta nela); chanfro 0,4 x 45° na frente, 0,4 x 30° atrás
- canal do O-ring Ø18,43 x 2 de a = 2,5 a 4,5
- faces em cone: da boca do furo até o Ø23,876 recuado 0,5; degrau até Ø27,2; chanfro 0,4 até o Ø28 (a = 0,9 a 6,1)

| Arquivo | Onde foi gravado (16/12/2026, pelo servidor do Simulador) |
|---|---|
| `047082.PIT` (lado 1) e `047082A.PIT` (lado 2) | `Programas_CNC` (Fagor) |
| `47082.txt` e `47082A.txt` | `Programas_CNC\MCS 500` |
| `PSO 118 C (15.87 X 28 X 7) 47082.pdf` | `DESENHOS\PSO 118 C\PSO 118 C (15.87 X 28 X 7)\` |
| ARGUS item 47015 | Anexo 1 + programa 47082 (gravado direto; `_PEDIDOS ARGUS\47015_047082.json` na fila do Kuru para as OPs) |

**Lado 1 (`047082`)**, Z0 = face da frente, raio 0,4 compensado nas coordenadas, S2000 M3:
T7D7 face (X34 → X10) → T7D7 Ø29 até Z −8,5 (corte + lâmina), acabamento (cone da face, degrau, chanfro 0,4, Ø28 até Z −8,4) →
T4D4 entra no Ø15 até Z −8,5, sai no Ø14,5; acabamento chanfro 0,4 x 45° + Ø16,65 + **chanfro 0,4 x 30° de trás** (Z −6,6 a −7, segue a 30° até Z −8; usuário 16/12: "ele faz no primeiro lado", 5.297.3), recua no Ø15,65 → **T2D74 em M4**: G0 X15,5 Z3, G1 até Z −3,
mergulhos em Z −3 / −2,5 / −3,5 até X18,43 (F0,05) e passe no fundo; sai em G1 até Z3; volta para M3 → T8D8 corta em **Z −7,5**
(0,5 para facear no lado 2). G92 Z23,65 (RPT).

**Lado 2 (`047082A`)**, peça virada, Z0 = ponta da face de trás (peça chega com 7,5) — **só a face** (usuário 16/12/2026:
"no segundo lado quero apenas a face", 5.297.2): T7D7 faceia 0,5 (X32 → X15) e faz o cone, o degrau e o chanfro 0,4 do Ø28.
Sem T4D4: o chanfro 0,4 x 30° da boca do furo sai no lado 1.

**Desenho** (`des47082()`): padrão do 🧊 Desenho do 3D, face da frente à direita, ±0,1 em tudo (o usuário não deu tolerância);
carimbo Ø15,87 x Ø28 x 7 (medida do item), furo Ø16,65 cotado no corte A-A; obs. USINAGEM EM 2 LADOS; nota "TARUGO Ø30 · 1º LADO:
CORTAR COM 7,5 …"; ferramentas T7D7 / T4D4 / T2D74 (nome "Bedame interno 1 mm" trocado só no PDF) / T8D8.

## Conferir na máquina
- **T2D74**: programada com o zero no **lado da frente da lâmina** (canto virado para a face), lâmina de 1 mm. A biblioteca do
  Simulador só conhece o corretor D74 como "bedame 0,8, zero na ponta e canto direito" (T4D74): se a lâmina for 0,8, o canal sai
  com 1,8 — o último mergulho teria que ir em Z −3,7.
- Tarugo: o T4D4 entra direto no Ø15 (tarugo com furo menor que 15).

Gerado pelo Simulador no navegador com `item.js` (`prog47082()` / `des47082()` + `drawingPdfBytes`).
