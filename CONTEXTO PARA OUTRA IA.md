# Contexto do Simulador CNC (Fast Seal Creator 5) — para outra IA trabalhar em paralelo

Este documento serve para o ChatGPT ou outra IA trabalhar neste projeto junto com o Claude.
Leia também o `CLAUDE.md`: as regras dele valem para qualquer IA.
Repositório: https://github.com/mateusvinicius19-svg/Fast-Seal-Creator-5 (público).
Branch de entrega: `main`.

## 1. O que é
O Simulador é um aplicativo de uma página só, o `Simulador CNC.html`, com cerca de 8 mil linhas de HTML e JavaScript sem build.
Ele gera, a partir das medidas de uma vedação usinada:
- o **programa CNC** em dois formatos: Fagor `.PIT` (pasta `Programas_CNC`) e `MCS 500` `.txt`;
- o **desenho PDF** na folha Parts Seals, com carimbo, tolerâncias, corte A-A e secção ampliada;
- o **pedido ARGUS**, um JSON em `DESENHOS\_PEDIDOS ARGUS` que o Kuru (PCP) aplica no ERP ARGUS.

A empresa é a Parts Seals. As peças são gaxetas, raspadores, arruelas, guias, O-ring e itens especiais. Os materiais são PU, PTFE (puro, +BR, +GR, +T46), POM, PEAD, Nylon, NBR, Viton e Celeron.
O usuário é programador CNC, fala português do Brasil e escreve "secção" (com ç) nos desenhos.
**Todo texto para ele deve ser em pt-BR.**

