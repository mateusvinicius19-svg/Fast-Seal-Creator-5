# Perfis do Mastor sem gerador no Simulador — medidas lidas (28/12/2026)

Base para criar perfis novos. I/O/H em mm; s = (O − I)/2; IC/OC = Ø interno/externo. "Regra" = bate nas medidas lidas (só 2 ou 3 por perfil):
conferir com programas reais antes de criar o gerador. Uso = programas `.PIT` de 2025 em diante no cache deste PC.

## RS06P (378 programas) e RS06PW (65) — gaxeta de haste com O-ring
RS06P é o provável PSH 104. **Confirmar o nome com o usuário.**

| I/O/H | IC1 lábio | IC2 | MC1 centro O-ring | O-ring | OC1 | OC2 lábio | HI2 = HO1 | HI1 | CHI1 | CHO1 | CHI2 | CHO2 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 25/33/6,5 | 24,57 | 25,60 | 29,20 | 1,78 | 33,20 | 33,82 | 2,08 | 0,37 | 0,60 | 0,45 | 1,25 | 0,50 |
| 100/115/12 | 99,41 | 101,02 | 107,77 | 3,53 | 115,27 | 116,12 | 3,76 | 0,67 | 0,75 | 0,60 | 2,00 | 0,80 |
| 200/225/18 | 199,26 | 201,57 | 212,82 | 6,99 | 225,32 | 226,35 | 6,09 | 1,08 | 1,25 | 1,05 | 2,00 | 0,80 |

- HI1 = recuo do lábio interno. Altura da peça = H digitado (PART DIM).
- RS06PW 100/115/12: igual, mais um 2º lábio atrás no interno: Ø 100,00, a 1,18 da face de trás, volta ao reto (Ø 101,02) em 0,34.

## RS09P (43) e RS09PW — gaxeta de haste com canal reto

| I/O/H | IC1 lábio | IC2 | IC3 | canal MC2 / MC3 | fundo do canal ET | OC1 | OC2 lábio | HI2 = HO1 | CHI1 | CHO1 | CHI2 | CHO2 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| ≈24,5/36/5,5 (I lido com pouca nitidez) | 23,95 | 25,62 | 25,62 | 27,49 / 33,71 | 1,00 | 36,35 | 37,25 | 2,56 | 1,00 | 0,84 | 0,57 | 0,60 |
| 100/115/12 | 99,54 | 101,56 | 102,39 | 104,00 / 112,11 | 1,22 | 115,56 | 116,58 | 4,20 | 1,22 | 1,07 | 1,28 | 0,80 |

- RS09PW 100/115/12: igual, mais 2º lábio atrás: Ø 100,31, a 1,45 da face de trás; o interno fica reto em Ø 101,56.

## WH07B (159) — raspador. O WH07A (1210) não aparece no Mastor deste PC

| I/O/H | HC total | HI1 aba | IC1 ponta | IC2 | IC3 | MC1 | MC2 | OC1 | CHI1 | CHI2 | CHO |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 25/33,5/4 | 7,50 | 3,50 | 24,39 | 25,43 | 25,59 | 26,03 | 31,05 | 33,50 | 0,41 | 0,45 | 0,22 |
| 100/115/7 | 13,92 | 6,92 | 98,63 | 100,75 | 101,04 | 101,60 | 110,00 | 115,00 | 0,74 | 0,65 | 0,28 |

- Regra: Ø externo = O; IC2 = I + 0,1·s; IC3 = I + 0,139·s; altura do corpo = H; raio 0,40 no canto da aba. Limite do Mastor: H < 10.

## SS17 (31), RS17 (32) e PS17 (34) — anel em X

| Perfil | I/O/H | altura da peça | IC1 | IC2 fundo | OC1 | OC2 fundo | chanfro | largura do V |
|---|---|---|---|---|---|---|---|---|
| SS17 | 19,2/26,1/3,6 | 3,60 | 19,00 | 20,12 | 26,30 | 25,18 | 0,56 | 1,12 |
| SS17 | 100/115/8 | 8,00 | 99,57 | 102,01 | 115,43 | 112,99 | 1,22 | 2,44 |
| RS17 | 100/115/8 | 8,00 | 99,84 | 102,28 | 115,89 | 113,46 | 1,22 | 2,44 |
| PS17 | 100/115/8 (METAL DIM) | 7,00 | 99,17 | 101,61 | 115,22 | 112,78 | 1,14 | 2,28 |

- Regra: chanfro = 0,163 × o menor entre s e a altura da peça; V com largura 2 × chanfro no centro da altura; V só na frente (não atrás), com a mesma profundidade.
- SS17: aperto ≈ 0,0575·s no Ø, de cada lado. RS17 e PS17 só têm um ponto cada.

## SS11A (80) — gaxeta em V com rasgo
Regra completa (bate nas duas medidas): IC = I; OC = O; altura = H; laterais com 3° fechando para trás, comprimento 0,84·H; chanfro 45° atrás;
lábios a 30°; rasgo de 1,00 com fundo a H/2 da frente. Lidas: 154,29/175,71/8,6 e 100/115/8.

## SS11B (58) — anel em V
Regra: IC = I; OC = O; laterais com 3° até H/2, depois 45° até a face de trás; lábios a 45°; rasgo de 1,60.
Fundo do rasgo, a partir da frente: 2,60 em 15,6/25,8/4 e 4,20 em 100/115/8. Em 100/115/8 o Mastor mostra só as cotas e some com o desenho (medida que não fecha).

## RS18K (33) — anel de teflon com O-ring no externo

| I/O/H | O-ring | HC | IC1 | OC1 fundo | OC2 | Ø int. O-ring | chanfro |
|---|---|---|---|---|---|---|---|
| 36/43,3/4,5 | 3,53 | 4,28 | 35,72 | 37,16 | 39,32 | 37,32 | 0,22 × 45° |
| padrão (I/O/H sem leitura segura) | 6,99 | 7,88 | 52,23 | 53,67 | 58,33 | 52,78 | 0,35 × 45° |

## WH12B (20) — raspador duplo com canal no externo (5 medidas: I/O/H/O1/H1)
58/68/4,1/64/1,65: HC 11,79; HI1 0,60; HI3 3,76; IC1 57,32; IC2 59,34; IC3 57,67; MC1 64,29; MC2 61,23; MC3 66,61; MC5 60,01; MC6 63,50;
OC1 68,67; OC2 69,50; OC3 64,66 (fundo do canal); OC4 68,57; RC1 0,40; RC2 3,05. Só essa medida foi lida.

## VPA03A (37) — jogo chevron, variação do PSH 110 (I/O/H/N)
Não muda com o Ø: 10/20/26 N4 e 18/28/26 N4 (s = 5) dão as mesmas diferenças.
- Macho Ø O − 1,00, chanfro 0,52. Fêmea Ø O − 0,20, chanfro 0,46. Intermediária Ø O + 0,45.
- Peças avulsas (medida da peça):
  - VPA03A-1S macho 10/20/3: altura total 4,50; nariz com 2,00 de largura; chanfros 0,30.
  - VPA03A-2S fêmea 10/20/5: raio do fundo 1,15; chanfros 0,46.
  - VPA03A-3S intermediária 26,5/36/3,9: Ø nos lábios 36,28 / 26,22; fundo a 2,73 da frente (0,7·H); raio 1,09; costas a 45°.

## Não lidos
- WH07A: não aparece na busca do Mastor. Para o gerador, usar os programas reais.
- PS18A, PS18C, PS18K, PS18O: não apareceram na busca por "S18".
- DFS01, RB01, RS16P, VPA05, RS51A, PS17H e PS17I: não abertos.