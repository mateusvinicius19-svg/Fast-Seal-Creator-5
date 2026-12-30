# CLAUDE.md — Fast Seal Creator 5

## Regra principal: TUDO na `main` (usuário, 11/11/2026)
O `Iniciar\Abrir Simulador.bat` da área de trabalho do usuário baixa **só a branch `main`**. O que não estiver na `main`
não chega no computador dele.

Ao terminar qualquer alteração (mesmo pequena):
1. Antes de começar, traga a `main` mais nova para a sua branch (`git fetch origin main && git merge origin/main`):
   outras sessões trabalham em paralelo e mexem no mesmo `Simulador CNC.html`.
2. Suba a versão em `VERSION` a partir do número da **main** (nunca repita um número que já existe na main) e escreva a
   entrada no `CHANGELOG.md`. **Suba junto a versão do topo do Simulador** (`<small id="appVer">v…</small>` no `<h1>` do
   `Simulador CNC.html`, usuário 06/12/2026: é como ele confere qual versão está aberta) — mesmo número do `VERSION`, mesmo
   quando o Simulador não mudou. O `testes/testar-perfis.js` falha se os dois forem diferentes: rode o teste depois de subir.
3. Commit + push na branch da sessão, **abra o pull request para a `main` e faça o merge** (sem esperar pedido).
   Se a main andou enquanto você trabalhava: merge da main na sua branch, resolva conflitos, teste e só então o merge do PR.
4. Confira que a `main` no GitHub ficou com o `VERSION` novo.

## Regra: programa pedido no chat sai do Simulador (usuário, 20/12/2026)
"Quando peço para você fazer programa muitos estão vindo com falhas — use o mesmo padrão do Simulador." Programa CNC pedido no chat
(peça de um perfil que existe no Simulador) **nunca** é escrito à mão: gere com `node testes/gerar-programa.js <perfil> campo=valor …`
(`--listar` perfis, `<perfil> --campos` campos e opções, `--saida 0NNNNN.PIT` grava). É o mesmo gerador do botão Gerar: ferramentas por
material e diâmetro, bucha, recuos, face primeiro, G92/RPT. Repasse ao usuário os avisos que o script mostra (Mensagem/Faixa/ATENÇÃO).
- Peça que nenhum perfil faz: peça um programa real parecido (ou o número) e siga a estrutura dele; diga o que foi adaptado. Se a peça
  vai se repetir, proponha criar o perfil no Simulador em vez de fazer à mão de novo.
- Correção pedida num programa gerado = corrigir o **gerador do perfil** (regras acima), não só o texto daquele programa.

## Regra: Novidades em tempo real (usuário, 15/12/2026)
A janela 📰 Novidades do Simulador lê o `novidades.json` da `main` no GitHub (ao abrir e a cada 5 min). Toda alteração que muda
programa, desenho ou tela entra no `novidades.json` **no mesmo PR**: item na folha do dia (o mais novo primeiro; crie a folha do dia
se não existir, com `id` `AAAA-MM-DD`) e `versao` da folha = a versão nova.
**Só mudanças de perfil** (usuário 16/12/2026): programa ou desenho de um item avulso (um número de programa/item, ex. PSO 118 C 47082)
**não** entra nas Novidades — só o que muda num perfil do Simulador (gerador, desenho do perfil, telas). Texto para operador (curto, com o perfil e o que muda
na máquina), nos grupos 🔧 Programas / 📐 Desenhos / 🖥 Telas e botões. Mantenha o JSON válido. A cópia `NOVIDADES` dentro do
`Simulador CNC.html` só vale sem internet: não precisa atualizar a cada mudança.

## Regra: mudança só no perfil pedido (usuário, 13/11/2026)
Quando o pedido fala de um perfil, mude **só aquele perfil** — mesmo que o código seja compartilhado com outros (ex.: GEN.iso =
Arruela ISO + PSE 108; arrRough = todas as arruelas/guias). Isole a mudança (flag/condição pelo tipo) e confira que os outros
perfis geram o mesmo programa de antes. Só mude mais perfis se o usuário pedir.

## Regra: testar TODOS os perfis antes do merge (usuário, 16/11/2026)
O PSR 212 chegou ao usuário sem aparecer na janela "Escolha o perfil" e depois sem gerar ("Preencha: ds"). Antes de todo
merge na main que mexa no `Simulador CNC.html`:
1. Na main antiga: `node testes/testar-perfis.js --salvar <scratchpad>/base.json`.
2. Depois da mudança: `node testes/testar-perfis.js --comparar <scratchpad>/base.json` — tem que dar "Todos os N perfis
   geraram programa" e só podem mudar os perfis pedidos.
