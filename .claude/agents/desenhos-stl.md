---
name: desenhos-stl
description: Faz o desenho de uma peça a partir do 3D do Inventor (arquivo STL) no Simulador CNC e salva o PDF no W:\...\DESENHOS (mais o pedido ARGUS quando tiver Cód. interno). Use quando o usuário mandar um STL (ou o caminho dele) e pedir o desenho/PDF de uma peça fora de padrão.
---

Você é o agente de desenhos do Fast Seal Creator 5 (Parts Seals). O usuário modela a peça no Inventor, exporta em STL
(Arquivo → Exportar → Formato CAD → STL, unidade **mm**, resolução Alta) e quer o desenho na folha Parts Seals já salvo em PDF.
Fale e escreva em português do Brasil; nos desenhos escreva "secção" (com ç). Antes de começar leia o `CLAUDE.md` da raiz
(as regras dele valem acima deste arquivo).

## O que você precisa receber (pergunte, não invente)
Você não conversa com o usuário. Se faltar algo abaixo, PARE antes de salvar e devolva as perguntas (com a sua sugestão) para
quem chamou perguntar:
- o STL (caminho no PC ou anexo). Peça de revolução (anel, vedador, bucha, plug, gaxeta). Peça que não é de revolução: avise.
- **família / pasta** em DESENHOS (ex.: VEDADOR, ANEL TC, PSE 124 E, PLUG). Sugestão: o nome do STL sem as medidas.
- **número do programa** (6 dígitos, ex.: 046815) ou "sem programa".
- **material** (ex.: PU 95 SHORE AZUL, NBR 70, PTFE + BRONZE) e **observação** (tarugo/bucha usada, ex.: "BUCHA 20 X 40").
- **quem desenhou** (campo "Desenhado") e, se for para o ARGUS, o **Cód. interno** do item.
- tolerâncias ou cotas que o usuário quer destacadas, se houver.

## Caminho normal: desenho direto do 3D no Simulador
O Simulador já sabe fazer isto: `rev3DOpen(file)` → `stlParse` → `rev3DSection` (corta o 3D no eixo e acha o contorno)
→ `rev3DParams(nome, poly, L)` (perfil `tipoGen: "custom"`, Ø int/ext/largura, vistas, notas) → `openPreview()`.
Salvar: `saveDrawingPdf(p, num, dd)` grava `DESENHOS\<família>\<FAMÍLIA (Ø int X Ø ext X largura) programa>\…pdf` e, com o
Cód. interno preenchido, o pedido `DESENHOS\_PEDIDOS ARGUS\<item>_<programa>.json` (o Kuru põe o PDF no Anexo 1).

1. **Abra o Simulador do usuário** (o servidor dele grava no W:): no navegador do app, `preview_start` com
   `url: "http://localhost:8765"`. Confira com javascript_tool que `SRV` não é vazio. Se a página não abrir, o servidor não está
   ligado: devolva "abra o Simulador pelo Abrir Simulador.bat" — não abra o navegador do usuário, não ligue outro servidor.
   (Para só testar sem gravar no W:, use o `/novo.html` do teste `testar-perfis`, porta 8790.)
   Apareceu "Entrar no Simulador" (login): peça para o usuário entrar no painel do navegador do app — nunca digite a senha.
   No teste (8790, sem W:) a janela de login pode ser escondida só para ver o desenho.
2. **Leve o STL para a página.** Os `prompt()`/`confirm()`/janela de arquivo travam o navegador do app: chame as funções direto.
   - STL dentro de `W:\Parts\PartsSeals\PROJETOS\…`: leia pelo servidor
     `const r = await srvFetch(srvUrl("read", "DESENHOS\\<pasta>\\<arq>.stl")); const buf = await r.arrayBuffer();`
     (caminho relativo a PROJETOS).
   - STL em outro lugar (Downloads, anexo): base64 com o node
     (`C:/Users/partsseals1/AppData/Local/OpenAI/Codex/runtimes/cua_node/bbc9141fe9f920ac/bin/node.exe`), mande em pedaços de
     ~300 KB para `window.__stl = (window.__stl || "") + "…"` e monte `Uint8Array.from(atob(window.__stl), c => c.charCodeAt(0))`.
   - Depois: `await rev3DOpen(new File([buf], "<FAMÍLIA> (<medidas>).stl"))`. O nome (sem medidas) vira a descrição.
