# PSE 138 — parâmetros (base FSC PS20A)

Gerador no Simulador desde a 5.128.0 (`GEN.pse138`, `pse138Geom`): peça U = anel PTFE (número), A = arruela (número + A).

PSE 138 = FSC **PS20A** (VEDANTES → Piston → Square ring activated). Cada item tem 2 programas: o número e o número + A.
- **PS20A-1** = anel de PTFE no Ø externo (igual ao anel do PSE 108).
- **PS20A-2** = arruela retangular de NBR/PU por dentro (no lugar do O-ring).

## Programas (cópia local dos .PIT, 114 programas; só 2023 em diante — os de 2021 são manuais)
| | Anel PTFE | Arruela NBR/PU |
|---|---|---|
| Ferramentas | T7D7 face/externo, T4D4 interno, T8D8 bedame | T3D3 face, T2D2 externo, T2D12 interno (T1D45 Ø pequeno), T5D5 faca |

Exemplo 045731 / 045731A, alojamento 75/90/7,5: PTFE 84,64/90,527 altura 7,2; NBR 73,81/83,966 altura 6,073 —
**igual ao padrão do Mastor** (aba V), então as regras abaixo valem para o gerador.

## Regras do Mastor FSC PS20A (aba V, 03/12/2026, 21 medidas; erro máx. 0,02 = arredondamento da tela)
Entradas: I = Ø fundo do alojamento (d), O = Ø cilindro (D), H = largura do alojamento. s = (O − I)/2.
Limites do Mastor: O ≥ I + 4 (s ≥ 2), O − I ≥ 1,3·H, H ≤ 20. Padrão do perfil: 118/140/11.

**Anel PTFE (PS20A-1)** — variáveis OC1, IC1, HC1, CHO1/CHO2 (chanfros externos, 45°)
- OC1 = O + 0,00375·O + c, c = 0,1875 (O < 300) · 0,135 (300 ≤ O < 315) · 0,05 (O ≥ 315)
- secção = 0,3925·s, no máximo 6,965 (s > 17,75) → IC1 = OC1 − 2·secção
- HC1 = H − folga, folga = 0,25 (H < 6,25) · 0,04·H (6,25 ≤ H ≤ 13) · 0,5 (H > 13)
- chanfro CHO (dois lados iguais): 0,25 (H ≤ 4) · 0,45 (4,5 ≤ H ≤ 9,2) · 0,90 (H ≥ 9,5)

**Arruela NBR/PU (PS20A-2)** — variáveis IC11, OC11, HC11, CHI11/CHI12 (chanfros internos, 45°)
- IC11 = I − g(I) + 0,05·s, g(I) por tabela (interpolar):
  20 0,71 · 30 0,895 · 50 1,215 · 75 1,565 · 100 1,875 · 150 2,415 · 200 2,865 · 250 3,265 · 300 3,605 · 400 4,185 · 500 4,635
  (I = 10 com s 7,5 sai fora da curva: IC11 8,88, secção 5,575 — Ø < 20 não calibrado)
- secção = 0,648·s + 0,22 → OC11 = IC11 + 2·secção (vale até s 15; s 20/25 o Mastor aumenta a secção: 14,11 / 19,44)
- HC11 por tabela de H (interpolar), H ≥ 15 → 0,854·H:
  3 2,39 · 4 3,19 · 4,5 3,59 · 5 4,00 · 6 4,82 · 7 5,65 · 7,5 6,07 · 8 6,50 · 9 7,36 · 9,2 7,53 · 9,5 7,80 · 10 8,23 ·
  11 9,12 · 12 10,02 · 13 10,94 · 14 11,87 · 15 12,81 · 16 13,66 · 17 14,52 · 18 15,37 · 20 17,08
  (não depende de s nem de I)
- chanfro CHI (dois lados iguais) pela secção da arruela: 0,35 (s ≤ 6) · 0,40 (s 6,5–7,5) · 0,50 (s 8–8,5) ·
  0,60 (s 9–9,5) · 0,75 (s ≥ 9,75)

## Tolerâncias no desenho do Mastor
- Alturas: ±0,2 (H 11) / ±0,1 (H 3).
- OC1: +0,4 / −0,3 (aprox., leitura pequena na tela). IC11: tolerância maior, negativa (ainda não lida com precisão).

## Conferência
Script de conferência das regras contra os 21 pontos: ver histórico desta sessão (PowerShell, `Interp` + tabelas acima).

## PSH 138 (haste) = Fast Seal RS20A — PSE 138 com os anéis invertidos (5.131.0, 03/12/2026)
Mastor › Rod › Square ring activated › RS20A (padrão 230/258/13; exige O − I ≥ 1,4·H). Programas no W:: 045338 (RS20A-1, teflon)
e 045338A (RS20A-2, borracha) — só 3 programas RS20A no W:. d = Ø da haste, D = Ø do fundo do alojamento, s = (D − d)/2.
- Teflon: Ø int. = d − 0,00375·d − 0,1875 (0,135 de 300 a 315; 0,05 acima) · secção 0,3925·s (máx. 6,965) · altura = PSE 138.
  Chanfros (045338): grande na haste = 0,25/0,45/0,9 pela altura (frente 45°, trás 30°), 0,25 por fora (45°).
- Borracha: Ø ext. = D + g(D) − 0,05·s + 0,045 (g = tabela do PSE 138) · secção 0,648·s + 0,22 · altura = tabela do PSE 138.
  Chanfros (045338A): por fora pela secção (0,35…0,75, 45°), por dentro metade do chanfro do teflon (frente 45°, trás 30°).
- Conferido (aba V): 230/258/13, 100/115/8, 100/120/8, 100/130/12, 75/90/7,5, 50/65/8, 150/165/8 — erro ≤ 0,03.
- O antigo "PSH 138 (DHR)" (PTFE na haste + O-ring) passou a se chamar PSH 124 (DHR) (pasta de desenho PSH 124).

## Lido no Mastor (28/12/2026)
Só leitura da aba V. **Nada mudou no gerador**: o que está diferente fica para o usuário decidir.
OC1/IC1 = borracha; IC11/OC11 = anel de teflon.

| I/O/H | OC1 | IC1 | IC11 | OC11 |
|---|---|---|---|---|
| 10/20/5 (HC1 4,75; HC11 4,00) | 20,27 | 16,34 | 9,75 | 16,67 |
| 15/25/5 | 25,29 | 21,36 | 14,64 | 21,56 |
| 200/232/15 (HC1 14,50; HC11 12,81) | 233,06 | 220,50 | 197,94 | 219,10 |
| 200/235/15 | 236,07 | 222,33 | 198,02 | 221,12 |
| 200/240/15 | 241,09 | 227,15 | 198,15 | 226,37 |

- Pontos novos da tabela g: g(10) = 0,50 e g(15) = 0,61.
- Secção da borracha 0,648·s + 0,22 só vale até s 17,75. Acima: 11,72 + 1,066·(s − 17,75) (14,11 em s 20; 19,44 em s 25).
- Teflon máximo 6,965 confirmado.
- Tolerância do IC11: ±0,2 em Ø pequeno e ±1,2 em Ø 200. OC1: +0,4/−0,3.