## 2. Como o usuário roda
- **Abertura:** a cópia na Área de Trabalho do `Iniciar\Abrir Simulador.bat` roda o `Iniciar\atualizar.ps1`, que baixa **só a `main`** do GitHub para `%LOCALAPPDATA%\FastSealCreator\app-<commit>`. Em seguida, o `Iniciar\abrir.ps1` copia o HTML para `SIMULADOR CNC\Programa` na pasta da rede, liga o `Servidor Simulador.ps1` e abre http://localhost:8765. **O que não estiver na main não chega ao usuário.**
- **Servidor:** o `Servidor Simulador.ps1` (PowerShell 5.1, HttpListener) grava direto na pasta PROJETOS da rede (5.289.0: a 1ª do `pasta-rede.json` que tem `Programas_CNC` e `DESENHOS`; `\\ad\projetos` e depois I:; a W: saiu). No HTML, todo acesso à pasta da rede passa por `srvFetch` / `srvUrl("read"|"write", caminho)`.
- **Pastas na pasta PROJETOS da rede (I:):**
  - `Programas_CNC\` — cerca de 50 mil `.PIT`. O número do programa tem 6 dígitos (`046569.PIT`).
  - `Programas_CNC\MCS 500\` — o mesmo programa no formato MCS, sem zeros à esquerda (`46569.txt`).
  - `DESENHOS\<PERFIL>\<PERFIL (int X ext X alt) número>\` — o PDF do desenho.
  - `SIMULADOR CNC\` (5.289.0) — tudo o que é do Simulador, junto:
    - `Programa\` — a cópia do `Simulador CNC.html` que o abridor põe na rede.
    - `Cadastros\` — `usuarios.json`, `pastilhas.json`; `Cadastros\Ferramentas\` — fotos e `ferramentas.json`.
    - `Historico\` — `Historico Simulador CNC.csv` e `Medidas reais.csv`.
    - `ARGUS\` — `conexao.dat` (senha cifrada); `ARGUS\Pedidos\<códInterno>_<programa>.json` — fila para o ARGUS.
    - `Documentos\` — POPs e manuais. `Para conferir\` — programas da rotina esperando conferência.
    - Na 1ª abertura o servidor copia (sem mover nem apagar) dos lugares antigos: `PROGRAMAÇÃO\PADRONIZAÇÃO\Arruela Padronizada`,
      `FERRAMENTAS SIMULADOR`, `DESENHOS\_PEDIDOS ARGUS`, `PROGRAMAÇÃO\Para conferir` e os CSV do `Programas_CNC`.
      Marca: `SIMULADOR CNC\copiado-das-pastas-antigas.txt`.
  - O mapa completo está em `Claude contexto/mapa-pasta-W.md`.
- **Restrições do PC do usuário:**
  - Windows 10, sem Node e sem Python.
  - O usuário do Windows tem espaço no nome (`C:\Users\jsl sbo`).
  - Os `.ps1` rodam no PowerShell 5.1: use só ASCII ou salve em UTF-8 **com BOM**.
- **Login:** o Simulador tem tela de login. Não contorne nem digite senhas.

## 3. Regras de trabalho (obrigatórias)
1. **Tudo vai para a `main`.**
   - Trabalhe numa branch própria. Antes de começar e antes do merge, rode `git fetch origin main && git merge origin/main`.
   - Suba `VERSION` a partir do número da main, sem nunca repetir um número. Escreva a entrada no topo do `CHANGELOG.md`.
   - Faça commit, abra o PR e faça o merge. Confira que a main ficou com o VERSION novo.
2. **Mude só o perfil pedido.**
   - Muito código é compartilhado: `GEN.iso` serve à Arruela ISO e ao PSE 108; `arrRough` serve a todas as arruelas e guias; `dpGaxTools`, `isoCycle` etc.
   - Isole a mudança com uma condição pelo `tipoGen` e confira que os outros perfis geram o mesmo programa de antes.
3. **Teste todos os perfis antes do merge** quando mexer no `Simulador CNC.html`.
   - Com Node: `node testes/testar-perfis.js --salvar base.json` na main antiga, e depois `--comparar base.json`.
   - Sem Node: `powershell -ExecutionPolicy Bypass -File testes\testar-perfis.ps1 -SemAbrir`. Ele compara com a `origin/main` em http://localhost:8790/.
   - Tem que dar "Todos os N perfis geraram programa" (hoje são 38), e só os perfis pedidos podem mudar.
   - Mexeu em `rev3D*` (desenho do 3D)? Rode também `node testes/testar-3d.js`.
4. **Perfil novo** entra no `<select id="genType">` **e** no `PROF_GROUPS`, a janela "Escolha o perfil" por imagem.
5. **Campo opcional:** escreva "vazio = …" no rótulo do campo e trate o vazio no gerador com `opt()`.

### Trabalho em paralelo com o Claude
O Claude e outras sessões mexem no mesmo `Simulador CNC.html` ao mesmo tempo. Para não haver conflito:
- **Uma branch por IA**, com nomes distintos. Exemplo: `gpt/<assunto>`; o Claude usa `claude/...`.
- **Faça o merge da `origin/main` logo antes de abrir o PR.** Se der conflito no `VERSION` ou no `CHANGELOG.md`, pegue o maior número da main e some 1, mantendo as duas entradas no changelog.
- **Combine com o usuário qual perfil ou arquivo cada IA está mexendo.** Duas IAs no mesmo gerador ao mesmo tempo dá retrabalho.
- **PRs pequenos e com merge rápido.** Nunca use `git push --force` na main.

## 4. Mapa do código (`Simulador CNC.html`)
- `const GEN = { … }` (cerca da linha 1016) e `GEN.<tipo> = { name, fields, build(p), check(p) }` são os geradores por perfil.
  - O `build` devolve as linhas do programa.
  - Os campos são `[chave, rótulo, padrão]`.
- `generateCore` faz o pós-processamento comum: material, Celeron sem ":", G92/RPT etc.
- `saveProgram0` grava `.PIT` + MCS + PDF + pedido ARGUS. `nextFreeProg` escolhe o próximo número livre.
- **Desenho:**
  - `drawingSVG(p)` monta o SVG e `drawingPdfBytes(p)` converte para PDF (jsPDF + svg2pdf via CDN).
  - Tolerâncias: `dhTolVal`, `lipTolFill` e `progTolsOf`.
- **3D / itens especiais:**
  - `stlParse` e `rev3DSection` tiram a secção de revolução do STL.
  - `rev3DParams(nome, poly, L)` e `rev3DFlip` montam o desenho.
  - `customProfile` / `customViews` personalizam as vistas.
- **Ferramentas e material:** `applyArrMat`, `isTeflon`, `fscTools`, `intD45` e `puRetracts`.
- **Perfis disponíveis (`tipoGen`):**
  - Arruelas e guias: ciclo, semch, iso, psa108, psa108c, psa108f, psa109, psg101, psg103, psg104.
  - lip (PSH 129 DH), dpr (PSE 125), pso (PSO 109), dhr (PSH 138), pse106, psh106, psh108, psh105, psh117, psh125, pse105, pse102r, pse120, pse103, pse107, pse118, psh107, psh110, psh110t, psh121, psh103, psr101, psr102, pse127, psh131, dual, psr211, psr212.
  - O catálogo está em `Claude contexto/profile-catalog-map.md`.

## 5. Itens especiais (avulsos)
Itens especiais ficam em `Programas avulsos/<NOME (int X ext X alt) número>/`, com `item.js`, `LEIA-ME.md`, o STL e, quando houver, o `.PIT`.
- O `item.js` define `prog<N>()` e `des<N>()`, que rodam **dentro da página do Simulador**. Eles usam `tipPath`, `roughPasses`, `tipLines`, `rev3DParams`, `drawingPdfBytes` etc.
- **Peças de revolução:** a secção sai do STL (vértices → pares [a, raio]). Arcos são redesenhados como círculos exatos.
- **Padrão de desenho aprovado:**
  - Ø só no CORTE A-A.
  - Secção ampliada só com contorno, alturas em cota corrida, largura total e secções radiais.
  - Sem palavras nas cotas.
  - Face do Z0 à direita.
- **Cota crítica:** oval vermelho em volta da cota + "CC" + nota "CC = COTA CRÍTICA".

## 6. Regras de usinagem (resumo — detalhes em `Claude contexto/machining-rules-tools.md`)
- **Ferramentas:**
  - PU: externa T2D2; interna T4D14 (Ø < 11), T1D45 (11–40) ou T2D12 (≥ 40); corte com a faca **T5D5**. NBR e Viton também cortam só com a T5D5.
  - PTFE (puro/+BR/+GR/+T46), POM, PEAD: face T3D3, externa T7D7, interna T4D4 (≥ Ø14; abaixo D14 ou T2D45 de 12 a 15), corte T8D8 (bedame 1, F0,100).
  - Nylon: as mesmas ferramentas, sem G41/G42.
  - Celeron: T2D54, T2D64 e T6D16. Nenhum ":" no programa, e afastamentos em Z100.
- **G0 / G1:**
  - Nunca entrar no material em G0.
  - O recuo do G0 fica fora da faixa do G1 anterior: externo ≥ maior X + 2; interno ≤ menor X − 1.
  - A faca ou bedame aproxima no mínimo a 10 acima do maior Ø.
- **Sentido de corte:** sempre da frente para trás (−Z).
- **Desbaste:**
  - Máximo 8 no Ø por passe; acabamento com 1 a 2 mm no Ø.
  - Em Z, o desbaste é contínuo (etapas só quando a ferramenta cava no Ø).
  - Os passes vão até a face de trás + largura do bedame.
- **Costas:** a T1D45 e a T4D4 fazem no máximo **30°** nas costas.
- **Rampas e canais:** cones, rampas e chanfro de trás são feitos pela T7D7.
  - Canal reto: a T7D7 pré-desbasta em V a 45°, e o bedame só mergulha reto.
- **Várias peças por ciclo:**
  - Só o "Ciclo arruelas SEM CHANFRO" e o "PSA 108 SEM PERDA" cortam com a faca T5D5. Os demais usam bedame.
  - G92 de intervalo 0,4 nos ciclos com faca.
  - Nome do arquivo: `046140 CICLO 5 PÇ.PIT`.
- **Variante de um item:** mesmo número + a diferença no nome (`046349 ORING 5.33.PIT`). No ARGUS vai só o número.
- **Combinados com o usuário:**
  - O PSH 117 fica como está; não alinhar com o Fast Seal (FSC/Mastor).
  - O desbaste "passes iguais" está em revisão pendente: não mexer sem mostrar exemplo e confirmar antes.

## 7. Fila ARGUS (Kuru)
- **Pedido:** é um JSON com `item`, `programa`, `anexo1`, `perfil`, `criado`, `status`, `arquivoPrograma`. O `status` começa como pendente e depois vira ok, erro ou conflito.
- **Quem aplica:** o Kuru ("Kurusaki - PCP"). O código dele **não** está no repo; aqui só estão o módulo `Kuru - fila ARGUS/filaPedidosArgus.js` e o guia `RODAR FILA DE PROGRAMAS.md`.
- **Regra da 5.108.0:** se o problema é só no Anexo 1 e o item não tem programa, grava ao menos o programa.
- **Especificação:** `Claude contexto/ESPEC Kuru - pedidos ARGUS do Simulador.md`.

## 8. Onde ler mais
- `CLAUDE.md` — regras do projeto.
- `CHANGELOG.md` — histórico de tudo, com o motivo de cada mudança.
- `Claude contexto/` — regras de usinagem, catálogo de perfis, processo de liberação (`cnc-program-release-process.md`) e a rotina em lote (`Rotina/*.ps1`).
- `Programas avulsos/*/LEIA-ME.md` — exemplos completos de itens especiais.
