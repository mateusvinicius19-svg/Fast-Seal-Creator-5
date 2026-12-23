# PSH 107 (165,1 x 184,15 x 12,7) com calço na frente (VEDADOR 165,1 x 184,15 x 6,35) — PU

Pedido do usuário (23/12/2026): "vou usar a psh 107 e ela vai com o calço na frente contornando o perfil". Itens do ARGUS: gaxeta
**47194**, calço (vedador) **47193** (é o cód. interno, não o número do programa). Altura do calço 6,35 **no total, já com as pontas**.

| Peça | Medidas | Ferramentas |
|---|---|---|
| Gaxeta | PSH 107 do Simulador + chanfro 1 x 45° nos dois lábios, do lado do O-ring | T3D3, T4D72, T2D2, T2D12, T5D5 |
| Calço | corpo 5,55 + pontas 0,8; chanfro das pontas 45°; rebaixo R2,815 (O-ring 5,33 + 0,15) no Ø174,625 | T3D3, T2D2, T2D12, T5D5 |

- Montado: 12,7 + 5,55 = **18,25**. Folga de 0,1 no raio entre a ponta e o chanfro do lábio e de 0,15 entre o rebaixo e o O-ring.
- Bucha 162 x 207 nas duas (a 1ª que o usuário passou). Para o calço ele passou também 152x192, 157x198 e 159x198: mude `tI` / `tO` no `IT107C`.
- Calço: Z0 = topo das pontas (lado da gaxeta); a frente lisa é a face do corte (Z −6,35).
- O PSH 107 padrão do Simulador não mudou: tudo está no `item.js`.

Conferido (23/12/2026): em todo G1/G2/G3 a ponta de raio 0,4 fica fora do contorno (diferença máx. 0,0015) e encosta em todos os cantos
externos; nenhum G0 entra na peça. A gaxeta só difere do botão Gerar pelo chanfro e pelos recuos (X). Não rodado na máquina.

Os `.PIT` / `.txt` desta pasta estão **sem número de programa**. Regerar: no Simulador (navegador), carregar `item.js` e rodar
`gax107C("NNNNN")`, `calco107C("NNNNN")` (programas) e `pdfs107C({ gax: "NNNNN", calco: "NNNNN" })` (3 folhas + PDF junto).