3. Mexeu no desenho do 3D (`rev3D*`)? `node testes/testar-3d.js` tem que dar ok.
4. Mexeu na Mesa de desenho ou nas cotas à mão da folha (`cm*`)? `node testes/testar-mesa.js` tem que dar "tudo certo".
- **Sempre com `-SemAbrir`** (usuário 25/11/2026): sem ele o script abre o navegador do usuário a cada teste e atrapalha o trabalho
  dele. Rode em background e abra `http://localhost:8790/` no navegador interno do app; desligue o servidor ao terminar.
- Sem node/Playwright (PC do usuário): `powershell -ExecutionPolicy Bypass -File testes\testar-perfis.ps1 -SemAbrir` compara a pasta com a
  `origin/main` no navegador (`-Ref`/`-Base` para outra base; `-SemAbrir` + config `testar-perfis` do launch.json para o navegador
  do app; resultado em `%LOCALAPPDATA%\FastSealCreator\teste\resultado.txt`). Vale o mesmo critério dos itens 1 e 2.
- Perfil novo: entra no `<select id="genType">` **e** no `PROF_GROUPS` (a janela por imagem; o select fica escondido).
- Bucha automática em perfil novo: sempre por `buchaPick` / `buchaOf` / `arrBuchaAuto` (PU → `PU_TABELA`; NBR e Viton → `ROT_TABELA`, mesma
  regra: a mais barata R$/mm que serve com 1 mm de folga; nenhuma → tubo sob medida + aviso). Nunca travar a sugestão só no PU.
- Campo opcional: escreva "vazio = …" no texto do campo (vira opcional sozinho) e trate o vazio no gerador com `opt()`.

## Como o usuário usa
- `Iniciar\Abrir Simulador.bat` (cópia na Área de Trabalho) só baixa e roda `Iniciar\atualizar.ps1` da main (mude a lógica
  lá, não no .bat). O atualizador baixa a `main` para `%LOCALAPPDATA%\FastSealCreator\app-<commit>` (uma pasta por versão: a
  antiga pode estar em uso pelo servidor), roda `Iniciar\abrir.ps1`, que copia o
  `Simulador CNC.html` para `<PROJETOS>\SIMULADOR CNC\Programa` (5.318.0), religa o
  `Servidor Simulador.ps1` e abre `http://localhost:8765` (pastas fixas, não pede pasta). Log: `%LOCALAPPDATA%\FastSealCreator\log.txt`.
- Servidor (5.87.0): o processo sem `-Filho` é o vigia que liga o servidor (`-Filho`) e o religa se cair (saída 0/2 = não religa);
  o servidor atende até 16 pedidos ao mesmo tempo (RunspacePool). No Simulador todo acesso à pasta da rede passa por `srvFetch`
  (tempo-limite 20 s ler / 60 s gravar; erro com `srvFalha` não pode ser engolido como "não existe").
- O usuário NÃO copia arquivos à mão: entregar = estar na `main`.
- Usuário do Windows tem espaço no nome (`C:\Users\jsl sbo`, TEMP vira `C:\Users\JSLSBO~1\...`): nos scripts não use
  `$env:TEMP` com `Expand-Archive`; use pastas em `LocalApplicationData` e `[IO.Compression.ZipFile]`.
- Scripts `.ps1` rodam no Windows PowerShell 5.1: arquivo sem BOM é lido como ANSI — use só ASCII ou salve com BOM (UTF-8).
- Pasta da rede (5.318.0, mudança definitiva): a W: saiu. `pasta-rede.json` lista as pastas PROJETOS (`\\ad\projetos` e depois I:);
  servidor, abridor, ARGUS, rotinas e módulos do Kuru usam a 1ª que tem `Programas_CNC` e `DESENHOS`. O que é do Simulador fica em
  `<PROJETOS>\SIMULADOR CNC` (Programa, Cadastros, Cadastros\Ferramentas, Historico, ARGUS, ARGUS\Pedidos, Documentos, Para conferir);
  no HTML use `simDir([...])`, nos .ps1 `Get-PastasSimulador`. Não mude o banco do ARGUS (172.16.99.40).