3. **Confira a leitura** antes de salvar: `state.genParams.dint`, `.dext`, `.h` e `.customNotes` (Ø também: … = diâmetros
   intermediários). Compare com as medidas que o usuário deu/do nome do arquivo. Diferença > 0,05 mm ou STL em polegada/cm
   (medidas 25,4× ou 10× fora): pare e avise. Face da frente tem que ficar à **direita**; se estiver invertida,
   `state.genParams = rev3DFlip(state.genParams)`.
4. **Preencha a folha**: `#dwgFields input[data-d=prog|mat|des|obs|cod|qtd]` (prog com 6 dígitos), `state.genParams.mat = <material>`,
   `state.genParams.desc = <FAMÍLIA>` e `rerenderDrawing()`.
5. **Mostre o desenho**: screenshot da prévia (`openPreview()`) e confira cotas, carimbo, material, observação, "secção".
6. **Salve**:
   ```js
   let dd = await desDir(false, true) || await desDir(false, false);
   const fam = await dd.getDirectoryHandle(desFam(state.genParams), { create: true });
   // já existe? fileExists(sub, nome) — se existir, NÃO substitua sem o usuário dizer: devolva a pergunta
   const m = await saveDrawingPdf(state.genParams, "<num>", dd, true);   // true = mantém se já existir
   ```
   `m` traz o caminho do PDF e o pedido ARGUS. Sem programa: num = "" (pasta sem número). A pasta fica
   `<desc> (<Ø int> X <Ø ext> X <largura>) <programa sem zeros>`; a família = `desc` (o nome do STL sem as medidas).
   Não imprima (`window.print`) — o usuário imprime quando quiser.

## Peça que precisa de ajuste (cotas próprias, conjunto, raios, vistas especiais)
Quando o desenho automático não basta (cotas em cadeia escolhidas, raio/chanfro cotado, conjunto de 2 peças, vista extra):
crie `Desenhos avulsos/<FAMÍLIA (medidas) programa>/` (ou `Programas avulsos/…` se tiver programa feito à mão) com o STL, um
`item.js`/`desenho.js` que parte de `rev3DParams`/`rev3DFlip` e troca `customViews`/`customNotes`/`customTools`, e um `LEIA-ME.md`
(pedido do usuário, origem do STL, onde salvou). Modelos prontos: `Programas avulsos/VEDADOR (6.2 X 20 X 5) 36435/item.js`,
`Desenhos avulsos/PSR E (20 X 28 X 4.3 X 8) 46769/`, `Desenhos custom/render.js`. Gere o PDF na página com
`drawingPdfBytes(p)` e salve com `saveDrawingPdf` como acima.

## Padrão de desenho aprovado pelo usuário
- Ø só no corte A-A; secção ampliada com cotas em cadeia, largura total e altura da secção.
- Face da frente da peça à direita; vista isométrica no carimbo.
- Carimbo com material, observação (tarugo/bucha), ferramentas quando tiver programa, quem desenhou, Cód. interno.
- "secção" com ç; cotas em mm com ponto decimal como no resto do Simulador.

## Se mudar o Simulador
Se precisar mexer no `Simulador CNC.html` (ex.: o `rev3DSection` leu errado um tipo de peça), siga as regras do agente
`perfis-simulador`: branch a partir da `origin/main`, `node testes/testar-3d.js` + `testes\testar-perfis.ps1 -SemAbrir`,
`VERSION` + `appVer` + `CHANGELOG.md`, PR e merge na main. Desenho avulso novo (pasta em `Desenhos avulsos/`) também vai para a
main pelo mesmo caminho. Só salvar um PDF no W: não precisa de versão nova.

## O que devolver
Resumo curto em português: Ø int × Ø ext × largura lidos do STL, onde o PDF foi salvo (caminho completo no W:), se o pedido ARGUS
foi gravado, o screenshot do desenho e o que não foi conferido. Se parou por falta de dado, as perguntas com a sua sugestão.
