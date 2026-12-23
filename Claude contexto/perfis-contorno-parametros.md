# Perfis por contorno (base CT do Simulador) — regras medidas nos programas reais

Usuário 23/12/2026: "criar … faça 1 por vez e deixa o melhor possível". Todos EM TESTE até a primeira peça aprovada.

Base: `CT_GEO["NNN"](c)` devolve o contorno da PEÇA em [z, raio] (Z0 = face, −H = trás), sem compensar a ferramenta. As funções `ct*`
fazem o resto: `ctOffset`/`ctPath` (raio da ponta 0,4), `ctCanal` (T3D3 em níveis: último, +1, depois de 3 em 3), `ctBuild`, `ctViewsSVG`
(cotas da lista `cot`), `ctProfile` (3D e cartão). PSE = PSH virado (`ctMirror`, r' = (d + D)/2 − r). Perfil novo = uma função `CT_GEO` + `GEN`.

Letras: s = secção = (D − d)/2 · H = altura · apertos e folgas em mm no Ø · tA/tB/tD = tabelas TG_A/TG_B/TG_D do Fast Seal pela faixa do Ø.

## PSH 139 (Mastor SS13B-P / RS13B-P) — conferido com 046981, 044367, 044366, 046992
- U simétrico; os dois lábios em ponta aguda na face. Aperto: tabela, no máximo 0,4 s. Folga do calcanhar int.: tabela, mínimo 0,5.
- Lábio = 0,667 s, no máximo 0,45 H; canal com a mesma profundidade.
- Dentro de cada lábio: arco convexo R = s que passa na ponta e encosta no raio do fundo (0,2 s, mín. 0,5).

## PSH 141 (RS19P-P) — 045990, 045564, 040490, 029967 · PSE 141 (PS19A-P) — 045997, 045421, 005372, 025085
- Pontas cortadas a 17° (tan 0,3058). Lábio comprido (lado parado): 1,1 s, máx. 0,6 H; espessura 0,29 s.
- Lábio curto (lado que trabalha): recuado 0,4 s (máx. 0,3 H), espessura 0,35 s, termina 0,08 s antes do outro.
- Aperto do lábio curto: PSH 0,4 s; PSE 0,8 × tabela (1,2 até Ø250). Altura baixa: diminui para o lábio não passar de 35° (30° com a T1D45).
- Aperto do lábio comprido: PSH 0,8 × tabela; PSE 1,5 até Ø250. Folga do calcanhar 0,6 × tabela.
- Canal 0,92 s (máx. 0,5 H), raio 0,15 s. A face acompanha as pontas (faceia em mais de um passe quando tira mais de 2 mm).
- "PSE 141 A" (PS41A) é outro perfil.

## PSH 205 (RS03P) — 046165, 046247, 036534, 039959 · PSE 205 (PS03P) — 034374, 039957
- "Pescoço" na raiz dos lábios a 0,71 s da face (máx. 0,58 H): lado parado 0,1 s para dentro; lado que trabalha 0,19 s, com no máximo 30°.
- Lado parado: aperto 0,16 s, chanfro 0,1 s, parede 0,2 s. Lado que trabalha: aperto 0,25 s, face recuada 0,05 s, ponta com raio 0,09 s + 0,1, parede 0,23 s.
- Canal de fundo reto na altura do pescoço; lados 17,5° (o lado que trabalha começa a 20°).