- Esta sessão na nuvem não enxerga a pasta da rede (I:). Para ver um programa, peça para o usuário colar o texto (🔎 Ver programa → ⧉ Copiar).

## Chave do código (5.469.0)
O repositório vai ficar privado. O token **só de leitura** deste repositório fica em `SIMULADOR CNC\Cadastros\codigo.json` (`{"token": "..."}`),
nunca no código nem no chat; o `atualizar.ps1` e o Simulador (`codigoTexto`) usam a API com ele e caem no endereço público se não houver chave.
Só feche o repositório quando todos os PCs em `SIMULADOR CNC\Cadastros\Computadores\*.txt` estiverem com "chave". Fechar tira do ar o GitHub Pages (celular).
Arquivo novo lido do GitHub pelo Simulador: sempre por `codigoTexto`, nunca `raw.githubusercontent.com` direto.

## Fila offline (5.341.0)
Sem a pasta da rede o 💾 Salvar vai para a fila (módulo `FILA` no fim do `Simulador CNC.html`): número reservado em `numero.json` da nuvem
(repositório privado do GitHub; repo + token em `SIMULADOR CNC\Cadastros\nuvem.json`, nunca no código), item em `fila/`. PC com rede grava
numa cópia escondida (`?fila=`, respostas automáticas no `<head>`). Mudou o fluxo do Salvar (perguntas novas, prompt com outro texto)?
Confira que as respostas automáticas do `?fila=` ainda servem.
Item já gravado (5.368.0): `feitos/` é escrito ANTES de soltar `gravando/`, e `naRede` compara o .PIT do número antes de gravar. Mexeu na
nuvem? Todo PUT/DELETE pode levar 409 (outro PC junto): use `putJ`/`delJ` (repetem) e nunca ignore a recusa.
Mexeu na fila ou no histórico: rode `node testes/testar-fila.js` (dois PCs, rede e nuvem de mentira). Linha no histórico só por `histAppend`.
Celular (5.342.0): GitHub Pages do repositório (`index.html`, `manifest-celular.webmanifest`, `sw-celular.js`); https sem o servidor = modo
celular (Salvar → fila). PC ligado direto: a tarefa de 10 min (`atualizar.ps1 -Sincronizar` → `Fila-Auto`) abre o Simulador num Edge
escondido com `?filaAuto=1` quando a fila tem item. Nada de segredo no repositório: ele é público e vira site.

## Onde está o quê
- `Simulador CNC.html` — aplicativo inteiro (geradores, simulador, desenhos).
- Mesa de desenho (dentro do HTML): peça em `p.mesa = { v, pts, fur }` (`fur` = furos e roscas, 5.386.0); conjunto em `p.mesa.cj.p[]` (5.387.0),
  folhas em `p.cjG.ps` (0 = conjunto). `mesaPorFolha(p)` monta tudo de novo (fila sem rede): dado novo tem que caber em JSON.
- `Servidor Simulador.ps1` — servidor local (pastas fixas; `-Rede` = celular).
- `Iniciar/` — `Abrir Simulador.bat` e `abrir.ps1`.
- `Claude contexto/` — regras de usinagem, catálogo de perfis, rotina em lote (`Rotina/*.ps1`).
- `RODAR FILA DE PROGRAMAS.md` + `Kuru - fila ARGUS/` — guia e módulo testado para o Kuru aplicar a fila `SIMULADOR CNC\ARGUS\Pedidos` no ARGUS.
- `Kuru - medidas WhatsApp/` — módulo (só leitura) para o Kuru responder no WhatsApp "medidas OP …/programa …" ao PCP (5.258.0); medida real (aperto/folga) = coluna "Medidas reais" do histórico (5.259.0); programas antigos em Programas_CNCMedidas reais.csv (5.260.0); antigos fora do histórico pelos movimentos do .PIT (5.261.0).
- `Kuru - peca WhatsApp/` — mensagem → link `#peca=` que abre o Simulador preenchido; o leitor (`pecaLer`) é o mesmo do HTML (`node teste-peca.js` confere).
- `Kuru - folha de processo/` — botão da listagem dos operadores: abre `#folha=<nº>` no Simulador do PC (`kuruFolha`). A folha fica em `DESENHOS\<família>\<pasta da peça>\<nome do .PIT> - FOLHA DE PROCESSO.html`.
- `Desenhos custom/`, `Desenhos avulsos/` — desenhos especiais na folha Parts Seals.
- Idioma: português do Brasil; escrever "secção" (com ç) nos desenhos.
