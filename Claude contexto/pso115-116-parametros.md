# PSO 115 (TGH) e PSO 116 (TGC) — parâmetros (23/12/2026)

Fontes: desenhos do Mastor nas pastas `DESENHOS\PSO 115` / `PSO 116` e 62 programas da rede (cabeçalhos R10B e TGH = PSO 115; R11B e R11A = PSO 116).
Código: `ROTG_*` / `rotg*` no `Simulador CNC.html`. H = largura do canal; s = secção do alojamento no raio.

## Forma
- PSO 115: eixo. Canaletas em V no Ø interno, assento do O-ring no Ø externo. PSO 116: camisa, o contrário.
- Assento côncavo (R10B, R11B: quase todos) ou reto com flancos a 45° (TGH, R11A).

## Medidas (28/12/2026: iguais ao Mastor, menos o aperto, a pedido do usuário)
- Altura da peça = H − 0,2 (até H 6,2) ou H − 0,4 (acima) = hT.
- Aperto no Ø que veda: 0 (5.391.1, usuário 28/12/2026 "voltar sem aperto"): Ø igual ao digitado, como nos programas reais. O Mastor usa 0,5 % (0,995·I / 1,005·O): só pelo campo "Aperto".
- Lado que veda: chanfro 0,1 × hT a 45°; canaleta de largura 0,3 × hT (mín. 0,8; 0,2 × hT com H acima de 7,4), fundo R0,4; nenhuma até H 2,7,
  1 no centro, 2 (em 1/3 e 2/3) a partir de H 5,9.
- Lado do O-ring: chanfro 0,15 (0,10 abaixo de 2,5 de altura; o Mastor usa 0,02 a 0,06, quase canto vivo: não copiado); corda do assento côncavo
  0,75 × hT; boca do reto 0,84 × altura.

| H até | O-ring | sobra no raio para o O-ring | fundo do assento 115 / 116 | s padrão |
|---|---|---|---|---|
| 2,7 | 1,78 | 1,465 | 0,475 | 2,55 |
| 3,7 | 2,62 | 2,18 | 0,475 | 3,75 |
| 5,2 | 3,53 | 2,815 | 0,595 | 5,50 |
| 6,1 | 5,30 | 4,32 | 0,595 | 8,00 |
| 7,4 | 5,33 | 4,115 | 0,96 / 1,00 | 7,75 |
| acima | 6,99 | 5,515 | 0,96 / 1,00 | 10,50 |

Secção da peça = s − sobra + fundo, com o s nominal (o aperto, quando digitado, desloca a peça e não muda a secção). Fora do s padrão a sobra fica constante:
conferido com 044692, 044696 (canal 6, s 8 e 7,5) e 046139 (canal 6,3, s 8).

## Tolerâncias do desenho (usuário 23/12/2026)
- PSO 115 = PSH 129: Ø interno e externo para menos. PSO 116 = PSE 108: para mais. Cada Ø pelo seu tamanho (`dhTolVal`): 0,2 até 50; 0,3 até 100; 0,4 até 200; 0,6 até 300; 0,8 acima.
- Nos dois: altura 0/−0,1; secção +0,1/−0,05.

## Programa
- PTFE: T7D7 (face + externo na sequência), T4D4 interno (T2D14 abaixo de Ø12, T2D45 até 15), T8D8 corte F0.100. PU e NBR: ferramentas de sempre.
- Interno, flancos feitos pelas costas da ferramenta: T4D4 32°, T2D12 / T2D1 45°, outras 30°. O desenho mostra 45°.

## Conferência da regra antiga (23/12/2026, até a 5.390.2)
- 047172, 046955, 044486, 044559, 046138, 045640: contorno igual ao programa real (até 0,05 no raio; a 047172 tem as canaletas 0,03 mais juntas).
- 046315 e 046317 (Ø254 e Ø292) e 046160 (Ø244,5 x 260): o programa real tem a peça mais grossa e o assento mais fundo. Para repetir, usar os campos "Ø da peça, lado do O-ring" e "Ø do fundo do assento".
- Falta: primeira peça na máquina.

