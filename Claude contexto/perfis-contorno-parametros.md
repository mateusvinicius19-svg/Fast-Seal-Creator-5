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

## Regra comum — ângulo pelas costas da ferramenta interna (`ctCosta`)
45° só com a T2D12; T1D45, T4D4 e as pequenas no máximo 30°. O programa e o desenho usam a mesma conta. Perfis em "L" (`fundo` / `fundoI`)
usam o desbaste em degraus `ctDesb`: cada nível desce até o contorno + sobremetal, e o último segue o contorno.

## PSH 216 (RS21A) — 018149, 024211, 020143, 043007, 045895
- Medidas da peça: ponta do lábio no Ø interno pedido. Aba atrás 1 mm (PU 0,2 H), lábio com 1 mm de parede (PU 0,12 s).
- O interno abre 5 mm no Ø da ponta até trás (no máximo 30°, a T4D4 corta pelas costas). Canto R1. Material padrão PTFE+BR.
- "Medidas do alojamento? S" = ponta com 2/3 do aperto da tabela.

## PSE 216 (PS21A) — 045327, 041855, 040144, 042967, 044910
- Aba 0,3 H (1,2 a 4,5); parede do lábio 0,34 H (1,45 a 2,7, máx. 0,4 s); externo fecha 0,4 + 0,1 H no Ø até trás; boca com chanfro.

## PSH 300 (RS24P-P) — 027309, 029738
- PSH 105 com dentes no interno: 1º dente com 2/3 do aperto da tabela, 2º com metade, 3º no Ø nominal; passo 0,23 H, subida 21,5° atrás do dente
  e queda 45° de 0,3. Lábio interno recuado 0,125 s. Folga do calcanhar 1,5 × tabela. Altura baixa: menos dentes, com aviso.

## PSE 140 (PS18F-1) — 046731, 044868, 043188, 045374, 036536
- Medidas do alojamento (padrão). O-ring pela secção: <3 → 1,78 · <4,6 → 2,62 · <6,6 → 3,53 · <9 → 5,33 · <13,2 → 6,99 · senão 8,40.
- Assento = secção − 0,8 × O-ring; ombros 0,1 × O-ring; altura da peça = canal − 0,2 (−0,3 a partir de 6 mm).
- Externo: duas pontas 45° no Ø da camisa a 0,14 H das faces, V de 0,14 H e centro rebaixado 0,07 H.

## PSO 108 (R09P-P) — 030617, 030618, 032745, 032746
- Externo reto; lábio interno com a ponta no Ø pedido e abrindo até 17,6° para trás; face do lábio recuada 0,13 s − 0,4 (máx. 0,15 H).
- Canal 0,62 H (menos quando a secção é pequena), lado de fora a 18,3°, R0,5.

## PSO 112 (R05C) — 024412, 027741, 035899, 036557, 037264
- Externo +0,055 s no Ø (máx. 0,53) com um pico de +0,06 s no meio; interno +0,167 s com dois picos no Ø do eixo e canaleta no meio.
- Medidas da peça; com "medidas do alojamento" a altura sai 0,5 menor (0,15 H em canal pequeno).

## PSH 238 (RS20C) — 025063 / 025063A, 039182 / A, 043038, 043348, 045358 · PSE 238 (PS20C) — 045206, 032464 / 032464A
Duas peças, na família do PSE 138 (`is138` + `is238`): U = anel de teflon (número), A = anel de borracha (número + A). Entram as medidas do
alojamento. Contornos em `ct238Geom`; programa pelo `fscRingBuild`, desenho pela folha do PSE 138 com as cotas de `ct238Cotas`.
- Teflon: altura 0,94 H; parede 0,41 s a partir da haste; frente com folga 0,18 s no Ø; lábio a 0,44 H da face com aperto 0,08 s no Ø; rampa de
  55° até o lábio e depois abre 5,6° até o chanfro de trás (0,55 x 30°, raio 1). Fora: 0,25 x 45° na frente e 0,5 atrás.
- Borracha: altura 0,805 H; folga 0,12 s no Ø até o teflon; espessura 1,1 × o espaço livre; chanfros 0,35 / 0,6 no lado do alojamento e 0,18 no
  lado do teflon. No PSE o externo é abaulado (raio 1,13 × altura), como no 032464A; nos PSH reais ele é reto.
- PSE = PSH virado (r' = (d + D)/2 − r). Só um par completo do PSE existe na rede (032464 / A): conferir a primeira peça com mais atenção.
