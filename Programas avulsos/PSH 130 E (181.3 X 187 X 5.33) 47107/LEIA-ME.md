# PSH 130 E (181.3 X 187 X 5.33) — programa 47107, cód. interno 47093 (NBR, tubo 145 x 190) — DESENHO

Pedido do usuário (17/12/2026): "coloca esse canal do outro lado desta peça também" (igual ao PSH 130 E 26383).

Origem: `I:\PROJETOS\DESENHOS\PSH 130 E\PSH 130 E (181.3 X 187 X 5.33) 47107\PSH 130 E (181.3 X 187 X 5.33) 47107.pdf`
(Mastor DFS01 181,3/187/5,33 de 17/12/2026, continua na pasta). O programa `047107.PIT` é do Mastor (canal só na face Z0).

Secção (a = 0 face da esquerda, a = 5,33 face da direita):
- externo em V: Ø187 nas pontas, chanfro 0,3 x 45° nas duas faces, vale Ø186 com fundo reto de 2,37 a 2,96 da esquerda;
- interno em V: Ø181,3 nas pontas, chanfro 0,3 x 45° nas duas faces, vale Ø182,3 no mesmo trecho;
- canal em V nas **duas** faces (o Mastor só tinha na da direita): bocas Ø185,84 / Ø182,46, fundo R0,4 no Ø184,05, 1 de profundidade;
- tolerâncias: todos os Ø ±0,1 (padrão do 26383) · largura 5,33 ±0,1 · secção 2,85 ±0,15 (do Mastor).

**Desenho** (`item.js`, `des47107(cod)` no Simulador): padrão do desenho do 3D. Carimbo: NBR (usuário), "Bucha Ø145 x Ø190"
(tubo do programa do Mastor), obs. "USINAGEM EM 2 LADOS", cód. interno 47093 (usuário).
Salvo em 17/12/2026: `...\47107\PSH 130 E (181.3 X 187 X 5.33) 47107 - NBR.pdf` e gravado no ARGUS (item 47093, Anexo 1 +
programa 47107).

Uso: colar o `item.js` no console do Simulador, `state.genParams = des47107("47093"); openPreview();` e salvar com
`saveDrawingPdf(state.genParams, "47107", dd, false, "047107.PIT")` (`dd = await desDir(false, true)`).