## Lido no Mastor (28/12/2026)
Só leitura da aba V. Aplicado no gerador na 5.391.0: as 13 medidas saem com diferença de até 0,01 mm digitando o aperto de 0,5 % (o padrão é sem aperto desde a 5.391.1). A coluna "Simulador" abaixo é a regra antiga.

| R11B (PSO 116) I/O/H | OC | IC | fundo do assento | HC | canaletas | O-ring |
|---|---|---|---|---|---|---|
| 100/105,1/2,2 | 105,63 | 102,51 | 103,46 | 2,00 | 0 | 1,78 |
| 100/107,5/3,2 | 108,04 | 103,95 | 104,90 | 3,00 | 1 × 0,90 | 2,62 |
| 100/111/4,2 | 111,56 | 105,00 | 106,19 | 4,00 | 1 × 1,20 | 3,53 |
| 100/116/6 | 116,58 | 108,03 | 109,22 | 5,80 | 2 × 1,74 | 5,30 |
| 100/115,5/6,3 | 116,08 | 106,81 | 108,81 | 5,90 | 2 × 1,77 | 5,33 |
| 100/121/8,1 | 121,61 | 109,64 | 111,64 | 7,70 | 2 × 1,54 | 6,99 |
| 271/292/8,1 | 293,47 | 281,50 | 283,50 | 7,70 | 2 × 1,54 | 6,99 |

| R10B (PSO 115) I/O/H | OC | fundo do assento |
|---|---|---|
| 100/105,1/2,2 | 102,62 | 101,67 |
| 100/107,5/3,2 | 103,59 | 102,64 |
| 100/111/4,2 | 106,06 | 104,87 |
| 100/115,5/6,3 | 108,69 | 106,77 |
| 100/121/8,1 | 111,39 | 109,47 |
| 244,5/260/6,3 (IC 243,28) | 252,47 | 250,55 |

- Aperto no Ø que veda = 0,5 %: PSO 116 OC = 1,005·O; PSO 115 IC = 0,995·I. No Simulador é 0.
- Secção da peça e fundo do assento não mudam com o Ø:

| canal | secção da peça (R10B / R11B) | fundo do assento (R10B / R11B) | sobra p/ O-ring | Simulador: secção / fundo / sobra |
|---|---|---|---|---|
| 2,2 | 1,56 | 0,475 | 1,465 | 1,70 / 0,40 / 1,15 |
| 3,2 | 2,045 | 0,475 | 2,18 | 2,20 / 0,531 / 2,081 |
| 4,2 | 3,28 | 0,595 | 2,815 | 3,20 / 0,514 / 2,814 |
| 6,3 | 4,595 / 4,635 | 0,96 / 1,00 | 4,115 | 3,95 / 0,316 / 4,116 |
| 8,1 | 5,945 / 5,985 | 0,96 / 1,00 | 5,515 | 5,93 / 0,956 / 5,526 |

- Maior diferença: canal 6,3, com assento bem mais fundo no Mastor. Explica a exceção 046160 (244,5 x 260) da Conferência acima.
- Altura do Mastor = H − 0,2 (até 6,2) ou H − 0,4 (acima); chanfro do lado do O-ring 0,02 a 0,06; canaleta com raio 0,4. Limite: O > I + 5.

## Programas reais x Mastor (28/12/2026)
De 65 programas R10B / R11B medidos (2023 a 2026), quase todos saíram SEM o aperto de 0,5 % (Ø do eixo / da camisa igual ao digitado) e muitos com a peça
mais fina que a do Mastor (canal 6,3: secção 3,95 a 4,60; canal 4,2: 3,20): as medidas foram trocadas à mão na aba V. O padrão é sem aperto,
como eles. Para repetir um programa antigo com a peça mais fina: "Ø da peça, lado do O-ring" com o valor dele.
