# PSE 22 — base Fast Seal PS26B (regras tiradas do Mastor, 15/12/2026)

Usuário 15/12/2026: "PSE 22 é composto por 3 itens… mesmo padrão do Chevron (PSH 110)… salvar os 3 de uma vez, 3 materiais…
normal, A e B". Perfil do Mastor escolhido: **PS26B** (interno do ativador com 2 canais). Variações depois (usuário): interno reto
(PS26A?) e com 1 canal (PS26C) — "só muda a parte do interno".

DXF exportados do Mastor (aba N, botão .DXF) em 20 medidas: 21/32/8,8 · 25/40/10 · 40/50/8,1 · 50/65/10 · 60/75/10 · 63/80/14 ·
90/105/10 · 90/105/12,5 · 90/105/16 · 95/110/10 · 100/125/10 · 100/125/15 · 100/125/20 · 115/127/11,9 · 120/140/15,5 ·
140/160/17 · 150/165/10 · 200/215/10 · 250/265/10 · 270/300/20. Layers: Component 1 = vedador, 2 = ativador NBR, 3/4 = arruelas.

Entradas = medidas do ALOJAMENTO: d (Ø fundo), D (Ø cilindro), H (largura). s = (D − d)/2, R = D/2, r = d/2.
Z a partir de uma parede do alojamento (o conjunto é simétrico no meio de H).

## Arruela (2 por conjunto, PS26B-3) — igual ao PS27C
- folga da parede 0,05·s; largura wA = 0,2·H − 0,03·s
- Ø ext. = D; Ø int. = D − 1,18·s
- chanfros 45° no externo 0,0236·s (os dois lados); interno: chanfro 0,0354·s do lado da parede, R0,4 do lado do vedador
- confere com 047056B (21/32/8,8): Ø32 / Ø25,51 / largura 1,595

## Vedador (PS26B-1, PTFE+BR / PU) — retângulo
- folga da arruela 0,025·s → face a xf = 0,075·s + wA da parede; largura wV = H − 2·xf (= 0,6·H − 0,09·s)
- Ø ext. = D + 0,099·s (raio R + 0,0495·s); Ø int. = D − 0,681·s (raio R − 0,3405·s)
- chanfros 45°: externo 0,45 (0,9 quando wV ≥ 9); interno 0,25 — nos dois lados
- confere com 047056A: Ø32,545 / Ø28,255 / largura 4,785

## Ativador NBR (PS26B-2) — 2 canais no interno
- face a f = 0,075·s + 0,2 da parede; largura WA = H − 2·f
- fundo (Ø int.) raio b = r − k, k pela faixa de d: d < 50 → 0,1666 · d < 63 → 0,2706 · d < 100 → 0,3706 · d < 150 → 0,4706 · senão 0,5722
- degrau raio b + 0,4·s, chanfro 0,3 × 45° na quina de fora; parede do degrau a 0,222·WA da face (+ f da parede), raio R0,4 no pé
- topo (platô) raio b + 0,6825·s; chanfro do ombro 45° = 0,5 (s ≤ 6) / 1,0 (s ≥ 7,5)
- chanfro do fundo nas faces ≈ 0,0555·WA × 45°
- 2 canais no fundo: centros a 0,293·WA de cada face (simétricos), profundidade 0,05·s, meia-corda 0,11·WA
  (raio = (meia-corda² + prof²) / (2·prof))
- confere com o programa MCS 047056: Ø degrau 25,067, Ø platô 28,174
- (parede do degrau, centros e meia-corda: proporção média, erro ≤ 0,06 mm contra o Mastor)

## Altura peça (2ª opção do usuário)
Altura do conjunto de cima = 2·wA + wV = H − 0,15·s → H do alojamento = altura peça + 0,15·s (diâmetros continuam os do alojamento).
O ativador segue a proporção (calculado com esse H).

## Programas salvos no W: (peças variam)
- 047056 (21/32/8,8, 15/12/2026): normal = ativador NBR (MCS), A = vedador PTFE (PS26B-1), B = arruela (PS26B-3)
- 044423 (PS27C): normal = vedador PU, A = arruela, B = ativador NBR (MCS)
- Ferramentas dos anéis (Mastor): face T7D7, externo T7D7, interno T4D4, corte T8D8 (como o anel do PS20A-1 / fscRingBuild).

## Variações PS26A e PS26C lidas no Mastor (28/12/2026)
Só leitura da aba V. **Nada mudou no gerador**: o que está diferente fica para o usuário decidir.
Só muda o interno; arruelas (Ø int. = D − 1,18·s), Ø externo do vedador (D + 0,099·s), larguras e degrau (IC12 = IC11 + 0,8·s) = PS26B.
- **PS26A (interno reto)**: k igual ao PS26B (Ø60 0,27; Ø100 0,47; Ø330 0,57); vedador IC1 = D − 0,681·s; nas pontas do interno rampa de 25°
  com o eixo, comprimento em Z ≈ 0,22·WA de cada lado. Lidas: 60/75/12 (IC11 59,46, IC12 65,46, IC1 69,89), 100/120/16 (99,06 / 107,06 / 113,19) e 330/355/25.
- **PS26C (1 canal)**: k no raio = 0,08 (Ø60), 0,105 (Ø100), 0,135 (Ø176); vedador IC1 = D − 0,721·s; canal em arco no centro com profundidade
  0,1·s e meia-corda ≈ 0,302·WA; chanfro do fundo ≈ 0,0615·WA × 45°; platô ≈ 0,672·s acima do fundo.

| PS26C | IC11 | IC12 | IC13 | IC1 | HC1 | HC11 |
|---|---|---|---|---|---|---|
| 60/75/12 | 59,84 | 65,84 | 61,34 | 69,59 | 6,53 | 10,48 |
| 100/120/16 | 99,79 | 107,79 | 101,78 | 112,79 | 8,70 | 14,10 |
| 176/201,3/25 | 175,73 | 185,85 | 178,26 | 192,18 | 13,86 | 22,70 |
