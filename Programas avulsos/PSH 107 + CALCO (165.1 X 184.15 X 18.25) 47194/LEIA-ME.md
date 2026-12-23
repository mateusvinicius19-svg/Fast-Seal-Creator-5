# PSH 107 (165,1 x 184,15 x 12,7) com calço na frente (VEDADOR 165,1 x 184,15 x 6,35) — PU

Pedido do usuário (23/12/2026): "vou usar a psh 107 e ela vai com o calço na frente contornando o perfil". Itens do ARGUS: gaxeta
**47194**, calço (vedador) **47193** (é o cód. interno, não o número do programa). Altura do calço 6,35 **no total, já com as pontas**.

| Peça | Medidas | Ferramentas |
|---|---|---|
| Gaxeta | PSH 107 do Simulador + chanfro 1 x 45° nos dois lábios, do lado do O-ring | T3D3, T4D72, T2D2, T2D12, T5D5 |
| Calço | corpo 5,55 + pontas 0,8; chanfro das pontas 45°; rebaixo R2,815 (O-ring 5,33 + 0,15) no Ø174,625 | T3D3, T2D2, T2D12, T5D5 |

- Montado: 12,7 + 5,55 = **18,25**. Folga de 0,1 no raio entre a ponta e o chanfro do lábio e de 0,15 entre o rebaixo e o O-ring.
- Buchas PU que o usuário passou: gaxeta 162x207; calço 162x207, 152x192, 157x198 e 159x198 (um programa para cada, mesmo número 47211).
- Calço: Z0 = topo das pontas (lado da gaxeta); a frente lisa é a face do corte (Z −6,35).
- O PSH 107 padrão do Simulador não mudou: tudo está no `item.js`.

Conferido (23/12/2026): em todo G1/G2/G3 a ponta de raio 0,4 fica fora do contorno (diferença máx. 0,0015) e encosta em todos os cantos
externos; nenhum G0 entra na peça. A gaxeta só difere do botão Gerar pelo chanfro e pelos recuos (X). Não rodado na máquina.

## Gravado na rede (23/12/2026)
| Peça | Programa | Desenhos |
|---|---|---|
| Gaxeta | `047210.PIT` + `MCS 500\47210.txt` | `DESENHOS\PSH 107\PSH 107 (165.1 X 184.15 X 12.7) 47210\` (peça, CONJUNTO e `COMPLETO\` com as 3 folhas) |
| Calço | `047211.PIT` + `MCS 500\47211.txt` | `DESENHOS\VEDADOR\VEDADOR (165.1 X 184.15 X 6.35) 47211\` (peça e `COMPLETO\`) |

- Calço nas outras buchas: `047211 152X192.PIT`, `047211 157X198.PIT`, `047211 159X198.PIT` (+ `MCS 500\47211 ….txt`), feitos com `calco107C("47211", [152, 192])` etc.
- ARGUS: item 47193 = Anexo 1 (PDF junto) + programa 47211.
- ARGUS: item 47194 = programa 47210 + PDF junto no Anexo 2 (trocado em 23/12/2026 com o OK do usuário). O Anexo 1 continua com o desenho do 47198 (PSH 107 padrão, bucha 160 x 190, sem o chanfro).
- Os `.PIT` / `.txt` não ficam no repositório (só na rede).

Regerar: no Simulador (navegador), carregar `item.js` e rodar `gax107C("47210")`, `calco107C("47211")` (programas) e
`pdfs107C({ gax: "47210", calco: "47211" })` (3 folhas + PDF junto).
