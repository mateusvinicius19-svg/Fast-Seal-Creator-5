# PSE 300 — levantamento (base Fast Seal PS20I) — implementado no Simulador 5.246.0 (10/12/2026)

Pedido do usuário (10/12/2026): perfil novo **PSE 300** = Fast Seal **PS20I** (pistão), parecido com o PSE 138 (PS20A),
mas **PU + NBR**. Nos programas de 2021 o PS20I já saía com o nome "%PSE 300 …" (confirma o nome).

## Peças (como o PSE 138: número + número A)
- **PS20I-1** (número) = anel de **PU** por fora. Externo **abaulado**: dois arcos convexos grandes (RC2) com um canal
  côncavo pequeno no meio (RC3); chanfros pequenos no interno. Ferramentas: T3D3 face, T2D2 externo, T2D12 interno
  (T1D45 Ø pequeno), faca T5D5 (F0.220).
- **PS20I-2** (número + A) = anel de **borracha NBR** (às vezes PU) retangular por dentro, chanfros 45° (CHO11/12 fora,
  CHI11/12 dentro). Mesmas ferramentas.

## Variáveis do Mastor (Backup\LAST\workitem.sql — valores EDITADOS à mão, não são o padrão)
PU: EMI, ORCS, HC1, RC1, RC2, RC3, OC1, OC2, OC3, IC1, ZFROMCENTERTOP, CHI1/CHI2 (0,1 a 45°), OC2_IC1 (= secção).
Borracha: EMI10, SPACEAVAILABLEFORELASTOMER10, HC11, IC11, OC11, CHO11/12, CHI11/12, AO/AI 45°, OC11_IC11.
Exemplo 17,5/25/3,2: EMI 7,5 · ORCS 2,65 · HC1 3,0 · RC1 2,1 · RC2 3,9123 · RC3 0,59934 · OC2 25,25 · OC1 24,648 ·
OC3 25,079 · IC1 22,474 · HC11 2,62 · IC11 17,026 · OC11 22,505 · CHO11 0,18 · CHI11 0,35.
Exemplo 24,5/40/6,3: EMI 15,5 · ORCS 5,715 · HC1 6 · RC1 5,1 · RC2 9,5013 · RC3 1,45554 · CHO11 0,25 · CHI11 0,5.

## Programas no W: (Programas_CNC, 82 com "PS20I"; cópia em scratchpad da sessão)
Raio do abaulado no caminho da ferramenta (R + 0,4 da ponta) se repete por faixa de altura do anel:
R4,28/0,18 (alt ~3,7) · R4,312/0,199 (2,2) · R6,175/0,485 (3,8–4,3) · R8,038/0,77 (4,0) · R9,901/1,056 (6,0–6,7) ·
R10,001/0,86 (5,6) · R11,597/1,315 (6,7–7,8) · R13,422/1,595 (9,6–10,2).
Muitos programas têm o Ø interno arredondado à mão → usar o padrão da aba V do Mastor, não os PITs.

## Falta
Ler no Mastor (VEDANTES → Piston → PS20I, aba V) os valores padrão de várias medidas e ajustar as regras, como foi
feito no PSE 138 (`pse138-parametros.md`).

## Regras finais (DXF do Mastor, ~80 medidas; código em `pse300Geom` / `pse300Crown*` do Simulador)
d = Ø fundo, D = Ø cilindro, H = largura (o Mastor limita a 14), s = (D − d)/2.

**Anel de PU (U):**
- OC2 (Ø do pico) = D + menor(0,01·D; g(s)) — tabela `PSE300_GS`.
- Secção CS2 = menor(0,37019·s; 6,5868) → Ø int. IC1 = OC2 − 2·CS2.
- Altura HC1 = tabela `PSE300_HC` por H (centrada no alojamento).
- OC1 (Ø na borda) = OC2 − (0,1948·H − 0,021); OC3 (fundo do canal) = OC2 − menor(0,05348·H; 0,4278).
- Raios por faixa de H (até 3,425 / 4,55 / 5,625 / 6,825 / 8,1 / acima): RC2 = 3,9123 / 5,7753 / 7,6383 / 9,5013 / 11,1966 / 13,0224;
  RC3 = 0,5993 / 0,8847 / 1,1701 / 1,4555 / 1,7153 / 1,9949.
- Canal: círculo RC3 no meio da altura com fundo em OC3/2; arco RC2 passa pela borda (z 0, OC1/2) e pelo encontro com o canal
  (Ø OC2), centro abaixo; o de trás é espelho. Chanfros internos 0,1: 45° na frente, 30° com o eixo atrás (5.248.0 — a D45 não faz 45° nas costas; o Mastor faz 45°).
- Tarugo (bucha Ø0): passes retos de desbaste no interno como o PSR 102 (5.248.0).
- Programa: G3 R(RC2 + 0,4), G2 R(RC3 − 0,4), G3 R0,4 nos encontros (como os programas do Mastor).
- Conferência: 75/90/6 → 85,2152 × 90,7681 × 5,7426; 99/120/10 → 113,378 × 121,152, RC2 13,0224, RC3 1,9949.

**Anel de borracha (A):**
- IC11 = d − g138(d) + 0,05·s (g138 = tabela `PSE138_G`); secção 0,67106·s + 0,2234 (s ≤ 17; 18 → 12,3841; ≥ 20 → 14,5151).
- Altura = `PSE138_HN` por H. Chanfros 45° (o interno de TRÁS a 30° com o eixo — a T4D4 não faz 45° nas costas, usuário 10/12/2026): interno 0,35/0,4/0,5/0,6/0,75 e externo 0,18/0,2/0,25/0,3/0,45
  (faixas de s ≤ 6 / < 8 / < 9 / < 9,75 / acima).
- Conferência: 75/90/6 → 73,8098 × 84,3223 × 4,8164.

## Como foram medidos
Mastor FSC aba do PS20I: valores I/O/H digitados (SendKeys "^a…{ENTER}") e o DXF exportado pelo botão de exportar do perfil;
camada "Component 1" = PU, "Component 2" = borracha. O Código/Materiais ficam desabilitados nesse perfil de 2 componentes.
