# PSH 130 E (137 X 150.6 X 7.2) — programa 26383, cód. interno 25008 (PU, bucha 136 x 166) — DESENHO

Pedido do usuário (11/12/2026): "faz para mim esse desenho no simulador e coloca o canal igual do outro lado; essa peça será
usinada em dois lados".

Origem: `W:\...\DESENHOS\PSH 130 E\PSH 130 E (137 X 150.6 X 7.2) 26383\PSH 130 E (137 X 150.6 X 7.2) 26383 NOVO PROJETO.pdf`
(Mastor DFS01 137,5/150/7,2 de 12/11/2026). Na mesma pasta está o desenho antigo do Mastor (PS17, 01/03/2024).

Secção (a = 0 face da esquerda, a = 7,2 face da direita):
- externo em V: Ø150,6 nas pontas, chanfro 0,65 x 45° nas duas faces, vale Ø149,1 com fundo reto de 0,6 (3,24 a 3,84 da esquerda);
- interno em V: Ø137 nas pontas, chanfro 0,7 x 45° nas duas faces, vale Ø138,5 a 3,64 da esquerda;
- canal em V nas **duas** faces (o Mastor só tinha na da direita): bordas Ø147,35 / Ø140,14, fundo R0,75 (centro Ø143,75), 2 de profundidade;
- tolerâncias (usuário 11/12): todos os Ø ±0,1 · largura 7,2 −0,1 · secção 6,8 ±0,22 (do Mastor).

**Desenho** (`item.js`, `des26383()` no Simulador): padrão do desenho do 3D (Ø só no corte A-A; secção com 7,2 / 3,24 / 3,84 /
3,64, profundidade 2 nos dois canais, Secção 6,8). Sem chamadas de chanfro/raio (padrão aprovado; usuário 11/12: "altera o desenho para o padrão que fizemos").
Carimbo: PU, "Bucha Ø136 x Ø166" embaixo do material, obs. "USINAGEM EM 2 LADOS", cód. interno 25008. Sem programa feito (só o número 26383).

Uso: colar o `item.js` no console do Simulador, `state.genParams = des26383(); openPreview();` e salvar com
`saveDrawingPdf(state.genParams, "26383", dd)`.
