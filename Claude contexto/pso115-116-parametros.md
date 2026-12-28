# PSO 115 (TGH) e PSO 116 (TGC) — parâmetros (23/12/2026)

Fontes: desenhos do Mastor nas pastas `DESENHOS\PSO 115` / `PSO 116` e 62 programas da rede (cabeçalhos R10B e TGH = PSO 115; R11B e R11A = PSO 116).
Código: `ROTG_*` / `rotg*` no `Simulador CNC.html`. H = largura do canal; s = secção do alojamento no raio.

## Forma
- PSO 115: eixo. Canaletas em V no Ø interno, assento do O-ring no Ø externo. PSO 116: camisa, o contrário.
- Assento côncavo (R10B, R11B: quase todos) ou reto com flancos a 45° (TGH, R11A).

## Medidas
- Altura da peça = H − 0,3. Altura teórica hT = H − 0,2 (até H 6,2) ou H − 0,4 (acima).
- Lado que veda: chanfro 0,1 × hT a 45°; canaleta de largura 0,3 × hT (mín. 0,8), fundo com o raio da ferramenta (0,4); 1 no centro, 2 (em 1/3 e 2/3) a partir de H 5,9.
- Lado do O-ring: chanfro 0,15 (0,10 abaixo de 2,5 de altura); corda do assento côncavo 0,75 × hT; boca do reto 0,84 × altura.
- Aperto no Ø que veda: 0 (Ø do eixo / da camisa). Exceções vistas: 260 → 260,34 e 60 → 60,2.

| H até | O-ring | sobra no raio para o O-ring | fundo do assento | s padrão | secção da peça |
|---|---|---|---|---|---|
| 2,7 | 1,78 | 1,15 | 0,40 | 2,45 | 1,70 |
| 3,7 | 2,62 | 2,081 | 0,531 | 3,75 | 2,20 |
| 5,2 | 3,53 | 2,814 | 0,514 | 5,50 | 3,20 |
| 7,4 | 5,33 | 4,116 | 0,316 | 7,75 | 3,95 |
| acima | 6,99 | 5,526 | 0,956 | 10,50 | 5,93 |

Secção da peça = s − sobra + fundo. Secções 2,2 e 8,1 têm poucas amostras. Fora do s padrão: calcula igual e avisa.

## Tolerâncias do desenho (usuário 23/12/2026)
- PSO 115 = PSH 129: Ø interno e externo para menos. PSO 116 = PSE 108: para mais. Cada Ø pelo seu tamanho (`dhTolVal`): 0,2 até 50; 0,3 até 100; 0,4 até 200; 0,6 até 300; 0,8 acima.
- Nos dois: altura 0/−0,1; secção +0,1/−0,05.

## Programa
- PTFE: T7D7 (face + externo na sequência), T4D4 interno (T2D14 abaixo de Ø12, T2D45 até 15), T8D8 corte F0.100. PU e NBR: ferramentas de sempre.
- Interno, flancos feitos pelas costas da ferramenta: T4D4 32°, T2D12 / T2D1 45°, outras 30°. O desenho mostra 45°.

## Conferência (23/12/2026)
- 047172, 046955, 044486, 044559, 046138, 045640: contorno igual ao programa real (até 0,05 no raio; a 047172 tem as canaletas 0,03 mais juntas).
- 046315 e 046317 (Ø254 e Ø292) e 046160 (Ø244,5 x 260): o programa real tem a peça mais grossa e o assento mais fundo. Para repetir, usar os campos "Ø da peça, lado do O-ring" e "Ø do fundo do assento".
- Falta: primeira peça na máquina.

## Lido no Mastor (28/12/2026)
Só leitura da aba V. **Nada mudou no gerador**: o que está diferente fica para o usuário decidir.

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
