# Histórico de versões — Fast Seal Creator 5

Regra: toda alteração sobe a versão em `VERSION`, ganha uma entrada aqui (data + o que mudou) e vai para o GitHub
(commit + tag `vX.Y.Z` + push). Versão = MAIOR.MENOR.CORREÇÃO
- CORREÇÃO (5.0.x): conserto de erro, ajuste de regra pequena.
- MENOR (5.x.0): recurso novo, perfil novo, rotina nova.
- MAIOR (x.0.0): mudança grande de formato/fluxo.
## 5.471.0 — Tolerância geral volta a sair no desenho (30/12/2026)
- Usuário: "Pode consertar" (item 39 da ronda de 30/12). O campo "Tolerância geral (texto no desenho)" não saía em nenhum desenho: a linha que escreve estava dentro de um comentário.
- Sai em negrito embaixo da nota, acima do carimbo; texto comprido diminui a letra para caber na folha. Campo vazio: desenho igual ao de antes. Nenhum programa muda.
## 5.470.0 — Desenho sem texto cortado, bucha na simulação e tema escuro (30/12/2026)
- Usuário: "Pode fazer os 3" (itens 9, 35 e 37 da ronda de 30/12).
- Desenho: a nota comprida quebra em 2 linhas quando não cabe na folha (`notaLinhas`): PSR 118, PSH 124 (DHR), PSE 125 (DPR), PSH 110, PSH 110 30°, PSA 109, PSE 104 e PSG 106 em medida pequena. As que já cabiam saem iguais.
- PSR 118: cota da ponta em 3 linhas (ponta Ø, paralelo, convite). PSE / PSH 120: texto do anel de apoio em mais linhas. PSH 110 30°: legenda do conjunto montado em 2 linhas.
- Simulação: a bucha de `;BUCHA AxB` aparece no fundo e na legenda (arruelas, guias, DH, DHR, DPR, PSO 109 / 110; tarugo = "Tarugo Ø"). `state.buchaSim`; o `state.tube` continua só o TUBE.
- Tema escuro: textos legíveis em Ferramentas, Escolha o perfil, Alterar programa, Peça pela mensagem, Conferir e Mesa.
- Falta: folha deitada do PSE 102, PSE 104 e PSH 102 (texto do calço e uma cota de Ø passam da folha). Nenhum programa muda.
## 5.469.0 — Atualização pronta para o repositório privado (30/12/2026)
- Usuário: "Proteger o código" (item 26 da lista de melhorias). Esta versão só prepara: o repositório continua como estava até todos os PCs passarem para a chave.
- `atualizar.ps1`: com a chave de leitura de `SIMULADOR CNC\Cadastros\codigo.json` (`{"token": "..."}`, cópia em cada PC) busca a versão e o zip pela API do GitHub. Sem chave, ou chave recusada, usa o endereço público, como antes.
- Chave vencida ou trocada: o Simulador abre na versão que já está no PC e avisa para chamar o administrador; a tarefa de 10 min busca a chave nova na rede.
- Cada PC anota a versão e por onde atualizou em `SIMULADOR CNC\Cadastros\Computadores\<PC>.txt` ("chave" ou "publico").
- PC novo: o atualizador também fica em `SIMULADOR CNC\Programa`; o atalho e o .bat pegam de lá se o GitHub não entregar.
- Novidades e Log de atualizações: também pela chave. Nenhum programa nem desenho muda.
## 5.468.0 — Pesquisa do Início pelo nome comum, código do Fast Seal e documentos (30/12/2026)
- Usuário: "Pesquisa do Início" (item 24 da ronda de 30/12). "gaxeta de haste", "oring", "RS20A", "manual" e "tolerância" não achavam nada.
- `profBusca`: cada perfil responde também pela família, pela descrição (`PROF_DESC`), por gaxeta / teflon / ptfe e pelo código do Fast Seal (`PROF_FSC`, que também sai na dica do cartão). Hífen, plural e "de / com / para" não atrapalham.
- Código exato mostra só ele também nos que têm outro nome entre parênteses (PSE 108 (DP) trazia o PSH 124 junto, e o Enter abria o errado).
- Documentos: cartão com os que têm a palavra no nome (abre a tela Documentos já pesquisada); sem nada no Início, oferece procurar no texto deles.
- Nenhum programa nem desenho muda.
## 5.467.1 — Novidades: folha de 30/12 (manhã) (30/12/2026)
- Folha para os operadores com o que mudou da 5.452.0 até a 5.467.0 (12 itens), em PDF de uma página. Nenhum programa nem desenho muda.
## 5.467.0 — Folha de processo também na troca de bucha (30/12/2026)
- Usuário: "a folha de processo preciso que seja atualizada com as alterações de buchas e já colocada junto à outra na pasta".
- ✏️ Alterar programa → só a bucha: grava também `NNNNNN BIxBO - FOLHA DE PROCESSO.html` na pasta da peça, com a bucha nova na fixação. A folha original fica como estava.
  Só o desbaste refeito (altRough): as medidas vêm do histórico do mesmo número e são conferidas com o programa. Peça fora do histórico: sem folha, e a mensagem diz.
- 🧰 Folhas dos programas salvos: faz também a dos programas que já tinham só a bucha trocada.
- `#folha=` (Kuru): item com folha para mais de uma bucha abre com aviso para escolher a do programa da máquina. Nenhum programa muda.
## 5.466.0 — Folha de processo aberta pelo Kuru (30/12/2026)
- Usuário: botão na listagem diária dos operadores, no Kuru, para abrir a folha.
- `http://localhost:8765/#folha=046587` mostra a folha salva na pasta da peça: só leitura, sem login e sem mexer no programa aberto. Conjunto e ciclo: lista com as outras folhas do mesmo número.
  Programa mudado depois da folha, ou que não deu para ler: abre com aviso. Sem folha: a tela diz.
- Botão para o Kuru: `Kuru - folha de processo/folhaProcesso.js` (JavaScript puro) com LEIA-ME. Nenhum programa nem desenho muda.
## 5.465.0 — Folha de processo na pasta da peça (30/12/2026)
- Usuário: "quero que seja salva direto na pasta da peça; depois vou colocar um botão na listagem diária dos operadores para eles abrirem".
- A folha vai junto do desenho: `DESENHOS\<família>\<pasta da peça>\<nome do .PIT> - FOLHA DE PROCESSO.html` (conjunto e ciclo: um arquivo por programa, na mesma pasta). Vale no 💾 Salvar e no 🧰 Folhas dos programas salvos.
- Peça sem pasta de desenho: continua em `SIMULADOR CNC\Folhas de processo` e a mensagem diz. Programa aberto pela 🔎: a pasta sai da coluna Desenho do histórico (`ffHistPasta`), depois a pasta geral.
- Nenhum programa nem desenho muda.
## 5.464.0 — Folhas de processo dos programas já salvos (30/12/2026)
- Usuário: "para os itens que a gente já fez pelo simulador, a gente consegue refazer essa folha de processo para poder salvar junto?"
- ⚙ Configurações → 🧰 Folhas dos programas salvos (Administrador e Programador): lê o histórico, põe as medidas de volta e monta a folha com o .PIT que está na pasta (`ffRefaz`).
  Programa que não bate com as medidas do histórico, sem medidas ou fora da pasta: não grava e aparece na lista. Dá para parar e continuar; as que já têm folha são puladas (ou refeitas, marcando a caixa).
- Só escreve em `SIMULADOR CNC\Folhas de processo`. Nenhum programa, desenho ou histórico muda.
## 5.463.0 — Folha de processo: todas as opções de fixação do tubo (30/12/2026)
- Usuário: "quando temos mais de uma opção temos que descrever todas, pois na hora de eu fazer o projeto não sei como vai ser a bucha separada". A fixação da folha lista as opções da bucha do programa
  pela altura: inteira (placa com bolacha), sobra de 20 a 100 mm (pinça), abaixo de 20 mm (alumínio); acima de Ø 142, só alumínio; tarugo: placa com o stop, sobra colada ou na pinça.
- Zero do X e do Z: no G54, nas duas máquinas (confirmado). Nenhum programa nem desenho muda.
## 5.462.1 — Folha de processo: avisos de X e Z como acontece na máquina (30/12/2026)
- Usuário: "não tem como as medidas em Z saírem todas erradas: ou o material não faceia ou faceia demais; em X pode acontecer de estar todas acima". Em Z: não faceou ou faceou demais → zero da face (G54). Em X: todos os Ø acima ou abaixo → zero do X. Só o texto da folha.
## 5.462.0 — Folha de processo em todos os perfis (30/12/2026)
- Usuário: "Agora podemos replicar a folha para os outros modelos". O botão 🧰 e a folha gravada no 💾 Salvar valem para todos os perfis com programa (menos FLANGE, que só tem desenho); conjuntos: uma folha por peça.
- `ffHtmlG`: cada trecho do contorno do desenho (`profileOf`) vai para a ferramenta que passa ali no programa (`ffCobre`); saem a cor, o que ela faz e os Ø. Programa que não passa no contorno não gera a folha.
- Guias com corte na serra (Ø +0,9): Ø da máquina com o do desenho ao lado. Material lido do programa. Tolerância só na do PSH 106 (igual à de antes); nas outras, "no desenho".
- Peça do 3D, da Mesa e programa de fora: sem folha. Nenhum programa nem desenho muda.
## 5.461.0 — Barra do perfil: botões repetidos no Mais (30/12/2026)
- Usuário: "esses botões todos eles são realmente usados?" → "Sim" para tirar o DESENHOS e juntar os repetidos.
- À vista: Salvar, Conferir, Ver desenho, Salvar só o desenho, Folha de processo (PSH 106) e Alterar programa. No **Mais ▾** (`#genMais`): Ver programa, Histórico, Ferramentas, Pastilhas, Desenho do programa, Desenho do 3D e Mesa de desenho (continuam no Início). Pastilha no mínimo: o aviso aparece no Mais.
- 📁 DESENHOS escondido, como os outros botões de pasta (a pasta é fixa pelo servidor).
- 📐 Desenho juntou com o 👁 Ver desenho, que ganhou Linhas p/ Inventor (DXF), 3D p/ Inventor (STEP) e Baixar SVG. O `btnDraw` continua no HTML, escondido, para o `gerar-programa.js`.
- `testar-perfis`: passa pelo Ver desenho, que monta a folha de verdade (o Desenho parava na pergunta do Cód. interno).
- Nenhum programa nem desenho muda.
## 5.460.1 — PSH 106: corretor em X e Z na folha de processo (30/12/2026)
- Usuário: "Melhor alterar para x e z". "D2, I (X)" virou "D2, em X" e "D5, K (Z)" virou "D5, em Z", para servir na Fagor e na MCS. Só a folha: nenhum programa nem desenho muda.
## 5.460.0 — Tabela de fixação no Início e folha só com a do item (30/12/2026)
- Usuário: "Quero uma tabela separada para as fixação e na folha quero apenas o que vai ser utilizado no item".
- 🏠 Início → Tabela de fixação (`fixOpen`, também no alto da janela da folha de processo): como prender o PU, stop de cada tarugo e furo real das buchas.
- Folha de processo (PSH 106): só a linha do material do programa (`buchaDoProg`): tarugo com o stop dele, bucha na placa com bolacha e furo real, ou colada no alumínio.
- Sai o G92 do cabeçalho da folha (usuário: "não vale para o MCS").
- Nenhum programa nem desenho muda.
## 5.459.2 — PSH 106: bucha até encostar na placa (30/12/2026)
- Usuário: "Na bucha colocar até encostar na placa". Só o texto da folha de processo (saem os 80 mm). Nenhum programa nem desenho muda.
## 5.459.1 — PSH 106: tarugo sem os 80 mm para dentro (30/12/2026)
- Usuário: "Esses 80 mm para dentro no tarugo pode retirar". Só o texto da folha de processo; a bucha continua com 80 mm. Nenhum programa nem desenho muda.
## 5.459.0 — PSH 106: folha de processo salva, sem imprimir (30/12/2026)
- Usuário: "não imprimir, mas a gente gerar elas e deixar salva. Se o operador precisar conferir algum desses tópicos, ele abre a folha de processo".
- O 💾 Salvar grava `SIMULADOR CNC\Folhas de processo\<nome do .PIT>.html` (`ffSalva`; também pela fila sem rede). A impressão do desenho volta a ter 1 página (saiu `ffNoDesenho`, 5.451.0).
- Programa aberto pela 🔎: o botão 🧰 Folha de processo (era "Folha de ferramentas") aparece quando há folha salva. Se o .PIT mudou depois, ela abre com aviso (`ffMarca`).
- Não gravou a folha: o programa e o desenho continuam salvos e a mensagem sai em vermelho. Nenhum programa nem desenho muda.
## 5.458.1 — PSH 106: stop do tarugo na fixação do PU (30/12/2026)
- Usuário: os 80 mm são o que fica para dentro da placa; para fora (stop) o máximo do tarugo é por faixa: até Ø 20 = 1 x o Ø; até 35 = 1,5 x; até 40 = 1,75 x; acima = 2 x. Só o texto da folha de ferramentas: nenhum programa nem desenho muda.
## 5.458.0 — PSH 106: fixação do PU na folha de ferramentas (30/12/2026)
- Usuário: "Colocar no simulador mas não mexer ainda em nada os programas, vai ser algo que colocaremos a mais na folha de processo".
- Quadro "Fixação do PU" embaixo das ferramentas (botão 🧰 e 2ª página do desenho), só com material PU: placa, bolacha, pinça, alumínio, folga do corte e
  furo real das buchas. É só texto (`FIX_PU`, `ffFixacao`): `PU_TABELA`, `BUCHA_REAL` e os geradores não mudam. Regras em `Claude contexto/fixacao-materiais.md`.
- Nenhum programa nem desenho muda.
## 5.457.0 — Tarugo de PU: 1º passe interno em Ø13 (29/12/2026)
- Usuário: "Os tarugos de pu vem para a usinagem sem furo". O interno entrava no maciço em Ø5 a 7 com a T4D4 / T1D45 (achado pela conferência, 5.456.0).
- PSA 109, PSA 108 C/ CORTE, Ciclo arruelas (com chanfro), PSG 101, PSG 102, PSH 124 (DHR) e PSO 110, só PU de tarugo: passes do PSA 108 / gaxetas
  (1º a Ø13, depois até +8) e ferramenta pelo menor Ø: Ø int a partir de 14 = T1D45; abaixo de 14, 1º passe em Ø int − 2 com a T4D14.
- Bucha com furo, outros materiais e outros perfis: iguais. `TARUGO_PU13`, `p.tar13`.
## 5.456.0 — Conferência antes de salvar (29/12/2026)
- Usuário: "Sim" para a conferência antes de salvar. Só lê o programa: nenhum programa nem desenho muda.
- Botão 🔎 Conferir: material, bucha, ferramentas, corte, rotação, G92, peças, tempo e o que está fora da regra (`confereProg`, `confereJanela`).
- 💾 Salvar (também sem rede): a janela abre sozinha só com erro sério: rápido (G0) dentro do material, ferramenta interna em Ø pequeno demais,
  arco com início = fim, sem F ou S, ":" no Celeron. Dá para voltar, ver a linha ou salvar assim mesmo. Sem erro, o Salvar segue como antes.
- Conjunto: confere só a peça que está na tela.
## 5.455.0 — Fila sem rede leva a edição à mão (29/12/2026)
- Usuário: "Sim" para os itens 17 a 19 da ronda do Salvar. Nenhum programa nem desenho muda.
- Sem rede / celular: programa editado à mão ia para a fila e o PC com rede gravava o programa SEM a edição (`gerado` era o próprio texto editado). Agora leva a edição.
  Peça de conjunto editada: pergunta ao guardar (só esta peça com a edição, ou o conjunto sem ela; `edConjunto`, `soPeca`).
- PDF, ARGUS ou histórico não gravado: a mensagem do 💾 Salvar sai em vermelho.
- Imprimir os 2 desenhos (PSE 138, PSE 102 …): 46123 sai 046123 no carimbo.
## 5.454.0 — Salvar sem perder trabalho (29/12/2026)
- Usuário: "Sim" para os itens 13 a 16 da ronda do Salvar. Nenhum programa nem desenho muda.
- Substituir um programa guarda antes o que estava na pasta em `SIMULADOR CNC\Historico\Programas anteriores`, com data e hora (`guardaAnterior`): .PIT e .txt do MCS 500, também no desenho do 3D. Não guardou → pergunta antes de gravar em cima.
- O MCS 500 falhou depois do .PIT: pergunta se tenta de novo (`gravaPitMcs`). Parou ali → mensagem em vermelho, e o 💾 Salvar seguinte sugere o mesmo número. A tela não fica mais em "Gravando o programa…" quando dá erro.
- Programa editado à mão: mudar um campo pergunta antes de refazer; Cancelar mantém a edição e devolve o campo. No conjunto, o 💾 Salvar pergunta: só esta peça com a edição, ou o conjunto sem ela.
- Número do programa: até 6 dígitos, com letra e complemento (046587A, 046140 CICLO 5 PÇ). Errado → avisa e pergunta de novo.
- Trocar de aba não faz mais o programa aberto de fora passar por programa do formulário (completa a 5.453.0).
## 5.453.0 — Salvar: desenho e número da peça certa (29/12/2026)
- Usuário: "Sim" para os itens 11 e 12 da ronda do Salvar. Nenhum programa nem desenho muda.
- Programa aberto de fora (arquivo, 🔎 Ver programa, colado, exemplo, ✏️ só a bucha de .PIT antigo): o 💾 Salvar gravava o programa com o desenho, as medidas e o histórico da peça do formulário. Agora pergunta:
  montar o desenho dele (`progDrawing`; o PDF é gravado pelo 🖨 Imprimir, como antes) ou salvar só o programa (`salvarSoPrograma`). O histórico usa o cabeçalho do programa (`foraRec`). 📐 Salvar só o desenho monta o desenho dele. Sem rede e no celular não vai para a fila.
- ✏️ Alterar programa: o número ficava preso e a peça seguinte ia por cima da antiga. Mudou o Ø ou a altura (`alterPeca`), o 💾 Salvar mostra a peça aberta e a de agora: número novo ou gravar em cima.
  Depois de salvar o número é solto; o Operador continua com ele e só vê a opção de gravar em cima.
## 5.452.0 — Gaxetas em U: cotas como o operador mede (29/12/2026)
- Usuário: "Faz apenas o grupo 1". PSH 101, 103, 105, 106, 107, 107 C, 108, 117, 121, 125 e PSE 101, 103, 105, 106, 107, 118. Só desenho; nenhum programa muda (`COTA_MED`).
- Altura e comprimento do lábio uma vez só, na secção. Vão e Ø do canal, comprimento do lábio, chanfro, ângulo e raio em ( ).
- Com O-ring: na secção o canal aparece vazio, com a profundidade; o O-ring fica no quadro DIÂMETROS. PSH 117 / 125: larguras e ângulos do V em ( ), sem repetir o Ø do V.
- PSH 108: o ângulo do canal raso não cobre mais o contorno. PSH 107 C (gaxeta e calço): `altUmaVez` / `cotaRef` no desenho; deitado, a cota do calcanhar não encosta mais nos Ø.
## 5.451.1 — Novidades: folha de 29/12 (tarde) (29/12/2026)
- Folha para os operadores com o que mudou da 5.438.0 até a 5.451.0 (11 itens), em PDF de uma página. Nenhum programa nem desenho muda.
## 5.451.0 — PSH 106: folha de ferramentas junto com o desenho (29/12/2026)
- Usuário: "coloca para sair junto com o desenho a folha … qualquer coisa imprimo no verso". No PSH 106 a visualização e a impressão do desenho saem com 2 páginas: o desenho e a 🧰 Folha de ferramentas.
  Vale no 💾 Salvar, no Imprimir e no Ctrl + P. O PDF salvo na pasta DESENHOS (e no ARGUS) continua só com o desenho.
- Se a folha não puder ser gerada (programa de fora ou que não bate com as medidas), sai só o desenho e o motivo aparece no topo da visualização. O botão 🧰 continua. Nenhum programa nem desenho muda.
## 5.450.0 — PSH 104 R, PSH 117 R, PSE 102 R e PSE 104 R: cotas como no PSH 102 R (29/12/2026)
- Usuário: "Fazer nos 4". Só desenho; nenhum programa muda. Lista `COTA_MED`.
- PSE (canal no externo): parede do calcanhar interno até o Ø do rebaixo, espessura do canal em ( ), altura do canal +0,1 / 0 em cima. PSH: do calcanhar externo até o Ø do rebaixo.
- PSH / PSE 104 R: na secção o canal do O-ring aparece vazio, com a profundidade; o O-ring continua desenhado no quadro DIÂMETROS.
- PSH 117 R: larguras e ângulos do V em ( ), sem repetir o Ø do V. PSE: Ø do rebaixo mais perto da peça (com peça alta saía da folha) e recuo do lábio ao lado da linha quando não cabe.
## 5.449.0 — Anéis em latão: corte com a T6D16 (29/12/2026)
- Usuário: "Passar para T6D16". PSE / PSH 138, PSE / PSH 238 e PSE 300 em latão cortam com o bedame de 2 mm (era a T8D8, de 1 mm), a mesma regra das arruelas em latão (5.347.0).
- Interno e externo descem 1 mm a mais, até o fim da lâmina, e o G92 sobe 1 mm. Vale para os dois anéis do conjunto. Alojamento com secção acima de 22 continua com a T6D76. Outros materiais e perfis não mudam.
## 5.448.1 — PSH 106: folha de ferramentas sem a bucha (29/12/2026)
- Usuário: "acho que vai ser melhor retirar a bucha". Saem da 🧰 Folha de ferramentas o aviso "Vale só para a bucha", o cinza da bucha no desenho e os números que dependem dela
  (Ø do faceamento, quantidade de passadas, Z do desbaste e entrada da faca). O corte da peça fica maior. Nenhum programa nem desenho muda.
## 5.448.0 — Desenho do PSH 102 R: cotas do jeito que o operador mede (29/12/2026)
- Usuário: "sempre o melhor layout de cotas tentando seguir as normas e sem necessidades de cotas duplas e evitar que o operador tenha que fazer conta". Instrumentos: paquímetro digital,
  micrômetro e micrômetro de esfera. Só o desenho do PSH 102 R; nenhum programa muda.
- Cada medida uma vez: a altura e o comprimento do lábio saem do quadro DIÂMETROS (já estão na SECÇÃO); o Ø do rebaixo só no quadro DIÂMETROS.
- Entre parênteses o que não se mede: chanfros (vistos por aproximação), ângulo, raio, vão do canal, Ø das bordas do canal e início do lábio. O raio fica sem tolerância, também na nota.
- Canal do anel vazio na secção: parede do calcanhar externo até o Ø do rebaixo ("vai medir pela secção do canal") e altura com +0,1 / 0 ("a abertura do canal precisa ter tolerância
  para mais enquanto a altura no anel para menos"). O anel de apoio vai desenhado ao lado, com altura (0 / −0,1) e secção.
## 5.447.0 — PSH 106: botão 🧰 Folha de ferramentas (29/12/2026)
- Usuário: folha de processo só da usinagem, pensando nas ferramentas, sem nada para preencher ("não sei se vale a pena"), com o desenho da peça e aviso da bucha. O botão fica ao lado do
  👁 Ver desenho, só no PSH 106. Meia folha A4: ferramentas na ordem, corte da peça na cor de cada uma, medida que ela dá e em qual corretor mexer.
- Tudo sai do programa aberto (passes, Ø, bucha, G92) e as tolerâncias são as do desenho. Programa que não bate com as medidas da tela não gera a folha; mudado à mão, sai com aviso. Nenhum programa nem desenho muda.
## 5.446.0 — PSE 125, latão nos anéis, ciclo com chanfro e login escuro (29/12/2026)
- Usuário: "Consertar 2 a 5" (lista de melhorias).
- PSE 125 (DPR): não pede mais para digitar a bucha quando ela já é automática (Teflon / PEEK com 2 mm de sobremetal, NBR / Viton pela tabela ROT), como no PSH 129 desde a 5.219.0. O aviso
  continua nos materiais sem bucha automática (POM, PEAD, Celeron…). O programa não muda.
- PSE / PSH 138, PSE / PSH 238 e PSE 300 em latão: a linha ;MATERIAL e o desenho saem com LATÃO (saía "undefined"). Os movimentos não mudam.
- Ciclo de arruelas com chanfro: abre com 1 peça por ciclo (eram 2, e em PU já nascia com ATENÇÃO).
- Login no tema escuro: Usuário, Senha, explicações e "Senha errada" legíveis.
## 5.445.0 — Campo vazio: Ver desenho e Salvar param em todos os perfis (29/12/2026)
- Usuário: "Consertar em todos". Com um campo obrigatório vazio, trocar o material ou outra medida não gerava nada, e o Ver desenho, o Desenho e o Salvar seguiam com a peça anterior
  (ex.: PSH 106 em PU → PTFE com a altura vazia abria o desenho em PU). Era a trava da 5.414.3, só do PSG 101; agora vale para todos os perfis e também para o Salvar só o desenho e o Imprimir os 3.
- Os botões param, dizem qual campo falta e levam o cursor até ele. Vale também quando a medida digitada não serve (medidas da peça, folga na altura do alojamento). O aviso aparece também
  para o administrador, que não vê a faixa laranja comum (5.252.0).
- Clique feito logo depois de digitar (menos de 0,25 s) gera a peça nova antes de abrir o desenho ou salvar. Programa aberto de fora e peça do 3D não mudam. Nenhum programa nem desenho muda.
## 5.444.0 — Ferramentas: desenho da família onde não há foto (29/12/2026)
- Usuário: "as ferramentas que ainda não temos imagem, usar as imagens da família". O quadro da foto mostra o desenho da família (internas em barra) no lugar de "foto pendente"; a foto,
  quando existir, entra no lugar. Sem foto e sem família (D21, D28 e D97) continua "foto pendente". O quadro de ferramentas da folha de desenho não muda. Nenhum programa muda.
## 5.443.1 — Ferramentas: D51, D54 e D64 (29/12/2026)
- Usuário: "D51 igual à D12 só que afiada, a abertura reduz para uns 15 graus" → T1D51 com NOSEA 15 (CUTA 93, NOSEW 11, F5, LC 02).
- Usuário: "mesma configuração da D4 só que usina no externo; o suporte é igual ao da D2/D12 com a pastilha da D4" → D54 (externa) e D64 (interna) com CUTA 93, NOSEA 55, NOSEW 7,
  pastilha DCGT 070204 R0,4 e suporte H100. Ele escreveu D64, mas nos programas, na lista de corretores e no %0 da MCS a externa é a D54. Nenhum programa nem desenho muda.
## 5.443.0 — Ferramentas: CUTA, NOSEA e NOSEW (29/12/2026)
- Usuário: "conseguimos preencher agora CUTA, NOSEA e NOSEW; são para programa que requer compensação, a maioria dos que fazemos já sai compensada". O cartão da 🧰 Ferramentas mostra
  os três valores da ponta, que também se mudam em ✏️ Editar. O aviso de que só servem na compensação (G41 / G42) fica no alto da tela.
- De onde veio: cabeçalhos dos .PIT, pastilha e largura do cadastro, e o usuário (D3 = 35 / 16, D1 = 35 / 11, D12 = 35 / 11). Frontais de O-ring pela regra do manual (NOSEA 90, NOSEW = 2 × R),
  não pelo 85 / 10 / 16 dos programas antigos. "?" = falta o dado; "a confirmar" = só pelo tipo. Nenhum programa nem desenho muda.
## 5.442.1 — Ferramentas: internas desenhadas como barra (29/12/2026)
- Usuário: "as internas a imagem poderia ser de barra". No cartão da 🧰 Ferramentas, as famílias internas (F5, F27, F49, F66…) mostram a barra deitada dentro do furo, com a pastilha
  e a cruz vermelha no ponto medido. Os manuais continuam com a figura do fabricante. Nenhum programa nem desenho muda.
## 5.442.0 — Ferramentas: família da Fagor e lado de corte da MCS (29/12/2026)
- Usuário: "coloca nas ferramentas as famílias de cada ferramenta; no Fagor é família, no MCS é lado de corte". Cada ferramenta da 🧰 Ferramentas mostra o código F com o
  desenho da forma e o LC, com o que cada um quer dizer. A busca aceita F21, LC02 e "a confirmar". Os dois códigos se mudam em ✏️ Editar, com o campo "conferidos na máquina?".
- De onde veio: cabeçalho de 25 mil programas .PIT, %0 da MCS de 25/02/2026, lista de corretores e respostas do usuário (D3 = F4; bedames externos F21; internos F27; frontais F35;
  D71 e D44 = LC 02, no %0 estava 00). D21, D28 e D30 = especiais. O que saiu só pelo tipo da ferramenta aparece com "a confirmar". D97 sem código. No tema escuro, o texto dos cartões voltou a ser legível. Nenhum programa nem desenho muda.
## 5.441.1 — POPs e manuais: cuidado ao referenciar a máquina (29/12/2026)
- Usuário: "pede para o operador acompanhar a referência para não bater em nada e o carro não pode estar depois da referência, senão a máquina não acha e corre o risco de trombar".
- POP-PS-006, 017 e 027 (Rev. 01): carro antes da referência na lista de antes de começar, acompanhar os eixos com a mão na emergência e o que fazer se o carro estiver depois.
  O mesmo aviso no quadro da referência dos manuais Fagor 8037, 8055 TC, básico MCS e MCS Série 500. Nenhum programa nem desenho muda.
## 5.441.0 — Documentos: POPs das funções da Fagor e da MCS (29/12/2026)
- Usuário: "preciso criar POP para as funções das apostilas Fagor e MCS" → "tem elas resumidas em documentos". Três documentos novos em 📄 Documentos, um por máquina, com
  um POP por função: **Fagor 8037** (POP-PS-006 a 016), **Fagor 8055 TC** (POP-PS-017 a 026) e **MCS 500** (POP-PS-027 a 035). São 30 procedimentos.
- Cada um tem objetivo, quando fazer, antes de começar, passo a passo com os botões, conferência para marcar, problemas e de qual quadro do manual saiu. Imprime tudo ou só um.
- Ficou de fora, por faltar no material: zero da peça (G54) pelos botões da MCS, envio pelo RGDNC e troca de pastilha no meio da peça na MCS. Nenhum programa nem desenho muda.
## 5.440.1 — PSH 110 sem as medidas da peça (29/12/2026)
- Usuário: "na psh 110 não". O campo **Medidas digitadas** (lábios / calcanhares, 5.440.0) saiu da PSH 110 e da PSH 110 30°, que voltam a ser como antes. As outras gaxetas não mudam.
## 5.440.0 — Medidas da peça em todas as gaxetas (29/12/2026)
- Usuário: "quero essas duas opções que criamos para todos os modelos de gaxetas". O campo **Medidas digitadas** do PSE 101, com **Ø na ponta dos dois lábios** e **Ø dos dois calcanhares**,
  entrou em PSH 101, 102, 102 R, 103, 104 R, 105, 106, 107, 107 com calço, 108, 110, 110 30°, 117, 117 R, 121, 125, 131, 139, 141, 205 e 300 e em PSE 102, 102 R, 103, 104, 104 R, 105, 106,
  107, 118, 127, 141 e 205. PSE / PSH 120: só a do lábio (não têm calcanhar do lado do lábio). PSE / PSH 216: só a dos calcanhares (o padrão deles já é a ponta do lábio).
- O alojamento, a haste ou a camisa saem da conta inversa pela geometria do próprio perfil (`pecaInv` / `pecaDia`); altura = a da peça. Nome do .PIT e do desenho, carimbo e nominais do
  histórico com as medidas digitadas. PSH / PSE 205: o Ø do lábio é o que a peça mede, depois do raio da ponta. O calço da PSH 107 continua com o Ø da haste e do alojamento.
- Secção pequena demais para o aperto: não gera e avisa. Nas opções de antes nenhum programa nem desenho muda. DUAL SEAL, PSH 129 e PSE 125 já têm a medida no lábio; os anéis de teflon + borracha ficaram de fora.
## 5.439.2 — PSE 101 pelas medidas da peça: salvar com as medidas digitadas (29/12/2026)
- Usuário: "precisa ajeitar isso para salvar" (item 47234, 285,6 x 304,8 x 15,85): o PDF saía com o alojamento e a camisa calculados (288,6 x 301,8) e o ARGUS avisava que as medidas
  não correspondem. Agora o nome do .PIT, do desenho, o carimbo e as nominais do histórico saem com as medidas digitadas, iguais ao cadastro; a camisa e o alojamento ficam numa linha do carimbo.
- Programa e cotas das vistas não mudam. Só o PSE 101 nas opções "Medidas da peça".
## 5.439.1 — PSE 101: medidas da peça pelos dois calcanhares (29/12/2026)
- Usuário: "coloca essa opção pegando os dois calcanhares ext e interno". A opção que misturava lábio externo e calcanhar interno virou **Ø dos dois calcanhares, externo e
  interno**: a camisa sai do calcanhar externo + folga da tabela C (99,5 → 100) e o alojamento é o calcanhar interno. A opção dos dois lábios não muda. Só o PSE 101.
## 5.439.0 — PSE 101: medidas da peça, com Ø no lábio (29/12/2026)
- Usuário: "preciso fazer uma pse 101 como medidas de peça, a medida no lábio precisa ter o diâmetro e fazer o processo reverso para chegar nas outras medidas, a altura é
  peça também" → "Opção fixa no perfil". O campo do alojamento virou **Medidas digitadas**, com duas opções novas: **Ø na ponta dos dois lábios** ou **Ø do lábio externo e do calcanhar interno**.
- A camisa e o alojamento saem da conta inversa das tabelas de aperto (101,5 / 78,5 → 100 / 80); o lábio sai exatamente no Ø digitado e a altura não muda. Nome do desenho com
  o Ø da camisa e do alojamento; o carimbo mostra as medidas da peça. Começa sempre no padrão. Só o PSE 101; nas opções de antes o programa não muda.
## 5.438.0 — PSG 101: medidas do alojamento (29/12/2026)
- Usuário: "na psg 101 preciso de uma opção como altura alojamento". Campo **Medidas do alojamento?** (Não / Sim), como nas gaxetas: com Sim, digita-se a altura do
  alojamento e a guia sai **0,2 mm mais baixa** (9,7 → 9,5; folga escolhida pelo usuário), diâmetros iguais. Campo ao lado muda a folga (vazio = 0,2).
- Programa e vistas do desenho com a altura da guia; nome do desenho e carimbo com a do alojamento (padrão das gaxetas). Só o PSG 101; com "Não" nada muda.
## 5.437.1 — Novidades: folha de 29/12 (manhã) (29/12/2026)
- Folha para os operadores com o que mudou da 5.414.2 até a 5.437.0 (14 itens), em PDF de uma página. Nenhum programa nem desenho muda.
## 5.437.0 — Tabela de brocas da usinagem primária (29/12/2026)
- Usuário mandou as 39 medidas de broca que a usinagem primária usa para furar POM, PEAD e família do nylon → "faz uma tabela igual a do rpm". Cartão novo
  **Tabela de brocas** no 🏠 Início: as 39 brocas (5,5 a 54) e o menor Ø interno de peça que cada uma atende com 2 mm e com 1 mm de sobra no Ø. Digitando o Ø interno
  da peça, mostra e destaca a broca. Só consulta: nenhum programa nem desenho muda.
## 5.436.0 — Documentos: material PTFE com bronze (29/12/2026)
- Usuário: "melhora ele e coloca no nosso padrão" (PTFE.pdf, dissertação da Unicamp de 2011, 64 páginas). Em 📄 Documentos: **Material: PTFE com bronze (Teflon + BR)**, resumo com texto próprio e
  a fonte citada: medida x temperatura (salto em 19 °C), por que bronze, tipos de PTFE, como é feita a bucha, ensaios, calor e as tabelas das 10 amostras. Gráficos redesenhados.
- Médias calculadas pelas tabelas; o que não bate no original está listado no documento. O PDF inteiro fica só na pasta Documentos da rede. Nenhum programa nem desenho muda.
## 5.435.0 — Tela inicial mais larga (29/12/2026)
- Usuário: "pq temos dos dois lados esses espaços grande em branco" → "pode alargar". O 🏠 Início ia só até 1180 px de largura; agora vai até 1760 px, com até 6 cartões
  por linha e mais perfis por linha em monitor largo. Em tela menor e no celular fica como antes. Nenhum programa nem desenho muda.
## 5.434.0 — Manuais Fagor: medir a ferramenta e Zerar ferramenta começam pelo Z 0 do G54 (29/12/2026)
- Usuário: "o ideal é utilizar o g54 para zerar antes a ferramenta mãe e facear, ou facear com o programa; vão jogando correção e o z está 2mm fora do real". Na operação 8037
  e na 8055 TC, o quadro "Medir a ferramenta" tem agora 3 partes: face no Z 0 do G54 (com a T7 D7 ou com o programa) e conferência Z 0.000 na tela; medir a ferramenta;
  e onde corrigir quando o Z sai errado (todas = G54, uma = K).
- Usuário: "se o corretor já estiver diferente de zero ele zera com o valor do corretor": aviso em destaque, Z e K da T7 D7 em 0 antes de fazer o G54. Nenhum programa nem desenho muda.
- Usuário: "temos bastante conteúdo das máquinas, agora conseguimos até melhorar o zerar ferramenta". Na animação Zerar ferramenta: botões de cada passo também na **Fagor 8037** e na
  **8055 TC** (antes só MCS); modo novo **G54 com a ferramenta mãe** (Fagor), com o Z e o K da mãe em 0; e um passo a mais em todos os comandos: conferir Z 0.000 na face antes de medir.
## 5.433.0 — Frase do dia com emojis (29/12/2026)
- Usuário: "na frase do dia consegue colocar algumas imagens em relação ao conteúdo da frase" → "emoji". Cada uma das 60 frases do 🏠 Início tem 2 ou 3 emojis ligados ao
  assunto, maiores, ao lado do texto. Funciona sem internet. Nenhum programa nem desenho muda.
## 5.432.0 — Manuais Fagor: todas as famílias de ferramenta com as formas (29/12/2026)
- Usuário: "toma cuidado com os resumos, a família das ferramentas não está completa com as formas". Nos três manuais Fagor, o código de forma mostra agora as famílias
  pastilha comum, canal, redonda, rosca, broca e fresa, com as **45 formas desenhadas** (cabo, ponta e ponto calibrado), X para cima e X para baixo, e as medidas da ponta.
- Corrigido na 8055 TC: ângulo C da broca (não é 0; 0 é da fresa). Na programação entraram o G75 e o G76. Nenhum programa nem desenho de perfil muda.
## 5.431.0 — Zerar ferramenta: opções de lado de corte da MCS (29/12/2026)
- Usuário: "coloca as opções de lado de corte no simulador, tem na apostila também". Com o comando MCS 500, a janela mostra os 9 códigos (LC) da figura do manual, com a
  posição da torre (atrás / na frente; o PC lembra). Clicar troca o LC digitado no passo 6. Começa em 00 na externa e 02 na interna. Nenhum programa nem desenho muda.
## 5.430.0 — Documentos: Comunicação Fagor e PC pelo WinDNC, Rev. 3.0 (29/12/2026)
- Usuário: "atualiza esse manual e também acrescenta aos documentos" (PDF Comunicacao_CNC FAGORRS_Rev_2.0, de 2008). Em 📄 Documentos, junto dos manuais Fagor: mandar programa
  (📤 Mandar para a Fagor → C:\programas → WinDNC), receber o corrigido na máquina, o que olhar quando não comunica, configuração, parâmetros da serial, cabo, instalação, rede e backup.
- Corrigido: cabo simples de 25 pinos (2 e 3 estavam trocados no desenho antigo; conferido no manual de instalação 8055 ref. 1402), modelo T e 57.600 Bd (registro da fábrica de 30/01/2020).
- O mesmo em PDF na I:, em MANUAL - OPERAÇÃO E PROGRAMAÇÃO\FAGOR (Rev_3.0); a Rev_2.0 ficou. Nenhum programa nem desenho muda.
## 5.429.0 — Documentos: três manuais Fagor em português (29/12/2026)
- Usuário: "esses 3 manuais são do fagor, reestrutura eles e acrescenta no simulador, um deles está em inglês, altera para português". Em 📄 Documentos, no padrão dos
  manuais MCS: **operação 8037 (passo a passo)**, **programação 8037 (códigos G e ciclos)**, com busca por código ou palavra, e **8055 TC (ciclos da tela)**, traduzido do inglês.
- Resumo com o que serve para torno; o que ficou fora está no fim de cada um, com a pasta do manual completo. Entram sozinhos na pesquisa dos Documentos. Nenhum programa nem desenho muda.
## 5.428.1 — Início: pesquisa embaixo da campanha do mês (29/12/2026)
- Usuário: "desce a pesquisa". Fica logo acima dos cartões. A campanha não some mais ao pesquisar (o campo pularia enquanto digita). Nenhum programa muda.
## 5.428.0 — Zerar ferramenta: passo a passo da MCS 500 com os botões (29/12/2026)
- Usuário: "nos documentos tenho o passo a passo para o MCS com botões". A animação Zerar ferramenta ganhou a escolha do **Comando** (Fagor / MCS 500; o PC lembra).
- Na MCS cada passo mostra os botões na ordem do Manual básico MCS (MODOS, M.D.I., TDF, 2nd…), acendendo um a um; a ferramenta espera os botões. LX = Ø medido, LZ = 0 na
  face, depois raio da pastilha e lado de corte. A conferência é no manual (o manual não traz G0 pelo M.D.I.). Fagor igual a antes. Nenhum programa nem desenho muda.
## 5.427.0 — Conscientização: campanha do mês no Início e aproveitamento da bucha ao gerar (29/12/2026)
- Usuário: conscientização "visando lado empresa e colaborador". 🏠 Início mostra a campanha do mês (12 meses, `CAMPANHAS`), com um lembrete por semana; clicar abre
  todos os lembretes e onde buscar ajuda. Some enquanto pesquisa. Não grava nada de ninguém.
- Mensagem do Gerar: "Aproveitamento da bucha: N% (M% vira cavaco)" para todos, sem R$ (mesma conta do painel, `aprovTxt`). Nenhum programa nem desenho muda.
## 5.426.2 — Logo novo também na telinha de abertura, no atalho e no aplicativo (29/12/2026)
- Usuário: "o logo do aplicativo e na tela de abrir faltou mudar". A telinha de abertura mostra o perfil da vedação no lugar do "PS".
- Atalho da Área de Trabalho: a telinha prendia o `simulador.ico` e o atualizador não conseguia trocar (erro "nao criei o atalho" no log em toda abertura). Agora ela
  lê o ícone para a memória e o atalho usa `simulador-perfil.ico` (nome novo: o Windows não mostra a cópia antiga).
- Aplicativo instalado e aba: ícones com endereço novo (`?v=2`), para o navegador buscar o desenho novo. Nenhum programa nem desenho muda.
## 5.426.1 — Logo: só o perfil da vedação, como no logo Parts Seals (29/12/2026)
- Usuário: "coloca apenas a foto do perfil tipo o nosso logo". No lugar do anel, o perfil em corte do logo Parts Seals (vermelho, com o O-ring preto), em fundo branco.
- Topo, folha de Novidades e ícones (`app/*.png`, `Iniciar/simulador.ico`). Nenhum programa nem desenho muda.
## 5.426.0 — Logo do Simulador com uma vedação (29/12/2026)
- Usuário: "o logo do simulador quero um que tenha uma vedação nele". No lugar do "PS", um anel de vedação de dois lábios visto de cima.
- Topo do Simulador (em todos os temas), folha de Novidades, ícone do atalho, da barra de tarefas, da aba e do celular (`app/*.png`, `Iniciar/simulador.ico`).
- Nenhum programa nem desenho muda (o logo Parts Seals do carimbo é o mesmo).
## 5.425.0 — Frase do dia na tela inicial (29/12/2026)
- Usuário: "consegue colocar para todo dia colocar uma frase". Embaixo do "Olá" aparece uma frase de segurança, qualidade, organização ou equipe.
- São 60 frases, uma por dia, iguais em todos os PCs. Troca sozinha à meia-noite, mesmo com a tela aberta, e funciona sem internet.
- Nenhum programa nem desenho muda.
## 5.424.0 — ⚙ Configurações: temas, ocultar perfis, alterações, log e instalar (29/12/2026)
- Usuário: "veja o que mais temos que colocar em configurações" → "pode passar" + "novidades também".
- Foram para o menu ⚙ Configurações, em grupos: **Aparência** (tema claro/escuro, tema da época, ocultar perfis que ainda não fazemos), **Rede e ARGUS** (ARGUS,
  Fila, Alterações do administrador) e **Simulador** (Novidades, Log de atualizações, Instalar aplicativo).
- O topo fica com Início, Configurações e usuário (mais os avisos do ARGUS). A bolinha vermelha de novidade nova aparece também no botão Configurações. O log continua também nas Novidades e no número da versão; ocultar
  perfis continua também na janela Escolha o perfil. O celular não muda.
- Nenhum programa nem desenho muda.
## 5.423.0 — ⚙ Configurações no topo, com o ARGUS e a Fila dentro (29/12/2026)
- Usuário: "criar uma opção com configurações e colocar essas opções lá" (botões 🔌 ARGUS e 📤 Fila do topo).
- Botão novo **⚙ Configurações** no topo: abre um menu com 🔌 ARGUS (só administrador) e 📤 Fila, que fazem o mesmo de antes.
- O botão avisa sem precisar abrir: número = programas na fila; ⚠ vermelho = programa da fila que não gravou, ou ARGUS sem senha (só administrador).
- O 🔔 ARGUS pendente continua no topo. No celular a 📤 Fila também continua no topo. Nenhum programa nem desenho muda.
## 5.422.1 — Topo sem o botão Abrir arquivo (29/12/2026)
- Usuário: "retira esse botão já temos ele lá embaixo". O **Abrir arquivo** fica só no cartão da tela inicial; arrastar o arquivo para a tela continua valendo.
- Nenhum programa nem desenho muda.
## 5.422.0 — Ctrl + M abre a pesquisa da tela inicial (29/12/2026)
- Usuário: "coloca para pesquisar um ctrl + p" → "coloca m no lugar do p".
- De qualquer perfil, **Ctrl + M** abre a tela inicial com o cursor na pesquisa (perfil, atalho ou nº do programa). A peça aberta não se perde: Esc com o
  campo vazio volta para ela.
- Ctrl + P continua sendo imprimir. Com outra janela aberta por cima (desenho, Mesa, Novidades) o Ctrl + M não faz nada.
- Nenhum programa nem desenho muda.
## 5.421.0 — Histórico grava quem salvou o programa (29/12/2026)
- Usuário: "Pode fazer" (registro de quem fez cada programa, continuação do painel de gestão).
- O histórico ganha a coluna **Usuario** no fim (o arquivo antigo ganha a coluna no primeiro Salvar): o usuário do login, sem digitar nada. Pela fila sem rede vai
  quem salvou, não o PC que gravou. Programas de antes ficam sem usuário.
- Só o Administrador vê: coluna Usuário no Histórico, quadro **Programas por usuário** no Painel de gestão e coluna na exportação.
- Nenhum programa nem desenho muda.
## 5.420.0 — Painel de gestão, custos só para o administrador e visual mais sóbrio (29/12/2026)
- Usuário: "gostaria que colocasse uma pegada mais profissional de empresa algo mais serio e melhorias pensando em produção custo e pessoas" → escolheu
  painel de gestão, ajustes leves no visual (os temas de data ficam) e valores em R$ só para o administrador.
- **Painel de gestão** (tela inicial, só Administrador): programas por dia / semana, perfis, materiais e buchas mais usados, programas salvos mais de uma vez,
  material por peça, aproveitamento da bucha, arruelas com 1 peça por ciclo e a lista de onde dá para economizar material. Filtro de período, material e
  perfil, comparação com o período anterior (quando o histórico cobre) e exportação para Excel. Só lê o histórico da rede.
- Custo no painel só de PU, NBR e Viton com bucha na tabela de compra. Teflon, POM, Nylon… não têm preço cadastrado (o custo deles no histórico é estimado pelo
  preço do PU) e ficam fora; NBR / Viton de antes de 03/12/2026 também (saíam com o preço do PU).
- Valores em R$ (mensagem do programa gerado, dica das buchas e coluna do Histórico) aparecem só para o Administrador. O histórico continua gravando o custo.
- Tela inicial: ícones de linha no lugar dos emojis, cantos e cores mais sóbrios. Nenhum programa nem desenho muda.
## 5.419.1 — Log de atualizações: nascimento em 06/11/2026 (29/12/2026)
- Usuário: "achei que tivesse mais tempo" → "pode mudar". O tempo de vida agora conta de 06/11/2026, a data do `Simulador CNC.html` mais antigo achado
  (antes 09/11/2026, a entrada no GitHub).
- Nenhum programa nem desenho muda.
## 5.419.0 — Log de atualizações: todas as versões em linha do tempo (29/12/2026)
- Usuário: "conseguimos colocar um log de atualizações assim" (tela Log de Atualizações do Kuru).
- Tela nova com todas as versões do Simulador: número, data, etiqueta Novo / Melhoria / Correção, o que mudou e o pedido que originou. Tem busca, filtro por
  etiqueta e o quadro com o tempo de vida, versões e dias com lançamento. Marca a versão aberta neste PC e as mais novas.
- Abre em 📰 Novidades → **🕓 Log de atualizações** ou clicando no número da versão no topo.
- A lista é este próprio `CHANGELOG.md` da main (nada a mais para preencher); sem internet mostra a última cópia lida neste PC.
- Nenhum programa nem desenho muda.
## 5.418.0 — Desenho do 3D: usa a pasta da peça que já existe sem o número (29/12/2026)
- Usuário: "duplicou a pasta" (VEDADOR 159 X 188.8 X 19: uma com o 3D do Inventor, sem número, e outra criada pelo Simulador com o 47234).
- Ao salvar o desenho do 3D / DXF / Mesa com programa, se já existe a pasta com o mesmo nome e medidas sem número, pergunta: OK = usa essa pasta e põe o
  número no nome dela (o .ipt e o .stl ficam junto do PDF); Cancelar = cria outra, como antes. Pasta em uso no Inventor: avisa e deixa tentar de novo.
- Um PDF salvo antes sem número, dentro dela, também ganha o número. Só pelo servidor; a fila sem rede continua criando a pasta com o número.
- Nenhum programa muda.
## 5.417.0 — Abrir Simulador: pergunta dentro da telinha e botão de minimizar (29/12/2026)
- Usuário: "melhora essa janela, muito feio" e "enquanto carregar quero poder minimizar para poder trabalhar em outras coisas".
- A pergunta do Simulador já aberto sai na própria telinha de abertura (**Fechar e abrir de novo** / **Continuar no aberto**), logo no começo, antes de
  carregar. Os botões não pegam o teclado: quem está digitando em outro programa não responde sem querer.
- Botão **–** minimiza a telinha; clicar em outro programa também tira ela da frente. Minimizada, o Simulador abre minimizado e pisca na barra de tarefas
  (abre maximizado ao clicar).
- `Iniciar\atualizar.ps1`, `Iniciar\janela.ps1` e `Iniciar\abrir.ps1`. Sem a telinha, volta a caixa do Windows. Nenhum programa nem desenho muda.
## 5.416.1 — Visualizar impressão: botões não ficam mais fora da tela (29/12/2026)
- Usuário: "não consegui" (salvar o desenho do 3D). Com a janela estreita (monitor de 1024 ou janela pela metade) a barra de cima não cabia e os botões
  Voltar, 💾 Salvar na rede e 🖨 Imprimir / PDF ficavam fora da tela, sem rolagem. Agora a barra quebra em mais linhas.
- Só a tela; programas, desenhos e impressão não mudam.
## 5.416.0 — Desenho do 3D: Imprimir / PDF também salva na rede (29/12/2026)
- Usuário: "onde ficou salvo o desenho PDF?" + "sim, salvar junto". No desenho do 3D / DXF / Mesa, o Imprimir / PDF só abria a impressão do Windows, mas a
  mensagem dizia que salvava o PDF.
- Agora salva o PDF em DESENHOS e grava o ARGUS (igual ao 💾 Salvar na rede, sem gerar programa), mostra a pasta e depois abre a impressão. Desenho que já
  existe: pergunta se substitui. Não salvou (sem rede, sem permissão, erro): avisa e pergunta se imprime mesmo assim.
- Nenhum programa muda.
## 5.415.0 — Abrir Simulador: pergunta quando já tem um aberto (29/12/2026)
- Usuário: "quando abrir o Simulador e já estiver aberto preciso que ou feche o antigo ou pergunte se quer fechar e abrir novamente".
- O atalho agora pergunta. **Sim** = fecha a janela aberta (todas, se tiver mais de uma) e abre de novo; **Não** = traz para a frente a que já estava aberta.
- Só fecha a janela de aplicativo do Simulador. Aberto numa aba comum do navegador, não pergunta nem fecha (fecharia as outras abas junto).
- `Iniciar\janela.ps1` (`Confirma-JanelaAberta`) e `Iniciar\abrir.ps1`. Nenhum programa nem desenho muda.
## 5.414.6 — Desenho do 3D: pergunta o programa ao abrir e acha as ferramentas (29/12/2026)
- Usuário: "está aparecendo sem o número do programa e as ferramentas" (item 47222, programa 47234). Dois motivos:
  - as ferramentas eram procuradas por "47234" e o arquivo é "047234.PIT": não achava. Agora procura com os zeros (3D, DXF e Mesa de desenho);
  - depois da 5.414.5 a folha abria vazia. Agora a janela de dados (família, programa, cód. interno, material, desenhado) abre junto com o STL / DXF e a
    folha já sai com o número e as ferramentas. Cancelar = preencher depois, ao salvar.
- Nenhum programa muda.
## 5.414.5 — Desenho do 3D: não fica mais com o programa da peça anterior (29/12/2026)
- Usuário: "estou fazendo um desenho pelo 3D e ele está selecionando o programa errado, cód. interno 47222, programa 47234". Ao abrir um STL / DXF, a folha
  continuava com o Nº do programa e o Cód. interno da peça anterior, e o quadro de ferramentas saía desse outro programa.
- Agora os dois começam vazios em cada peça aberta no 🧊: digite na janela de dados ao salvar (ou no painel ao lado da folha).
- Mesa de desenho, programas e desenhos dos perfis não mudam.
## 5.414.4 — Alterar bucha: desbaste externo até o fundo da peça (29/12/2026)
- Usuário: "programa 47233 fui alterar a bucha e o desbaste ficou errado, tive que fazer um novo". O 047233 (PSR 102 do Mastor, 76x114) não tem as
  configurações no histórico, então o ✏️ Alterar programa só remenda o desbaste. Com a bucha justa o desbaste externo dele para no ombro (Z-6,1) e o
  acabamento desce sozinho até Z-13,1: os passes novos copiavam o Z-6,1 e, com a 95x136, sobravam 24 mm no Ø para o acabamento.
- Agora, quando o acabamento desce mais que o desbaste e sobra mais de 5 mm no Ø, os passes novos vão até o fundo do acabamento e param no Ø da bucha
  antiga; dali em diante o programa é o original. Vale por fora e por dentro.
- Passes retos do desbaste que ficam no ar com a bucha nova (047233: Ø82 e Ø88 com a bucha 95) saem do programa.
- Só o remendo de programa sem configurações no histórico; os perfis geram igual.
## 5.414.3 — PSG 101: Nº de repetições vazio = sem repetição (29/12/2026)
- Usuário: "quando coloco o material POM no desenho sai PEAD e não sobe o diâmetro". Faltava o Nº de repetições (N0): nada era gerado e o desenho e o
  programa continuavam os do material anterior (PEAD, sem o +0,9).
- Nº de repetições vazio agora vale 0 (sem repetição): programa e desenho saem normalmente. PSG 102 a 106 continuam pedindo o campo.
- Faltando outro campo (medida), Visualizar, Desenho, 💾 Salvar e 📐 Salvar só o desenho param, avisam qual campo falta e levam até ele. Só o PSG 101.
- Nenhum programa nem desenho muda.
## 5.414.2 — Mastor: coleta das medidas que faltavam (28/12/2026)
- Usuário: "Coleta do Mastor". Lidos RB01, RS16P, VPA05, PS17H, PS17I e DFS01 (duas medidas cada) e a segunda medida de RS17, PS17 e WH12B:
  `Claude contexto/mastor-perfis-sem-gerador.md`.
- Não existem neste Mastor: WH07A, PS18A/C/K/O, RS51A, PSR 118 B e PSR 118 E.
- Só documento: perfis, programas e desenhos sem mudança.
## 5.414.1 — Novidades: folha de 28/12 (tarde) (28/12/2026)
- Folha para os operadores com o que mudou da 5.407.0 à 5.414.0. Programas e desenhos não mudam.
## 5.414.0 — Desenho de peça que já tem programa sai com as ferramentas (28/12/2026)
- Usuário: "os que já tiver programa e eu precisar fazer os desenhos, não consegue já colocar as ferramentas no desenho pelo programa?". O 📐 Desenho do
  programa saía sem o quadro FERRAMENTAS; agora traz as do programa, na ordem em que entram, com a foto e o nome da 🧰 biblioteca.
- Desenho do 3D / DXF / Mesa: com o Nº de um programa que já existe no Programas_CNC, o quadro sai com as ferramentas dele (`progFerr3D`); com "Gerar o
  programa também", com as do programa gerado. Sem programa ou sem a pasta da rede = sem o quadro, como antes. Conjunto da Mesa não muda.
- `progFerr` lê "T7D7", "N10 T7D7", ":T7D7" (MCS) e, se nada mais houver, os comentários ";T7D7 (EXTERNO)"; D99 (intervalo entre peças) não entra.
- Nenhum programa muda; os desenhos dos perfis não mudam.
## 5.413.1 — TARUGO: desbaste acompanha o bedame de 2 mm (28/12/2026)
- Usuário (Tarugo 30x2,5 PEAD, corte com a T6D16): "quando é bedame de 2 mm não está aumentando o desbaste". O desbaste e o acabamento externos desciam só
  metade da diferença da lâmina: paravam em Z-4,075 e o corte ia até Z-4,5. Agora descem a diferença inteira (Z-4,575), a mesma sobra do bedame de 1 mm.
- Vale para 1 ou várias peças e também para a T6D76 (3,2 mm). Bedame de 1 mm, faca, G92 e os outros perfis não mudam.
## 5.413.0 — ARGUS: Anexo 1 com PDF que não existe mais pode ser trocado (28/12/2026)
- Usuário (item 42875, ANEL TC 35,8 x 50,5 x 4: o Anexo 1 apontava para um PDF 48 x 64 x 4 que não está mais na pasta): o 🔍 Ver erro dizia "nada mais
  impede" e o 💾 Gravar punha o PDF certo no Anexo 2, com o errado no Anexo 1.
- PDF do Anexo 1 fora da pasta DESENHOS (sumiu) e Anexo 2 vazio: o Ver erro avisa e o Gravar / Salvar do desenho pergunta. OK = troca o Anexo 1; Cancelar =
  grava no Anexo 2, como antes. A fila sem rede responde Cancelar sozinha. O ↩ Desfazer volta o Anexo 1 antigo.
- PDF antigo existe: grava no Anexo 2 como sempre, e agora o Ver erro diz isso. Anexo guardado fora da pasta DESENHOS conta como existente.
- Programas e desenhos não mudam.
## 5.412.0 — ARGUS: Cód. interno errado também é achado pelo programa (28/12/2026)
- Usuário (item 479292 na fila, era o 46792: dois erros de digitação, fora do alcance da busca da 5.406.0): quando o código não existe, `ArgusSugestoes`
  (`argus\Argus.ps1`) procura também os itens que já estão com o mesmo programa. Continua exigindo item ativo, mesmo perfil e mesmas medidas.
- Vale no 🔍 Ver erro, no 💾 Gravar e antes de gerar o PDF. Se o item certo já tem este programa e este PDF, a tela manda Descartar. Só lê; só troca com OK.
- Programas e desenhos não mudam.
## 5.411.0 — ARGUS pendentes: pedido já certo no ARGUS sai sozinho da lista (28/12/2026)
- Usuário (item 46043, PSR 118: "o que tem de errado nesta" / "temos vários assim"): o Simulador gravou o programa e o PDF, o Kuru travou depois em
  "perfil do PDF não corresponde ao modelo" e o pedido ficava na lista com o item já certo.
- Ao montar a lista, cada pedido em conflito/erro é conferido no ARGUS (só leitura). Programa e PDF iguais (Anexo 1 ou 2) e perfil/medidas batendo = sai da
  lista e do número do botão; os itens aparecem na linha "Fora da lista, já certos no ARGUS". O arquivo do pedido não é mexido. Diferença de verdade continua.
- Sem conexão com o ARGUS a lista fica completa, como antes. No 🔍 Ver erro, item já igual manda Descartar (antes mandava Gravar, e o Kuru travava de novo).
- Programas e desenhos não mudam. A conferência de perfil do Kuru fica fora deste repositório.
## 5.410.0 — FLANGE: dimensão digitada no carimbo e sem número de programa sozinho (28/12/2026)
- Usuário (carimbo saía Ø157,22 x Ø191,73 x 20): "nas dimensões precisa sair a dimensão digitada para salvar com ela". Dimensões, DIMENSÃO e nome da
  pasta / PDF = eixo x camisa x altura digitados. As cotas das vistas continuam as da peça com a folga; a descrição diz "Peça com a folga: …".
- "Está salvando um número de programa que eu não coloquei": o Programa nº do carimbo ficava com o do último programa feito. No FLANGE começa vazio e
  só entra o número digitado ao salvar; vazio = sem número (antes gravava "AÇO"). Só o FLANGE muda; programas não mudam.
## 5.409.0 — FLANGE: montagem com as medidas da flange digitada (28/12/2026)
- Usuário: "quero que as dimensões sejam as da flange que foi digitada" / "seja salva no desenho em dimensões".
- MONTAGEM NO MOLDE: a flange (antes sempre do mesmo tamanho) sai na proporção da peça (secção x altura) e com Ø int. x Ø ext. x altura escritos em cima,
  iguais aos do campo Dimensões. Eixo, camisa e folgas continuam (folga exagerada para aparecer).
- O campo Dimensões do carimbo já saía com as medidas da flange: não mudou. Programas não mudam.
## 5.408.0 — FLANGE: montagem no molde grande na folha (28/12/2026)
- Usuário (print da folha do FLANGE 43,5 x 51,9 x 15: "ajusta esse campo"): com peça alta o DETALHE B ocupava a largura da folha em pé, a MONTAGEM NO MOLDE
  saía minúscula e o título passava da borda.
- Folha em pé do FLANGE: DETALHE B à esquerda (até 240 de largura) e MONTAGEM NO MOLDE grande à direita. O título diminui junto quando a figura é pequena.
- Só o FLANGE muda. Programas não mudam.
## 5.407.0 — ARGUS pendentes: Descartar aceita pedido já gravado que travou (28/12/2026)
- Usuário (8 pedidos com o item já certo no ARGUS que o 🗑 Descartar recusava com "já foi gravado… use Desfazer"): o Simulador gravou, o Kuru parou depois
  em conflito/erro (perfil, medidas, PDF) e o pedido ficava preso na lista. `ArgusDescartar` (`argus\Argus.ps1`) aceita gravado com status `conflito` ou `erro`.
- Só o pedido sai (vai para `feitos`); o ARGUS não é aberto. Gravado com status `pendente` continua protegido (o Kuru ainda preenche as OPs).
- A pergunta e o aviso dizem que o que já foi gravado continua como está. Programas e desenhos não mudam.
## 5.406.3 — Novidades: folha de 28/12 (manhã) (28/12/2026)
- Folha para os operadores com o que mudou da 5.391.0 à 5.406.2. Programas e desenhos não mudam.
## 5.406.2 — ARGUS: PDF com 5 medidas ou mais no nome grava (28/12/2026)
- Usuário (item 47142, PSR 101, programa 47140, pendente com "O nome do PDF não confirma as medidas…"; "temos mais itens que vai mais de 4 medidas"): o nome
  estava certo, a conferência só aceitava 3 ou 4 medidas. `ArgusNormalizar` (`argus\Argus.ps1`) aceita 3 ou mais (PSR 101, 102, 211, 212, PSR E…).
- Com o cadastro do item continuam conferindo o perfil, o Ø int. (1ª), o Ø ext. (2ª) e a altura (última). Programa e desenho não mudam.
## 5.406.1 — ARGUS: ponto no fim do programa não conta (28/12/2026)
- Usuário (item 46827, programa "2182."): "sem ponto, o PCP coloca para conseguir cadastrar". "2182." = 2182: não pergunta mais se troca e, ao gravar, o item
  passa para o cadastro sem ponto. `ArgusProgLimpo` (`argus\Argus.ps1`), `argusNumLimpo` e módulo do Kuru (copiar de novo).
## 5.406.0 — ARGUS: Cód. interno que não existe → sugere o certo (28/12/2026)
- Usuário (pedido pendente do item 471452, que era 47145 com um 2 a mais): "foi um erro de digitação"; pediu para o Simulador avisar e sugerir.
- Ao salvar ou imprimir o desenho, **antes do PDF** (o código sai no carimbo): se o item não existe no ARGUS, procura os códigos a um erro de digitação
  (número a mais, a menos, trocado ou dois invertidos), ativos e com o **mesmo perfil e as mesmas medidas**, e pergunta "Você quis dizer 47145?". Só troca com OK.
- Pendentes: 🔍 Ver erro mostra o item certo; 💾 Gravar pergunta e usa o código certo (o pedido do código errado vai para `feitos`, descartado). Se o item certo
  já tem o programa e o PDF, não grava de novo.
- `argus\Argus.ps1`: ação `sugerir` e `sugestoes` no conferir/vincular (`ArgusSugestoes`, só leitura). Gravação da fila offline (`?fila=`): não troca sozinha, fica pendente.
## 5.405.0 — ARGUS: o mesmo PDF não vai mais repetido para o Anexo 2 (28/12/2026)
- Usuário: "já verificar quais mais estão assim e arrumar" (programas com letra / texto na fila). Achado na conferência: item com o PDF no Anexo 1 escrito como
  `I:\PROJETOS\DESENHOS\…` recebia o mesmo PDF no Anexo 2 como `\\ad\projetos\PROJETOS\DESENHOS\…` (ex.: item 964).
- `ArgusMesmoCaminho` (`argus\Argus.ps1`) e `mesmo` (módulo do Kuru) comparam o caminho de `DESENHOS\` em diante. Copiar de novo o módulo no Kuru.
## 5.404.0 — ARGUS aceita programa com letra (28/12/2026)
- Usuário (item 168, programa 166A): "os que tem letra ele precisa aceitar, sendo que eu tenho itens que vai letra".
- Programa salvo com letra (`000166A.PIT`) vai para o ARGUS com a letra (166A); antes a letra saía. Perfis de várias peças (PSE 102 R, PSH 110…): a letra é
  da peça e o item continua com o número do conjunto.
- Item que já tem programa com letra ou texto (166A, "5674 N7+3.175") não trava mais: igual ao pedido = grava o PDF; diferente = pergunta antes de trocar.
- Pedido antigo sem a letra, com o arquivo `000166A.PIT` e o item já no 166A: entende que é o mesmo programa.
- 📎 Juntar PDFs aceita a letra no campo Programa. Módulo do Kuru (`Kuru - fila ARGUS/filaPedidosArgus.js`) também: copiar de novo.
## 5.403.0 — ARGUS pendente: motivo claro e 🔍 Ver erro (28/12/2026)
- Usuário (lista de pendentes, itens 168, 27843 e 964): "precisa ser mais claro ou poder abrir para ver o erro, não estou conseguindo entender os erros".
- Coluna Motivo em texto simples (`PEND_ERROS`, `pendExplica`), também para os pedidos antigos da fila.
- **🔍 Ver erro** na linha (`pendVer`/`pendDetalhe`): lê o item no ARGUS na hora (`/argus/conferir`, não grava) e mostra o que aconteceu, o que fazer e
  a comparação "No ARGUS hoje" x "Neste pedido" (perfil, medidas, programa, Anexo 1 e 2), com ≠ no que é diferente.
- Mensagens novas dizem o número: "já está com o programa 29071 no ARGUS e este pedido é do 47201" (`argusJaTem`). "Vínculo incompleto" virou "está com o
  programa "166A", que não é só número" (`argus\Argus.ps1`, que agora devolve o cadastro junto com o erro). As regras de gravação não mudaram.
## 5.402.0 — PSG 106: limite de profundidade da T6D6 (28/12/2026)
- Usuário: "6 na secção, totalizando 12 total". Degrau acima de 6 mm por lado (12 no Ø) mostra ATENÇÃO na mensagem do Gerar. Até 6 nada muda; acima, o programa sai igual, só com o aviso.
## 5.401.0 — PSG 106 com as mudanças da PSG 105 (28/12/2026)
- Usuário: "fizemos bastante alterações na PSG 105 que devemos usar também na PSG 106".
- T6D6: no desbaste da parte de trás entra com 10 de afastamento no Ø, recua 5 entre os passes e sai em 10 no último (era 10 em todos); acabamento do canal igual.
- Chanfros sugeridos: 15 % da menor medida da ponta, de 0,2 a 0,5 mm (145,2 x 155,2 x 26: 0,4; antes 0,75 e 1,00). Digitado no campo continua valendo.
- Corte: desce até 2 abaixo do Ø interno usinado (era 2,7), quando o acabamento do interno cobre a largura do corte. Função `psg106Corte`.
- Desenho: Ø das pontas cotado no Corte A-A, à direita (sai o texto "pontas Ø"); secção da ponta 0/−0,05, ressalto 0/−0,1, ponta da frente +0,1/0; o canto da frente do ressalto entra
  na conta dos chanfros iguais (antes não tinha cota).
- Não passaram, por serem da D74: rotação M4, limite de 4,3 / 6 mm e troca para a D24.
## 5.400.0 — Chanfros iguais numa cota só, com a quantidade, em todos os perfis (28/12/2026)
- Usuário: "essa parte dos chanfros iguais ficarem x a quantidade ficou bom, veja em quais perfis mais conseguimos usar" → "Todos". Mesma medida e mesmo ângulo = uma cota ("2x 0,50 x 45°"),
  do lado da frente; PSH 129, PSE 125, PSG 106 e textos com "(eixo)" do lado de trás, onde cabe. Função `chanfrosIguais`, no fim das vistas do `drawingSVGCore`.
- Arruelas, guias, anéis, tarugo, gaxetas com lábios iguais, PSH / PSE 205 e PSR 101. O "(2x)" / "(4x)" no fim da cota (PSE 140, PSH 108, PSH 139, PSO 104 / 105 / 112 / 115 / 116) passou para a frente.
- PSE 300: chanfro 0,00 não é mais cotado. Desenho avulso / do 3D não muda. Só desenho: nenhum programa muda.
## 5.399.1 — Versão certa no topo do Simulador (28/12/2026)
- A 5.399.0 foi para a main com o topo ainda mostrando v5.398.2. Só o número; programa e desenho não mudam.
## 5.399.0 — Desenho de todos os perfis com a frente à direita (28/12/2026)
- Usuário: "a importância do padrão nos desenhos: já tinha falado sobre ser igual é usinado" e "Confere todos". Conferidos os 80 perfis (contorno do programa x desenho).
- Viraram (frente Z0 à DIREITA, corte A-A, detalhe B, chamadas e isométrica): PSE 108 / ISO (e PSE 142), SEM CHANFRO, PSA 108 (todas), PSG 101, 102 e 106, PSH 124 (DHR), PSO 110, PSO 111,
  PSE / PSH 138, PSE 300, PSE / PSH 238, PSE 22 e PSH 110 30°. Nos anéis 138 / 300 / 238 o conjunto montado virou junto. Lista em `FRENTE_DIR`; os outros já saíam assim.
- PSH 110 (45° e 30°): o texto do V saiu de cima da cota da secção (duas linhas). PSG 106: "pontas Ø" separado do chanfro de trás.
- Só desenho: nenhum programa muda. DXF e 3D para o Inventor não mudaram.
## 5.398.2 — Desenho da PSG 105 com a frente à direita (28/12/2026)
- Usuário: "preciso do chanfro no rebaixo, na face da frente que falta". O programa já faz o chanfro na frente; o desenho mostrava a frente à esquerda, então a quina sem
  chanfro (a de trás, onde o interno não alcança) aparecia no lado lido como frente. Agora a frente (Z0) fica à direita, como na máquina e na PSG 103.
- Programa não muda. PSG 106 continua com a frente à esquerda.
## 5.398.1 — Desenho da PSG 105: todos os chanfros iguais numa cota só (28/12/2026)
- Usuário: "e o x2 no chanfro que falei para usar para cotar chanfros iguais". Antes só os dois externos; agora todo chanfro de mesma medida e ângulo entra na mesma cota, com a
  quantidade na frente (68,7 x 79,4 x 19,9: "3x 0,30 x 45°" e "2x 0,30 x 30°"). Programa não muda. Só a PSG 105.
## 5.398.0 — PSG 105: chanfros menores e cota 2x (28/12/2026)
- Usuário: "diminui os chanfros, estou achando muito grande".
- Sugestão dos chanfros (pontas e ressalto): 15 % da menor medida da ponta, de 0,2 a 0,5 mm (68,7 x 79,4 x 19,9: 0,3; antes 0,66 e 1,00). Digitado no campo continua valendo.
- Usuário: "a D74 não faz chanfro, apenas as ferramentas que fazem perfil fazem chanfro": onde o interno não alcança (ponta curta), a quina de trás do Ø do rebaixo segue sem chanfro.
- Desenho: chanfros externos iguais numa cota só, "2x 0,30 x 45°". PSG 106 não muda.
## 5.397.0 — Pendentes do ARGUS: botão 🗑 Descartar (28/12/2026)
- Usuário: "esse item eu digitei errado, como faço para desfazer e salvar novamente?" (item 47, programa 047228): cada linha da lista 🔔 ganhou o 🗑 Descartar.
- Pergunta antes e tira o pedido da fila: vai para `ARGUS\Pedidos\feitos` como "descartado" (não apaga). O cadastro do item no ARGUS, o programa e o PDF não mudam.
- Quem move é o servidor (`argus\Argus.ps1`, ação `descartar`), com a mesma trava do Kuru. Não descarta pedido já gravado (é o Desfazer) nem salvo de novo depois que a lista abriu.
- Nenhum perfil muda.
## 5.396.1 — PSG 105: D74 volta ao padrão em Z; cota do rebaixo à direita (28/12/2026)
- Usuário: "o bedame que descia demais era o bedame que cortava a peça, o outro já está no padrão certo": a D74 volta a ir até a altura da peça, como até a 5.394.2.
  O corte para 2 abaixo do Ø da ponta também no degrau fundo feito com a D74 (68,7 x 79,4 x 19,9: X73 em vez de X69,9). A D24 não muda (lâmina larga: não pode entrar na peça seguinte).
- Usuário: "a cota de diâmetro que acrescentou joga do outro lado, do lado direito do desenho": Ø do rebaixo à direita no Corte A-A.
## 5.396.0 — Desenho da PSG 105: cotas no padrão (28/12/2026)
- Usuário: "nas cotas preciso deixar padrão: acrescentar a cota do diâmetro do rebaixo igual tem no externo e interno; tirar as cotas que ficam uma em cima da outra, os chanfros".
- Corte A-A: cota do Ø do rebaixo entre a do Ø interno e a do Ø externo, com a tolerância do Ø interno (sai o texto "pontas Ø" do detalhe).
- Detalhe B: cada chanfro numa altura livre, fora das linhas da secção. Tolerâncias: secção da ponta 0/−0,05, ressalto 0/−0,1, ponta da frente +0,1/0.
- Programa não muda. PSG 106 e os outros desenhos continuam iguais.
## 5.395.0 — PSG 105: bedame não desce demais; D74 até 4,3 (PU) / 6 (outros), acima disso D24 (28/12/2026)
- Usuário: "o bedame está descendo demais sem necessidade"; "a D74 no PU afunda até no máximo 4,3 de secção a contar do lábio, mais fundo que isso seria a D24, mais
  grossa (2 mm); a D74 nos outros materiais pode chegar até 6 mm".
- Corte: desce até 2 abaixo do Ø da ponta (que já está aberta), não mais até abaixo do Ø interno; em degrau fundo vai até 0,4 abaixo de onde o interno acabou, para não
  sobrar anel na face da peça seguinte. Se o acabamento do interno não cobrir a largura do corte, fica como antes.
- D74 / D24 em Z: param quando a lâmina já cobre a altura da peça (D74 0,6 antes; D24 1,4 antes), em vez de levar o zero até a altura.
- D24 em M3 em todos os materiais, como nos programas da pasta que usam a D24. PSG 106 não muda.
## 5.394.2 — PSG 105: recuo da D74 entre os passes de desbaste (28/12/2026)
- Usuário: "nos passes de desbaste quero um recuo em X de 5 mm; o primeiro passe posiciona em 10, os outros com 5 mm e no último passe sai em 10 mm".
- Medido no Ø, a partir do Ø interno usinado: entra em −10, recua −5 entre os passes, sai em −10 no último; o acabamento do canal continua em −10. Ø int. < 22: −2, como antes.
## 5.394.1 — PSG 105: parte de trás com a D74 (28/12/2026)
- Usuário: "na psg 105 a ferramenta que vai fazer é a d74 e não d84"; perguntado, a rotação continua em M4 (volta para M3 antes do corte).
- Usuário: "apenas no pu vai ser m3, as pastilhas são diferentes": em PU a placa fica em M3, sem as linhas de inverter e de voltar.
- D74 no mesmo T livre do programa: T2D74 (POM, PTFE, NBR) ou T4D74 (PU). Passes, medidas e avanço iguais (mesma lâmina 0,8 e mesmo zero).
## 5.394.0 — PSG 105 e PSG 106: chanfro de trás do ressalto passa da parede (28/12/2026)
- Usuário: "estenda o chanfro do perfil no lado do rebaixo para até depois da peça, para se acontecer de a ferramenta estar fora não ficar um paralelo".
- O chanfro do canto de trás do ressalto (T4D4 / T1D45 no 105, externo no 106) terminava na parede e seguia reto: com a D84 / T6D6 fora em Z sobrava um
  paralelo entre o chanfro e a parede. Agora segue no mesmo ângulo até 1 mm além da parede, parando 0,2 antes do Ø da ponta; a rampa da ponta sai dali.
- Medidas da peça, chanfro da ponta, desenho e os outros perfis não mudam.
## 5.393.0 — Um tema para cada mês (28/12/2026)
- Usuário: "já deixa um tema no jeito para todos os meses do próximo ano". De 7/1 a 30/11 o tema troca sozinho: verão, Carnaval, Páscoa, Abril Verde, Maio Amarelo,
  Festa Junina, inverno (julho de 2027: Copa Feminina no Brasil), Mês dos Pais, primavera, Outubro Rosa e Novembro Azul. Dezembro: Natal e Ano Novo, como já era.
- Selo do topo com a festa do dia, a contagem ou a mensagem do mês; Carnaval, Páscoa, Mães e Pais são calculados (vale para qualquer ano).
- Mais discretos que os de fim de ano: o que cai e o enfeite do canto só na tela inicial. Desligar pelo botão do topo vale para todos os meses. No celular só as cores.
- Para ver um tema antes: `http://localhost:8765/?tema=6` (mês) ou `?tema=6-24` (mês-dia). Só a tela: programa, desenho e impressão não mudam.
## 5.392.0 — Tema de Ano Novo (28/12/2026)
- Usuário: "faz um tema para o simulador agora para o Ano Novo". De 26/12 a 6/1 entra sozinho no lugar do de Natal (que fica de 1/12 a 25/12).
- Topo azul-noite com dourado, bandeirinhas, fogos, confete, avião com faixa, o ano em balões no canto e selo com a contagem (dia 31: relógio; depois "Feliz 2027!").
- Botão 🎆 no topo liga/desliga (lembrado na temporada). Só a tela: programa, desenho, PDF e impressão não mudam; no celular só as cores do topo.
## 5.391.1 — PSO 115 e PSO 116: volta a sair sem aperto (28/12/2026)
- Usuário: "voltar sem aperto". O Ø que veda sai igual ao digitado, como nos programas reais; assento, secção, altura e canaletas continuam iguais ao Mastor.
- Exemplo PSO 115 85 x 100,5 x 6,3: peça Ø85 x Ø94,19 x 5,90 (na 5.391.0 era Ø84,58 x Ø93,77). Campo "Aperto" continua para quem quiser.
## 5.391.0 — PSO 115 e PSO 116 com as medidas do Mastor (28/12/2026)
- Usuário: "ajuste o PSO 115 e 116 com as medidas do Mastor". Só esses dois perfis mudaram.
- Aperto de 0,5 % no Ø que veda (era 0); assento do O-ring e secção da peça pela tabela do Mastor (canal 6,3: assento 0,96 / 1,00, era 0,316); canal 6 com
  tabela própria; altura = canal − 0,2 / − 0,4 (era − 0,3); canal 2,2 sem canaleta; canal 8,1 com canaleta de 1,54.
- Exemplo PSO 115 85 x 100,5 x 6,3: peça Ø84,58 x Ø93,77 x 5,90 (era Ø85 x Ø92,90 x 6,00). Bucha automática acompanha.
- Conferido: 13 medidas da aba V com até 0,01 mm; 1008 casos (material, assento, medida da peça ou do alojamento) geram sem erro. Falta a primeira peça na máquina.
## 5.390.2 — Medidas lidas no Mastor registradas (28/12/2026)
- Usuário: "acesse o mastor e pegue tudo de informação que temos pendentes … aproveite ao máximo". Só documentos: perfis, programas e desenhos sem mudança.
- `Claude contexto/`: PSO 104/105, PSO 115/116, PSE 138 e PSE 22 (PS26A e PS26C) com as medidas da aba V e o que está diferente do Simulador.
- Novos: `psr118-parametros.md` e `mastor-perfis-sem-gerador.md` (RS06P, RS06PW, RS09P, RS09PW, WH07B, SS17, RS17, PS17, SS11A, SS11B, RS18K, WH12B, VPA03A).
## 5.390.1 — Novidades: folha de 24/12 (manhã) (24/12/2026)
- Folha para os operadores com as mudanças da 5.388.0 à 5.390.0. Perfis, desenhos e programas: sem mudança.
## 5.390.0 — Perfis novos PSH 238 e PSE 238, duas peças (EM TESTE) (23/12/2026)
- Usuário: "veja para criar … psh 238 … pse 238 … faça 1 por vez e deixa o melhor possível". Última parte da lista: com estes, os 16 perfis pedidos
  estão no Simulador.
- **PSH 238** (haste) e **PSE 238** (pistão): anel de teflon com um lábio + anel de borracha por trás, na mesma tela do PSE 138. Entram as medidas do
  alojamento; 💾 Salvar grava as duas peças (número e número + A) com os desenhos e o PDF COMPLETO. "Imprimir os 2" também vale.
- Campos novos: aperto do lábio, parede e altura do anel de teflon e aperto da borracha (vazio = regra).
- Exemplo 63,5 x 74,2 x 5,9 (programas 025063 e 025063A): teflon Ø67,88 / lábio Ø63,07 (era Ø67,87 / Ø63,07); borracha Ø68,52 x Ø75,48 x 4,75
  (era Ø68,51 x Ø75,52 x 4,73).
- Teste: varredura de 1071 casos por peça sem a ferramenta entrar na peça; todos os perfis geraram programa; só os dois novos mudaram.
  Ainda não rodaram na máquina.
## 5.389.0 — Perfis novos PSH 216, PSE 216, PSH 300, PSE 140, PSO 108 e PSO 112 (EM TESTE) (23/12/2026)
- Usuário: "veja para criar … psh 216 … psh 300 … pse 140 … pse 216 … pso 108 pso 112 … faça 1 por vez e deixa o melhor possível". Terceira parte.
- **PSH 216 / PSE 216**: perfil em "L", aba atrás e um lábio inclinado (haste em PTFE+BR, pistão em PU). **PSH 300**: gaxeta com dentes no interno.
  **PSE 140**: anel de pistão com pontas 45° e assento para O-ring. **PSO 108**: rotativo em U com lábio interno. **PSO 112**: rotativo com picos.
- Medidas tiradas de 26 programas reais (lista e regras em `Claude contexto/perfis-contorno-parametros.md`). Todos com selo EM TESTE.
- Perfis em "L": desbaste em degraus até perto do contorno, para o acabamento não tirar material demais do lábio fino.
- PSE 140: entra a medida do alojamento e o O-ring sai pela secção (campo para mudar). Exemplo 44 x 55 x 4,2: O-ring 3,53, assento Ø49,65, altura 4.
- PSH 139, PSH 141 e PSE 141: em altura muito baixa o lábio não passa mais de 30° com a T1D45 / T4D4 (as medidas normais não mudam).
- Teste: varredura de 1128 combinações de medida e material por perfil sem a ferramenta entrar na peça; todos os perfis geraram programa.
  Ainda não rodaram na máquina.
## 5.388.0 — Perfis novos PSH 139, PSH 141, PSE 141, PSH 205 e PSE 205 (EM TESTE) (23/12/2026)
- Usuário: "veja para criar … psh 139 psh 141 psh 205 … pse 141 pse 205 … faça 1 por vez e deixa o melhor possível". Segunda parte da lista.
- **PSH 139**: U com os dois lábios em ponta aguda. **PSH 141 / PSE 141**: pontas cortadas a 17° e o lábio que trabalha mais curto.
  **PSH 205 / PSE 205**: "pescoço" na raiz dos lábios e canal de fundo reto. Abas Veio (haste) e Pistão (camisa), selo EM TESTE.
- Medidas tiradas dos programas reais das máquinas (19 programas; lista e regras em `Claude contexto/perfis-contorno-parametros.md`).
- Base nova no código (`CT_GEO` e funções `ct*`): cada perfil descreve o contorno da peça, e a compensação do raio da ponta, os passes, o canal,
  o desenho e o 3D saem dele. Os PSE são o PSH virado.
- Exemplo PSH 139 302 x 322 x 17 (046981): lábios Ø325 / Ø299, corpo interno Ø303,5 e canal 6,67, iguais ao programa antigo dentro de 0,1 mm.
- Teste: varredura de 752 medidas por perfil sem a ferramenta entrar na peça; todos os perfis geraram programa e só os cinco novos mudaram.
  Ainda não rodaram na máquina.
## 5.387.1 — Novidades: folha de 23/12 (tarde) (23/12/2026)
- Folha para os operadores com as mudanças da 5.378.0 à 5.387.0. Perfis, desenhos e programas: sem mudança.
## 5.387.0 — Mesa de desenho: conjunto de peças (23/12/2026)
- Usuário: gerar os desenhos por dentro do Simulador "sem precisar do Inventor mais". Faltava a montagem.
- **Conjunto** (fita, grupo Montar): várias peças no mesmo eixo. + Desenhar, Anel, STL / DXF, O-ring (Ø int. x secção) ou Cópia para mudar.
  A peça escolhida é desenhada com as mesmas ferramentas; as outras ficam por baixo, em cor, e dão encaixe. Clicou na outra → passa para ela.
- **Encostar**: clica na face da peça que anda e na face onde encosta. Ou digita o Z na aba Conjunto (aceita conta).
  "Mais uma igual / virada" repete a peça na montagem (as duas arruelas do 47187). Peça comprada: desmarca Usinar.
- 3D com todas as peças, cada uma na sua cor.
- 📐 Fazer desenho: folha do conjunto (lista de peças, vista, corte, montagem ampliada com cotas de encosto e balões) + uma folha por peça
  usinada. Abas em cima da visualização escolhem a folha que as cotas mudam. Carimbo: `47187 / 47187A`, material e quantidade de cada uma.
- Salvar: um programa por peça usinada (N, NA, NB…, cada um com o seu material e bucha), PDF do conjunto, PDF de cada peça
  (`… 47187A - PEÇA 2 POM.pdf`) e `COMPLETO` com todas as folhas = Anexo 1 do ARGUS. Peça com número em "Prog." não gera programa.
  Fila sem rede: leva o conjunto inteiro.
- A fita da Mesa cabe numa linha em tela pequena (1280 e 1366).
- Conferido numa pasta de mentira (programas, MCS 500, histórico e PDFs); na rede de verdade ainda não. Não faz: isométrica e STL do conjunto.
- Perfis, desenhos padrão e programas: sem mudança.
## 5.386.0 — Mesa de desenho: furo e rosca (23/12/2026)
- Usuário: gerar os desenhos por dentro do Simulador "sem precisar do Inventor mais". Faltavam o furo e a rosca.
- **Furo (H)**: no centro (broca 118° ou passante: vira parte do perfil), **radial** na parede (1 ou 2 paredes, ou N em volta) e **na face**
  em círculo; com rosca, profundidade, rebaixo e escareado. Clica no lugar ou digita a distância; os campos aceitam conta. M6 → broca Ø5
  sozinha (M8 = 6,8; M12 = 10,2). Furo que sai da peça ou encosta em outro não entra e diz por quê.
- **Rosca (J)**: clica na linha do furo ou do Ø de fora; comprimento opcional. Ø da linha diferente da rosca → pergunta se acerta.
- Aba **Furos / roscas**: muda Ø, quantidade, posição e profundidade, ou apaga (Delete também). Virar a peça e desfazer levam os furos.
- 3D: o furo é furo de verdade (parede, broca, rebaixo, escareado e filetes) e o clique nele escolhe.
- Folha: vão do furo no corte e na secção, chamada (`6 FUROS Ø 6,5 PASSANTES · REBAIXO Ø 11 x 6`), posição até a face mais perto, Ø do centro
  na vista frontal, `M6` no lugar do Ø do furo e `ROSCA M6 · FURO Ø 5 · BROCA 118°`, isométrica com furo e filetes. Peça maciça: o eixo
  não sai mais como linha cheia. Folha deitada: as chamadas usam a largura toda.
- Abrir STL na Mesa: furos radiais e da face entram na lista sozinhos. Consertado na leitura do STL (vale também no "Desenho do 3D"):
  furo radial em parede grossa não era achado.
- O programa **não faz** furo radial, na face nem rosca, e avisa isso; o STL / STEP baixado sai sem eles, com pergunta antes.
- Perfis, desenhos padrão e programas: sem mudança.
## 5.385.0 — Mesa de desenho: folha no padrão das que já foram aprovadas (23/12/2026)
- Usuário: "esse é o melhor que conseguimos?" (desenhos feitos dentro do Simulador, sem o Inventor). A folha da Mesa foi refeita em cima de 36
  desenhos aprovados de peças que vieram do Inventor: 401 de 489 cotas saem sozinhas (eram 342). O que falta é quase todo de conjunto.
- Sai da geometria exata (não mais de facetas): canal na face com boca, profundidade e altura dos lábios; altura das duas faces; lóbulo;
  profundidade do canal; ponta dos arcos na cadeia; Ø do fundo e das pontas; raio com seta (`R0,95 (2x)`, `SR 10`); O-ring com o Ø da secção;
  peça maciça com os Ø na própria secção. Cotas que se repetem em cima e embaixo saem uma vez. Chanfros numa linha só.
- Abrir STL: arcos reconhecidos pelos pontos no mesmo círculo (antes quebravam em dois) e ruído do arquivo arredondado (16,004 → 16), com aviso.
- Ajustes da folha (valor, tolerância, esconder, observação) ficam por peça: duas peças com o mesmo nome dividiam os mesmos. Mudou a peça:
  valor digitado que não bate mais sai, com aviso; a observação do chanfro acompanha. Comprimento e Ø de peça com arco saíam até 0,003 menores.
- "Desenho do 3D" (STL / DXF) e desenhos padrão dos perfis: sem mudança. Programas: sem mudança.
## 5.384.0 — Mesa de desenho: retângulo, círculo e linha que somam ou cortam, aparar, estender, deslocar (23/12/2026)
- Usuário: "preciso que melhore a parte de desenhar 2D e 3D também" (parte do 2D).
- **▭ Retângulo (T)** e **◯ Círculo (O)**: por dentro da peça cortam, por fora somam (Automático, ➕ Somar ou ✂ Cortar; Espaço troca).
  Clica ou digita Z e Ø, depois largura e altura / Ø, com conta; a medida digitada vira cota. Sem peça na Mesa, a forma é a peça
  (O-ring; centro no eixo = esfera).
- **╱ Linha** com peça na Mesa: pergunta se corta da peça, soma ou começa outra; a peça fica em cinza por baixo enquanto desenha.
- **✂ Aparar (X)**, **Estender (E)** e **Deslocar (F)**: uma linha em paralelo ou a peça toda; as cotas acompanham.
- Encaixe novo no meio das linhas (△) e em cima de rampa / arco. Fita de ferramentas em grupos, como a do Inventor, e a faixa de opções
  da ferramenta fixa em cima: a área do desenho não muda mais de tamanho.
- Consertos: as teclas de atalho valem assim que a Mesa abre; Ctrl+Z na Mesa não apaga mais cota da folha que ficou aberta por baixo.
- Motor `combinar` (retas e arcos exatos): 16.503 contas ao acaso conferidas ponto a ponto; 5 casos no limite da tangência não
  fecham e são recusados (a peça fica como estava). Perfis, desenhos e programas: sem mudança.
## 5.383.0 — Perfis novos PSH 102 R, PSH 104 R e PSH 117 R (EM TESTE) (23/12/2026)
- Usuário: "veja para criar o psh 102 r, psh 104 r, psh 117 r, psh 139 … faça 1 por vez e deixa o melhor possível". Primeira parte: os três de
  haste com anel de apoio reto por dentro (PSE 102 R invertido). Aba Veio (haste), selo EM TESTE.
- **PSH 102 R**: gaxeta do PSH 102 com degrau reto. **PSH 104 R**: 102 R com O-ring no canal. **PSH 117 R**: PSH 117 (V) com o anel atrás do V.
- Medidas tiradas dos programas do Fast Seal (109 do 102 R, 21 do 104 R e 99 do 117 R): Ø do degrau = Ø ext. − 1,1 × secção; altura do anel
  1,5 / 2 / 2,5 / 3 pela secção (campo para mudar); degrau pelo bedame interno T4D74; corte T5D5 até o Ø do degrau − 2.
- 💾 Salvar grava as duas peças: gaxeta (número) e anel (número + A), com desenho das duas. "Imprimir os 2" também vale.
- Exemplo 66,5 x 76,2 x 9,5 (programa antigo 046378): degrau Ø70,87, lábios Ø77,7 / Ø65, corpo Ø67,04 (era Ø67,00), corte X68,87 (era X68,865).
- Teste: todos os perfis geraram programa; só os três novos mudaram. Ainda não rodaram na máquina.
## 5.382.0 — Mesa de desenho: 3D novo, com medida e edição na própria face (23/12/2026)
- Usuário: "preciso que melhore a parte de desenhar 2D e 3D também".
- 3D em WebGL (placa de vídeo): luz e cor do material (PU, PTFE, NBR, bronze, Celeron, aço…), arestas, corte ¼ ou ½ com hachura ou peça
  inteira, roda aproxima no mouse, botão do meio / direito move, cubo de vistas (FRENTE = face Z0), 🏠 isométrica, ⛶ tela toda.
- Mouse na face mostra a medida (Ø, comprimento, posição, cone, raio). Clique escolhe a linha no 2D. **Duplo clique muda a medida ali**
  (Ø, comprimento, ângulo, raio, chanfro), aceita conta e vira cota da peça.
- 📷 copia a foto do 3D (Ctrl+V no WhatsApp / e-mail). PC sem WebGL continua com o 3D simples.
- Mais espaço para o 2D: a ajuda do mouse foi para o botão ❔ Ajuda; ⛶ deixa o 2D na tela toda; o 3D não encolhe mais no notebook.
- Testes: 3D no `testes/testar-mesa.js`. Perfis, desenhos e programas: sem mudança.
## 5.381.0 — Mesa de desenho: conta em todos os campos, como no Inventor (23/12/2026)
- Usuário: "nas criações de linhas quero que possa fazer conta igual no Inventor, tipo o diâmetro é 25 eu poder fazer 50/2".
- Todo campo de medida da Mesa aceita conta: caixinha do mouse na Linha (comprimento, ângulo, Z e X Ø do 1º ponto), incremental /
  absoluto / polar, painel da linha, chanfro, raio, canal, tabela de pontos e ➕ Nova. `+ − * / ^ ( )`, vírgula ou ponto, `50x2`, `50:2`,
  `raiz() sen() cos() tan()` (graus) e o nome das cotas / parâmetros (`d0/2`, `larg-3`).
- O resultado aparece embaixo do campo (`= 25`) e a linha acompanha enquanto digita. Conta errada ou pela metade avisa e não muda a peça
  (antes `50/2` virava 50 sem avisar). A conta digitada no comprimento / ângulo fica guardada na cota (`fx: 25`).
- Conserto: digitando logo depois de escolher a ╱ Linha, sem mexer o mouse, os primeiros números se perdiam.
- Perfis, desenhos e programas: sem mudança.
## 5.380.1 — Broca T2D31 fura em M4 (PSA 108 e Ciclo SEM CHANFRO) (23/12/2026)
- Usuário: "a broca a rotação precisa ser em M4". Saía em M3, na rotação do começo do programa.
- Com "Furar o interno com broca" = Sim: `G97 S… M4` com a ferramenta em Z150, antes da T2D31, e `G97 S… M3` depois que ela afasta, antes da
  próxima ferramenta (corte, ou externo quando o interno vem primeiro). Mesma rpm, F.14, profundidade e Z150 iguais.
- Sem broca, o PSA 108, o SEM CHANFRO e os outros perfis não mudam. Programas já salvos com a broca continuam em M3: gerar de novo.
## 5.380.0 — Mesa de desenho: cotas que mandam, restrições, equações e folha já medida (23/12/2026)
- Usuário: "ver a questão do Inventor para deixar o mais próximo possível em todos os aspectos e para eu poder gerar os desenhos por
  dentro do simulador sem precisar do Inventor mais". A Mesa só mudava ponto a ponto ou uma linha por vez. Agora, como no Sketch:
  - **📏 Cota (D)**: 1 linha (comprimento, ou na horizontal / vertical conforme o mouse), 2 linhas (distância ou ângulo), 2 pontos, linha +
    ponto, linha + eixo (ângulo), arco (raio) e Ø; a peça obedece. Clicar na cota muda, arrastar muda de lugar. Cota a mais vira
    referência "( )"; medida que briga com outra é recusada e a peça fica como estava. A face Z0 e o 1º clicado ficam parados.
  - **Equações / parâmetros** (aba 📋 Cotas / equações): `d1 = furo + 2*7,5`, nomes, tolerância por cota.
  - **⊥ Restrições (G)**: horizontal, vertical (linha ou 2 pontos), paralela, perpendicular, colinear, igual, tangente. Verde = ainda se mexe.
  - **✨ Cotar tudo**, **◜ Raio (R)**, **⨆ Canal (K)** reto / V / redondo já cotado, **◨ Espelhar**, STEP, volume da peça.
  - Arrastar um ponto leva as retas junto (Manter esquadro; desmarcar = só o ponto, como antes). "N cotas faltando" conta de verdade.
  - 💾 Guardar grava também em `SIMULADOR CNC\Cadastros\Mesa de desenho` (todos os PCs), com cotas e equações.
- Folha (Visualizar impressão): cota à mão já vem com a medida da peça; cotas manuais arrastam com o mouse; lista **Cotas do esboço (Mesa)**
  para marcar as que faltam (ângulos, chanfros, raios); tolerância da Mesa vai na cota automática do Ø e do comprimento.
- Motor: `resolver` / `livres` na Mesa (mínima mudança, em 3 fases). Teste novo `testes/testar-mesa.js`; 1.526 mudanças de cota nos 64
  perfis sem erro. Perfis, desenhos padrão e programas: sem mudança.
## 5.379.0 — Ciclo arruelas SEM CHANFRO: furar o interno com a broca T2D31 (23/12/2026)
- Usuário: "coloca a D31 para fazer na arruela várias peças sem chanfro".
- Ciclo arruelas várias peças SEM CHANFRO: campo "Furar o interno com broca T2D31" (Não / Sim; começa em Não), igual ao do PSA 108. Com
  Sim, no lugar da ferramenta interna: T2D31 ;(BROCA D…), X0, um mergulho em todas as peças até N × altura + ponta (0,3 × Ø) + 0,3 mm, F.14
  na mesma rotação. Afastamentos de troca (início, externo, broca e N20) em Z150. Ordem automática = externo antes da broca.
- Furo mais fundo que 5 × o Ø da broca avisa na mensagem (não tem alívio de cavaco). Junto com a D14 faca = vale a D14 faca.
- Sem broca, o SEM CHANFRO e os outros perfis não mudam.
## 5.378.0 — Pasta "Enviar para a I": envia na hora (23/12/2026)
- Usuário (047216.PIT feito no Mastor ficou parado na pasta): "quero que seja enviado já na hora". Antes só a tarefa de 10 min enviava, e o
  arquivo salvo menos de 1 min antes esperava a próxima.
- O vigia `Iniciar/explorer-auto.ps1` olha a pasta e chama o `enviar-para-i.ps1 -Parado 5 -Registrar` uns 6 s depois de o arquivo parar de
  mudar. Aberto ou sem rede = tenta de novo a cada 60 s. A tarefa de 10 min continua como reserva. No `log.txt`: "na hora: enviar para a I".
- Continua sem gravar por cima (nome repetido diferente → `Conferir`). LEIA-ME da pasta atualizado sozinho. Nenhum programa mudou.
## 5.377.2 — Novidades: folha de 23/12 (manhã) (23/12/2026)
- Folha para os operadores com o que mudou da 5.356.0 à 5.377.1 (11 itens). Nenhum programa mudou.
## 5.377.1 — PSG 105 e PSG 106: chanfro só com o externo e o interno (23/12/2026)
- Usuário: "a psg 105 e 106 nunca fazer chanfro com a ferramenta que faz canal fazer com a ferramenta que faz externo e interno".
- A D84 (105) e a T6D6 (106) agora só fazem a parede do ressalto e o Ø da ponta de trás. Nenhuma linha delas tem X e Z juntos.
- PSG 106: o externo faz o canto de trás do ressalto e desce em rampa a 45° (Celeron 30°) até o chanfro da ponta.
- PSG 105: o interno faz o mesmo a 30° (máximo nas costas da T4D4 / T1D45). O canto de trás do ressalto passa de 45° para 30°, também no desenho.
- Ponta de trás curta para o degrau (ex.: 82,1x88,9x11, ponta 2,7): a rampa pegaria no ressalto → chanfro menor ou sem chanfro ali, com aviso na
  mensagem e no desenho. Degrau acima de 4 mm também sai sem esse chanfro.
- Conferido em 55 casos (6 materiais): contorno completo, canal sem chanfro, ângulo das costas no limite. Só estes dois perfis mudaram.
## 5.377.0 — Perfis novos PSO 110 e PSO 111 (23/12/2026)
- Usuário: "cria o perfil pso 110 e pso 111, será no mesmo padrão do pse 108 e psh 124 mais com um canal no centro".
- Aba "Rotativos (PSO)", selo EM TESTE: PSO 110 = eixo (PSH 124 + canal no centro do Ø interno); PSO 111 = camisa (PSE 108 + canal
  no centro do Ø externo). Campos, chanfros, ferramentas, buchas, tolerâncias e corte são os do perfil de origem.
- Canal em V de fundo redondo, no mesmo passe de acabamento. Sugestão tirada dos programas da rede: profundidade 0,06 × altura no
  PSO 110 e 0,08 × altura no PSO 111, fundo R0,5, lados a 30° (110) e 45° (111). Os três valores podem ser digitados.
- Regras e conferência em `Claude contexto/pso110-111-parametros.md`. Teste: 64 perfis geram, só os dois novos mudam; em 142
  combinações de medida, material e quantidade o programa é igual ao do perfil de origem, fora as linhas do canal.
## 5.376.0 — Perfis novos PSG 105 e PSG 106: guias com ressalto (23/12/2026)
- Usuário: "veja para criar a psg 105 usando a t6d6 para fazer a parte de tras, a psg 106 a d84 para fazer a parte de dentro em rotação m4".
  No catálogo e nos programas antigos a 105 tem o ressalto para dentro e a 106 para fora; perguntado, o usuário escolheu seguir o catálogo:
  PSG 105 = ressalto interno, parte de trás com a D84 em M4; PSG 106 = ressalto externo, parte de trás com a T6D6.
- Campos: Ø int., Ø ext., altura, Ø das pontas e altura do ressalto; ponta da frente vazia = ressalto no meio. Corte, +0,9 e buchas como as guias.
- A ponta da frente sai como na PSG 103 / 104. A de trás: a lâmina desce em passes, faz canto, parede, Ø da ponta e chanfro. Trocas em Z70, absoluto.
- PSG 105: G97 M4 com a ferramenta em Z70 e volta para M3 antes do corte. D84 num T livre do programa: T2D84 (POM, PTFE, NBR) ou T4D84 (PU).
- PSG 106: externo 2 mm além da peça e G92 Z2.1 (a lâmina de 2 mm não marca a peça seguinte). Com corte D16 / D76 o corte vai para T1.
- Avisos: Ø interno < 22 (barra da D84) e degrau > 4 mm (alcance da lâmina). Selo EM TESTE: falta validar a primeira peça na máquina.
- Conferido em 55 casos (6 materiais): nenhuma ferramenta entra na peça e o contorno sai completo. Os outros perfis não mudaram.
## 5.375.0 — Perfil novo PSH 102: gaxeta de haste + calço 45° (23/12/2026)
- Usuário: "faz a psh 102 no mesmo padrão da pse 102". Perfil novo na aba "Veio (haste)", com o selo EM TESTE: PSE 102 invertido — externo sem
  folga, lábio interno recuado, degrau a 45° + paralelo no Ø interno atrás e o calço (peça A, POM padrão) por dentro.
- Mesmas regras do PSE 102 (apertos da tabela, folga 0,25 + 0,06 × secção, recuo 0,11 × secção, canal, calço 0,2 de folga para a haste, buchas das
  duas peças, 💾 Salvar grava gaxeta + calço com número + A, Imprimir os 2). Ø do degrau = Ø ext. − 1,1 × secção.
- Conferido com os programas PSH 102 R (Fast Seal RS05P): degrau 1,1 × secção em 111 programas; chanfro do lábio interno a 45° em 70 de 70
  (no PSE 102 são 52°); corte até o Ø do degrau − 2 (018665, 019103).
- Degrau: com a T2D12 (Ø 40 para cima em PU) sai junto com o interno; com as outras internas (T1D45, T4D4…, no máx. 30° pelas costas) é
  terminado pelo bedame interno T4D74, na secção INSIDE HAMMER GROOVE. Furo abaixo de Ø20: aviso para conferir se o bedame entra.
- Exemplo 114x127,3x10: lábios Ø128,8 / Ø112,5, corpo int. Ø114,65, degrau Ø119,99, calço Ø114,2 x Ø119,87 x 3,71.
- Os outros perfis não mudam (teste: 60 perfis geram, só o PSH 102 é novo). Leitor da mensagem do WhatsApp também entende PSH 102.
## 5.374.0 — Perfil novo PSG 102: guia igual à PSG 101 com chanfro menor (23/12/2026)
- Usuário: "faz a psg 102 mesmo padrão da psg 101 só que quero um chanfro menos nos cantos" (confirmado: metade do sugerido na PSG 101).
- Aba Guias: mesmos campos, programa absoluto, buchas, trocas em Z70, corte em ângulo e +0,9 nos Ø (POM / Celeron / Poliamida) da PSG 101.
- Chanfro sugerido nos 4 cantos = metade da PSG 101, de 0,1 a 0,5 (50x55x9,7: 0,4 → 0,2). Valor digitado no campo continua valendo.
- Os outros perfis não mudam (teste: 59 perfis geram, só o PSG 102 é novo). Leitor da mensagem do WhatsApp também entende PSG 102.
## 5.373.0 — Perfis novos PSO 104 e PSO 105 (23/12/2026)
- Usuário: "veja para criar o pso 104 e o pso 105, basicamente são o mesmo perfil só muda onde vai ficar os detalhes, em sua maioria será feito em PU"
  e "ver no mastor exemplos". Dois perfis na aba "Rotativos (PSO)", com o selo EM TESTE: PSO 104 = eixo (dentes 45° no Ø interno, liso por
  fora); PSO 105 = camisa (dentes no Ø externo, liso por dentro). Material padrão PU; os outros materiais usam as ferramentas de sempre.
- Folgas, altura, passo, quantidade de dentes e chanfro pela regra tirada de 12 programas do Mastor (R05A e R06A). Regras, exceções e
  conferência em `Claude contexto/pso104-105-parametros.md`. 14 programas reais refeitos: contorno igual até 0,01 mm.
- Campos: medidas do alojamento ou da peça pronta; o resto é opcional (vazio = automático). PTFE usa folgas próprias e avisa.
- Programa Fagor, MCS 500, desenho, bucha automática, pastas "PSO 104" / "PSO 105" e pedido pelo WhatsApp. PSO 104 R e 105 R são outros perfis.
- Os outros perfis não mudaram (teste de todos os perfis). Falta validar a primeira peça na máquina.
## 5.372.2 — PSO 115 e PSO 116: tolerâncias do PSH 129 e do PSE 108 (23/12/2026)
- Usuário: "o pso 115 utiliza tolerancia igual ao psh 129 e o pso 116 igual ao pse 108". No desenho, PSO 115: Ø interno e externo para menos;
  PSO 116: para mais (0,2 até Ø50; 0,3 até 100; 0,4 até 200; 0,6 até 300; 0,8 acima). Nos dois: altura 0/−0,1 e secção +0,1/−0,05.
- Antes vinha a tolerância dos desenhos do Mastor. Tolerância digitada continua valendo. O programa não mudou.
## 5.372.1 — PSA 108 com broca: afastamento Z150 e entrada menor (23/12/2026)
- Usuário: "afastamento das ferramentas para broca coloca em 150 mm"; a broca "precisa passar o ângulo da broca mais uns 0,3 mm".
- PSA 108 com "Furar o interno com broca" = Sim: afastamentos de troca (início, externo, broca e N20) em Z150, em todos os materiais.
- Profundidade da T2D31 = último corte + ponta (0,3 × Ø) + 0,3 mm; antes era o fim do desbaste + a ponta. 10x12x9: Z-13.075 → Z-12.3.
- Sem broca, o PSA 108 e os outros perfis não mudam.
## 5.372.0 — Perfis novos PSO 115 (TGH) e PSO 116 (TGC) (23/12/2026)
- Usuário: "veja para fazer o pso 115 tgh e pso 116 tgc (...) as peças serão em sua maioria em teflon + br". Dois perfis na aba nova
  "Rotativos (PSO)", com o selo EM TESTE: PSO 115 = eixo (canaletas no Ø interno, O-ring por fora); PSO 116 = camisa (canaletas no Ø
  externo, O-ring por dentro). Material padrão PTFE+BR; os outros materiais usam as ferramentas de sempre.
- Medidas dos desenhos do Mastor e de 62 programas da rede: altura = canal − 0,3; Ø do lado do O-ring pelo aperto do O-ring (1,78 a 6,99,
  escolhido pela largura do canal); 1 canaleta, 2 a partir do canal 5,9. Regras em `Claude contexto/pso115-116-parametros.md`.
- Campos: medidas do alojamento ou da peça; assento do O-ring côncavo (padrão) ou reto a 45°; o resto é opcional (vazio = automático).
  Alojamento com secção fora do padrão gera com aviso.
- Programa Fagor, MCS 500, desenho (duas vistas, em pé e deitado), bucha automática e pastas "PSO 115" / "PSO 116".
- Os outros perfis não mudaram (teste de todos os perfis). Falta validar a primeira peça na máquina.
## 5.371.3 — MCS: sem ":" nos comentários (alarme na troca de rotação do corte) (23/12/2026)
- Usuário: "nos programas do MCS estou com alarme na linha que troca a rotação para corte". A linha saía
  `G97 S600 M3 ;(POM: METADE DA ROTACAO NO CORTE)`; no MCS o ":" começa um bloco. Causa provável, tirada dos programas da rede
  (888 72X95: só esse comentário foi apagado à mão); falta confirmar na máquina.
- POM, PEAD e Nylon 6.0 com secção > 7 mm: comentário sem ":" (como o Celeron desde a 5.105.0). O G97 e as rotações não mudaram.
- Conversão para o MCS (Simulador, `mcs-auto.ps1` do Mastor e `pit2mcs.ps1`): tira qualquer ":" de dentro dos comentários.
- Os programas já gravados na rede não foram mexidos (30 .txt com esse ":").
## 5.371.2 — PSH 107 com calço: conjunto montado no desenho (23/12/2026)
- Usuário: "no perfil novo o desenho não mostra as peças montadas". O desenho da gaxeta e o do calço agora trazem o CONJUNTO MONTADO
  (gaxeta + O-ring + calço, com a altura montada) ao lado da secção; a peça do desenho fica com a linha mais grossa. Em pé e deitado.
- A folha grande do conjunto continua no PDF junto (COMPLETO) e no 🖨 Imprimir os 3. Nenhum programa mudou.
## 5.371.1 — Histórico: a linha nova entra no fim do arquivo travado (23/12/2026)
- Completa a 5.368.0. Em 23/12 o 047204 e o 047209 ficaram sem linha: cada PC regravava o CSV inteiro por cima do outro. Agora o servidor põe só a linha
  nova no fim, com o arquivo travado para os outros PCs (`/fs/append`, só .csv). Servidor antigo ainda ligado: grava como antes.
- Ler um arquivo que outro PC está gravando espera até 5 s em vez de dar erro.
- Teste novo `node testes/testar-fila.js`: dois PCs, rede e nuvem de mentira, com recusas do GitHub. Nenhum programa mudou.
## 5.371.0 — Perfil novo: PSH 107 com calço (23/12/2026)
- Usuário: "veja para colocar o perfil que fizemos com calço nos nossos perfis". Cartão novo em Veio (haste), selo EM TESTE.
- Duas peças para qualquer medida: a GAXETA (o PSH 107 + chanfro 45° na boca do canal) e o CALÇO (vedador), que contorna o O-ring.
  Campos: Ø interno, Ø externo, altura da gaxeta, altura TOTAL do calço (com as pontas) e a bucha de cada peça (vazio = automática).
- Chanfro, pontas, rebaixo e folgas acompanham a secção do O-ring (no 5,33: chanfro 1, pontas 0,8, rebaixo R2,815). Chanfro e pontas
  podem ser mudados nos parâmetros.
- 💾 Salvar grava a gaxeta e passa sozinho para o calço, que é outro item: outro número e outro Cód. interno (pasta VEDADOR).
  O PDF junto (conjunto montado + gaxeta + calço) fica no COMPLETO da gaxeta e é refeito com o número do calço quando ele é salvo.
- 🖨 Imprimir os 3: conjunto, gaxeta e calço.
- ARGUS: "PSH 107 C CALCO" vale como PSH 107 (argus\Argus.ps1).
- Conferido: refaz os cortes dos programas 47210 e 47211 (mudam os recuos, que seguem a regra normal, e a faca, que vai 0,1 além do Ø
  interno em vez de 1); de Ø8 a Ø330, em PU, NBR e Viton, a ferramenta não entra na peça. Falta provar na máquina. O PSH 107 normal não muda.
## 5.370.0 — 🔎 Programas da I:: 📤 Mandar para a MCS, e os dois botões também sem rede (23/12/2026)
- Usuário: "preciso de um botão para salvar no mcs igual o fagor e quando está sem rede e internet não está funcionando esse botão".
- Aba MCS: **📤 Mandar para a MCS** grava o .txt na pasta que o RGDNC deste PC usa e **📁 Pasta do RGDNC** troca. A pasta é escolhida na 1ª vez e
  lembrada, separada da pasta do WinDNC. Recusa arquivo de Fagor guardado na pasta MCS 500 (há 49 .txt assim).
- Causa da falha: sem a I: o botão da Fagor recusava de propósito ("só vai o original da I:"). Agora, sem a I:, os dois mandam a cópia guardada
  neste PC e avisam a data dela. Com rede continua indo o original; programa apagado da I: não vai pela cópia.
- Arquivo diferente na pasta continua perguntando antes de trocar. Fila, Salvar e programas gerados não mudaram (53 perfis iguais).
## 5.369.0 — 📄 Documentos: pesquisa pelo nome e pelo texto (23/12/2026)
- Usuário: "na parte dos documentos do simulador quero uma pesquisa, já estamos com bastante".
- Campo no topo da janela 📄 Documentos: filtra enquanto digita, sem diferenciar acento nem maiúscula, várias palavras em qualquer ordem;
  mostra quantos achou e um trecho com a palavra marcada. ✕ Limpar (ou Esc) volta à lista toda; Enter abre o primeiro.
- Procura no nome de todos e no texto dos que vêm no Simulador e dos .html/.txt/.csv/.md da rede. PDF, Word, Excel e imagem: só pelo nome.
- A lista aparece na hora; a pasta da rede e os textos são lidos depois e ficam na memória (os da rede são relidos após 10 min).
- Documento em HTML aberto a partir da pesquisa já para na palavra, pintada de amarelo (não sai na impressão). Nenhum programa mudou.
## 5.368.1 — PSH 107 com calço: item 47194 do ARGUS com o programa 47210 (23/12/2026)
- Usuário: "Pode trocar". ARGUS 47194: programa 47198 → 47210 e PDF junto no Anexo 2. Nenhum perfil mudou.
- Usuário: "fez apenas uma medida de bucha para elas e passei mais de uma" — calço 47211 também nas buchas 152x192, 157x198 e 159x198.
## 5.368.0 — 📤 Fila: item já gravado nunca vira outro programa (23/12/2026)
- Usuário: "quero que isso seja feito sempre de modo automático para eu não ter que me preocupar". De manhã, sem rede, a fila gravou os 7
  programas e depois criou cópias (047206 a 047209) e o 047204 ficou fora do histórico.
- Causa: dois PCs mexendo na nuvem ao mesmo tempo → o GitHub recusa um pedido (409) e o Simulador não via: o item já gravado ficava na fila
  ou em `gravando/` e, 30 min depois, era gravado de novo com outro número.
- Nuvem: pedido recusado é repetido; o item é anotado em `feitos/` ANTES de ser solto; depois de pegar um item, confere se já foi feito.
- Rede: antes de gravar, compara com o .PIT que já tem aquele número. Igual e com histórico = só sai da fila; igual mas parado no meio =
  termina (PDF, histórico, ARGUS) com o MESMO número.
- Histórico: depois de gravar confere se a linha ficou (dois PCs salvando juntos) e põe de novo; rede sem responder não grava mais o arquivo do zero.
- Sem rede, salvar de novo o mesmo programa (mesmo Cód. interno, 12 h) pergunta antes de gastar outro número.
- Testado com 2 PCs e nuvem de mentira recusando 1 em cada 3 pedidos (a 5.367.1 criava cópias, esta não). Nenhum programa mudou (53 perfis).

## 5.367.2 — PSH 107 com calço: programas 47210 (gaxeta) e 47211 (calço) gravados (23/12/2026)
- Programas (Fagor e MCS 500), desenhos e PDF junto na rede; ARGUS: item 47193 com o PDF junto + programa 47211.
- Corrigido o LEIA-ME do item: os `.PIT` / `.txt` ficam na rede, não na pasta do repositório. Nenhum perfil mudou.
## 5.367.1 — Item avulso: PSH 107 165,1 x 184,15 x 12,7 com calço na frente (23/12/2026)
- Usuário: "vou usar a psh 107 e ela vai com o calço na frente contornando o perfil"; PU; calço com 6,35 no total. Itens 47194 (gaxeta) e 47193 (calço).
- `Programas avulsos/PSH 107 + CALCO (165.1 X 184.15 X 18.25) 47194/`: programas Fagor e MCS 500 das duas peças, desenhos e PDF junto (`item.js`) e LEIA-ME.
- Nenhum perfil do Simulador mudou.
## 5.367.0 — Documentos: Manual básico MCS e Manual MCS Série 500 resumido (22/12/2026)
- Usuário: "coloque esse documento no simulador melhorando ele e … esse segundo que é mais longo deixa ele mais reduzido".
- 📄 Documentos → **Manual básico MCS (passo a passo)**: o .doc da pasta MCS em passos curtos, com as teclas e botões, figura do zeramento e do canal
  e cálculo de rpm. Corrigido: no zeramento em Z digita-se o comprimento (o original dizia diâmetro). Fora: os 3 desenhos de exemplo sem programa.
- 📄 Documentos → **Manual MCS Série 500 (resumo para torno)**: as 200 páginas do fabricante em uma página, com busca nos 145 erros. Fora: fresadora,
  programação paramétrica, comunicação serial, senhas e parâmetros de máquina. Nenhum programa mudou.

## 5.366.0 — 📄 Documentos: apostila Conhecendo o Paquímetro (22/12/2026)
- Usuário: "coloque esse documento no simulador e melhora a qualidade dele" (Apostila Mateus Paquimetros.docx, da pasta MANUAL da I:).
- Texto revisado e figuras redesenhadas em vetor (as do .docx eram escaneadas). Corrigido: "1'' 128" → 1/128", "N.1" → N − 1 (explicado pela
  conta), legenda da fig. 20 (era "profundidade", é ressalto) e a lista de erros subjetivos, que faltava. Entrou "Como ler a medida", com treino.
- Os 12 exercícios são os mesmos (leituras tiradas dos desenhos), agora com conferência e gabarito. Imprime em A4. Nenhum programa mudou.

## 5.365.0 — 📤 Mandar para a Fagor grava direto no C:\programas do PC da máquina (22/12/2026)
- Usuário: "não enviou, a pasta está direto no PC, disco C". A 5.364.0 mandava para uma pasta da I: que o WinDNC não lê; saem os botões Fagor 1 / 2.
- 🔎 Ver programa → aba Fagor: **📤 Mandar para a Fagor** grava o .PIT da I: na pasta do WinDNC deste PC. Na 1ª vez pede a pasta (C:\programas) e
  lembra; **📁 Pasta do WinDNC** troca. Pergunta antes de trocar um arquivo diferente (mostra as datas) e confere a cópia. Nenhum programa mudou.

## 5.364.0 — Programas da I:: 📤 Mandar para Fagor 1 / Fagor 2 (22/12/2026)
- Usuário: as duas Fagor recebem pelo WinDNC, que lia `C:\programas` do PC da máquina (alguém copiava da I: à mão). A MCS já lê da I: pelo RG DNC.
- 🔎 Ver programa → aba Fagor: **📤 Mandar para Fagor 1 / 2** copia o .PIT da I: para `SIMULADOR CNC\Enviar Fagor 1` ou `Enviar Fagor 2`. No WinDNC
  de cada máquina, a "Pasta de trabalho" passa a ser a pasta dela. O envio ao comando continua no WinDNC.
- Só manda o original da I: (sem rede não manda), confere a cópia e pergunta antes de trocar um arquivo diferente. Nenhum programa mudou.

## 5.363.0 — Programas da I:: o Administrador apaga um ou vários programas (22/12/2026)
- Usuário: "coloca uma opção para o adm apagar também um programa ou vários de uma vez na parte de programas da I:".
- Só para o Administrador logado, no PC e com rede: **🗑 Apagar** no programa aberto e caixinhas na lista (marcar todos, Shift + clique em sequência)
  com **🗑 Apagar marcados**. Mostra os números e pede confirmação. Saem juntos o Fagor (.PIT) e o MCS (.txt).
- Nada some de vez: o servidor (`/prog/apagar`) move para `SIMULADOR CNC\Programas apagados\AAAA-MM-DD` e anota data, usuário e PC em
  `Apagados.txt`. Sai na hora da lista deste PC; nos outros, na próxima cópia (até 10 min). Desenho, histórico e ARGUS não mudam. Nenhum programa mudou.

## 5.362.0 — Programas da I: Fagor sem zeros na frente aparece; servidor antigo ligado é percebido (22/12/2026)
- Usuário: "aqui não está aparecendo os programas do Fagor" (629 CICLO 3 PÇ). A busca pelo número só aceitava o .PIT com 6 dígitos (000629…);
  agora aceita também sem os zeros (629 CICLO 3 PÇ.PIT), como já era no MCS.
- No PC do usuário respondia um servidor da 5.348.0, aberto como administrador: o atalho não o via nem fechava e achava que era o novo. Agora o
  `abrir.ps1` pede para ele desligar (`/desligar`, a partir desta versão) e, se não der, avisa. A tela mostra o motivo em vez de "cópia sendo feita".

## 5.361.1 — O Simulador abre sempre maximizado (22/12/2026)
- Usuário: "pq está abrindo apenas a metade da tela o simulador?". Desde a 5.340.0 ele abre em janela de aplicativo do Edge, que usava o
  último tamanho guardado (1050 x 700). O `--start-maximized` sozinho é ignorado quando o Edge já está rodando em segundo plano.
- `Iniciar/janela.ps1` (chamado pelo `abrir.ps1`): acha a janela nova do Simulador e maximiza; as outras janelas não mudam. Se não achar
  em 6 s, fica como o navegador abriu. Testado com o Edge aberto e fechado. Nenhum programa mudou.

## 5.361.0 — Modelos RPT (Fagor e MCS) em Documentos, com botão de copiar (22/12/2026)
- Usuário: "coloca esses dois também no documento para eu poder copiar" (`RPT FAGOR.txt` e `RPT MCS.txt`). Copiar tudo ou só um trecho. Nenhum programa mudou.

## 5.360.0 — Tabelas de tolerâncias das gaxetas e de O-rings Parker em Documentos (22/12/2026)
- Usuário: "as de tolerância e O-ring coloca no Simulador, mas melhora o layout delas". Vêm de `Tolerâncias - Gaxetas.doc` e `TABELA ORING PADRAO.pdf`.
- 📄 Documentos → Tolerâncias das gaxetas (figura, cotas, folga por pressão e cálculo de uma peça) e Tabela de O-rings Parker (séries 2-XXX e 3-XXX,
  com busca por número ou D.I.). Usam os mesmos números dos geradores (`TG_*`, `PARKER_*`). Nenhum programa mudou.

## 5.359.0 — Cópia esquecida na PROGRAMAS_CNC AREA DE TRABALHO PROJETO: confere e apaga se for igual (22/12/2026)
- Usuário: "precisa ver para quando acontecer conferir se é o mesmo e se for apagar" (047193A ficou nessa pasta, já estando na Programas_CNC).
- `Iniciar/limpar-copias.ps1`, na tarefa de 10 min: .PIT dessa pasta com o mesmo nome e o mesmo conteúdo (byte a byte) do que está na
  `Programas_CNC` é apagado de lá. Diferente, ou que não está na `Programas_CNC`: fica na pasta e vai para o log. Nenhum programa mudou.

## 5.358.0 — 📎 Juntar PDFs do item (Mastor) e gravar no ARGUS (22/12/2026)
- Usuário: "vários itens que gero mais de um PDF para o item via Mastor e precisaria gerar o PDF de todos juntos para colocar no ARGUS".
- Botão **📎 Juntar PDFs do item** no topo (Administrador e Programador): acha a pasta na DESENHOS pelo número do programa (ou pelas
  medidas), mostra os PDFs em ordem (conjunto, peça, A, B, C…) para conferir, desmarcar e mudar a ordem; **Ver** abre cada um ou o junto.
- Grava `COMPLETO\<PERFIL (medidas) número>.pdf` (os separados ficam na pasta; se já existe, pergunta) e, com o Cód. interno, grava no
  ARGUS pelo mesmo caminho do Salvar do desenho (`pedidoGravar`, tirado do `pedidoArgus`: mesmas conferências, fila do Kuru e Desfazer).
- Vem desmarcado o que parece outra versão: outro número, ATUALIZADO / NOVO / MASTOR / AJUSTADO e "- MATERIAL" repetido da mesma peça.
- Testado com itens reais (47193, 47183, 47184, 38212…) gravando em pasta de teste e com o ARGUS simulado. Nenhum programa mudou.

## 5.357.1 — MCS do Mastor: vigia religado já na primeira atualização (22/12/2026)
- O atualizador antigo copiava o vigia novo sem religar; a conversão na hora só valeria depois de reiniciar o PC. Nenhum programa mudou.

## 5.357.0 — Programa salvo pelo Mastor já ganha o .txt do MCS 500 (22/12/2026)
- Usuário: "eu salvei esse direto pelo Mastor, tem como assim que eu salvar também já fazer a conversão para o MCS".
- `Iniciar/mcs-auto.ps1`: .PIT do Mastor (linha `;DATE OF FILE:`) salvo na `Programas_CNC` sem o .txt → cria o `MCS 500\<nº>.txt` com a mesma
  conversão do Simulador (`fagorToMcs`). **Nunca grava por cima** de um .txt que já existe (os operadores editam) e não mexe no .PIT.
- Na hora (uns 15 s): chamado pelo vigia `explorer-auto.ps1`; reserva na tarefa de 10 min (também o que sai da pasta "Enviar para a I").
  O vigia agora é religado quando muda de versão. Só programas salvos depois da instalação. Para um só: `mcs-auto.ps1 -So 047193A`.
- .PIT incompleto (sem N10, G97 S ou G92) não é convertido; fica no log. Conferido com 500 pares reais. Nenhum programa do Simulador mudou.

## 5.356.2 — PSA 108: secção fina, externo não invade mais o interno (22/12/2026)
- Usuário: "quando eu tenho uma peça alta que tem a secção muito fina na PSA 108 ela acaba o externo comendo o interno na usinagem".
- Causa: os chanfros externo e interno seguiam o ângulo meio bedame além da peça. Na secção fina os dois canais atrás da peça quase se
  encontravam (100x103: parede de 0,435 mm) ou se cruzavam (100x102: externo Ø100,65 e interno Ø100,779).
- Agora, quando sobraria menos da metade da secção, o ângulo para logo depois da peça (0,15 mm ou mais) e segue reto até o mesmo Z de antes
  (100x103: parede de 0,83 mm). Medidas da peça, chanfros, Z final, corte e G92 iguais. Secção que já deixava metade: programa igual.
- Aviso quando sobrar menos de 0,3 mm de parede mesmo assim. Só o PSA 108 (SEM PERDA, C/ CORTE e os outros perfis não mudaram).

## 5.356.1 — Peça pelo WhatsApp: só o número autorizado (22/12/2026)
- Usuário: "preciso que seja para apenas eu solicitar". O módulo do Kuru (`Kuru - peca WhatsApp`) só responde aos números da lista
  `autorizados`; sem a lista ou sem o número de quem mandou, não responde a ninguém (antes, sem a lista respondia a todos).
- O número fica na configuração do Kuru, não no repositório. Simulador: só a versão do topo. Nenhum programa mudou.

## 5.356.0 — Peça pela mensagem do WhatsApp (22/12/2026)
- Usuário: "quero poder mandar a medida e fazer a peça e já salvar" (pelo WhatsApp), conferindo antes de salvar.
- **📲 Peça pela mensagem** (tela inicial, PC e celular): cola a mensagem, ex. `PSE 105 100x120x12 PU`, e o Simulador preenche o perfil e gera.
  Entende também bucha, peças por ciclo, RPT, item do ARGUS, "medidas do alojamento" e medidas com nome (interno / externo / altura).
- Não inventa: medida ou material que falta fica em amarelo e tem que ser preenchido; valor de exemplo do perfil e configurações do último
  item (bucha, tolerâncias, chanfros, Cód. interno) não entram. Polegada, ordem trocada, número que sobrou e material fora da lista avisam.
- Faixa em cima do formulário com a mensagem e o que conferir; some quando a peça muda. O 💾 Salvar é o de sempre (rede ou fila).
- Link `#peca=<mensagem>` abre já preenchido (espera o login). Operador e Consulta não criam por aqui. Fora: ciclos de arruelas e FLANGE.
- `Kuru - peca WhatsApp/`: módulo, teste e guia para o Kuru responder a mensagem com o link. Falta instalar no Kuru.
- Nenhum programa mudou.

## 5.355.1 — Novidades: folha de 22/12 (manhã) (22/12/2026)
- Folha nova no `NOVIDADES` do Simulador com as mudanças de 5.345.3 a 5.355.0 (latão com bedame 2, Programas da I:, sem rede,
  pasta Enviar para a I, abertura). Avulsos não entram. Nenhum programa mudou.

## 5.355.0 — Programas da I:: selecionar, ver o gráfico e o programa, e então fazer (22/12/2026)
- Usuário: "ficaria melhor se pudesse selecionar e ver o gráfico, o programa e depois disto poder fazer".
- A janela ficou em duas partes: lista à esquerda; à direita o programa selecionado com gráfico do percurso (cores por ferramenta, Ø e Z), o
  código original e os botões 📋 Caminho, ✏️ Alterar, 💾 Área de trabalho, ⬇ Baixar, 📄 Desenho e 🔎 Abrir no simulador. Abas Fagor / MCS.
- Setas ↑ ↓ passam de um programa para outro. Ao voltar do Bloco de Notas, o gráfico e o código são lidos de novo.
- Não mexe no programa aberto na tela do Simulador. Nenhum programa mudou.

## 5.354.0 — Programas da I:: botões também antes da cópia ficar pronta (22/12/2026)
- Usuário (PCs das máquinas): "não está aparecendo para salvar".
- Enquanto a primeira cópia dos programas não termina, a busca pelo número mostrava a lista antiga, só com Abrir. Agora tem os mesmos botões:
  ✏️ Alterar, 📋 Caminho, 💾 Área de trabalho e ⬇.
- A cópia dos programas começa ao abrir o Simulador (`Iniciar/abrir.ps1`), sem esperar a tarefa de 10 min. Nenhum programa mudou.

## 5.353.0 — Programas da I:: ✏️ Alterar e 📋 Caminho (22/12/2026)
- Usuário: cada máquina tem um PC só para o envio (WinDNC / RGDNC) e a alteração dos programas; "pode fazer".
- **✏️ Alterar**: abre o arquivo ORIGINAL da I: no Bloco de Notas, para mudar antes de enviar. Sem rede não abre (a alteração ficaria só no
  PC). Tipo Consulta não vê o botão.
- **📋 Caminho**: copia o caminho do arquivo para colar na janela Enviar do RGDNC; sem rede copia o da cópia do PC e avisa.
- Fagor e MCS ficam um em cada linha. Servidor: `/prog/alterar|caminho` (só no próprio PC). Nenhum programa mudou.

## 5.352.0 — Programas da I: botão 💾 Área de trabalho (22/12/2026)
- Usuário: "coloca um botão para salvar na área de trabalho, os operadores CNC vão usar bastante".
- 🔎 Programas da I:: cada programa (Fagor e MCS) ganhou **💾 Área de trabalho**, que grava o arquivo com o mesmo nome na área de trabalho
  do PC (com rede, o da I:; sem rede, a cópia, avisando a data). Se já existe um diferente com o mesmo nome, pergunta antes de trocar.
  Servidor: `/prog/mesa`. Nenhum programa mudou.

## 5.351.0 — Programas da I: busca por número, perfil ou medida, também sem rede (22/12/2026)
- Usuário: "quero que tenhamos os programas para fácil acesso todos da pasta I" → escolheu busca + cópia no PC, em todos os computadores.
- 🔎 Ver programa virou **Programas da I:**: a lista aparece enquanto digita — número (46025), perfil (PSE 106), medidas na ordem Ø int. / Ø ext. /
  altura (100x120x12) e material (PU). Botões Fagor / MCS (abre no simulador), ⬇ (baixa) e Desenho (PDF, só com rede). A pesquisa da tela
  inicial também leva para ela.
- `Iniciar/copiar-programas.ps1` (tarefa de 10 min): copia Programas_CNC e MCS 500 (~76 mil arquivos, 130 MB) para
  `%LOCALAPPDATA%\FastSealCreator\programas`, só o que mudou, e monta o `indice.tsv` (cabeçalho do .PIT + nomes das pastas de DESENHOS).
  Só lê a rede. Com rede o Simulador abre o arquivo da I:; sem rede, a cópia, avisando a data. Servidor: `/prog/indice|ler|abrir`.
- .PIT antigo que na verdade é MCS também abre. Programa sem nome no cabeçalho e sem desenho só aparece pelo número. Nenhum programa mudou.

## 5.350.0 — Arruelas em latão: corte com o bedame de 2 mm (22/12/2026)
- Usuário: "para arruelas em latão mantém como padrão cortar com o bedame de 2 mm".
- Material **Latão** (todas as arruelas/guias com o campo de material: Ciclo, PSA 108/108 c/ corte/109/110/111, PSG 101/103/104,
  Tarugo, DHR) segue a mesma regra do Celeron: corte com a T6D16 (bedame 2 mm), **bedame 2 entre as peças** (campo travado em 2),
  **G92 +1 mm** (ex.: Z1.1 → Z2.1) e desbaste/acabamento terminando no mesmo Z dentro da faixa do corte. Antes só trocava a ferramenta
  para a T6D16 e deixava o bedame de 1 mm e o G92 iguais.
- Os outros materiais (Celeron, POM, PU, PTFE…) geram o mesmo programa de antes; os 53 perfis no padrão sem mudança.

## 5.349.0 — Telinha nova ao abrir o Simulador (22/12/2026)
- Usuário: "melhore o carregar ao abrir o simulador, essa telinha que aparece é muito feia".
- `Iniciar/atualizar.ps1`: janela em WPF (cantos redondos, sombra, anel girando em volta do PS, barra que anda com os passos, versão no canto).
  Frases simples no lugar do texto técnico, que continua no `log.txt`; sem a rede mostra o aviso da fila em amarelo. Some 1,2 s depois do
  "Pronto!". Nenhum programa mudou.

## 5.348.0 — Pasta "Enviar para a I": programa e desenho feitos fora do Simulador, sem rede (22/12/2026)
- Usuário: "e se for um item que eu não faça pelo Simulador?" → "sim, mas não é nesse PC, é no outro".
- `Iniciar/enviar-para-i.ps1`: pasta na Área de Trabalho (`Programas_CNC`, `MCS 500`, `DESENHOS\<perfil>`), só no PC em que for criada. Com a
  rede de volta, a tarefa de 10 min copia para a I: e guarda o original em `Ja enviados`. Nunca grava por cima: nome que já existe com outro
  conteúdo vai para `Conferir` (.PIT e .txt do mesmo número juntos). `SITUACAO.txt` diz o que foi, o que espera e o que está fora do lugar.
- Criar num PC (PowerShell, uma vez): `irm https://raw.githubusercontent.com/mateusvinicius19-svg/Fast-Seal-Creator-5/main/Iniciar/instalar-enviar.ps1 | iex`
- Não reserva número nem preenche o ARGUS. Nenhum programa mudou.

## 5.347.0 — Sem rede: cópia na Área de Trabalho, volta sozinho quando a rede volta e o desenho também vai para a fila (22/12/2026)
- Usuário (I: fora das 15h de 21/12 às 8h45 de 22/12): "quero que possamos resolver essa questão de quando estiver sem rede… tive que criar
  em minha área de trabalho um atalho para poder salvar e depois compartilhar com a pasta I".
- **Cópia neste PC**: o que vai para a 📤 Fila também fica em arquivo em `Área de Trabalho\Programas sem rede\<nº peça>` (.PIT, .txt do MCS e
  PDF). Gravou na rede → a pastinha vai para `Ja gravados na rede` (nº trocado: "- GRAVADO COMO …"; nada é apagado). Botão 📁 Cópias neste PC
  na janela da fila. Conjunto (PSH 110, PSE 102…): a cópia tem só a peça da tela; na rede grava o conjunto. Servidor: `/local/write|feito|abrir`.
- **Servidor ligado sem rede ficava "sem rede" para sempre**: prendia no 1º endereço do `pasta-rede.json` (que não existe). Agora procura a
  pasta de novo a cada 15 s (`$S['raiz']`) e volta a gravar sem reabrir o Simulador.
- **📐 Salvar só o desenho** e **FLANGE** sem rede vão para a fila (antes: erro). Sobem em `filaDes/`, que PC em versão antiga não lê.
- Na hora de salvar confere a pasta de verdade; se a rede cair no meio do Salvar, oferece guardar na fila.
- Fila: o item só sai deste PC depois de gravado (antes, fechar no meio perdia); falhou = tenta 3 vezes; conjunto não aparece mais como
  "não gravou" tendo gravado, e o que já gravou o .PIT não é repetido.
- PC sem Edge (PARTSSEALS1) grava a fila pelo Chrome escondido. `abrir.ps1`: servidor não ligou = tenta mais uma vez; Simulador aberto como
  arquivo avisa que está sem a fila e mostra o caminho certo.
- Nenhum programa mudou.

## 5.346.5 — Abridor: sem o Edge, abre no Chrome em janela de aplicativo (22/12/2026)
- Usuário: "o Simulador está abrindo pelo navegador". Neste PC o Edge não existe (Test-Path dá acesso negado) e o `abrir.ps1` caía no
  navegador padrão (Chrome, aba comum). Agora procura o Edge e, sem ele, o Chrome, os dois com `--app` (janela de aplicativo); só sem
  nenhum dos dois abre no navegador padrão. Nenhum programa mudou.

## 5.346.4 — Avulso VEDADOR (140 X 160 X 10) 47187: chanfro 0,2 no externo do Teflon (22/12/2026)
- Usuário: "no Teflon coloca um chanfro de 0,2 no externo". 047187: chanfro 0,2 x 45° nos 2 cantos do Ø148,2 (frente e trás) no acabamento
  da T7D7; o passe no ar no Ø da bucha que o chanfro fazia aparecer foi tirado. Desenho com "0,2 x 45° (2x)". Nenhum perfil mudou.

## 5.346.3 — Avulso VEDADOR (140 X 160 X 10) 47187: arruelas de POM com corte 45° (22/12/2026)
- Usuário: "as duas de POM têm corte 45". 047187A regerado no Simulador (PSG 104, corte S a 45°): POM com corte usinado 0,9 maior nos Ø
  (Ø140,9 / Ø160,9 / rebaixo Ø143,1, serra 1,8). Desenho: "CORTE 45°" na lista e na secção da arruela. Nenhum perfil mudou.

## 5.346.2 — Avulso VEDADOR (140 X 160 X 10) 47187: Teflon faceia com a T7D7 (22/12/2026)
- Usuário: "o Teflon você colocou para facear com T3, faceamos com a T7 e já faz o externo". 047187 (anel central PTFE+BR): sem a
  T3D3; a T7D7 faceia (Ø155,7 → Ø131,1) e segue no externo; depois T4D4, T4D74 e T8D8. 047187A e o desenho iguais (só as
  ferramentas no carimbo). Nenhum perfil mudou.

## 5.346.1 — Avulso VEDADOR (140 X 160 X 10) 47187, cód. 47160 (22/12/2026)
- Usuário: desenho e programas da vedação de haste em 4 peças (STL do Inventor). `Programas avulsos/VEDADOR (140 X 160 X 10) 47187/`:
  anel central PTFE+BR (047187: T3D3 / T4D4 / T4D74 no rebaixo interno de trás / T7D7 com o canal do O-ring em arco / T8D8),
  2 arruelas POM em L (047187A, PSG 104 sem corte) e O-ring não usinado. PDF do conjunto. Nenhum perfil mudou.

## 5.346.0 — Desenho do 3D sem rede vai para a fila (22/12/2026)
- Usuário (I: fora do ar, TI mexendo): "o desenho, acabei de salvar um, para onde ele foi?" — o 💾 Salvar do 🧊 Desenho do 3D gravava
  direto na pasta DESENHOS e, sem a rede, não ia para lugar nenhum. Agora, sem a pasta da rede (ou no celular), ele guarda na 📤 Fila:
  perfil do STL/DXF, ajustes das cotas, família, material, campos do carimbo e a opção "Gerar o programa também" (número reservado na
  nuvem; número digitado é mantido). O PC da empresa com rede monta a peça de novo na cópia escondida (`?fila=`) e roda o mesmo Salvar
  do desenho do 3D (programa + MCS 500 + PDF + histórico + ARGUS); número já usado na rede = próximo livre. Avisos do programa são
  perguntados ao guardar. `save3DDrawing(fromPrint, daFila)`, `FILA.semRede` / `FILA.guardar3D` / `rodar3D`. Nenhum perfil mudou.

## 5.345.8 — Avulso VEDADOR (86 X 118.5 X 8) 47170: programas das arruelas (21/12/2026)
- Usuário: programas das arruelas do conjunto em POM. Gerados pelo Simulador: 047170A (PSA 111, 112,5/118,5/2, chanfro 0,98 a 70°)
  e 047170B (PSA 110, 86,2/92,2/2,2, chanfro 1,89 a 55°), no lugar dos do Mastor (PTFE). Anotado no LEIA-ME. Nenhum perfil mudou.

## 5.345.7 — Avulso VEDADOR (86 X 118.5 X 8) 47170: desenho do conjunto com 2 arruelas (21/12/2026)
- Usuário: "esse item vai mais duas arruelas no interno e externo — faz o desenho do conjunto". `desConj86118` no item.js: vedador +
  arruela A (BUP04 112,5/118,5/2) + arruela B (BUR04 86,2/92,2/2,2) em POM, apoiadas no lábio. PDF "… 47170 - CONJUNTO.pdf" gravado;
  ARGUS 47164 Anexo 2. Nenhum perfil mudou.

## 5.345.6 — Avulso VEDADOR (86 X 118.5 X 8) 47170: 1º passe do externo menor (21/12/2026)
- Usuário: "está tirando demais no externo no primeiro passe". Atrás do lábio o contorno 6 no Ø acima do acabamento tirava ~6 no raio
  de uma vez; agora vem antes um contorno 12 no Ø acima (mesmo roughPasses): cada passe tira no máx. 3 no raio. Interno igual.
  047170.PIT e o MCS 500 regravados. Nenhum perfil mudou.

## 5.345.5 — Avulso VEDADOR (86 X 118.5 X 8) 47170: desbaste do PU (21/12/2026)
- Usuário: "o desbaste do externo preciso aumentar também igual fazemos no PU". Externo (T7D17) e interno (T1D11) agora com o
  desbaste do PU do Simulador (`roughPasses` apR 3 / alR 3, como o PSE 106 em PU): um contorno 6 no Ø acima do acabamento, no lugar
  dos contornos de 1 em 1 mm; recuos com o `puRetracts`. 047170.PIT e o MCS 500 regravados. Nenhum perfil mudou.

## 5.345.4 — Avulso VEDADOR (86 X 118.5 X 8) 47170: recuo do externo e interno (21/12/2026)
- Usuário: "no interno e externo depois de desbastar e acabamento ela está voltando, fora de padrão com o que o Simulador faz".
  Entrada e recuo agora como o Simulador: G0 em Z3,5, G1 até Z3 F1; no fim do passe um G0 só para fora (maior Ø + 3; acabamento
  X131) ou para dentro (menor Ø − 3,5) subindo 0,2 em Z, depois volta em Z. 047170.PIT e MCS 500970.txt regravados. Nenhum perfil mudou.

## 5.345.3 — Avulso VEDADOR (86 X 118.5 X 8) 47170 (21/12/2026)
- Usuário: programa e desenho do VEDADOR 86 x 118,5 x 8, PU 82 x 129, ferramentas T3D3 / T7D17 / T1D11 / T5D5, cód. interno 47164.
  `Programas avulsos/VEDADOR (86 X 118.5 X 8) 47170/` (item.js + LEIA-ME + DXF): canal na face com a T3D3, lábios com rebaixo atrás
  (externo T7D17, interno T1D11, contornos pelo envelope da ponta). Gravados 047170.PIT, 47170.txt e o PDF; ARGUS 47164 gravado.
  Nenhum perfil mudou.
## 5.345.2 — Novidades: folha de 21/12 (manhã) (21/12/2026)
- Folha nova no NOVIDADES do `Simulador CNC.html` com 5.329.0 a 5.345.1 (face sempre primeiro, tarugo em passes, folga do PSE 101/105/103,
  PSH 120 novo, PSE 120 alojamento/buchas/Salvar os 2, desenho do 3D em cadeia, fila sem rede, celular, aplicativo, abertura). Nenhum programa mudou.

## 5.345.1 — Celular: perfis da tela inicial cabem na largura (21/12/2026)
- Os quadrinhos dos perfis tinham largura fixa (138 px) e a 3ª coluna passava 14 px da tela do celular. Agora ocupam a coluna. Só no modo celular; nenhum programa mudou.

## 5.345.0 — Layout próprio para o celular (21/12/2026)
- Usuário: "conseguimos criar uma versão para celular, fica muito grande para o celular essa". Só no modo celular (site do GitHub Pages; o PC não muda):
  topo numa linha (logo, título, 📤 Fila, 🏠 Início), sem enfeites de Natal; tela inicial com cartões pequenos em 2 colunas e só o que funciona
  no celular (Novo programa, Mesa, Documentos, RPM, Zerar, Moldagem); perfis em 3 colunas; desenho da simulação antes do código;
  botões só Salvar (fila), Ver desenho e Desenho; quadro do tempo de ciclo escondido; campos com 16 px (iPhone não dá zoom).
  Teste dos perfis: 53 geraram, nenhum programa mudou.

## 5.344.4 — Abertura: não fica mais 1,5 min esperando o servidor (21/12/2026)
- Usuário: "está demorando muito para abrir o Simulador". Hoje às 07:52, 07:55 e 08:05 o servidor da 5.343.0 não respondia e o
  `Iniciar\abrir.ps1` esperava até 90 s (40 pings de 2 s) antes de abrir o arquivo direto. O travamento do servidor já tinha sido
  corrigido na 5.343.1; agora a espera é de no máximo 20 s, para na hora se o servidor fechou, e a janelinha/log mostram
  "Ligando o servidor...", "Servidor ligado (x s)" e "Simulador aberto" (para ver no log onde demorou). Medido: servidor liga em ~1 s.
  Nenhum programa mudou.
## 5.344.3 — Ícones do aplicativo: celular consegue instalar o Simulador (21/12/2026)
- Usuário: "não apareceu na tela do celular" (o ícone). Os ícones `app/icon-192.png`, `icon-512.png`, `icon-maskable-512.png` e
  `favicon.png` nunca foram para o GitHub (o `.gitignore` barra `*.png`); sem eles o Chrome não deixa instalar. Criados (PS branco no
  vermelho, fundo azul-escuro) e liberados com `!app/*.png`. Vale para o celular (GitHub Pages, ligado hoje) e para o PC. Nenhum programa mudou.

## 5.344.2 — VEDADOR 47153 salvo pela medida do cliente (44.75 X 55.5 X 6.3) (21/12/2026)
- Usuário: "vai ser salvo pela medida que o cliente pediu". A pasta do item virou `Programas avulsos/VEDADOR (44.75 X 55.5 X 6.3) 47153/`
  e o desenho usa a medida nominal (Ø ext. 55,5) no nome do PDF, no carimbo e no ARGUS (item 47132, Anexo 1 gravado); a peça e o
  programa 047153 continuam com o Ø52 do 3D. Simulador só mudou a versão.

## 5.344.1 — Programa e desenho avulsos VEDADOR (44.75 X 52 X 6.3) 47153 (21/12/2026)
- `Programas avulsos/VEDADOR (44.75 X 52 X 6.3) 47153/`: PU, bucha 32 x 62, cód. interno 47132, 1 operação (T3D3, T2D2 com o
  canal R2,75 em G2, T1D45, faca T5D5; G92 Z22,45). Medidas do DXF/STL do Inventor: o Ø externo é **52** (a pasta diz 55.5).
- Desenho no padrão aprovado (Ø no corte A-A, secção em cadeia com R2,75 e o degrau 0,3 x 45°). Simulador só mudou a versão.

## 5.344.0 — Desenho do 3D: alturas da secção em cadeia (21/12/2026)
- No desenho puxado do 3D (STL/DXF do Inventor) as alturas da secção saem **de um ponto ao outro** (cota em cadeia, como nos
  desenhos do programa), em cima e embaixo, com a altura total por cima. Pedido no PSR E 90 x 102,5 (item 47144, programa 47151).
- Na janela de cotas (3D) a caixinha "Alturas a partir da face da esquerda" volta ao jeito antigo (guardado por arquivo).
- Nenhum programa mudou (53 perfis iguais à main).

## 5.328.1 — Novidades: folha de 17/12 (tarde) (17/12/2026)
- Folha nova no NOVIDADES do `Simulador CNC.html` com 5.325.0 a 5.328.0 (D14 faca no interno, ciclos direto no faceamento,
  ferramentas por peça no PSH 110, ARGUS com PDF antigo na W:, Outro material no Salvar). Nenhum programa mudou.

## 5.343.2 — Botão 📤 Fila sempre aparece (21/12/2026)
- Usuário (configurando a Nuvem da fila): "não achei". Num PC com rede e fila vazia o botão 📤 Fila ficava escondido e não dava
  para chegar no ⚙ Nuvem da fila. Agora aparece sempre no topo (PC com o servidor e celular). Nenhum programa mudou.

## 5.343.1 — Servidor voltou a ligar: Salvar grava na rede de novo (21/12/2026)
- Usuário: "não estou conseguindo salvar os programas pelo simulador". Desde a 5.341.0 o `Servidor Simulador.ps1` caía ao ligar
  (a função `Rede` era passada para os atendentes antes de existir: "Function:\Rede não existe"); o abridor dizia "O servidor local
  não ligou" e abria o arquivo direto, sem gravar na rede. A função agora é criada antes. Nenhum programa mudou.

## 5.343.0 — Celular: entra sem pedir a pasta PROJETOS (20/12/2026)
- Usuário (abrindo no celular): "pede para ligar a pasta PROJETOS". A tela de login procura os usuários na pasta da rede, que o celular não
  enxerga, e oferecia "🔓 Ligar a pasta PROJETOS da rede". No celular (site https sem o servidor do PC) agora mostra "Simulador no celular →
  Entrar": entra sem usuário para gerar, ver os desenhos e salvar na fila ("Quem desenhou?" continua no Salvar). Nos PCs nada muda.
## 5.342.0 — Simulador no celular (app) + PC ligado direto grava a fila sozinho (20/12/2026)
- Usuário: "vou precisar de um aplicativo para o celular para poder fazer pelo celular também" + "a partir do momento que tiver um
  computador conectado à rede já quero que consiga salvar mesmo os outros não estando conectados" + "já temos um PC que fica ligado direto".
- Celular: o Simulador publicado no GitHub Pages (https; `index.html` → `Simulador CNC.html?celular=1`), instalável na tela inicial
  (`manifest-celular.webmanifest`; `sw-celular.js` guarda uma cópia: abre e gera sem internet). MODO CELULAR (https sem o servidor do PC):
  💾 Salvar (fila) = guarda na fila da nuvem com o número reservado; esconde o que só funciona com a pasta da rede (Alterar, Ver programa,
  Histórico, Pastilhas, DESENHOS, Salvar só o desenho, ARGUS pendente). Token colado uma vez em 📤 Fila → ⚙ Nuvem da fila.
- PC ligado direto: a tarefa do Windows de 10 min (`atualizar.ps1 -Sincronizar`) confere a fila da nuvem (`nuvem.json` da rede); com item,
  liga o servidor se precisar e abre o Simulador num Edge ESCONDIDO (`?filaAuto=1`, perfil próprio `edge-fila`), que grava até esvaziar
  e fecha (máx. 8 min). Não precisa do Simulador aberto.
- Teste ponta a ponta (GitHub Pages, servidor e GitHub simulados): celular reservou 047131 e guardou → página da tarefa gravou 047131 na
  "rede" sem ninguém. Nenhum programa gerado muda.
## 5.341.0 — Salvar sem rede: fila offline com número reservado; qualquer PC da empresa grava sozinho (20/12/2026)
- Usuário: "quero poder salvar programa sem estar conectado à rede… quando algum computador que esteja na rede for conectado já salve
  tudo" + "você sabe o número que paramos de salvar e, se tiver um PC conectado à rede, vai saber o último criado". Escolheu: qualquer PC
  da empresa grava; grava tudo sem perguntar.
- Sem a pasta da rede o 💾 Salvar guarda o item (formulário, campos do desenho, programa — também editado à mão) na fila com o número já
  reservado: `numero.json` na nuvem guarda o último criado (todo PC com rede publica ao salvar e a cada 2 min pelo próximo livre) e o
  notebook reserva o próximo lá (sem repetir entre PCs). Sem internet: último conhecido neste PC + 1 (provisório). Ciclo de várias peças:
  número na hora de gravar. ✏️ Alterar programa continua precisando da rede.
- Nuvem = repositório PRIVADO do GitHub (fila/, gravando/, feitos/, erros/); repositório + token em `SIMULADOR CNC\Cadastros\nuvem.json`
  (⚙ Nuvem da fila na janela 📤 Fila; cada PC guarda cópia ao abrir com rede). Nunca no código.
- PC com rede e o Simulador aberto confere a fila a cada 2 min e grava cada item numa cópia escondida do Simulador (`?fila=`): o 💾 Salvar
  de sempre com respostas automáticas (número reservado se ainda livre na rede, senão o próximo livre e avisa; "já existe" → NOVO; não
  imprime). Pegar o item é exclusivo (só um PC grava); travado há 30 min volta para a fila. Aviso no canto da tela; botão 📤 Fila no topo.
- Servidor: `/ping` diz se a pasta da rede está acessível (`rede`, conferida a cada 15 s por trás) e o nome do PC. `abrir.ps1` liga o
  servidor mesmo sem a rede (Simulador da cópia local). Teste ponta a ponta (servidor e GitHub simulados): reserva 047131 → outro PC grava
  047131 (programa igual ao gerado), número já usado → próximo livre, sem internet → fila local → grava ao entrar na rede.
  Nenhum programa gerado muda.
## 5.340.0 — Simulador instalável como aplicativo do Windows + janela de aplicativo (20/12/2026)
- Usuário: "como deixar com cara de aplicativo de verdade" → escolheu "instalado como aplicativo do Windows".
- Pasta `app/`: manifesto (`/manifest.webmanifest`, nome, cores, ícones 192/512 e maskable), `sw.js` (service worker SEM cache: o Simulador
  sempre vem do servidor local; sem servidor mostra "abra pelo atalho Simulador CNC") e favicon. `Servidor Simulador.ps1` serve esses
  arquivos (lista fechada, da pasta `app\` da versão). Testado no Chromium: instalável, sem erros de manifesto.
- Simulador: botão **📲 Instalar aplicativo** no topo (aparece quando o Edge/Chrome deixa instalar) → Menu Iniciar, barra de tarefas,
  "Aplicativos instalados", janela própria. Aberto como arquivo não muda nada.
- `Iniciar/abrir.ps1`: abre o Simulador numa janela de aplicativo do Edge (`--app`, sem abas e barra de endereço); sem Edge, navegador
  padrão como antes. Nenhum programa do Simulador muda.
## 5.339.0 — Abertura do Simulador sem janela preta: janelinha de andamento + atalho "Simulador CNC" (20/12/2026)
- Usuário: "quero que melhore a parte de acessar o Simulador pelo Fast, a parte da abertura" → escolheu "janela preta / aviso feio".
- `Iniciar/atualizar.ps1` (ao abrir): a janela preta do `.bat` é escondida e aparece a janelinha "Abrindo o Simulador CNC" com o
  andamento (procurando a versão, baixando, abrindo) e barra animada; fecha quando o navegador abre. Avisos (pasta da rede fora, servidor
  que não ligou) e erros vêm numa caixa do Windows no fim, com o caminho do log. Com a janela escondida sai com código 0 (o `pause` do
  `.bat` antigo ficaria parado sem ninguém ver). Se a janelinha não abrir, fica como antes (janela preta).
- Atalho novo **"Simulador CNC"** na Área de Trabalho (ícone próprio `Iniciar/simulador.ico`): wscript + `simulador.vbs` rodam o
  `Iniciar/iniciar.ps1` escondido (mesmo papel do `.bat`, sem `cmd` nenhum). Criado a cada abertura se faltar; os `Abrir Simulador.bat` da
  Área de Trabalho e os atalhos que abriam o `Fast.bat` / `Abrir Simulador.bat` vão para `%LOCALAPPDATA%\FastSealCreator\atalhos-antigos`
  (não apaga). Nenhum programa do Simulador muda.
## 5.338.0 — `testes/gerar-programa.js`: programa pedido no chat sai do próprio Simulador (20/12/2026)
- Usuário: "quando peço para você fazer programa muitos estão vindo com falhas — use o mesmo padrão do Simulador".
- Script novo: gera o programa de qualquer perfil pelo gerador do Simulador (mesmo do botão Gerar), com os campos dados na linha de
  comando; `--listar`, `--campos`, `--saida`, `--desenho`; mostra os avisos do Simulador e falha se não gerar ou se a face não vier primeiro.
- CLAUDE.md: regra "programa pedido no chat sai do Simulador". Nenhum programa do Simulador muda.
## 5.337.0 — Face sempre a primeira operação, em todos os perfis (20/12/2026)
- Usuário: "veja se tem mais algum que faz alguma outra operação antes de facear; sempre a primeira operação tem que ser facear".
- Auditoria: gerados todos os perfis (cada peça dos conjuntos), na ordem automática e com "interno primeiro". Começavam pelo interno, com a
  face (T7D7) depois: PSE 102, PSE 104, PSE 102 R, PSE 104 R e PSE 120 (peça A, anel de apoio — o PSE 120 até no automático) e PSR 118.
- ordIE: o bloco com FACING conta como bloco próprio em TODOS os perfis (antes só PSE 138, PSE 22, PSH 110/110 30°/120). Ordem com interno
  primeiro: face, interno, externo, corte. Perfis que faceiam com a ferramenta do externo (arruelas, ISO, DPR, PSO, PSA, PSG…) já faceavam
  antes do interno (5.113.4) e não mudam. Teste dos perfis na ordem padrão: nenhum programa mudou.
## 5.336.0 — PSH 110, PSH 110 30° e PSH 120: interno nunca antes da face (18/12/2026)
- Usuário: "veja o programa 47121, o programa A está fazendo o interno primeiro antes de facear". Causa: na ordem automática externo / interno
  (bucha com menos de 2 mm no Ø interno → interno primeiro), a face da base / tampa (e do anel A da PSH 120) é feita pela mesma T7D7 do
  externo e ia junto com o externo para DEPOIS do interno. Agora a face conta como bloco próprio (como no PSE 138 / PSE 22): face, interno,
  externo, corte. Sem a condição de sobremetal nada muda (teste: nenhum programa padrão mudou).
## 5.335.0 — PSH 120: anel de apoio em nylon/poliacetal faceia e faz o externo antes do interno; chanfro de encaixe 0,5 (18/12/2026)
- Usuário: "para fazer o nylon ou o poliacetal tá fazendo o interno primeiro; nunca pode fazer o interno sem estar faceada" e "um dos chanfros
  de um dos lados, onde vai encaixado na outra peça, precisa ter um chanfro maior (a pastilha tem um raiozinho) — pelo menos meio milímetro".
- PSH 120 peça A (anel de apoio) em POM / PEAD / Nylon 6.0: face + externo de uma vez com a T7D7, depois interno T4D4, depois corte
  (antes: face, interno, externo). PTFE e os outros materiais: ordem de antes.
- PSH 120 peça A, todos os materiais: chanfro 45° do externo na FRENTE (lado do encaixe no ANEL GT) = 0,5 (campo novo "cAE", mínimo 0,5);
  o externo de trás continua 0,2 (campo cA). Desenho do anel com a chamada "0,5 x 45° (encaixe)" e conjunto montado com o chanfro no lado do lábio.
  Só o PSH 120 muda (PSE 120 e os outros conjuntos geram o mesmo programa).
## 5.334.1 — Texto do PSE 101 na lista de perfis (17/12/2026)
- Usuário: "sim, corrige". A opção do PSE 101 no `genType` dizia "105 com folga externa 0,5", mas desde a 5.329.0 a folga externa vem da
  tabela C (igual ao PSE 106). Agora: "PSE 101 (105 com canal mais fundo)", como a descrição da janela de perfis. Só texto; programa não muda.
## 5.334.0 — Tarugo: o interno não entra mais direto (17/12/2026)
- Usuário: "a D45 está entrando direto nos tarugos". Com bucha Ø0 (tarugo), alguns geradores pulavam o desbaste interno e a ferramenta ia
  direto para o acabamento: PSE 120 / PSH 120 (ANEL GT), anéis dos conjuntos no fscRingBuild (PSE 102, 104, 102 R, 104 R, 120, 138, PSH 138 —
  e peças A/B do PSE 22; antes só o PSE 300 tinha) e PSH 110 / PSH 110 30°. Agora todos usam `furoTarugoPasses` = a regra do PSR 102 / gaxetas (5.146.0):
  passes retos, 1º a Ø13 (ou Ø − 1,5), depois até +8 no Ø até ~2 abaixo do acabamento, cada um até o Z final, recuo X −1,5 (X com 3 casas).
  Com bucha furada nada muda (teste: 53 perfis geraram, nenhum programa mudou).
## 5.333.0 — Perfil novo: PSH 120 (PSE 120 invertido) (17/12/2026)
- Usuário: "faz o perfil PSH 120 nos mesmos parâmetros do PSE 120 só que invertido; vamos usar o bdm interno D74 para fazer a parte de trás;
  diâmetro de 40 para cima a tangente do raio é 45°, abaixo de 40 a tangente é 30°" (frente e trás). Gerador `psh120` (grupo Veio/haste, EM TESTE):
  lábio R (0,214 × H) no Ø interno, fundo = Ø int. − aperto (0,9 até Ø40 · 1,1 até Ø100 · 1,5 acima), assento dos anéis Ø ext. − 0,8 × secção,
  anel de apoio (peça A) Ø int. x (assento − 0,1) x assento. Tangentes do bulbo a 45° com o eixo (Ø int. ≥ 40) ou 30° (abaixo; T1D45).
  Programa: face T3D3, externo T2D2 (chanfro 45° na frente e 30° atrás), interno pelo Ø int. (T4D14 / T1D45 / T2D12) com o lábio (G2 no bulbo),
  INSIDE 2 com o bedame interno T4D74 (passa por baixo do lábio, sobe na face de trás até o assento e vai até a altura), corte T5D5.
  Mesmas opções do PSE 120: peça do conjunto (ANEL GT / anel A), bucha de cada peça, medidas do alojamento, 💾 Salvar e 🖨 Imprimir os 2.
  Desenho com DIÂMETROS e SECÇÃO espelhados (anéis por dentro). PSE 120 passou a usar funções comuns (is120) — programa dele não mudou.
## 5.332.0 — PSE 120: bucha do ANEL GT e do anel A em campos separados (17/12/2026)
- Usuário: "preencher a medida de outro material para fazer os dois programas". Como o PSE 102 R (5.251.0): "ANEL GT: bucha Ø int./ext." (bi / bo)
  e "Anel de apoio (A): bucha / tubo Ø int./ext." (biR / boR). O anel A usa biR / boR (pse102Q); antes usava a bucha digitada do GT. Vazio =
  automática, como antes (nenhum programa muda com os campos vazios). A bucha do anel A não vira exceção no nome do programa (autoBucha = null).
## 5.331.0 — PSE 120: um Salvar grava as duas peças (17/12/2026)
- Usuário: "colocar para fazer e salvar as duas igual fazemos na PSH 110". PSE 120 entrou no `conj2`: com o ANEL GT escolhido, o 💾 Salvar
  grava o ANEL GT (pergunta número, Cód. interno e "Quem desenhou?") e o anel de apoio (número + A), programa + desenho de cada um, e imprime
  os 2 desenhos (save138Conjunto, como PSE 102 R / PSE 138). Com o anel A escolhido, salva só ele. Botão 🖨 Imprimir os 2. Pedido ARGUS só do
  ANEL GT. Nenhum programa mudou.
## 5.330.0 — PSE 120: medidas do alojamento (17/12/2026)
- Usuário: "cria para a PSE 120 todas as medidas alojamento" / "a altura vai ser menor igual as outras gaxetas". PSE 120 entrou no `ALOJ_GAX`:
  campo "Medidas do alojamento?" (padrão Não). Com Sim, a altura digitada é a do alojamento e a peça sai −10 % (máx. 1 mm até 20; 2 mm acima) —
  ANEL GT e anéis A (ex.: 83,5×96×7 → altura 6,3). Os Ø ficam como digitados; nome da pasta/desenho e carimbo com a altura do alojamento.
  Com Não, nenhum programa muda.
## 5.329.0 — PSE 101, PSE 105 e PSE 103: folga externa pela tabela do PSE 106 (17/12/2026)
- Usuário: "estou achando muito baixo" (folga do PSE 101) / "usar a da PSE 106 para a PSE 105 e PSE 103 também". A folga externa (no Ø) vazia
  agora vem da tabela C pelo Ø externo, igual ao PSE 106: < 20 → 0,2 · 20–50 → 0,3 · 50–150 → 0,5 · 150–250 → 1,0 · ≥ 250 → 1,5.
  Antes: PSE 101 = 0,5 fixo; PSE 105 e PSE 103 = 0,7 fixo. Folga digitada no campo continua valendo. Só esses 3 perfis mudam.
## 5.328.0 — Salvar: botão "Outro material" na janela JÁ EXISTE (17/12/2026)
- Janela "JÁ EXISTE desenho com essas medidas" ganha 🧪 **Outro material (MATERIAL): mesmo programa NNNNNN, só o desenho**: usa o número existente,
  não regrava o .PIT/.txt (se os dois existem), grava o PDF como "<pasta> - <MATERIAL>.pdf" (5.320.0) e o pedido ARGUS com esse PDF.
  Só aparece quando o duplicado é desenho e o material é conhecido. Nenhum programa gerado mudou.
## 5.327.2 — ARGUS: pedido antigo com o PDF na W: (17/12/2026)
- `argus/Argus.ps1`: o pedido do item 33622 (PSG 104 35882, de 08/12) guardava o PDF na W:, e o ARGUS recusava com "O PDF precisa estar dentro da
  pasta DESENHOS da empresa". Agora um PDF em `...\DESENHOS\...` de outra letra/endereço (W:, I:, \\ad\projetos) vira o mesmo caminho na pasta DESENHOS
  de agora, se o arquivo existir lá; o Anexo 1 do ARGUS recebe o caminho novo. Nenhum perfil mudou.
## 5.327.1 — VEDADOR 47128: programa e desenho (17/12/2026)
- Item avulso `Programas avulsos/VEDADOR (12.7 X 26 X 18.5) 47128/` (PTFE + BRONZE, cód. interno 47110, bucha 10,7 x 28):
  programa 047128 com T7D7 (face e externo em 1 passe), T4D45 (interno em 1 passe, recuo em X12 saindo em G1 até Z0 e G0 Z3), T2D74 (canal externo,
  bedame 1 mm) e T8D8 (corte); desenho do 3D. Nenhum perfil do Simulador mudou.

## 5.327.0 — PSH 110: ferramentas certas no desenho de cada peça (17/12/2026)
- Ao imprimir o conjunto (intermediária, base e tampa) todos os desenhos saíam com as ferramentas do programa que estava na
  tela (ex.: base e tampa em PEAD com T3D3/T2D2/T2D12/T5D5 do PU). Agora cada peça guarda o seu programa e o desenho mostra as
  ferramentas dele. Vale também para os conjuntos que imprimem do mesmo jeito (PSE 102 / 104, PSE 138). Nenhum programa mudou.

## 5.326.0 — Ciclos de várias peças: direto no faceamento (17/12/2026)
- Ciclo arruelas várias peças (com chanfro) e SEM CHANFRO: o G0 da T7D7/T2D2 já vai ao Ø de início do faceamento (como o
  PSA 108 na 5.277.0), em vez de parar no Ø externo e depois subir. O resto do programa não muda.

## 5.325.0 — D14 faca no interno reto (17/12/2026)
- Campo novo "Interno com a D14 faca" (começa em Não) no Ciclo arruelas SEM CHANFRO, PSA 108 e PSA 108 SEM PERDA.
  Sim: o interno é um mergulho só da T4D14 em X−(Ø int.) até o fundo do interno (F.15) e volta pelo mesmo X, sem desbaste
  nem chanfro interno; o último corte vai até X-2 (leva o miolo). Igual ao programa 47123 feito à mão.
- Com o campo em Não nenhum programa muda.

## 5.324.2 — Novidades: folha de 17/12 (manhã) (17/12/2026)
- Folha Novidades para operadores com as mudanças da 5.317.2 à 5.324.1 (Nylon 6.0 / PA6, secção sem hachura, Mesa de desenho,
  desenho com o material no nome, pasta da rede I: e atualização automática). Itens avulsos ficaram de fora. Nenhum programa mudou.

## 5.324.1 — ANEL TC 31824: cota da secção do centro (17/12/2026)
- Usuário: "faltou a cota de secção do centro". A secção ampliada do ANEL TC 31824 ganhou o **2,5** (do Ø67,5 ao Ø72,5, a
  parte do meio com as pontas arredondadas), à esquerda, como no esboço do Inventor. PDF regravado no mesmo lugar (o Anexo 2
  do item 21026 no ARGUS já aponta para ele).
- Desenho do 3D: campo opcional `p.secExtra` ([{ r0, r1, z }]) põe uma altura radial à mão na secção ampliada. Sem o campo
  o desenho é igual a antes.

## 5.324.0 — Desenho do 3D: Ø extras no corte (ANEL TC 21026 / 31824) (17/12/2026)
- Usuário: "faz o desenho deste item, cód. interno 21026, prog 31824, teflon puro" (esboço do Inventor + DXF). Folha
  "ANEL TC (60.5 X 77.5 X 5) 31824.pdf" no I: (DESENHOS\ANEL TC), PTFE PURO, com as cotas do esboço: 1,375 / 3,625 / 5,
  secção 8,5, Ø60,5 · Ø67,5 · Ø72,5 · Ø77,5 no corte A-A e nota das pontas R1,11 tangentes (centro no Ø70). Perfil em
  `Desenhos custom/ANEL TC (60.5 X 77.5 X 5) 31824.js` (ponta exata em Z0/Z5; do DXF direto a largura dava 4,999).
- Desenho do 3D: campo opcional `p.corteDExtra` ([{ d, z }]) põe no CORTE A-A um Ø que a regra pula (ponta de rampa que
  encosta num raio). Sem o campo o desenho é igual a antes.
- ARGUS: programa 31824 gravado no item 21026; o Anexo ficou pendente — o item no ARGUS é 60,5 x 77,5 x **5,5** e o 3D tem **5**.

## 5.323.0 — Mesa de desenho: caixa no botão esquerdo, borracha no direito (17/12/2026)
- Usuário: "em relação a apagar, que falamos ser o botão direito do mouse, na verdade é o esquerdo; o direito, ele apaga em
  movimento o que passar". Agora, como no Inventor:
  - **Botão esquerdo arrastando no fundo** = caixa que marca linhas (esquerda → direita = só o que está inteiro dentro; ao
    contrário = o que toca) e **Delete** apaga. Clique simples no fundo desmarca. Com a ╱ Linha, clique simples continua
    colocando ponto; arrastar faz a caixa.
  - **Botão direito arrastando** = borracha: as linhas por onde o mouse passa ficam vermelhas tracejadas e são apagadas ao
    soltar (um ↶ Desfazer volta tudo). Clique direito sem arrastar continua parando o pedaço que está sendo desenhado.
  - Mover a vista agora é só com a **rodinha** arrastando (antes o fundo com o esquerdo também movia).

## 5.322.0 — Mesa de desenho: mais parecida com o Sketch do Inventor (17/12/2026)
- Usuário: "continuar a mesa de desenho e deixar ela o mais parecido do Inventor" — os 3 itens que ficaram da 5.310.0:
  - **Pontilhado de alinhamento**: com a Linha (e arrastando um ponto), quando o mouse encaixa no mesmo Z ou no mesmo Ø de um
    ponto que já existe, aparece o pontilhado azul daquele ponto até o mouse (o ponto ganha um círculo pontilhado).
  - **Chanfro com prévia**: na ferramenta ◺ Chanfro, ao passar o mouse num canto as duas linhas dele ficam vermelhas.
  - **Barra de baixo**: posição do mouse (Z e X Ø, já com o encaixe), quanto andou desde o último ponto (ΔZ / ΔX Ø) e
    "N cotas faltando" / "totalmente cotado", contado como no Inventor (2 por ponto; reta horizontal/vertical, cota de
    comprimento, cota de ângulo tiram 1; face Z0 + eixo tiram 2). Enter no comprimento do segmento (painel) vira cota.
- Só a Mesa de desenho mudou; os geradores dos perfis não.

## 5.321.7 — Explorer atualiza sozinho a pasta Programas_CNC (17/12/2026)
- Usuário (print da I:\PROJETOS\Programas_CNC no Explorer): "quero que essa pasta atualiza sempre que tiver alteração, ela só atualiza
  se eu apertar F5". O Explorer não atualizava sozinho a pasta da rede (51 mil arquivos). Novo `Iniciar\explorer-auto.ps1`: vigia
  escondido (aviso da rede + data da pasta a cada 10 s) que dá o F5 nas janelas do Explorer abertas na Programas_CNC (I:, \\ad ou W:)
  3 s depois de um arquivo mudar; um F5 por gravação. `atualizar.ps1` copia para %LOCALAPPDATA%\FastSealCreator\explorer, cria a
  tarefa `\FastSealCreator\Atualizar Explorer` (ao entrar no Windows) e liga na hora. Não mexe em arquivo nenhum.
## 5.321.6 — Simulador copiado também para a Arruela Padronizada da I: (17/12/2026)
- Usuário: "quero que atualiza a pasta I igual faz na W". Desde a saída da W: (5.289/5.318) o Simulador só ia para
  PROJETOS\SIMULADOR CNC\Programa; a pasta antiga PROGRAMAÇÃO\PADRONIZAÇÃO\Arruela Padronizada da I: (do Fast.bat) ficou na 5.233.1.
  `Iniciar\abrir.ps1` (ao abrir pelo atalho e na tarefa de 10 min, `-SoCopiar`) copia o Simulador CNC.html e o VERSION para lá
  quando mudou.
## 5.321.5 — Pasta Programa atualizada sozinha a cada 10 min (17/12/2026)
- Usuário: "tem como colocar para atualizar uma pasta sempre que tiver alteração? ... a pasta de programas". O atalho Abrir Simulador
  (`Iniciar\atualizar.ps1`) cria uma vez a tarefa do Windows `\FastSealCreator\Atualizar pasta Programa` (a cada 10 min, escondida
  por `atualizar-tarefa.vbs`): roda `atualizar.ps1 -Sincronizar` = confere a main; versão nova → baixa e copia o Simulador CNC.html
  para PROJETOS\SIMULADOR CNC\Programa (`abrir.ps1 -SoCopiar`: só a cópia, sem servidor nem navegador). Log "tarefa:" no log.txt.
## 5.321.4 — VEDADOR 38691: cód. 38310, peças separadas e ARGUS (17/12/2026)
- Usuário: "está certo, cód. interno 38310", "NBR é o programa A, não está marcado", "faz um desenho das peças separadas
  também" e "salva os 3 no ARGUS". Conjunto regravado com COD INTERNO 38310 e PROGRAMA "38691 / 38691A" (peça 1 = 38691,
  peça 2 NBR = 38691A, também nos títulos das vistas). Folhas novas de cada peça (desenho padrão do 3D, com as tolerâncias
  dos originais): "… 38691 - PEÇA 1 PEAD.pdf" e "… 38691A - PEÇA 2 NBR.pdf". As 3 folhas juntas em COMPLETO\… 38691.pdf =
  Anexo 1 + programa 38691 do item 38310 no ARGUS. PDFs do Mastor sem mudança. Simulador sem mudança (só a versão).

## 5.321.3 — VEDADOR 38691 (conjunto): cotas no padrão aprovado (17/12/2026)
- Usuário: "melhora o padrão do desenho, as cotas, já falamos sobre". O desenho do conjunto passou para o padrão da 5.184.0
  (NBR 10126): todos os Ø só no CORTE A-A de cada peça (trás à esquerda, frente à direita, metade de cima); SECÇÃO ampliada de
  cada peça só com o contorno, alturas medidas da face e "Secção" — sem Ø, chanfros, raios e ângulos; vista frontal com A-A e
  conjunto montado embaixo. Peça 2 desenhada no sentido em que vai montada. PDF regravado. Simulador sem mudança (só a versão).
## 5.321.2 — Poliamida (PA6) usinada 0,9 maior nos Ø quando tem corte (17/12/2026)
- Usuário: "acrescentei poliamida ao simulador, coloca para ele também fazer 0,9 maior quando tem corte". `psgAcr` (guias PSG 101 /
  103 / 104 e PSA 108 C/ CORTE): PA6 entra junto do POM e Celeron (+0,9 nos dois Ø; sem corte = medida nominal; desenho nominal).
  Campo "POM / Celeron / Poliamida: usinar maior nos diâmetros". 52 perfis iguais à main (o teste não usa PA6).
## 5.321.1 — VEDADOR 32,4 x 47,2 x 11,6 (38691): desenho do conjunto (17/12/2026)
- Usuário: juntar num desenho o 38691 (corpo GR06, PEAD) com o externo do "PERFIL EXTERNO" (Ø45,8 nos 5,8 da esquerda, Ø47,4 no
  resto) e a peça 38691A (NBR) montada no canal. `Desenhos custom/VEDADOR (32.4 X 47.2 X 11.6) 38691 CONJUNTO.js`; PDF
  `... 38691 CONJUNTO.pdf` na pasta do item (os 3 desenhos do Mastor ficaram como estavam). Simulador sem mudança (só a versão).
## 5.321.0 — Material Nylon 6.0 Poliamida (17/12/2026)
- Usuário: "acrescenta ao simulador NYLON 6.0 POLIAMIDA". Novo material PA6 ("Nylon 6.0 Poliamida") na lista de material das arruelas,
  guias, ciclos e anéis (mesmas listas do UHMW), com as ferramentas e regras do PEAD: T7D7 / T4D4, T2D14 abaixo do Ø15, corte com
  metade da rotação acima de 7 mm de secção, sem bucha automática; linha `;MATERIAL` / carimbo "Nylon 6.0 Poliamida". Texto
  "NYLON 6 / POLIAMIDA / PA6" vira PA6 (antes caía no PEAD). Gaxetas (lista própria) sem mudança. Nenhum programa mudou.
## 5.320.3 — VEDADOR 32 x 42 x 2,9 (47108): programa e desenho (17/12/2026)
- Usuário: "faz para mim programa e desenho deste item" (NBR 10x50, T7D7 / T2D1 / T3D3 / T5D5, cód. 47086). Perfil do DXF do
  Inventor; programa pelo gerador do desenho do 3D com as ferramentas do usuário e o interno até 45° (T2D1 faz o canal em V).
  `Programas avulsos/VEDADOR (32 X 42 X 2.9) 47108/`. Gravados na I: (047108.PIT, MCS 500, PDF) e no ARGUS (item 47086).
- Simulador e programas dos perfis sem mudança (só a versão).
## 5.320.2 — PSH 130 E 47107: desenho com o canal nas duas faces (17/12/2026)
- Usuário: "coloca esse canal do outro lado desta peça também" (desenho do Mastor 181,3 x 187 x 5,33 com canal em V só na
  face Z0). `Programas avulsos/PSH 130 E (181.3 X 187 X 5.33) 47107/item.js` (`des47107`): mesmo canal espelhado na outra face,
  NBR, bucha 145 x 190, cód. interno 47093, obs. USINAGEM EM 2 LADOS. PDF `... 47107 - NBR.pdf` na I: e ARGUS gravado.
- Simulador e programas sem mudança (só a versão).
## 5.320.1 — ARGUS aceita o desenho com o material no nome (17/12/2026)
- Usuário (print): ao salvar o desenho "PSE 108 (120 X 127 X 6) 1007 - PTFE+T46.pdf" (5.320.0) aparecia "⚠ ARGUS: O nome do PDF não
  confirma as medidas e o número do programa" e nada era gravado. A conferência do nome (`argus\Argus.ps1` ArgusNormalizar e
  `Kuru - fila ARGUS\filaPedidosArgus.js`) exigia o nome terminando no número; agora aceita " - <MATERIAL>" depois do número
  (medidas e número continuam conferidos). Simulador não mudou (só a versão do topo).
## 5.320.0 — Desenho da mesma medida e programa em outro material: PDF com o material no nome (17/12/2026)
- Usuário (janela "O desenho PSE 108 (120 X 127 X 6) 1007.pdf já existe. Substituir?"): "para a mesma medida e programa começar a
  colocar o material, tem item que fazemos de vários materiais e os programas são os mesmos". `saveDrawingPdf`: já existe o desenho
  sem o material (ou de outro material) → janela com ➕ "Gravar como '<pasta> - <MATERIAL>.pdf' (o outro fica)" / ✏️ Substituir /
  Cancelar. Já existe o "<pasta> - <MATERIAL>.pdf" deste material → pergunta se substitui (como antes). Material = o do carimbo
  (`pdfMatNome`). Pedido ARGUS aponta para o PDF gravado; `argusConv` aceita o " - <MATERIAL>" no fim do nome. "Manter se existe"
  (rotinas) e "Substituir" do salvar programa não mudam. Nenhum programa mudou (52 perfis iguais à main).
## 5.319.0 — Abrir Simulador troca os atalhos da Área de Trabalho da W: para a I: (17/12/2026)
- Usuário: "os outros computadores como terei que fazer?" (escolheu: automático). O 047104 foi salvo na I:, mas o atalho
  Programas_CNC da Área de Trabalho ainda abria a W: (onde chega uma cópia ~30 s depois) e parecia que não estava na I:.
- `Trocar-AtalhosW` (`Iniciar/pasta-rede.ps1`, chamado pelo `abrir.ps1` a cada abertura): atalho da Área de Trabalho (do usuário
  e a pública) que aponta para `W:\Parts\PartsSeals\PROJETOS\…` (ou `\\172.16.99.40\dados\…`) passa a apontar para a mesma pasta
  na rede nova, pela letra (`I:\PROJETOS\…`). Arruela Padronizada → `SIMULADOR CNC`; Fast.bat → `Abrir Simulador.bat` copiado na
  Área de Trabalho (mesmo conteúdo, guardado no PC). Pasta que ainda não existe na I: e atalho de fora da PROJETOS (Argus.exe em
  `W:\Sistema`) ficam como estão. Cópia dos atalhos antigos em `%LOCALAPPDATA%\FastSealCreator\atalhos-W-antigos`.
- Pastas fixadas no Acesso rápido do Explorador não mudam (à mão). Simulador e programas sem mudança.
## 5.318.4 — Programa PSH E 47103: desbaste sem subir à toa e sobra de 0,3 em Z para o acabamento (17/12/2026)
- Usuário: "no externo todos os passos estão subindo lá para cima… o passe antes do acabamento está em conflito… o passe antes do
  acabamento e o passe final estão indo na mesma medida… já tinha falado isso ontem" (regras do PSE 22, 5.291.0 / 5.293.0). No 047103
  externo e interno: passe reto recua só no X e sobe em Z ali; pré-acabamento = acabamento +1 no Ø e +0,3 em Z; recuo por Ø já limpo.
  Programa regravado no Programas_CNC e MCS 500. Simulador só mudou o número da versão.
## 5.318.3 — Desenho PSH E 47103: canal cotado (17/12/2026)
- Usuário: "melhora esse desenho, já alinhamos sobre isso". Como no PSH E 46996: profundidade do canal 2,2 e largura 0,7 na secção
  ampliada. PDF e ARGUS do item 47084 regravados. Simulador só mudou o número da versão.
## 5.318.2 — Programa e desenho PSH E (18.5 X 25.4 X 5) 47103 (17/12/2026)
- Usuário: "faz o programa e desenho deste item" — cód. interno 47084, programa 47103, NBR bucha 10 x 50, T1D27 bedame frontal 0,7.
  `Programas avulsos/PSH E (18.5 X 25.4 X 5) 47103/` (item.js, LEIA-ME, 047103.PIT, 47103.txt). Programa pelo gerador do desenho do
  3D (`prog3DBuild`) + canal com a T1D27; gravados no Programas_CNC, PDF no DESENHOS e ARGUS (Anexo 1 + programa). Simulador só mudou
  o número da versão.
## 5.318.1 — Textos da tela: "pasta da rede (I:)" no lugar de "W:" (16/12/2026)
- Usuário: "alterar pastas do simulador do W para I". As pastas já eram a I: desde a 5.318.0; sobravam textos falando "W:":
  manual embutido (POP), aviso da pasta DESENHOS errada (agora mostra o caminho de verdade, `DESENHOS_W`), cadastro de
  ferramentas, ajuda da Mesa de desenho e o que o Kuru grava. Nenhum programa muda.
## 5.318.0 — Pasta da rede: I: no lugar da W:, pastas do Simulador organizadas (16/12/2026)
- Usuário: "vai ser migrado a pasta W para a I"; "O pessoal do TI já liberou a pasta"; "Já quero com essa mudança a gente unificar
  essa parte de pastas ... será uma mudança definitiva".
- A W: saiu. `pasta-rede.json` (raiz do repositório) lista onde procurar a pasta PROJETOS: `\\ad\projetos` e depois I:. Servidor,
  abridor, ARGUS, rotinas do `Claude contexto/Rotina` e os módulos do Kuru usam a PRIMEIRA que tem `Programas_CNC` e `DESENHOS`
  (`Iniciar/pasta-rede.ps1` no PowerShell; `acharRaiz()` nos módulos do Kuru). Para mudar de pasta, mude só o `pasta-rede.json`.
- Tudo o que é do Simulador fica junto em `PROJETOS\SIMULADOR CNC`: `Programa` (cópia do HTML), `Cadastros` (usuarios.json,
  pastilhas.json), `Cadastros\Ferramentas` (fotos e ferramentas.json), `Historico` (Historico Simulador CNC.csv, Medidas reais.csv),
  `ARGUS` (conexao.dat), `ARGUS\Pedidos` (fila), `Documentos` e `Para conferir`. `Programas_CNC`, `MCS 500` e `DESENHOS` não mudam.
- Na 1ª abertura (servidor e `abrir.ps1`), `Copiar-PastasAntigas` cria as pastas e COPIA (sem mover nem apagar, sem sobrescrever)
  dos lugares antigos; deixa a marca `SIMULADOR CNC\copiado-das-pastas-antigas.txt` com a lista. No HTML, `simDir([...])`; o histórico
  ainda lê o CSV antigo do `Programas_CNC` se o novo não existir; a fila do ARGUS cai na pasta antiga só se a nova não abrir.
- O servidor responde a pasta no `/ping` (`raiz`); o `Abrir Simulador` religa o servidor se ele estiver noutra pasta. O caminho do PDF
  que vai para o ARGUS (Anexo 1) vem dessa pasta, e os textos da tela dizem "pasta da rede" em vez de "W:".
- Não muda: o banco do ARGUS (172.16.99.40) e os pedidos/anexos antigos que apontam para a W:. Nenhum programa muda.
- Kuru Nuvem: as cópias dos módulos (`filaPedidosArgus.js`, `medidasPeca.js`) precisam ser trocadas lá para ler a fila e o histórico novos.

## 5.317.2 — Desenho: secção e vista frontal sem hachura (brancas) (16/12/2026)
- Usuário: "os desenhos estão saindo sem as linhas no perfil … o perfil sai inteiro branco só com as linhas de contorno" (todos
  os perfis). Causa: todo desenho tem `<pattern id="hatch">`; a janela Desenho guarda uma cópia do desenho, que fica na página
  antes da visualização. Com essa cópia escondida (janela Desenho fechada, ou na impressão, que esconde tudo menos a folha), o
  Chrome / Edge usavam a hachura dela e a secção saía branca. Vinha de antes (a 5.314.0 já fazia), e a Mesa → desenho padrão
  (5.317.0) caía sempre nesse caso.
- `desenhoOcultoLimpa` (ao abrir / redesenhar a visualização tira os desenhos escondidos fora dela; a janela Desenho redesenha
  quando abre) e `beforeprint` / `afterprint` (na impressão tira os outros desenhos e põe de volta depois).
- O desenho em si (linhas, cotas, PDF salvo no W:) não muda; programas sem mudança.
## 5.317.1 — Novidades: folha de 16/12 (tarde) (16/12/2026)
- Folha Novidades da tarde com as mudanças 5.311.0 a 5.317.0 (rotação ≥ 400 mm, tolerância PSA 108, desenho do programa, Mesa,
  cota de ângulo, ARGUS acima de 440 mm).
## 5.317.0 — Mesa de desenho: peça de um perfil sai no desenho padrão do perfil (16/12/2026)
- Usuário: "quero que o desenho que venha seja o mesmo gerado pelo simulador" (escolheu: a Mesa sai com o desenho do perfil).
  Peça trazida para a Mesa de um perfil padrão (↩️ Perfil da tela ou ➕ Nova → De um perfil): o 📐 Fazer desenho + programa abre
  a Visualizar impressão com o desenho padrão daquele perfil (o mesmo do Simulador, mesmas medidas e tolerâncias), e não o do 3D.
- Se o contorno foi alterado na Mesa, pergunta: OK = desenho da Mesa (com as mudanças) · Cancelar = desenho padrão (sem elas).
- As cotas à mão (📏 ∠ ↖️) funcionam também nesse desenho; guardadas por perfil + medidas (`fsc_cotasMan:<tipo>:<peça>`).
- Peça nova, STL / DXF, peça salva ou virada: continua o desenho da Mesa (do 3D). Perfis, desenhos padrão e programas: sem mudança.
## 5.316.0 — Folha do desenho: cota de ângulo à mão (16/12/2026)
- Usuário: "quero cotar ângulos". Na Visualizar impressão do desenho da Mesa / 🧊 3D, botão ∠ Cota de ângulo: clique no vértice,
  num ponto da 1ª linha, num ponto da 2ª linha e onde fica o arco; o lado do mouse escolhe qual dos ângulos entre as duas retas
  (ex.: 30° do chanfro ou os 150° do lado de dentro), como no Inventor. O ângulo medido na folha já vem no texto (dá para mudar,
  ex.: 30° ±1°). Arco com setas, linha de chamada quando o arco passa da linha; vai no PDF e na impressão (`cmAngGeo`, k "g").
- Encaixe das cotas manuais só na peça: as linhas de cota vermelhas (`.d` / `.e`) não puxam mais o clique (a ponta da linha de
  chamada a 4 mm do canto tirava o ângulo de 30° para 31,1°).
- Perfis padrão, desenhos padrão e programas: sem mudança.
## 5.315.0 — Mesa de desenho: cotas à mão na folha do desenho (16/12/2026)
- Usuário: "na mesa de desenho quero poder abrir o desenho e acrescentar cotas manual … no próprio desenho que sai colocar à mão
  as cotas que preciso". Na Visualizar impressão do desenho da Mesa / 🧊 Desenho do 3D (from3D, não o do programa):
  - 📏 Cota manual: 2 cliques nos pontos (encaixa nas pontas das linhas da folha; Alt solta) + clique onde fica a linha de cota
    (horizontal / vertical pela posição do mouse; Shift = alinhada) e o texto digitado (ex.: 4 ±0,1, Ø 40);
  - ↖️ Nota com seta: ponta da seta + lugar do texto (ex.: 0,5 x 45° (2x), R0,5);
  - clique numa cota feita à mão = mudar o texto (vazio apaga); Ctrl+Z tira a última; lista com ✕ no painel da direita.
- Mesmo estilo das cotas da folha (vermelho, setas). Guardadas com os ajustes do desenho (`fsc_cotas3D:<nome>`, `man`), em
  coordenadas da folha e por orientação (retrato / paisagem); vão na tela, no PDF salvo no W: e na impressão (`cmInject` no
  `drawingSVG`). Perfis padrão, desenhos padrão e programas: sem mudança (botões só aparecem no desenho do 3D / Mesa).
## 5.314.0 — PSA 108: tolerância dos diâmetros acima de 80 mm (16/12/2026)
- Usuário: Ø acima de 80 até 150 mm ± 0,35; acima de 150 até 300 mm ± 0,5; acima de 300 mm ± 0,82 (antes ± 0,20 / 0,27 / 0,33).
  Até 30 mm ± 0,07 e até 80 mm ± 0,13 continuam. Tabela nova `PSA108_DIA_TOL` com os valores finais do desenho (sem o × 2/3),
  só para PSA 108, PSA 108 C/ CORTE e PSA 108 SEM PERDA, quando o campo de tolerância está vazio.
- PSA 109/110/111, PSG 101/103/104 e FLANGE: sem mudança (continuam na `PSA_DIA_TOL` × 2/3).
## 5.313.0 — ARGUS: peça acima de 440 mm grava só o desenho (16/12/2026)
- Usuário (fila ARGUS pendente, item 47075 / PSA 108 516,4 x 525 x 1,97, "O vínculo atual do programa está incompleto no
  ARGUS"): "peças acima de 440 mm é feito no convencional, por isso fica o conflito; não temos máquina CNC para usinar".
- Medida do nome do PDF acima de 440 mm → o pedido ARGUS leva **só o Anexo**; o Código do programa do item fica como está
  (vínculo do convencional). Vale no 💾 Salvar do desenho (`pedidoArgus`, `ARGUS_CONV_MM` / `argusConv`), no 💾 Gravar da
  lista de pendentes (pedido antigo: o número sai para `programaConvencional`), no servidor (`argus\Argus.ps1`,
  `ArgusNormalizar`: `$ArgusConvencionalMm`) e no módulo do Kuru (`Kuru - fila ARGUS/filaPedidosArgus.js`, copiar de novo).
- Programas e desenhos dos perfis: sem mudança.
## 5.312.0 — Tabela de rotação: acima de 400 mm = 400 rpm (16/12/2026)
- Usuário: "nova tabela de rpm acima de 400 mm até 500: 400 rpm". `RPM_TABLE` ganhou a faixa [400, 400]: Ø ≥ 400 mm → S400
  (antes ficava S500 de 300 mm para cima). Vale para todos os perfis que usam a tabela (campo Rotação S vazio); Ø < 400 não muda.
## 5.311.0 — Desenho do programa no padrão de cotas aprovado (16/12/2026)
- Usuário mandou um desenho 250 x 257,4 x 11 com Ø 250,664 / Ø 254,20 na secção, "0,5 x 45° (2x)" e "… com o eixo":
  "tínhamos mudado o padrão de cota". Era o 📐 Desenho do programa (p.tolFrom), que tinha ficado de fora da 5.184.0.
- `rev3DViews`: o desenho do programa (from3D + tolFrom + fromProg) agora usa o mesmo padrão do desenho do 3D: todos os Ø no
  corte A-A (trás à esquerda, frente à direita; Ø > 100 só a metade de cima), secção só com o contorno, alturas medidas da face,
  "Secção", sem Ø, chanfros, raios nem ângulos. As tolerâncias do perfil escolhido vão no Ø ext., Ø int., altura e secção
  (`tolP`, padrão das cotas; a janela de ajustes continua mandando quando tem valor).
- Desenho do 3D, desenho padrão do perfil (PSE 108 / lábio) e programas: sem mudança.
## 5.310.1 — Novidades: folha de 16/12 (manhã) (16/12/2026)
- Folha de NOVIDADES do Simulador (cópia sem internet) com as mudanças de 5.287.0 a 5.310.0: PSE 22, Mesa de desenho e Kuru
  Alterar programa. PDF em `Novidades para operadores/`. Perfis e programas não mudam.
## 5.310.0 — Mesa de desenho: Linha como no Sketch do Inventor (16/12/2026)
- Usuário: "acessar o Inventor e ver como funciona o sketch para deixar o mais próximo" (olhei o Inventor 2026 dele e ele
  escolheu os 5 primeiros itens):
  1. comprimento / ângulo digitado na caixinha vira cota no desenho (linha de cota com setas; ângulo com arco), como no Inventor;
  2. da 2ª linha em diante o ângulo é entre a linha anterior e a nova (180 = reta, 90 = esquadro; lado = o do mouse), com o
     arco tracejado mostrando o ângulo; a 1ª linha continua com o ângulo do eixo Z;
  3. arrastar a partir do último ponto com a Linha = arco tangente à linha anterior (até meia volta);
  4. 1º ponto: caixinhas Z e X Ø junto do mouse (aceita o menos);
  5. clicar de novo no último ponto termina a sequência (igual ao Esc).
- Peça aberta guarda o arco pelo lado de quem anda e converte para + fora / − dentro ao fechar (fechar, ⛓ Juntar, apagar linha
  e pedaço invertido mantêm o mesmo arco). Perfis padrão e programas não mudam.
## 5.309.0 — Mesa de desenho: ferramenta Chanfro (2D Chamfer do Inventor) e Voltar ao Simulador (16/12/2026)
- Usuário (foto do 2D Chamfer do Inventor): "clicar no ponto e fazer um chanfro". Botão ◺ Chanfro (tecla C) com barra:
  Distância igual (mesma nos dois lados, qualquer ângulo de canto), Distância e ângulo (distância no lado do Z, ângulo com
  esse lado) e Duas distâncias (1 no Z, 2 no X / Ø); clique no canto aplica; distância 0 tira. Grava ch + cha do ponto.
- "Quando entra no desenho não tem opção para voltar ao Simulador": botão ⬅ Voltar ao Simulador no começo da barra da Mesa
  (a peça fica guardada). Perfis padrão e programas não mudam.
## 5.308.0 — Mesa de desenho: caixa e clique marcam LINHAS, Delete apaga (também com a peça aberta) (16/12/2026)
- Usuário: "não estou conseguindo selecionar e apagar". Causas: a caixa do botão direito só funcionava com a peça fechada
  (desenhando, com pedaços abertos, não fazia nada), marcava só pontos inteiros dentro, e desenhando o Delete tirava o último
  ponto. Agora: caixa marca linhas (esquerda → direita: inteiras dentro; direita → esquerda: que tocam; Shift soma), em
  laranja; clique numa linha também; Delete apaga as linhas marcadas antes de qualquer outra coisa; o clique no desenho tira
  o foco dos campos (o Delete não vai para o nome). Peça fechada com linha apagada abre em pedaços (Linha ligada; ⛓ Juntar
  fecha mantendo chanfros, raios e arcos; pedaço invertido leva o arco junto). Perfis padrão e programas não mudam.
## 5.307.0 — Documentos: POP-PS-005 Kuru Alterar programa (16/12/2026)
- Usuário: "salvar no simulador". 📄 Documentos ganha o POP-PS-005 — Kuru: Alterar programa (bucha e bedame): como o
  operador usa o popup da tela das máquinas, botão para testar o popup e os 3 arquivos para o responsável do Kuru baixar
  (alterarPrograma.js, exemplo.html, LEIA-ME.md). Perfis e programas não mudam.
## 5.306.0 — Botão ✏️ Peça nova na Mesa de desenho na tela do perfil (16/12/2026)
- Usuário: "uma opção para iniciar a peça e depois continuar, igual ao de iniciar uma nova que temos no perfil" (botão na tela
  do perfil). Embaixo do 🖼 Escolher pela imagem: ✏️ Peça nova na Mesa de desenho → abre a Mesa na ➕ Nova (ponto a ponto).
  Escondido para operador / consulta, como os outros da Mesa. Perfis padrão e programas não mudam.
## 5.305.0 — Mesa de desenho: caixa com o botão direito + Delete; 2 cliques na rodinha enquadram (16/12/2026)
- Usuário: "clicar com o botão direito e arrastar = selecionar, Delete apagar; clicar duas vezes na bolinha do mouse = zoom
  para o perfil e enquadrar na tela". Botão direito arrastando = caixa (esquerda → direita azul: pontos dentro; direita →
  esquerda verde: também as pontas das linhas que a caixa cruza; Shift / Ctrl soma); Delete apaga os marcados (mínimo 3
  pontos; segmento em arco que perde a ponta vira reta); Esc ou clique no fundo desmarca. Rodinha: 2 cliques = enquadrar,
  arrastar = mover. Sem menu do botão direito no desenho. Perfis padrão e programas não mudam.
## 5.304.0 — Mesa de desenho: desenhar em pedaços e juntar depois (16/12/2026)
- Usuário: "quero poder dar Esc e continuar o perfil em outro ponto e só depois juntar o perfil". Na ╱ Linha, Esc para o pedaço
  (o perfil continua aberto); clique em outro lugar = pedaço novo; clique numa ponta (laranja) = continua aquele pedaço; chegar
  na ponta de outro pedaço emenda os dois; ⛓ Juntar (ou Esc de novo / trocar de ferramenta) liga os pedaços pela ponta mais
  perto com linha reta e fecha. Encaixe nos pontos dos pedaços, Delete volta ao último pedaço, ↶ Desfazer com os pedaços.
  Perfis padrão e programas não mudam.
## 5.303.0 — Kuru: Alterar bucha / Alterar bedame na tela das máquinas (16/12/2026)
- Usuário: popup no Kuru (tela das máquinas, onde os operadores do CNC dão baixa) com as duas opções do ✏️ Alterar programa.
  Novo `Kuru - alterar programa/` (alterarPrograma.js + exemplo.html + LEIA-ME.md) para o responsável do Kuru: botão
  ALTERAR PROGRAMA (estilo do PAINEL PROJETO) → Alterar bucha (Ø int × Ø ext) ou Alterar bedame (espessura / peças por ciclo).
- Simulador: `http://localhost:8765/#alterar=046048&o=bucha&bi=20&bo=40` (ou `o=bedame&bed=3&n=4`) abre o ✏️ Alterar
  programa (depois do login), busca o número e preenche os valores novos em amarelo; o operador confere e clica em Refazer e
  salvar. Perfis e programas não mudam.
## 5.302.0 — Mesa de desenho: comprimento digitado na direção do mouse (16/12/2026)
- Usuário (foto do esboço do Inventor): "seguir o ângulo que deixo no mouse e digitar o comprimento". Na ╱ Linha, caixinha
  junto do mouse com o comprimento e o ângulo ao vivo; número digitado vai nela e a linha fica com esse comprimento na direção
  do mouse (com o encaixe H / V); Tab = digitar o ângulo; Enter ou clique coloca o ponto; Esc limpa. Ponto novo fora da tela
  enquadra a vista. Perfis padrão e programas não mudam.
## 5.301.0 — Mesa de desenho: ponto a ponto (incremental), Z0 na face, chanfro com ângulo (16/12/2026)
- Usuário: "pq está com o nome de FLANGE?": o ↩️ Perfil da tela punha o nome do perfil da tela (ex.: FLANGE) como nome da peça.
  Agora o nome é só o digitado (o do 3D / Mesa continua); ➕ Nova limpa o nome.
- "A face da peça quero em Z0": Z0 na face da DIREITA (frente da usinagem, como no programa), Z negativo para dentro; a Mesa
  mantém a face em Z0 a cada mudança. STL / DXF baixados continuam de 0 a L (o Inventor não muda).
- "Ao criar nova poder ir selecionando os pontos tipo linguagem incremental ou de um perfil já existente": ➕ Nova com 3 abas:
  Ponto a ponto (ponto de partida Z / X, Linha ligada), Anel retangular e De um perfil (lista dos perfis + os campos do perfil;
  o formulário do Simulador vai para esse perfil e o contorno vem para a Mesa). Barra da Linha: Incremental (ΔZ, ΔX no Ø),
  Absoluto (Z, X) e Polar (comprimento, ângulo) + Enter; dá para começar digitando o 1º ponto no Absoluto.
- "Chanfros com comprimento e ângulo": coluna Âng. (vazio = 45°); comprimento no lado do Z e ângulo com o eixo Z; observação
  do desenho "CHANFRO 1 x 30°"; STL / DXF reconhecem chanfros de 10° a 80° (também em peça de 4 pontos). Perfis padrão e
  programas não mudam.
## 5.300.0 — Mesa de desenho: eixos Z e X (16/12/2026)
- Usuário: "coloca eixo X e Z". No 2D da Mesa: eixo Z (vermelho, traço-ponto, seta para a direita) no eixo da peça e eixo X (Ø)
  (verde, seta para cima) na face da esquerda, origem 0 no cruzamento; quando um eixo sai da tela aparece o trio Z / X no canto de
  baixo. Tabela e posição do mouse com Z e X (Ø). Perfis padrão e programas não mudam.
## 5.299.0 — Mesa de desenho: linhas, ângulos e raios como no Inventor (16/12/2026)
- Usuário: "quero poder fazer linhas, ângulos e raios para desenhar o perfil igual no Inventor". Ferramentas na Mesa (✏️):
  ╱ Linha (L): clique os pontos ou digite comprimento + ângulo (0° → · 90° ↑) e Enter; encaixa na grade, na horizontal / vertical
  (até 4°), no Z / Ø dos outros pontos e nos pontos (Alt = solto); clique no 1º ponto ou Esc fecha; Delete tira o último ponto.
  ◠ Arco (A): clique numa linha e ela vira arco; arraste o quadradinho do meio ou digite o raio, para fora ou para dentro (canal).
- Cotas na tela (comprimento · ângulo com o eixo, R do arco); clique numa linha ou cota para abrir o segmento: reta / arco,
  comprimento, ângulo, raio e lado. "Esticar" (ligado): o que está além do fim do segmento anda junto (fundo 12 → 15: o lado
  direito anda e a linha de cima estica). Coluna "Arco até o próx." na tabela (+ fora, − dentro).
- STL / DXF / perfil da tela: raio que não é canto (canal em raio, lóbulo) vira segmento em arco; DXF sai com ARC. Arcos com
  facetas de 6° / 1 mm (eram 15° / 2 mm). Linha que volta por cima dela mesma avisa. Vista do 2D presa no canto (não pula).
  Perfis padrão e programas não mudam.
## 5.298.0 — Mesa de desenho: perfil 2D + 3D (16/12/2026)
- Usuário: "no simulador conseguiríamos fazer um local dedicado para fazer desenho 2D e 3D?" → "tudo, por etapas". Botão ✏️ Mesa de desenho
  (tela inicial e ao lado do 🧊): o meio-perfil da peça (secção, como o esboço do Revolve) com pontos arrastáveis / tabela (Z, Ø, chanfro
  45°, raio no canto), grade com passo, desfazer, virar; 3D por revolução ao lado (gira com o mouse, corte ¼).
- Começa de: peça nova (Ø int x Ø ext x comprimento), perfil da tela (contorno do perfil ou, sem ele, a peça do programa aberto) ou
  STL / DXF (raios em facetas viram 1 ponto com raio, chanfros 45° viram 1 ponto com chanfro). Peças guardadas no computador.
- Saídas: 📐 Fazer desenho + programa = mesmo caminho do Desenho do 3D (folha / PDF, Salvar programa + desenho, ARGUS); chanfros e raios
  vão nas observações embaixo da secção (o desenho do 3D não os cota, padrão 5.184.0). Baixa STL (mm, eixo em Z) e DXF (LINE + ARC),
  que abrem de volta no 🧊 com as mesmas medidas. Tela da peça do 3D ganha ✏️ Alterar na Mesa. Perfis padrão e programas não mudam.
## 5.297.4 — Novidades só com mudanças de perfil (16/12/2026)
- Usuário: "não quero aviso de alteração em programas, apenas se as mudanças no programa forem para perfil": saíram do
  `novidades.json` os itens de programa/item avulso (PSO 118 C 47082/47082A, VEDADOR 47078 e 47047, PSH 130 E 26383 / PSH E 46996).
  Regra no CLAUDE.md: programa ou desenho de um item avulso não entra nas Novidades. Simulador só mudou o número da versão.
## 5.297.3 — PSO 118 C 47082: chanfro 30° de trás do furo no lado 1 (16/12/2026)
- Usuário: "ele faz no primeiro lado": o acabamento da T4D4 no 047082 faz o chanfro 0,4 x 30° de trás já na posição final e segue
  a 30° até além do corte; recua no Ø15,65. 047082 e MCS 500 regravados no W:. Simulador só mudou o número da versão.
## 5.297.2 — PSO 118 C 47082: lado 2 só com a face (16/12/2026)
- Usuário: "no segundo lado quero apenas a face": 047082A só com a T7D7 (faceia 0,5, cone, degrau e chanfro 0,4 do Ø28); saiu a
  T4D4 (chanfro 30° do furo). 047082A, MCS 500 e PDF regravados no W:. Simulador só mudou o número da versão.
## 5.297.1 — PSO 118 C (15.87 X 28 X 7) 47082: programa em 2 lados e desenho avulsos (PTFE) (16/12/2026)
- Usuário: programa e desenho, Teflon puro Ø30, 2 lados; T7D7, T4D4 (entra no Ø15, sai no Ø14,5 + acabamento), T2D74 bedame interno
  1 mm em M4 para o canal do O-ring (posiciona em X15,5 Z3 e entra em G1), T8D8. Cód. interno 47015.
- `Programas avulsos/PSO 118 C (15.87 X 28 X 7) 47082/` (item.js + LEIA-ME): 047082 / 047082A, PDF e ARGUS gravados no W:.
  Simulador só mudou o número da versão.
## 5.297.0 — PSE 22: desenho do ativador com a secção menor (16/12/2026)
- Usuário: "acrescenta a secção menor também": cota vertical à esquerda do Detalhe B, do Ø interno até o Ø do degrau
  (21 x 32 x 8,8: Secção menor 2,20, com a Secção 3,75). Programas não mudam.
## 5.296.0 — PSE 22: desenho do ativador com a altura menor (largura do meio) (16/12/2026)
- Usuário: "no ativador, no desenho, está faltando a altura menor, a altura do meio; só colocou a altura maior": cota h de parede a
  parede do degrau no Detalhe B (21 x 32 x 8,8: h 4,21 com H 7,58). Chamadas encurtadas para não sair da folha (platô, degrau, canais e
  posição do canal em chamada própria). Programas não mudam.
## 5.295.1 — Novidades: item do 5.295.0 (ferramentas do desenho do PSE 22) que ficou de fora do novidades.json (16/12/2026)

## 5.295.0 — PSE 22: cada desenho mostra só as ferramentas da sua peça (16/12/2026)
- Usuário: "na geração de desenho, igual a parte da arruela, está com toda a configuração de ferramenta de todas… deixar só o que vai usar
  para a peça em específico": no PSE 22 o quadro FERRAMENTAS do desenho vem do programa da peça do desenho (ativador T3D3 · T7D7 · T4D4 ·
  T6D6 · T5D5; vedador e arruela T7D7 · T4D4 · T8D8), não do programa que está na tela — vale no 🖨 Imprimir os 3 e no 💾 Salvar. Só o PSE 22 muda.
## 5.294.0 — PSE 22: arruela com o dobro de repetições e sem passe vazio na bucha (16/12/2026)
- Usuário: "na arruela (B) o número de repetições se dobra, porque em vez de uma vão ser duas peças para o jogo": o RPT da arruela sai
  2 × o número digitado (os outros dois continuam com o número digitado).
- Usuário: "no de Teflon + bronze (vedador A) está com 2 passes no externo; no primeiro passe não está saindo nada da bucha": tira do
  vedador e da arruela o passe de desbaste que fica todo no Ø da bucha (externo no Ø ext. da bucha, interno no Ø int.). Só o PSE 22 muda.
## 5.293.0 — PSE 22: externo do ativador sem entrar no rebaixo e com sobra em Z na frente para o acabamento (16/12/2026)
- Usuário (150 x 170 x 19,5): "no passe de acabamento, na parte de trás, está entrando para dentro do rebaixo e voltando": tira do contorno
  externo (desbaste e acabamento) os pontos que descem abaixo do Ø seguinte e voltam, e os que voltam em Z.
- Usuário: "o passe antes do acabamento, na face da frente, o Z está igual, está repassando na mesma medida": no contorno de desbaste a
  parte da frente (chanfro da frente, degrau e face até o platô) fica 0,3 mm para a frente em Z. Só o PSE 22 muda.
## 5.292.0 — PSE 22: vedador e arruela usinam só até 1 mm além da largura (bedame de 1 mm) (16/12/2026)
- Usuário: "o bedame tem 1 milímetro, tem umas que está desbastando 1,6 a mais, não tem necessidade, e assim perde muito material… no
  máximo 1 a mais": externo e interno do vedador (A) e da arruela (B) param em Z −(largura + 1) (antes −(largura + 1,65)); recuos e
  prolongamento dos chanfros de trás acompanham. Corte, face e G92 iguais. Só o PSE 22 muda.
## 5.291.0 — PSE 22: entrada do contorno do ativador como no acabamento e passe de trás sem sair para fora (16/12/2026)
- Usuário: "antes do passe de acabamento ele posiciona em cima e vem em G1 andando… mantém igual está no acabamento: G0 em Z3 e inicia
  em G1": o contorno de desbaste do externo do ativador entra G0 X(início) Z3 → G1 até o início F1.000 → segue com o avanço do passe.
- Usuário: "num dos passes que faz o desbaste atrás ele sai em G0 lá para fora, Z3, e entra de volta… sem ter que sair": do fim do passe
  anterior vai em G0 só para fora no X (no Z do recuo) e sobe em Z até a parte de trás. Só o PSE 22 muda.
## 5.290.0 — PSE 22: ajustes do ativador (externo e interno) e face + externo juntos no vedador e na arruela (16/12/2026)
- Ativador, usuário: "com a T6D6 precisa ter pelo menos 2 mm o Z a mais, igual a gente já faz em outros perfis": desbaste e acabamento do
  externo e a T6D6 vão até 2 mm além da face de trás (como o PSR 211 / 212).
- Ativador, usuário: "passes que estão repassando… só fazer a parte de trás sem repassar a parte da frente": o 2º passe de contorno começa
  onde se separa do anterior (G0 acima, desce em Z e segue só a parte de trás).
- Ativador, usuário: "posiciona muito perto da peça no externo, quero em Z3": entrada do contorno em Z3 (era Z0,58).
- Ativador, usuário: "no passe de acabamento do interno aumenta um pouquinho o recuo": recuo do acabamento 2 mm (no Ø) abaixo do menor Ø.
- Vedador e arruela, usuário: "se for facear, já faz o externo com a mesma ferramenta, sem afastamento": T7D7 faceia e segue direto no
  externo (sem G0 Z70 e sem chamar a ferramenta de novo). Só o PSE 22 muda.
## 5.289.0 — PSE 22: vedador e arruela com face → externo → interno → corte; recuo curto no interno do ativador (16/12/2026)
- Usuário: "nosso padrão: primeiro a face, depois o externo… face, externo, interno e cortar… a arruela (B) faz o interno primeiro, não pode".
  O anel sai do gerador com o interno antes; agora o PSE 22 vira externo primeiro (o interno só vem antes quando sobra menos de 2 mm no
  interno e 2 ou mais no externo, a regra de sempre). Antes a conta do sobremetal usava o Ø do alojamento, não o do anel — corrigido.
- Usuário: "no ativador, no recuo do interno, está afastando muito… igual o passe de acabamento, está voltando para a medida inicial do
  desbaste": cada recuo da T4D4 vai só 1 mm (no Ø) abaixo do menor Ø do passe (antes ia ao Ø 9 da bucha). Só o PSE 22 muda.
## 5.288.1 — PSE 22: arruela da esquerda espelhada no conjunto montado (15/12/2026)
- Usuário: "as duas arruelas, uma delas está montada errada". No conjunto montado (desenhos e cartão do perfil) as 2 arruelas ficam
  espelhadas: chanfro do interno para a parede do alojamento e o R0,4 para o vedador, como no Mastor. Programas não mudam.
## 5.288.0 — PSE 22: parede de trás do ativador com a T6D6 e conjunto montado nos desenhos (15/12/2026)
- Usuário: "a parte de trás faz com a T6D6 e não T8D8": o degrau de trás do ativador (NBR) sai numa seção OUTSIDE HAMMER GROOVE
  com a T6D6 (desce na parede, Ø do degrau, chanfro 0,3 até a face de trás), como o PSE 102 R. Sem o bedame T8D8 no ativador.
- Usuário: "nos desenhos quero um desenho dos 3 juntos igual temos no PSE 120 e PSE 138": os 3 desenhos (ativador, vedador A e
  arruela B) mostram o CONJUNTO MONTADO no alojamento, com a peça do desenho em destaque e os materiais.
- Só o PSE 22 muda; os outros 51 perfis geram o mesmo programa.
## 5.287.0 — PSE 22: perfil novo de 3 peças (ativador NBR + vedador + 2 arruelas), base Mastor PS26B (15/12/2026)
- Usuário: "PSE 22 é composto por 3 itens… mesmo padrão do Chevron (PSH 110)… salvar os 3 de uma vez, 3 materiais… normal, A e B";
  "duas opções: todas as medidas de alojamento, ou os diâmetros do alojamento e a altura peça (arruela + vedador + arruela)".
- Peças como o 047056: número = ATIVADOR NBR (PS26B-2, 2 canais no interno; programa pelo gerador do desenho, MCS ao salvar),
  A = VEDADOR (PS26B-1, PTFE+BR padrão), B = ARRUELA (PS26B-3, POM padrão, 2 por conjunto). 💾 Salvar com o ativador grava as 3
  (save110Conjunto, como o PSH 110), ARGUS só do ativador; 🖨 Imprimir os 3.
- Altura: H do alojamento OU altura da peça (H = altura da peça + 0,15·s). Regras do Mastor em `Claude contexto/pse22-parametros.md`
  (20 medidas); vedador e arruela conferem com 047056A / 047056B. Perfil EM TESTE. Os outros 51 perfis geram o mesmo programa.
## 5.286.1 — Novidades: folha de 15/12 (tarde) (15/12/2026)
- PDF da tarde (desde a folha da manhã, v5.282.0): 5.283/5.284 Substituir (todos os perfis e conjuntos), 5.285 pesquisa no
  🔔 ARGUS pendente e 5.286 VEDADOR 47078. O item do 47078 entrou na folha do dia do `novidades.json` e a cópia `NOVIDADES` do
  Simulador (sem internet) ficou igual ao `novidades.json`. Nenhum programa muda.
## 5.286.0 — VEDADOR (90 X 105 X 10) 47078: programa e desenho avulsos (NBR, cordão R2,75 no externo) (15/12/2026)
- Usuário: programa e desenho do item 47059 (programa 47078), NBR bucha 76 x 114, ferramentas T7D17 / T4D4 / T3D3 / T5D5.
  `Programas avulsos/VEDADOR (90 X 105 X 10) 47078/` (item.js, STL, LEIA-ME): base do 🧊 Desenho do 3D com o externo trocado
  pela T7D17 seguindo o cordão inteiro (G3 R3,15 no centro da ponta), sem o bedame T8D8. Nenhum perfil do Simulador muda.
## 5.285.0 — 🔔 ARGUS pendente: pesquisa por Cód. interno ou programa (15/12/2026)
- Usuário (lista com 240 pendentes): "aqui quero poder pesquisar pelo cód interno ou programa". Campo 🔎 no topo da janela:
  número acha pelo item (Cód. interno) ou pelo programa, sem ligar para zeros à esquerda (47048 acha 047048); texto acha pelo
  perfil ou nome do PDF. A nota mostra "N de 240 pedido(s) com …". Com filtro, 💾 Gravar todos grava só os filtrados.
  Nenhum programa nem desenho muda.
## 5.284.0 — Substituir em TODOS os perfis (pelo histórico) e nos conjuntos (15/12/2026)
- Usuário: "quero poder fazer isso em todos os perfis, poder sobrescrever". A janela de 5.283.0 (✏️ Substituir / ➕ NOVO / 🔎 abrir)
  só aparecia quando havia DESENHO com as mesmas medidas. Agora, se não houver desenho (perfil sem desenho, ou desenho fora da pasta
  DESENHOS), o 💾 Salvar procura no histórico de programas o mesmo perfil + medidas nominais + peças/ciclo e mostra a mesma janela
  ("JÁ EXISTE programa com essas medidas", até 5 números). Conjuntos (PSH 110, PSE 102/104 (R), PSE 120, PSE 138, PSH 138…): ao
  escolher Substituir na primeira peça, as peças A/B também gravam em cima sem perguntar de novo. Nenhum programa gerado muda.
## 5.283.0 — "JÁ EXISTE desenho": opção de SUBSTITUIR o programa/desenho existente (15/12/2026)
- Usuário (PSR 102 25 x 28 x 4 x 6, 47061): "preciso salvar em cima do item que foi salvo, essa peça é especial, tive que ajustar
  alguns parâmetros na mão". O aviso "JÁ EXISTE desenho com essas medidas" era um confirm (OK = novo / Cancelar = abrir o existente).
  Agora é uma janela com 3 botões: ✏️ Substituir o 047061 (gravar em cima) — salva com o número existente, sem perguntar o número
  e sem os "Já existe… Substituir?" do programa e do PDF (Cód. interno e "Quem desenhou?" continuam); ➕ Salvar programa NOVO; e
  🔎 Não salvar e abrir o existente. Cancelar/Esc = não salva. Vale para todos os perfis com desenho. Nenhum programa gerado muda.
## 5.282.0 — 🔔 ARGUS pendente: botão 💾 Gravar (linha) e Gravar todos no ARGUS (15/12/2026)
- Usuário: "veja para salvar esses que não foram salvos". Na lista 🔔 dos pedidos que não foram gravados, cada linha ganhou
  💾 Gravar e o topo 💾 Gravar todos no ARGUS: reenvia o pedido da fila `_PEDIDOS ARGUS` pelo mesmo caminho do Salvar do desenho
  (`argusDireto`: outro programa/Anexo e perfil/medidas diferentes perguntam antes). Gravou: o pedido fica com
  `gravadoPeloSimulador` (status "pendente", o Kuru conclui e preenche as OPs) e sai da lista no ↻ Atualizar; não gravou: o
  motivo novo aparece em vermelho na linha e fica no pedido. Administrador e Programador. Nenhum programa nem desenho muda.
## 5.281.0 — PSA 108 C/ corte volta a gravar no ARGUS (15/12/2026)
- Usuário: "veja o pq a psa 108 c corte não está salvando no argus". O PDF sai "PSA 108 C CORTE (… X … X …) nº", mas o pedido
  leva o perfil da pasta ("PSA 108") e o item no ARGUS tem modelo PSA 108. O servidor (`argus\Argus.ps1`, `ArgusPerfil`) comparava
  "PSA108CCORTE" com "PSA108" e parava em "O perfil do pedido difere do nome do PDF — nada gravado". Agora PSA 108 C CORTE (ou
  C/ CORTE) conta como PSA 108, como o PSE 108 (DP) e o PSH 129 (DH). Pedidos parados: salvar o desenho de novo grava e tira da lista.
- Nenhum programa nem desenho muda.
## 5.280.0 — Aviso diário dos pedidos ARGUS que não foram gravados (15/12/2026)
- Usuário: "criar um aviso para eu verificar uma vez ao dia sobre esses itens que não foram salvos" (ex.: 47052, "O perfil do
  pedido difere do nome do PDF — nada gravado (pedido na fila para revisar)"). Uma vez por dia, depois de entrar (Administrador e
  Programador), abre a janela 🔔 com os pedidos da fila `DESENHOS\_PEDIDOS ARGUS` que não estão no ARGUS: os que o Simulador não
  gravou e os que o Kuru marcou com erro/conflito (data, item, programa, perfil, situação, motivo, PDF). Botão 🔔 ARGUS: N pendentes
  no topo para ver a qualquer hora; confere de novo a cada 30 min (o aviso do dia seguinte aparece sozinho).
- O pedido gravado na fila passa a levar `motivoSimulador` (o motivo de não ter gravado). Nenhum programa muda.
## 5.279.0 — Novidades em tempo real: a folha vem do novidades.json da main (15/12/2026)
- Usuário: "nas novidades quero as atualizações em tempo real lá". A lista das 📰 Novidades saiu para `novidades.json` (raiz do
  repositório); o Simulador busca na main do GitHub (raw, sem cache) ao abrir a janela e a cada 5 min — a bolinha vermelha acende
  sozinha quando entra item novo, mesmo com o Simulador aberto. Sem internet usa a cópia guardada no próprio HTML.
- A folha avisa quando o Simulador aberto é mais velho que a última versão da folha (fechar e abrir pelo atalho).
- Folhas novas: 14/12 noite (5.275.0 PSG 101 Celeron, VEDADOR 47047) e 15/12 (5.276.0 T6D76 Z6, 5.277/5.278 externo no Ø do faceamento).
- Regra no CLAUDE.md: toda alteração que o usuário/operador percebe entra no `novidades.json` no mesmo PR. Nenhum programa muda.
## 5.278.0 — Externo já posiciona no Ø de início do faceamento: PSA 108 C/ corte, sem perda, Flange, PSA 110, PSA 111, PSG 101/103/104 (15/12/2026)
- Usuário: aplicar a regra da 5.277.0 (PSA 108) nos outros perfis que faziam o mesmo, "menos 1 e 2" (Ciclo com chanfro e Ciclo
  SEM CHANFRO, que ficam como estavam). `G0 X(Ø do faceamento) Z3` direto, sem o `G0 X(Ø ext)` + subir. Resto do programa igual.
- PSA 109 usa o mesmo gerador mas faceia com a T3D3 e ajusta as linhas da T7D7 pela posição: fica com o começo antigo (`posExtAntigo`).
## 5.277.0 — PSA 108: externo já posiciona no Ø de início do faceamento (15/12/2026)
- Usuário: "no externo ela posiciona no diâmetro e depois sobe para o desbaste no faceamento — se o operador errar o zero do Z
  vai entrar dentro da peça". Antes: `G0 X(Ø ext) Z3` → `X(Ø ext + recuo)` → `Z0`. Agora: `G0 X(Ø do faceamento) Z3` → `Z0`
  (Ø do faceamento = maior entre Ø ext e bucha + recuo). Só a PSA 108; o resto do programa igual.
- Fazem o mesmo (ficaram como estavam, aguardando o usuário): Ciclo com chanfro, Ciclo SEM CHANFRO, PSA 108 C/ corte,
  PSA 108 sem perda, Flange (PSA 108 A), PSA 110, PSA 111, PSG 101, PSG 103 e PSG 104.
## 5.276.0 — Corte com a T6D76: aproximação em Z6 no lugar do Z3 (15/12/2026)
- Usuário: "na ferramenta D76 o Z3 de posicionamento aumentar para Z6 — em Z3 ao aproximar pega na peça, a ferramenta tem 3 mm".
  No bloco da T6D76 (secção > 22, todos os perfis que cortam com ela), o G0 de aproximação em Z (Z3) vai para Z6. Nos programas
  incrementais (arruelas, G91) o 1º Z depois do posicionamento desconta os 3 mm, para o corte sair no mesmo lugar. T8D8, T6D16 e
  T5D5 não mudam.
## 5.275.2 — VEDADOR 47047: chanfro de trás do Ø92 no 1º lado e corte 30,5 escrito no desenho (14/12/2026)
- Usuário: "esse chanfro o ideal é fazer no primeiro lado" e "no desenho não avisa quanto vai cortar maior a peça". O `047047.PIT`
  faz o chanfro 0,3 de trás do Ø92 já na posição final e segue no Ø91,4 até o corte (30,5); o `047047A.PIT` só faceia 0,5 e faz o
  Ø47 x 16. Desenho com a nota "1º LADO: CORTAR COM 30,5 (0,5 A MAIS PARA FACEAR NO 2º LADO)". Simulador: só a versão do topo.
## 5.275.1 — VEDADOR (26 X 92 X 30) 47047: programa em 2 lados e desenho avulsos (14/12/2026)
- POM, bucha 22x100, cód. 47036: `047047.PIT` (lado 1, corte em 30,5 com a T6D76) e `047047A.PIT` (lado 2: face, chanfro do
  Ø92, Ø47 x 16); desenho do 3D com os Ø internos +0,05/0 e o resto ±0,1. Arquivos em `Programas avulsos/VEDADOR (26 X 92 X 30) 47047/`.
- Simulador não mudou (só a versão do topo).
## 5.275.0 — PSG 101 em Celeron: interno com a D4 abaixo de Ø22 e sem o G0 do Ø da peça até o desbaste (14/12/2026)
- PSG 101 30x35x9,5 Celeron, bucha 10x40: a T2D64 só entra a partir de Ø22. Agora, em Celeron, se o menor Ø do interno
  (1º passe de desbaste, ou o Ø da peça quando não tem desbaste) for menor que 22, o interno todo (desbaste e acabamento) sai
  com a T4D4. Com bucha maior continua a T2D64.
- O interno não posiciona mais no Ø da peça para depois descer em G0 até o 1º desbaste: já vai direto ao Ø do 1º desbaste
  (como a PSA 108). Só o PSG 101 mudou.

## 5.274.1 — Novidades: folha de 14/12 (tarde) (14/12/2026)
- Folha NOVIDADES para os operadores com as mudanças da 5.273.0 e 5.274.0 (PSA 108 e Ciclo várias peças SEM CHANFRO em PU
  do tarugo com a D45). Nenhum programa muda.

## 5.274.0 — Ciclo várias peças SEM CHANFRO em PU do tarugo entra com a D45 (14/12/2026)
- "A de várias peças ainda chama a D14": o Ciclo arruelas várias peças SEM CHANFRO em PU de tarugo agora faz o interno como a
  PSA 108 (5.273.0) e a PSH 106: 1º passe a Ø13, depois +8 no Ø → T1D45 em vez da T4D14. Tubo e outros materiais não mudam.

## 5.273.0 — PSA 108 em PU do tarugo entra com a D45, como a PSH 106 (14/12/2026)
- PSA 108 em PU saindo de tarugo (bucha Ø0, ex. 21x30x1 do tarugo Ø35) desbastava o interno a partir de Ø6,3 e saía com a
  T4D14. Agora usa os mesmos passes do interno da PSH 106: 1º passe a Ø13, depois +8 no Ø até 2 do acabamento → T1D45.
- Só o PSA 108 em PU de tarugo; PSA 108 de tubo, SEM PERDA, outros materiais e os outros perfis não mudam.

## 5.272.1 — Novidades: folha de 14/12 (manhã) (14/12/2026)
- Folha NOVIDADES para os operadores com as mudanças da 5.258.0 à 5.272.0 (Salvar mais rápido, Zerar ferramentas, Moldagem,
  medidas pelo WhatsApp). Nenhum programa muda.

## 5.272.0 — Tela inicial: cartão Moldagem (14/12/2026)
- Usuário: "coloca a moldagem nessa parte" (nos atalhos da tela inicial).
- Cartão novo **🏭 Moldagem** junto de Pastilhas, Documentos, Zerar ferramenta…: abre o FLANGE (medidas do molde, ▶ Como é a
  moldagem, desenho). Na tela inicial o grupo Moldagem sai da lista de Perfis (fica no cartão); na janela "Escolha o perfil" continua.
- Nenhum programa muda.

## 5.271.0 — Zerar ferramenta: conferir acabamento e rebarba além da medida (14/12/2026)
- Usuário: "coloque verificação para conferir acabamento, rebarba além da medida".
- Passo da medição vira "meça e confira": lista Conferir (medida, acabamento liso, sem rebarba) aparecendo na animação; se não
  ficou bom, trocar a pastilha antes de zerar.
- Passo novo no fim: primeira peça — medidas do desenho, acabamento (sem risco/vibração) e rebarba nos cantos, chanfros e corte.
- Só ilustração. Nenhum programa, desenho ou perfil muda.

## 5.270.0 — Zerar ferramenta: bucha igual em cima e embaixo (14/12/2026)
- Usuário: "o material da placa está errado, está diferente o interno e externo".
- Na animação a metade de baixo da bucha era cheia (vista de fora) e a de cima em corte: agora as duas metades em corte, com o
  mesmo material e o furo dos dois lados.
- Só ilustração. Nenhum programa, desenho ou perfil muda.

## 5.269.0 — FLANGE na aba MOLDAGEM (14/12/2026)
- Usuário: "a parte da flange coloca em uma aba separada do Simulador; vamos chamar de MOLDAGEM".
- Janela "Escolha o perfil" e tela inicial: grupo novo **MOLDAGEM** (o último) com o FLANGE; o FLANGE sai das Arruelas.
  O FLANGE continua igual (formulário, ▶ Como é a moldagem, desenho, Salvar só o desenho).
- Nenhum programa muda.

## 5.268.0 — Zerar ferramenta: só a que trocou, Z pelo G54, face feita pelo programa (14/12/2026)
- Usuário: "o Z das nossas ferramentas são pelo G54" / "quero apenas a ferramenta que será zerada: já deixamos a maioria zerada e
  precisamos zerar uma ou outra" / "o ideal seria chamar o programa, facear com o programa e depois zerar o que precisa".
- Animação refeita: escolhe a ferramenta (T, D, externa ou interna). Passos: só ela precisa zerar (corretor antigo em vermelho) →
  chama o programa e deixa facear (face no Z0 do G54) → passa leve no Ø/furo e recua só em Z → mede → digita X → encosta na face,
  Z 0 → confere no MDI. Tela do CNC com G54 e o corretor antigo/novo da ferramenta.
- Só ilustração. Nenhum programa, desenho ou perfil muda.

## 5.267.0 — Tela inicial: ▶ Zerar ferramentas, passo a passo animado (14/12/2026)
- Usuário: "queria criar uma animação para exemplificar como zerar ferramentas no cnc" / "zeramos como referência a T7D7".
- Cartão novo **Zerar ferramentas** na tela inicial: vista de cima do torno (placa, bucha em corte, ferramenta) ao lado de uma
  tela do CNC com X/Z, o que é digitado e a tabela de corretores. 12 passos: a T7D7 faceia (Z0 no D7), passa leve no Ø, mede e
  grava X no D7; a T3D3 só encosta no Ø e na face da referência; a T4D4 passa no furo, mede e encosta na face; confere no MDI.
- Só ilustração (medidas e números de máquina de exemplo). Nenhum programa, desenho ou perfil muda.

## 5.266.0 — FLANGE: na 2ª prensagem a bucha desce até o fim (14/12/2026)
- Usuário: "a bucha desce até o fim na segunda prensagem".
- ▶ Como é a moldagem, passo 8: o prensador empurra a flange de cima do molde virado e o conjunto (flange, bucha, flange) desce
  até o fim do molde, encostando na mesa, compactando a bucha pelo outro lado.
- Só ilustração. Nenhum programa, desenho ou outro perfil muda.

## 5.265.0 — FLANGE: moldagem prensa dos dois lados (14/12/2026)
- Usuário: "precisa pressionar os dois lados; depois de pressionar 1 vira o conjunto de moldes e pressiona ao contrário".
- ▶ Como é a moldagem agora tem 9 passos: depois da 1ª pressão tira o prensador, **vira o conjunto** (eixo, camisa, flanges e
  material giram 180°, a flange de baixo fica em cima) e faz a **2ª pressão ao contrário**; no fim a bucha está compactada dos dois lados.
- Só ilustração. Nenhum programa, desenho ou outro perfil muda.

## 5.264.0 — FLANGE: passo a passo animado da moldagem (14/12/2026)
- Usuário: "exemplo utilizando a flange … o eixo, a camisa e a flange; no setor de moldagem: eixo, camisa, 1 flange embaixo,
  derramam o material em cima da flange e depois colocam outra flange em cima para receber pressão e compactar a bucha".
- No formulário do FLANGE, ao lado da imagem de referência: botão **▶ Como é a moldagem** — janela com a animação em 6 passos:
  1) eixo no centro e camisa em volta · 2) flange de baixo desce até o fundo · 3) material derramado em cima da flange ·
  4) outra flange em cima · 5) o PRENSADOR (nome dado pelo usuário) empurra a flange de cima e compacta o material ·
  6) bucha compactada, tira o prensador.
  Botões Anterior / Reproduzir tudo / Próximo (setas do teclado; Esc fecha). Rótulos com o Ø do eixo e da camisa digitados.
- Só ilustração (sem escala). Nenhum programa, desenho ou outro perfil muda.

## 5.263.0 — Salvar: tela diz o passo e o tempo; 1º PDF mais rápido (14/12/2026)
- Usuário: "ainda acho que está demorando" (depois da 5.262.0).
- Medido neste PC com a 5.262.0: até a pergunta do número ~0,5 s; gravação inteira ~2,5 s — PDF do desenho 1,3 s no 1º
  salvamento depois de abrir (0,5 s nos seguintes), ARGUS ~0,6 s, histórico ~0,2 s, gravações no W: < 0,1 s.
- A tela ficava em **"Procurando o próximo número livre…" durante a gravação inteira** (PDF, ARGUS, histórico), parecendo que a
  busca é que demorava. Agora mostra "Gravando o programa…", "Gravando o desenho (PDF) e o ARGUS…", "Gravando o histórico…" e,
  no fim, "· gravado em X s" (do 1º arquivo até o fim; não conta o tempo das perguntas).
- `pdfPreparar`: 5 s depois de abrir o Simulador (com ele parado) baixa o jsPDF e o svg2pdf e converte um desenho minúsculo —
  o 1º PDF cai de ~1,3 s para ~0,55 s. Sem internet: o Salvar tenta de novo, como antes.
- `loadScript`: uma promessa por endereço (quem pede durante o download espera terminar; falha tira a tag e tenta de novo).
## 5.262.0 — Salvar sem esperar o W: listar o Programas_CNC (14/12/2026)
- Usuário: "o simulador a hora de buscar o programa para salvar está demorando demais".
- Causa (medida no W:): o Programas_CNC tem ~51,6 mil arquivos. Depois de ~1 min sem uso, listar "046*" (o "Procurando o
  próximo número livre…", e também a busca do programa no ✏️ Alterar / 📐 Desenho do programa / pedido ARGUS) levava
  **5 a 9 s**; com a pasta "quente", 0,02 s.
- `Servidor Simulador.ps1`: um atendente lê o Programas_CNC e o MCS 500 inteiros a cada 30 s (isso também mantém a pasta
  quente no W:) e guarda os nomes em ordem na memória. O `list` com filtro "prefixo*" responde da memória (0,002–0,1 s);
  o que este servidor grava entra na hora; lista com mais de 2 min ou outro filtro → lê o W: como antes. Resposta da memória
  traz o cabeçalho `X-Lista: memoria`. A lista da memória é a exata: o filtro do Windows trazia a mais nomes que batiam só
  pelo nome curto 8.3 (ex.: "046708 44X70.PIT" no "047*").
- `Simulador CNC.html` (`nextFreeProg`): o número sugerido é conferido direto no W: (`stat` do NNNNNN.PIT, ~2 ms) antes de
  usar — outro PC pode ter gravado nos últimos 30 s.
## 5.261.0 — Medida real dos programas antigos (Fast Seal / MCS) pelo próprio programa (14/12/2026)
- Usuário: "e para os programas que não foram feitos pelo Kuru, os mais antigos, gostaria de incluir eles também".
- `medidasPeca.js`: programa fora do histórico e do `Medidas reais.csv` → a medida real sai dos **movimentos do `.PIT`**
  (G1/G2/G3, G41/G42 = contorno da peça): em cada Z, o menor Ø das ferramentas de fora e o maior das de dentro; face, frontal,
  faca e bedame fora; lado pelo comentário (OUTSIDE/INSIDE, EXTERNO/INTERNO) ou pelo raio médio. Cabeçalho cortado
  (`%PSE105-P 130.000/140`): altura pelo primeiro corte da faca (CUTTING). Mostra "tirada do programa antigo, pode variar uns
  décimos", arredondado a 0,1 mm. Guia/arruela/PSO = nominal (sem aperto). Resultado fora de ±4 % da nominal → não mostra.
- Conferência com 854 programas de medida conhecida: gaxetas dentro de 0,06 mm (PSE 108 90/90, PSH 106 50/51, PSE 106 31/31,
  PSH 117 29/30); PSR 102 sai 0,2–0,3 mm menor no furo (lábio cortado com a ponta). Formato antigo T2D2/T2D12 com G159 e
  cabeçalho sem medidas → "confira no desenho".
- Nome do perfil do cabeçalho não perde mais o número ("PSE 101 54X60X4.5" → PSE 101). Programas gerados: nenhum perfil muda.

## 5.260.0 — Medida real também nos programas já salvos (14/12/2026)
- Usuário: "e não tem como fazer nas que já estão salvas?".
- `W:\...\Programas_CNC\Medidas reais.csv` (arquivo novo; o histórico não foi mexido): medida real de **871 programas** salvos
  antes da 5.259.0, recalculada no Simulador com os dados do formulário guardados no `Historico Simulador CNC.csv` (205 geram hoje
  o mesmo programa que foi salvo; os outros só mudaram desbaste/ferramentas). Ficaram de fora: perfis de conjunto (PSH 110,
  PSE 138, PSE 300…), 9 com nominal diferente do histórico e 57 salvos antes de mudar a regra de aperto do perfil (PSR 211 antes
  de 08/12, PSE 102 R antes de 02/12, PSE 102 antes de 06/12, PSH 110 antes de 23/11). Ex.: PSH 106 046885 130 × 140 × 7 →
  128,5 × 141,5 × 7.
- Kuru (`medidasPeca.js`): sem a coluna no histórico, procura no `Medidas reais.csv`; programa gravado sem os zeros na frente
  ("11842 30X40") agora também é achado.
- Programas antigos do Fast Seal (fora do histórico) continuam só com a medida do desenho. Programas gerados: nenhum perfil muda.

## 5.259.0 — Medida real da peça (aperto/folga) no histórico e no WhatsApp (14/12/2026)
- Usuário: "a medida do desenho de uma gaxeta... ela vai ter uma medida real diferente, por exemplo a PSH 106" e "as medidas de
  peça já vai ter na OP": o PCP precisa da medida da peça que sai da máquina.
- Ao salvar, o Simulador grava no `Historico Simulador CNC.csv` a coluna nova **Medidas reais** (Ø interno / Ø externo / altura da
  peça usinada, tirados da secção do perfil). Ex.: PSH 106 100 × 120 × 12 → 98,5 × 121,5 × 12. Peça sem aperto grava igual à
  nominal; secção de outra peça do conjunto (PSH 110, PSE 138, PSE 300, PSH 138) fica vazia.
- Kuru (`medidasPeca.js`): mostra a nominal (a da OP) e a **medida real da peça usinada** com quanto fica maior/menor; sem aperto
  avisa que sai com a mesma medida; programa salvo antes desta versão avisa que a real não está registrada.
- Programas gerados: nenhum perfil muda (teste dos 51 perfis igual à main).

## 5.258.0 — Medidas da peça pelo WhatsApp (Kuru) (14/12/2026)
- Usuário: "o pessoal do PCP que separa material precisa analisar a OP e o desenho, porém não tem muita noção de desenho técnico;
  criar algo junto ao bot para eles perguntarem as medidas e o bot responder".
- Nova pasta **`Kuru - medidas WhatsApp/`** (módulo `medidasPeca.js` + `teste-medidas.js` + `LEIA-ME.md` para quem mantém o Kuru):
  mensagem `medidas OP 12345` ou `medidas programa 46198` → resposta com perfil, material, furo (Ø interno), por fora (Ø externo),
  altura, tubo/barra para separar, peças por ciclo, quantidade da OP e o PDF do desenho.
- Lê (só leitura) o `Historico Simulador CNC.csv`, o cabeçalho do `.PIT` (programas antigos do Fast Seal também) e a OP no ARGUS
  pela rotina que o Kuru já tem (`lerOP`). Não grava nada; W: parado → "tente de novo", sem travar o Kuru.
- Medidas mostradas são as do desenho (nominais); aperto/folga entram na 5.259.0.
- Simulador: só a versão do topo. Programas gerados: nenhum perfil muda.

## 5.257.5 — Novidades: folha de 12/12 (tarde) (14/12/2026)
- Folha de novidades para os operadores com as mudanças de 5.251.0 a 5.257.4 (9 itens) e PDF em Novidades para operadores. Nenhum programa muda.

## 5.257.4 — PSH E 46996: cota da secção do canal no desenho (11/12/2026)
- Usuário: "acrescenta a cota da secção do canal também". `des46996()` põe a largura do canal 3,2 ±0,1 (Ø26,1 a Ø32,5) em pé dentro do canal, na secção ampliada; a profundidade 3,3 ±0,1 desceu para a parte de baixo do canal. PDF regravado no W: e no ARGUS (item 46980). Simulador sem mudança (só a versão).

## 5.257.3 — PSH E 46996: programa pelo gerador do Simulador (11/12/2026)
- Usuário: "por que não usou os parâmetros para fazer o programa igual ao simulador?". O `prog46996()` (Programas avulsos/PSH E (23.5 X 35 X 6.1) 46996) agora chama o gerador do desenho do 3D (`prog3DBuild`, UHMW, bucha 18 x 50, frente = face da direita) e só acrescenta o canal frontal T2D86 (2 mergulhos X32,5 / X32,1, Z −3,3) depois da face. 046996.PIT e 46996.txt regravados no W:. Simulador sem mudança (só a versão).

## 5.257.2 — Programa e desenho avulsos PSH E (23.5 X 35 X 6.1) 46996 (11/12/2026)
- Usuário: "faz o programa e desenho deste item" (UHMW, bucha 18 x 50, cód. interno 46980; T7D7 / T4D4 / T8D8 / T2D86 bedame frontal 3 mm com zero na face de cima; tolerâncias lábio ext. +0,1 / int. −0,1, calcanhar ext. −0,1 / int. +0,1, canal ±0,1, altura −0,1). `Programas avulsos/PSH E (23.5 X 35 X 6.1) 46996/` (item.js `prog46996()` / `des46996()`, LEIA-ME, cópias do 046996.PIT e 46996.txt). Canal frontal 3,2 em 2 mergulhos da T2D86 (X32,5 e X32,1). Gravados no W: (Programas_CNC, MCS 500, DESENHOS) e no ARGUS item 46980. Simulador sem mudança (só a versão).

## 5.257.1 — PSH 130 E 26383: tolerâncias Ø ±0,1 e altura −0,1 (11/12/2026)
- Usuário: "tira essa tolerância ±1,2 nos diâmetros e coloca ±0,1; na altura deixa tolerância −0,1". Todos os Ø do corte A-A com ±0,1, largura 7,2 com 0 / −0,1 (secção 6,8 ±0,22 do Mastor continua). PDF regravado no W: e ARGUS item 25008 (Anexo 1 + programa 26383). Simulador sem mudança (só a versão).

## 5.257.0 — Desenho do 3D: CORTE A-A só com a metade de cima nas peças de Ø grande (11/12/2026)
- Usuário (PSH 130 E 137 x 150,6, 26383): "os desenhos não estavam saindo apenas a parte de cima para ficar mais nítido com a atualização que fizemos?". A 5.238.0 tinha deixado o desenho do 3D de fora.
- `rev3DViews` (desenho do 3D / avulsos): peça com Ø externo > 100 sai com o CORTE A-A só com a metade de cima da linha de centro — raio em dobro, linha de centro no pé da vista frontal, cota de Ø com uma seta só (da aresta até passar a linha de centro) e o Ø inteiro no texto. Peças com Ø até 100 (que têm a isométrica) e maciças ficam como estavam; `p.corteMeio = true/false` força. Programas não mudam.
- PDF do PSH 130 E 26383 regravado no W: com o corte novo.

## 5.256.3 — PSH 130 E 26383: bucha embaixo do material (11/12/2026)
- Usuário: "por que a medida da bucha não ficou embaixo do material como é padrão?". `buchaProg = [136, 166]` → "Bucha Ø136 x Ø166" embaixo do PU no carimbo; observação só "USINAGEM EM 2 LADOS". PDF gravado no W: (o antigo do Mastor ficou como "… - MASTOR.pdf") e ARGUS item 25008 (Anexo 2 + programa 26383). Simulador sem mudança (só a versão).

## 5.256.2 — PSH 130 E 26383: desenho no padrão aprovado (11/12/2026)
- Usuário: "altera o desenho para o padrão que fizemos". Tiradas as chamadas R0,75 / 0,65 x 45° / 0,7 x 45° da secção ampliada: fica o padrão do desenho do 3D (Ø só no corte A-A; secção só com alturas, profundidade dos canais e Secção; tolerâncias do Mastor). PDF antigo do Mastor guardado como "… 26383 - MASTOR.pdf". Simulador sem mudança (só a versão).

## 5.256.1 — Desenho avulso PSH 130 E (137 X 150.6 X 7.2) 26383 com canal nas duas faces (11/12/2026)
- Usuário: "faz para mim esse desenho no simulador e coloca o canal igual do outro lado; essa peça será usinada em dois lados" (PU, bucha 136 x 166, cód. interno 25008, programa 26383). Secção do NOVO PROJETO do Mastor (DFS01) com o canal em V R0,75 (bordas Ø147,35 / Ø140,14, 2 de profundidade) espelhado na face da esquerda; tolerâncias do Mastor (7,2 ±0,2 · secção 6,8 ±0,22 · Ø149,1 ±1,2). `Programas avulsos/PSH 130 E (137 X 150.6 X 7.2) 26383/` (item.js `des26383()` + LEIA-ME). Simulador sem mudança (só a versão).

## 5.256.0 — PSA 108: furar o interno com broca T2D31 (11/12/2026)
- Usuário: "acrescentar broca para fazer o interno em algumas peças quando a medida é muito pequena — corretor D31, T2D31; ela varia
  mas sempre será o mesmo corretor, na medida do interno da peça; por enquanto só no PSA 108; rotação a mesma, avanço F.14" (só se escolher).
- PSA 108: campo "Furar o interno com broca T2D31" (Não / Sim; começa em Não). Com Sim, no lugar da ferramenta interna: T2D31 ;(BROCA D…),
  G0 X0 Z3, G1 até o fim do desbaste + a ponta da broca (0,3 × Ø) com F.14 na mesma rotação, G0 Z3. Sem desbaste, acabamento e chanfros
  internos (a broca é do Ø interno). Os outros perfis (PSA 108 sem perda / c/ corte, ciclos, PSA 109, PSG…) não têm o campo.

## 5.255.0 — Registro das alterações que o Administrador faz à mão nos programas (11/12/2026)
- Usuário: "colocar para ver todas as mudanças que o administrador faz no programa para você ter acesso e ver o motivo, para ir
  trabalhando para melhorar em cima" → "apenas o administrador".
- Administrador logado salva (💾) um programa do formulário que editou à mão (✏️ Editar → Aplicar): o Simulador compara com o programa
  que ele gerou, pergunta "Por que alterou?" e grava em Programas_CNC\Alteracoes do Administrador.txt: data, número, perfil, material,
  usuário, versão, motivo, bucha, ferramentas, campos preenchidos e as linhas que mudaram ("linha 39: G01 X13.000 → G01 X13.5").
  Programa aberto de arquivo, sem edição ou de outros usuários: não registra. Nenhum programa muda.
- Botão 📝 Alterações (só Administrador): copia o arquivo inteiro para colar na conversa com o Claude.

## 5.254.0 — Teflon abaixo de Ø20: ferramenta interna recua só 1 mm abaixo do menor Ø, em todos os perfis (11/12/2026)
- Usuário (depois do 5.253.0 no PSH 129): "pode colocar esse parâmetro para todos os perfis usinados em teflon" e "só fazer essas
  alterações para medidas abaixo de 20 mm".
- Em PTFE (puro, +BR, +GR, +FV, +CB, +T46, +MOL), em todos os perfis, quando o menor Ø do passe interno é menor que 20: no fim do passe
  a ferramenta interna recua para dentro só até 1 mm abaixo desse Ø (antes 2,5 a 4 mm pela folga de cada ferramenta). Ex. com Ø int. 14:
  arruelas X10 → X13; PSE/PSH/PSR tipo Mastor X11,2 → X12,1. Nunca recua mais do que antes. Ø 20 ou mais, PEEK, UHMW, PU, NBR, POM…
  não mudam. Feito no programa pronto (depois de todas as regras de recuo): tefRecuoInt. Em G91 só muda o recuo seguido de G90.
- PSH 129 (5.253.0): o recuo de 1 mm também fica só para Ø int. abaixo de 20 (qualquer material); de 20 para cima volta aos 4 mm.

## 5.253.0 — DH PSH 129: T2D45 recua só 1 mm abaixo do Ø interno ao sair (11/12/2026)
- Usuário (DH PSH 129 14 x 17,8 x 3): "a D45 está recuando muito ao sair no interno, alterei de 10 para 13".
- PSH 129: no fim do interno (lábio) a T2D45 recua até Ø int. − 1 (era − 4): no 14 x 17,8 sai em X13 (era X10). Parâmetro "Recuo
  interno abaixo do Ø int." agora 1. O PSE 125 (DPR), que usa os mesmos parâmetros, continua com 4. Os outros perfis não mudam.

## 5.252.1 — Administrador: etiqueta EM TESTE volta; sai só a faixa ao abrir o perfil (11/12/2026)
- Usuário: "mas quero que mantenha nos perfis em teste, tire apenas o aviso ao abrir o perfil".
- A etiqueta laranja "EM TESTE" dos perfis (janela de perfis e tela inicial) e o "PERFIL EM TESTE… AVISE O RESPONSÁVEL" na linha do
  programa voltam para todos, como antes do 5.252.0. Para o Administrador sai só a faixa laranja de ATENÇÃO que aparece ao abrir o perfil.
  Nenhum programa muda.

## 5.252.0 — Administrador não vê os avisos de ATENÇÃO / PERFIL EM TESTE (11/12/2026)
- Usuário: "tira para mim esses avisos do administrador" (faixa laranja "ATENÇÃO — PSH 138: PERFIL EM TESTE… AVISE O RESPONSÁVEL").
- Entrou como Administrador: não aparece a faixa laranja de ATENÇÃO, nem "PERFIL EM TESTE" / "AVISE O RESPONSÁVEL" na linha do programa
  (o texto técnico do aviso continua lá, em vermelho). Programador, Operador e Consulta continuam vendo tudo. Erros (faixa vermelha)
  continuam para todos. Nenhum programa muda.
- Usuário: "quero que tire de todos os perfis no administrador" — vale para todos os perfis; a etiqueta laranja "EM TESTE" da janela de
  perfis (e da tela inicial) também some para o Administrador.

## 5.251.1 — ARGUS: sigla entre parênteses do modelo não dá mais aviso de perfil (11/12/2026)
- Usuário: o aviso "O perfil do PDF (PSR 118) não corresponde ao modelo do item no ARGUS (PSR-118 (DR))" aparecia para muitos itens.
- `argus/Argus.ps1` (`ArgusPerfil`): a sigla entre parênteses do modelo não conta mais — "PSR-118 (DR)" = "PSR 118". PSE 108 (DP) e
  PSH 129 (DH) continuam como antes.
- A pergunta "Gravar o PDF no Anexo…" mostra também as medidas da peça da aba Part Seals (as que já eram comparadas: usinagem); a
  descrição do item traz as do alojamento. O aviso de medidas diz "aba Part Seals". Nenhum programa muda.

## 5.251.0 — PSE 102 R: medida dos dois materiais e salvar as duas peças de uma vez (11/12/2026)
- Usuário: "na PSE 102 R quero fazer igual às outras de peça em conjunto: digitar a medida dos dois materiais e já salvar as duas".
- PSE 102 R: campos "Gaxeta: bucha Ø int./ext." e "Anel: bucha / tubo Ø int./ext." (vazio = automática). O anel (peça A) usa a bucha
  dele (antes pegava a digitada da gaxeta).
- 💾 Salvar com a gaxeta escolhida grava a gaxeta (número) e o anel (número + A), programa + desenho de cada um, e imprime os 2,
  como o PSE 102 / PSE 104. "🖨 Imprimir os 2" também no PSE 102 R. Programas com bucha automática não mudam.
- Os outros perfis (PSE 102, PSE 104, PSE 104 R…) não mudam.

## 5.250.1 — Novidades: folha de 11/12 (manhã) (11/12/2026)
- Folha de novidades para os operadores com as mudanças de 5.248.0 a 5.250.0 (PSE 300 e bucha da 2ª peça).

## 5.250.0 — Bucha da 2ª peça volta para a automática em todos os perfis de conjunto (10/12/2026)
- Usuário (depois do 5.249.0 no PSE 300): "sim, corrige todos".
- PSE 102 e PSE 104 (bucha do calço), PSE 138 e PSH 138 (bucha do anel de borracha): a bucha da peça A não é mais guardada ao fechar
  ou trocar de perfil — volta vazia (= automática), como a bucha da peça principal. Nenhum programa muda.

## 5.249.0 — PSE 300: bucha da borracha volta para a automática (10/12/2026)
- Usuário: "a bucha em NBR não está voltando, está ficando a última digitada".
- PSE 300: a bucha do anel de borracha (Ø int. / Ø ext.) não é mais guardada ao fechar ou trocar de perfil — volta vazia (= automática),
  como a bucha do anel de PU. Programa igual.
- Os outros perfis não mudam.

## 5.248.0 — PSE 300: desbaste interno no tarugo e chanfro de trás do PU a 30° (10/12/2026)
- Usuário (18,4 x 25,4 x 4): "diminui o chanfro do PU também, para medidas muito finas ela quase corta a peça no interno, e no tarugo
  não está fazendo desbaste interno".
- Anel de PU: chanfro interno de trás a 30° com o eixo (era 45°; a T1D45 não faz 45° nas costas) — a saída depois do corte entra
  bem menos na parede (no 18,4 x 25,4: 0,35 no raio em vez de 0,6).
- Bucha de tarugo (Ø0): o interno faz os passes retos de desbaste antes do acabamento (mesma regra do PSR 102 / gaxetas: 1º a Ø13,
  depois até ~2 abaixo do acabamento). Antes ia direto para o acabamento.
- Os outros perfis não mudam.
## 5.247.1 — Novidades: folha de 10/12 (tarde) (10/12/2026)
- Folha NOVIDADES para os operadores com as mudanças de 5.241.0 a 5.247.0 (PSE 300, FLANGE, POP-PS-004).
- Nenhum programa muda.

## 5.247.0 — PSE 300: medida da bucha nos campos e borracha com chanfro de trás a 30° (10/12/2026)
- Usuário: "coloca a medida sugerida, campo está em branco … medida do material".
- PSE 300: os campos de bucha (Ø interno / Ø externo) do anel de PU e do anel de borracha mostram a bucha automática que o programa
  vai usar (ex.: 75/90/6 → PU 74 x 94, borracha 56 x 104). Sem bucha na tabela: "sob medida (digite)".
- Usuário: "o NBR está fazendo um chanfro de 45 nas costas, coisa que a D4 não consegue; atualizar para 30 graus". Anel de borracha
  (peça A): chanfro interno de trás a 30° com o eixo (programa e desenho). O anel de PU continua com 45° (faz com a T2D12).
- Os outros perfis não mudam.

## 5.246.0 — PSE 300 novo (PS20I: anel de PU abaulado + anel de borracha) (10/12/2026)
- Usuário: "perfil novo, vai ser o PSE 300 … próximo ao PSE 138, só que PU + NBR" (base Fast Seal PS20I).
- Pistão com 2 peças, como o PSE 138: número = ANEL DE PU por fora, com o externo abaulado (dois arcos e um canal no meio); número + A
  = ANEL DE BORRACHA (NBR) por dentro. Um 💾 Salvar grava os dois, imprime os 2 desenhos e faz o conjunto montado.
- Medidas tiradas do Mastor (DXF de ~80 medidas, conferido com os programas PS20I do W:): Ø, alturas, secções, chanfros e raios do
  abaulado (Claude contexto/pse300-parametros.md). Programa do PU: face T3D3, externo T2D2 com G3/G2 no abaulado (R do arco + 0,4,
  canal R − 0,4), interno T2D12, corte T5D5. Borracha: ferramentas do NBR (como o PSE 138 A). Buchas automáticas: PU_TABELA / ROT_TABELA.
- Fica como PERFIL EM TESTE (aviso para conferir a primeira peça). PSE 138, PSH 138 e os outros perfis não mudam.

## 5.245.0 — FLANGE: montagem no molde em pé (10/12/2026)
- Usuário: "coloca o desenho em pé" (a montagem no molde).
- MONTAGEM NO MOLDE da folha (tela, impressão e PDF) e a imagem do formulário agora com o molde em pé: linha de centro e EIXO à
  esquerda, CAMISA à direita, o flange deitado entre os dois com a altura H e as folgas dos lados. Mesmas medidas de antes.
- Os outros perfis não mudam.

## 5.244.0 — FLANGE: montagem no molde na folha impressa (10/12/2026)
- Usuário: "preciso do desenho na folha que será impresso".
- Na folha do FLANGE (tela, impressão e PDF), no lugar da vista isométrica: MONTAGEM NO MOLDE — camisa em cima com o Ø, eixo
  embaixo com o Ø, o flange no meio com a altura H e as folgas no Ø (sem escala; folgas exageradas). Sai em qualquer Ø (a isométrica
  só ia até Ø100). A nota de baixo diz "Molde e folgas: ver MONTAGEM NO MOLDE" (a nota antiga passava da folha).
- Os outros perfis não mudam (isométrica igual).

## 5.243.0 — POP-PS-004: Como desenhar uma gaxeta no Inventor, nos Documentos (10/12/2026)
- Usuário: "formata esse documento e coloca como POP no Simulador" (Word "Como desenhar uma gaxeta").
- 📄 Documentos ganhou o **POP-PS-004 — Como desenhar uma gaxeta no Inventor** (mesmo modelo dos POP-PS-001 a 003): ler a OP
  (alojamento x peça), referências em raio, aperto e folga pela tabela de tolerâncias (PSH externo / PSE interno sem folga),
  canal (abertura, profundidade, 40°, raio por tangente), formato, chanfros dos lábios (÷ 3) e dos calcanhares (÷ 10), resumo do
  exemplo 50 x 60 x 6 PSH-106, conferência para marcar e botão Imprimir / PDF. 17 figuras do Word em JPEG (o arquivo cresce ~0,75 MB).
- Chanfro do calcanhar do exemplo: o Word dizia 4,75/10 = 0,45; no POP está a conta certa, 0,475 mm × 45°.
- Nenhum perfil / programa muda.
## 5.242.0 — FLANGE: imagem de referência entre os moldes (10/12/2026)
- Usuário: "faz uma imagem dela no meio dos moldes para referência".
- No formulário do FLANGE, acima dos campos: corte com a CAMISA (em cima) e o EIXO (embaixo) do molde, o flange no meio,
  as folgas, Ø CAMISA, Ø EIXO e H (peça). Só no formulário (o desenho não muda). Os outros perfis não mudam.

## 5.241.1 — PSA 108 AÇO passa a se chamar FLANGE (10/12/2026)
- Usuário: "altera o nome para flange".
- Perfil, janela "Escolha o perfil", aba, denominação/dimensões do desenho e pasta: FLANGE (DESENHOS\FLANGE\FLANGE (Ø x Ø x H) nº).
- Mesmo cálculo (molde + folga), mesmo desenho e "Salvar só o desenho". Os outros perfis não mudam.

## 5.241.0 — Perfil novo PSA 108 AÇO: arruela de aço, só desenho, pelo molde com folga (10/12/2026)
- Usuário: "criar um perfil para fazer apenas o desenho · arruela com chanfro com folgas · feita em aço · digitar as medidas
  do molde e fazer uma leve folga no eixo e na camisa para entrar deslizando · a altura que eu digitar é medida de peça".
- Campos: Ø do EIXO e Ø da CAMISA do molde, altura da PEÇA, folga (vazio = automática), chanfros (vazio = 0,2).
- Ø int. = eixo + folga, Ø ext. = camisa − folga. Folga no Ø: 0,1 até Ø70; acima de 70 proporcional (0,1 × Ø / 70) até 0,4.
- Desenho igual ao do PSA 108 (pasta DESENHOS\PSA 108): material AÇO, sem bucha e sem ferramentas do torno, nota com o molde e
  as folgas. Tolerância padrão: Ø int. +0,05/0, Ø ext. 0/−0,05, altura 0/−0,1 (os campos de tolerância mudam).
- 💾 vira "Salvar só o desenho": grava só o PDF (sem .PIT, MCS 500 nem histórico). Número no carimbo/nome = o digitado
  (vazio = "AÇO"); com Cód. interno o pedido ARGUS leva só o Anexo 1. Os outros 49 perfis geram o mesmo programa de antes.

## 5.240.1 — Novidades: folha de 10/12 (manhã) (10/12/2026)
- Folha Novidades das 12h com 5.234.0 a 5.240.0 (corte das arruelas, chanfro do PSH 129, CORTE A-A pela metade, folha em pé,
  cotas do desenho do 3D, PDF COMPLETO). id "2026-12-10-manha-2" (a folha das 7h já usava "2026-12-10-manha").

## 5.240.0 — DH PSH 129: novo chanfro externo padrão pela secção (10/12/2026)
- Usuário: "até 2.65 coloca 0.2 · até 4 coloca 0.3 · acima de 4 coloca 0.5".
- Campo "Chanfro externo" vazio no PSH 129: secção ≤ 2,65 → 0,2; ≤ 4 → 0,3; > 4 → 0,5 (antes: 0,3 até 2,65 e 0,5 acima).
  Valor digitado continua valendo. Só o PSH 129 muda (PSE 125 / DPR igual).

## 5.239.0 — Desenho (folha em pé): vista frontal ao lado do CORTE A-A e DETALHE B grande embaixo (10/12/2026)
- Usuário: "colocar a vista frontal ao lado do corte A-A e descer o detalhe B no lugar da vista frontal" (aprovou o esboço).
- Folha em pé do desenho padrão (arruelas, guias, PSA/PSG, PSO 109, DH/DP…): CORTE A-A em cima à esquerda, VISTA FRONTAL em cima
  à direita e DETALHE B embaixo, centrado, o maior que couber (largura da folha, até 280 de altura). PSO 109 189,87 x 6,99: detalhe
  mais que o dobro. Guia com corte: o quadro "CORTE DA GUIA" fica embaixo do CORTE A-A. A isométrica (Ø ≤ 100) continua no canto livre.
- PSH 110 e PSE/PSH 138 (conjunto montado) e a folha deitada continuam como antes. Programas não mudam.

## 5.238.0 — Desenho: CORTE A-A só com a metade de cima e DETALHE B maior (10/12/2026)
- Usuário: "peças com o diâmetro grande estou achando meio ruim o desenho para enxergar" → "aumentar a escala do detalhe B e nos
  diâmetros colocar só a parte de cima da linha de centro, a de baixo não".
- CORTE A-A (desenho padrão: arruelas, guias, PSA/PSG, PSO 109, DH/DP…): só a metade de cima da linha de centro. A escala dobra;
  a cota de Ø tem uma seta só (da aresta até passar a linha de centro) e continua com o Ø inteiro.
- DETALHE B: na folha em pé, secção baixa e comprida (ex.: guia 150 x 156 x 36) vai para a faixa embaixo do corte com a largura da
  folha — cerca de 3x maior. Secção que já ficava grande (ex.: PSO 109 6,99) continua no lugar de antes. Folha deitada: igual.
- Programas não mudam. Os perfis com desenho próprio (PSE/PSH com lábio, raspadores, desenho do 3D) continuam iguais.

## 5.237.0 — Desenho do 3D: peça maciça (furo cego e ponta de broca) (10/12/2026)
- Usuário: melhorar os desenhos do Inventor, item "peça maciça". O VEDADOR 16 x 23 (46912, furo cego Ø5 com rosca M6) saía
  "Ø0,01 x Ø15,914 x 23" e sem a ponta da broca, e teve que ser feito à mão.
- Leitura do STL: o eixo não é aresta do STL, e os pedaços do contorno que chegam nele (ponta da peça e ponta da broca) ficavam soltos.
  Agora são ligados pelo eixo, e os pontos em cima do eixo ficam em r = 0. Os outros 11 STLs do repositório saem iguais.
- Desenho: peça maciça com o **corte A-A inteiro** (as duas metades, como o TARUGO), **"PONTA DA BROCA 120°"** com chamada (ajustável
  na janela de cotas), cotas da profundidade do furo e da ponta. Carimbo e nome: "Ø16 x 23 · maciço" (pasta com 0 no Ø int., regra do ARGUS).
- **Carimbo com as medidas nominais** da janela de ajustes (5.236.0 só levava ao nome do PDF): Ø int., Ø ext., altura e secção.
- A rosca não vem no STL: escreva em "Cotas / observações a mais" (ex.: ROSCA M6). Programa automático de peça sem face reta continua
  avisando que não dá. Teste dos 49 perfis: nenhum programa mudou.

## 5.236.0 — Desenho do 3D: janela de ajustes das cotas (10/12/2026)
- Usuário: "preciso melhorar os itens de desenho do Inventor", "a maioria que tenho feito estou tendo que mandar para você para poder corrigir"
  (desenho do 3D é sempre peça fora de padrão). As correções à mão mais comuns: tolerâncias, medida nominal no lugar da medida do STL
  (5,445 → 5,5), cota a mais ou a menos.
- Prévia do desenho do 3D (STL / DXF), painel da direita: **✏️ Cotas do desenho (3D)** com todas as cotas (Ø do corte A-A, altura total,
  alturas de cima e de baixo, secção, secção da face, canais, posição dos furos). Em cada uma: **valor** (vazio = o do 3D), **tolerância**
  de cima / de baixo (iguais = ±) e **esconder**. Mais um campo de **cotas / observações a mais** (uma por linha, embaixo da secção) e
  "Limpar ajustes".
- Ø interno, Ø externo e altura total digitados vão também no **nome do PDF / pasta** e no carimbo (o ARGUS confere pelas medidas
  nominais). O programa continua com a geometria do 3D.
- Os ajustes ficam guardados por arquivo: abrir o mesmo STL/DXF de novo traz tudo. Virar a peça mantém Ø, altura total e secção.
- Desenho do 3D sem ajuste: igual a antes. Teste dos 49 perfis: nenhum programa mudou. 3D conferido no navegador (VEDADOR 272 x 291 x 19:
  14 cotas, valores, tolerâncias, cota escondida, observações, nome do PDF e PDF gerado).

## 5.235.0 — Itens com mais de um desenho: PDF COMPLETO com todas as folhas (ARGUS) (10/12/2026)
- Usuário: "como faço para colocar os PDFs de itens com mais de um desenho tudo junto" — no ARGUS (venda futura) são muitos arquivos para
  abrir e acima de dois ele não salva; "quero o individual salvo de cada um na pasta também".
- PSH 110 / PSH 110 30° (conjunto + A + B) e PSE 102 / 104 (R), PSE 120, PSE 138, PSH 138 (peça + A): cada desenho continua no seu PDF e,
  a cada peça salva, a pasta do item ganha **COMPLETO\<mesmo nome>.pdf** com todas as folhas (peça/conjunto, A, B).
- O **Anexo 1 do ARGUS** (pedido e gravação direta) passa a ser esse PDF COMPLETO. O nome é o mesmo da peça (só muda a subpasta), então o
  ARGUS e o Kuru aceitam sem mudança. Código interno digitado só na impressão: refaz o COMPLETO também.
- Nenhum programa mudou (teste dos 49 perfis); junção conferida no navegador (peça + A = 2 folhas, só a peça = 1).

## 5.234.0 — Arruelas: corte desce só 2 mm abaixo do Ø interno (10/12/2026)
- Usuário: "tem algumas peças que está descendo muito o X; o ideal é descer 2 mm abaixo da medida que vai cortar", "no máximo entre 1 a 2", "só as arruelas".
- O corte das arruelas (PSA 108, PSA 108 C/ CORTE, sem perda, PSA 109, 110, 111, Ciclo com chanfro e Ciclo SEM CHANFRO) ia até Ø int − 2,7
  (campo "Faceamento/corte: X abaixo do Dint"). Agora o corte vai até **Ø int − 2** (ex.: Ø 52 → X50 em vez de X49,3). O faceamento continua com o campo (2,7).
- Guias PSG 101/103/104 (que usam o mesmo gerador) e os outros perfis não mudaram.

## 5.233.3 — Novidades: folha de 10/12 (manhã) (10/12/2026)
- Folha NOVIDADES para os operadores com as mudanças de 5.232.2 a 5.233.2 (PSG 104 em Z70, nome do ciclo com o bedame, ✏️ Alterar com bucha mantém o ciclo, PSO 109 grava no ARGUS).

## 5.233.2 — ARGUS: PSO 109 grava (nome do PDF com secção x Ø int.) (10/12/2026)
- Usuário mandou o print: ao salvar o PSO 109 46939 aparecia "⚠ ARGUS: O nome do PDF não confirma as medidas e o número do programa" e nada era gravado.
- O PDF do PSO 109 se chama "PSO 109 (6.99 X 189.87) 46939" (secção x Ø int., só 2 medidas) e a conferência do ARGUS pedia 3 ou 4.
  Agora, só no PSO 109, as 2 medidas viram Ø int. x Ø ext. (int. + 2 secções) x altura (secção) = 189,87 x 203,85 x 6,99 para conferir com o item.
  Se o item no ARGUS estiver cadastrado com outras medidas, o Simulador pergunta sobre o Anexo (como nos outros perfis).
- Os outros perfis continuam exigindo 3 ou 4 medidas no nome. Programas e desenhos não mudam.

## 5.233.1 — Ciclo: BEDAME no nome só quando for diferente de 1 (09/12/2026)
- Usuário: "as peças em ciclo coloca para salvar o bedame que for diferente de 1".
- Bedame 1 (o padrão): nome como antes, **046136 CICLO 4 PÇ**. Outro bedame: **046136 CICLO 4 PÇ BEDAME 1.5**. Programas gerados: nenhum perfil muda.

## 5.233.0 — PSG 104: recuos em Z70 (09/12/2026)
- Usuário: "na PSG 104 tem recuo abaixo de 70 em Z".
- O PSG 104 recuava em Z50 no início (Z0) e depois do interno (troca para o bedame); só o recuo do externo ia a Z70. Agora os dois vão a **Z70** (padrão dos parâmetros 70 e o programa nunca usa menos de 70; Celeron segue em Z100).
- Só o PSG 104 (PSG 101, PSG 103 e PSA continuam iguais).

## 5.232.2 — Ciclo leva a espessura do bedame no nome; ✏️ Alterar com bucha mantém o CICLO (09/12/2026)
- Usuário: "ao salvar no Alterar programa ele me deu o número do programa mas não colocou CICLO DE 4 PÇ sozinho" (mudou peças por ciclo e bedame) e "coloca para colocar a medida do bedame".
- Programa de ciclo (peças por ciclo > 1) de perfil com bedame agora salva como **NNNNNN CICLO N PÇ BEDAME E** (ex.: 046136 CICLO 4 PÇ BEDAME 1.5; com bucha especial: 046136 CICLO 4 PÇ BEDAME 1.5 9X60). Vale no 💾 Salvar e no ✏️ Alterar. Ciclo SEM CHANFRO (sem bedame): igual.
- Teste do ✏️ Alterar com peças por ciclo + bedame mudados (PSA 108, C/ CORTE, SEM PERDA, PSG 101, TARUGO, PSH 124, PSE 108, ciclos): todos saem com o CICLO N PÇ.
- Programa de ciclo (peças por ciclo > 1) com só a bucha trocada ia pelo caminho "só bucha": refazia pela linha de 1 peça do histórico e salvava NNNNNN BIxBO, sem o CICLO (e com 1 peça). Agora refaz pelo perfil com as peças por ciclo e salva como **NNNNNN CICLO N PÇ BIxBO** (ex.: 046136 CICLO 4 PÇ 9X60).
- Programa de 1 peça com só a bucha trocada: igual a antes. Programas gerados: nenhum perfil muda.

## 5.232.1 — Novidades: folha de 09/12 (manhã) (09/12/2026)
- Folha 📰 Novidades de 09/12 (manhã) para os operadores, com as mudanças de 5.224.4 a 5.232.0 (PSA 108 bucha com um Ø e saída do externo afastada, abas de item, tipos de usuário, ✏️ Alterar programa, POPs). PDF em `Novidades para operadores/`. Programas gerados: nenhum perfil muda.

## 5.232.0 — PSA 108: saída do externo afastada da peça (09/12/2026)
- Usuário (PSA 108 220x270x3, bedame 3,2): "o externo no recuo da saída está passando muito perto da peça".
- O externo, depois do chanfro de trás, subia só o recuo (4 no Ø) acima do fim do chanfro (Ø ext − chanfro); com bedame grosso o chanfro em X fica grande e o G0 Z de volta passava a ~0,1 mm da peça (X270.25 na peça Ø270). Agora sobe até Ø ext + recuo (X274) antes de voltar.
- Só o PSA 108 (C/ CORTE, SEM PERDA, PSG, PSA 109/110/111 continuam iguais).

## 5.231.1 — Trenó do Natal não passa mais em cima do Abrir arquivo (09/12/2026)
- Usuário: "desce o trenó para parar de passar em cima do Abrir arquivo".
- Com a linha de abas (5.231.0), o Papai Noel de trenó cruza a tela na altura das abas, abaixo dos botões do topo (Início, Novidades, Entrar, Abrir arquivo). Programas gerados: nenhum perfil muda.

## 5.231.0 — Abas de item: vários perfis abertos ao mesmo tempo (09/12/2026)
- Usuário: "quero poder trabalhar em mais de um item ao mesmo tempo no Simulador, igual é no Mastor, várias janelas de perfil".
- Cabeçalho ganhou uma **linha de abas** (como as janelas de perfil do Mastor): cada aba mostra o perfil + o nº do ✏️ Alterar ou as medidas (Ø int x Ø ext x altura).
- **➕** abre uma aba nova (mesmo perfil, item novo) e já abre a janela "Escolha o perfil" (Operador / Consulta: vai para o Início). Máximo 8 abas.
- Clicar numa aba guarda a atual e devolve a outra como estava: perfil, campos do formulário, campos do desenho, programa (gerado, aberto ou editado), nº do Alterar (e o modo Alterar do Operador), orientação da folha. **✕** fecha a aba (o que não foi salvo nela se perde).
- As abas ficam só enquanto o Simulador está aberto (ao reabrir volta só o item da aba aberta, como antes). Programas gerados: nenhum perfil muda.

## 5.230.0 — POPs da alteração de bucha e de ciclo nos Documentos (09/12/2026)
- Usuário: "faz um POP sobre a alteração da bucha e uma sobre a alteração das peças por ciclo e espessura do bedame e coloca nos documentos do Simulador".
- 📄 Documentos ganhou o **POP-PS-002 — Alteração da bucha de um programa** e o **POP-PS-003 — Alteração das peças por ciclo e da espessura do bedame** (mesmo modelo do POP-PS-001, com as telas do ✏️ Alterar programa, conferência para marcar, problemas comuns e botão Imprimir / PDF).
- Tela inicial: o atalho ✏️ Alterar programa agora diz "Trocar a bucha, as peças por ciclo ou o bedame". Programas gerados: nenhum perfil muda.

## 5.229.1 — ✏️ Alterar: nome certo do perfil (09/12/2026)
- Usuário (print do 000639, PSE 108 DP): "aparece arruela lisa" — a janela do ✏️ Alterar programa mostrava "Programa Arruela ISO" porque o PSE 108 (DP) e o PSE 142 usam o mesmo gerador da Arruela ISO.
- Agora mostra o mesmo nome do botão do perfil (PSE 108 (DP), PSE 142…). Programas gerados: nenhum perfil muda.

## 5.229.0 — ✏️ Alterar programa mais fácil: bucha e ciclo (09/12/2026)
- Usuário: "agora quero deixar mais fácil para eles fazerem as alterações de bucha e de ciclo".
- ✏️ Alterar programa: digita o número → **🔎 Buscar** → aparecem só os campos de **bucha (Ø int. / Ø ext.)**, **peças por ciclo** e **espessura do bedame** que aquele perfil tem, já com os valores com que o programa foi salvo (do histórico). Muda e clica em **Refazer e salvar**.
- Só a bucha mudou: refaz pelo perfil e salva como NNNNNN BIxBO (igual ao "só trocar a bucha" de antes). Ciclo ou bedame mudou: refaz pelo perfil e abre o 💾 Salvar com o mesmo número (perguntas de sempre).
- Programa fora do histórico (feito fora do Simulador): aparecem só os campos da bucha (refaz só o desbaste, como antes). **📂 Todas as configurações** continua abrindo o formulário inteiro.
- Programas gerados: nenhum perfil muda.

## 5.228.0 — Tipos de usuário: cada um vê só o que pode usar (09/12/2026)
- Usuário: "tem como deixar visual apenas o que eles vão poder usar?"
- **Operador**: a tela inicial mostra só Ver programa, Alterar programa, Pastilhas, Abrir arquivo, Desenho do programa, Histórico, Ferramentas, Documentos e RPM (sem Novo programa, Desenho do 3D e a lista de perfis). No formulário some Escolher pela imagem, o passo Perfil e o Desenho do 3D; o 💾 Salvar (e o passo Salvar) só aparece depois de abrir pelo ✏️ Alterar programa.
- **Consulta**: igual ao Operador e ainda sem Alterar programa, Salvar, Copiar p/ MCS 500, passo Salvar, Desfazer ARGUS e baixa/entrada de pastilhas.
- Administrador e Programador: sem mudança. Programas gerados: nenhum perfil muda.

## 5.227.0 — Tipos de usuário: + Operador e Consulta (09/12/2026)
- Usuário: "programador cria, coloca uma operador que só altera" + um nível de consulta ("só olha"); o operador mexe em "diâmetro das buchas e altura dos bedames para ciclos de corte".
- **Administrador**: tudo (igual à 5.226.0). **Programador**: cria programas novos, altera, salva programas e desenhos (igual à 5.226.0).
- **Operador** (novo): só altera programas que já existem — ✏️ Alterar programa (📂 Abrir configurações da peça → muda Ø da bucha, espessura do bedame, peças por ciclo… → 💾 Salvar; ou só trocar a bucha). Salva só com o mesmo número; o 💾 Salvar de um programa novo avisa "só altera". Sem "Novo programa" e "Desenho do 3D" na tela inicial. Dá baixa/entrada nas pastilhas.
- **Consulta** (novo): só olha — abre, simula, vê o desenho e imprime. Sem botões de salvar, Alterar programa, Desfazer ARGUS e baixa/entrada de pastilhas.
- 👤 Cadastrar usuário / Usuários: o Tipo tem os 4 níveis. Usuários antigos continuam como estavam (sem tipo = Programador).
- Programas gerados: nenhum perfil muda.

## 5.226.0 — Tipos de usuário: Administrador e Programador (09/12/2026)
- Usuário: "quero separar por tipos de usuário o simulador, sendo o meu onde pode fazer tudo, e criar alguns para criar programas e fazer alterações".
- **Administrador**: faz tudo — programas, desenhos, ARGUS e os cadastros (usuários, conexão do ARGUS 🔌, buchas adicionadas/removidas, cadastro e fotos das ferramentas, pastilha nova/editar).
- **Programador**: cria, altera e salva programas e desenhos (e grava no ARGUS); dá baixa/entrada nas pastilhas. Os botões de cadastro somem para ele (e, se chegar neles, aparece "Só o administrador pode …").
- 👤 (administrador): "Cadastrar usuário" agora tem o campo Tipo; "Usuários: tipo, senha, remover" lista todos com o tipo para trocar. Sempre fica pelo menos um administrador; ninguém tira o próprio administrador.
- `usuarios.json`: novo campo `tipo` ("adm" / "prog"), gravado junto com o `admin` de antes. Usuários antigos sem tipo: quem era admin (e o MATEUS C.) = Administrador; os outros = Programador. Tipo mudado em outro PC vale ao abrir o Simulador ou o 👤.
- Programas gerados: nenhum perfil muda.

## 5.225.0 — PSA 108: bucha com só um Ø (09/12/2026)
- Usuário: "PSA 108, se eu coloco só o interno ou o externo da bucha ela não entende, preciso colocar as duas medidas".
- Antes: POM / Nylon / UHMW / Celeron / Latão ignoravam o Ø digitado (";BUCHA ----"); PU / NBR / Teflon completavam com o outro lado da bucha automática (ex.: "25X46", bucha que pode não existir).
- Agora (só o PSA 108): o Ø que falta vem da tabela de buchas — a bucha com o Ø digitado mais justa na peça, com 1 mm de folga (ex.: Ø ext. 62 numa peça Ø30 → 22X62); sem bucha assim na tabela, do lado da bucha automática; sem bucha automática (POM, Nylon, Celeron, Latão), a medida da peça (sem desbaste daquele lado). Com os dois Ø ou nenhum: igual a antes. Os outros perfis não mudam.

## 5.224.5 — VEDADOR (16 X 23) 46912: rosca M6 no desenho (09/12/2026)
- Usuário: "faltou colocar a rosca". Filetes da M6 (passo 1, Ø5 → Ø6) desenhados no furo do corte A-A (e na vista isométrica), cota M6 na boca do furo; vista frontal: o arco de 3/4 da rosca (Ø6) saía com o centro deslocado — corrigido; rosca em todo o furo reto (19,3 — o 3D não diz a profundidade). Só o desenho avulso; Simulador e programas não mudam.

## 5.224.4 — Desenho avulso VEDADOR (16 X 23) 46912 (09/12/2026)
- Usuário: "faz para mim esse desenho, não consegui fazer no Simulador, ficou diferente" (TEFLON PURO, cód. 46906, T7D17 / T2D31, rosca M6).
- A peça é maciça (furo cego Ø5 para M6 com ponta de broca): o 🧊 lia como anel ("Ø0,01 x Ø15,914 x 23"). Desenho feito à parte em `Desenhos avulsos/VEDADOR (16 X 23) 46912/` (corte A-A inteiro, Ø16 no canto teórico cone x esfera, R1, SR 9,87, chanfro 0,4 x 45°). PDF e pedido ARGUS gravados no W:. Simulador e programas não mudam.

## 5.224.3 — Novidades: folha de 08/12 (tarde) (08/12/2026)
- Folha 📰 Novidades da tarde com as mudanças de 5.218.1 a 5.224.2 (corte T6D76 acima de 22 mm, Z70 no PSA 108 / PSG 101, Ciclo SEM CHANFRO sem paradas, PSH 110, isométrica com corte, PSO 109, PSH 129). Programas não mudam.

## 5.224.2 — T6D76: G92 volta a subir 2,2 (08/12/2026)
- Usuário: "agora está 4,3, é 3,3". Desfeito o + 3,2 da 5.224.1: com a T6D76 o G92 sobe 2,2 (3,2 da lâmina − 1 da T8D8), como na 5.224.0 — PSA 108 G92 Z1.1 → Z3.3.

## 5.224.1 — T6D76: G92 sobe 3,2 (08/12/2026)
- Usuário: "G92 sobe para 3,2". Corte com a T6D76 (secção > 22, menos PU e NBR): G92 + 3,2 (era + 2,2). O resto da 5.224.0 igual.

## 5.224.0 — secção acima de 22 mm corta com a T6D76 (menos PU e NBR) (08/12/2026)
- Usuário: "peças com secção acima de 22 mm colocar para cortar com a D76, menos PU e NBR".
- Todos os perfis: secção > 22 → a lâmina T6D76 (3,2 mm) no lugar do bedame T8D8 / T6D16 (Celeron também). PU, NBR e Viton (padrão do NBR) continuam como estavam (faca T5D5).
- Mesma conta do bedame 2: 3,2 entre as peças (campo do bedame travado em 3,2) e G92 + 2,2 (3,2 − 1 da T8D8; na 5.224.1 virou + 3,2). Aviso na faixa do gerador.
- Corte que já era com a faca T5D5 em outro material não mudou.


## 5.223.1 — programa e desenho avulsos PSH E (34.92 X 44.52 X 5) 46742 (08/12/2026)
- Usuário: programa e desenho do PSH E pelo DXF do Inventor, TEFLON + BR, cód. 46602, com tolerâncias nos lábios, calcanhares, alturas e secções e cota nas paredes do canal.
- Nova pasta `Programas avulsos/PSH E (34.92 X 44.52 X 5) 46742/` (gerar_programa.js, item.js, LEIA-ME.md e o 046742 antigo guardado). Simulador sem mudança (só a versão).

## 5.223.0 — PSA 108: trocas de ferramenta em Z70 (08/12/2026)
- Usuário: "a PSA 108 também altera o Z para 70 mínimo" (como a PSG 101 da 5.221.0 e o PSA 109 da 5.214.0).
- Antes: Z inicial e afastamento interno em Z50. Agora toda troca de ferramenta do PSA 108 é em Z ≥ 70 (valor maior digitado nos parâmetros continua valendo; o Z100 do 1º afastamento no PU fica).
- Só o PSA 108: PSA 108 SEM PERDA, PSA 108 C/ CORTE, PSG 103/104 e PSA 110/111 geram o mesmo programa.

## 5.222.0 — Isométrica das peças com corte: fenda escura (08/12/2026)
- Usuário: "a isométrica ainda não está legal" (print da guia com corte a 45°: a fenda saía como um risco fino).
- A fenda era clara sobre a parede clara e, inclinada, quase sumia. Agora a boca da fenda sai **escura** na parede de fora e na
  face, por cima de tudo: aparece como um vão atravessando a peça (corte reto ou inclinado).
- Vale para as isométricas com corte (PSG 101 / 103 / 104 e PSA 108 C/ CORTE). Programas não mudam.

## 5.221.0 — PSG 101: trocas de ferramenta em Z70 (08/12/2026)
- Usuário: "ajusta a PSG 101 para o recuo das ferramentas ser de no mínimo 70 mm" (confirmado: em Z, na troca, como o PSA 109 da 5.214.0).
- Antes: T7D7 e T8D8 trocavam em Z50 (a T4D4 já era Z70). Agora toda troca da PSG 101 é em Z ≥ 70 (valor maior digitado nos parâmetros continua valendo).
- Só a PSG 101; os outros perfis geram o mesmo programa.

## 5.220.1 — PSO 109: salvar sem "bucha especial" (08/12/2026)
- Usuário mandou o print: ao salvar o PSO 109 a janela do número dizia "bucha especial: vai salvar como número 3.53x221.84".
- O nome do PSO 109 termina em "secção x Ø int." (ex.: "PSO 109 3.53x221.84") e o salvar lia isso como medida de bucha digitada
  (o mesmo que já tinha sido corrigido no TARUGO na 5.197.2). Agora o PSO 109 salva com o número normal, sem o sufixo.
- Só o PSO 109; programa não mudou.

## 5.220.0 — PSH 110: face da frente da intermediária com o dobro de largura (08/12/2026)
- Usuário: "no PSH 110 estou achando muito pouco o paralelo da face da intermediária" / "paralelo da face externo e interno" / "quero aumentar esse valor, dobrar".
- A face reta da frente da intermediária, de cada lado do entalhe em V, era aperto/2 + 0,25 no raio (≈ 0,5 mm). Agora é o dobro: aperto + 0,5 (≈ 1,0 a 1,4 mm).
- O entalhe de 45° fica mais estreito e mais raso nessa medida. O V de trás não muda: ele entra no entalhe até os flancos encostarem, e a altura de cada peça é recalculada para o conjunto continuar fechando a altura do alojamento (por isso a base e a tampa também mudam de altura).
- Só o PSH 110. O PSH 110 30° e os outros perfis não mudam.

## 5.219.0 — Ciclo SEM CHANFRO: externo e interno sem paradas entre as peças (08/12/2026)
- Usuário: "na PSA 108 várias peças SEM CHANFRO ... no externo e interno cada ponto que coloca a máquina dá uma pensada e dá uma parada".
- O perfil de cada peça era só um "Z-altura" entre dois comentários (INICIO / FIM DO PERFIL PEÇA n); a máquina parava em cada bloco.
- Agora o externo e o interno descem num G1 só, do Z de aproximação até o fim das N peças + a folga
  (ex.: 5 peças × 0,6 + folga 1 → `G1 Z-4 ;(5 PECAS X 0.6 + FOLGA 1)`). O corte segue peça por peça.
- Só o Ciclo SEM CHANFRO; os outros perfis geram o mesmo programa.

## 5.218.1 — PSH 129: sem aviso de bucha no Teflon (08/12/2026)
- Usuário mandou o print do aviso "digite a bucha do PTFE+BR (a automática é da tabela PU)" no DH PSH 129.
- O PSH 129 já punha a bucha automática no Teflon / PEEK (Ø int − 2 × Ø ext + 2) e no NBR / Viton (tabela ROT), mas o aviso
  aparecia em todo material que não fosse PU. Agora só aparece quando o material não tem bucha automática (POM, PEAD, Celeron …).
- Campos da bucha: "vazio = automática" e o texto do campo mostra a automática também no Teflon. Programa não mudou.
- Só o PSH 129 (o PSE 125 / DPR ficou como estava).

## 5.218.0 — Botão 📰 Novidades (folha das atualizações para os operadores) (08/12/2026)
- Usuário: "faz um resumo com as atualizações ... folha bonitinha em PDF ... já acrescenta para termos no Simulador".
- Topo do Simulador: **📰 Novidades** abre a folha A4 do que mudou (Programas / Desenhos / Telas e botões), com **🖨 Imprimir / PDF**
  e lista das folhas antigas. Bolinha vermelha no botão até abrir a folha nova (memória do navegador).
- Folha nova = item novo no começo do `NOVIDADES` (perto do fim do arquivo). Programas não mudam.

## 5.217.0 — PSA 109: T4D4 (e T7D7) direto no desbaste e direto no perfil (08/12/2026)
- Usuário: "agora o erro se repete no interno". Com desbaste interno (PU, NBR, bucha menor que a peça) a T4D4 ia primeiro ao
  Ø interno da peça, descia até o 1º passe e, no fim do desbaste, voltava ao Ø da peça em G0 para subir em G91 até o perfil.
  Agora vai da troca direto ao 1º passe e do último passe direto ao início do perfil. Igual na T7D7 com desbaste externo.
- Só o PSA 109.

## 5.216.0 — Material PEKK virou PEEK (08/12/2026)
- Usuário: "pode alterar o material, o certo é PEEK". Em todo o Simulador (lista de materiais, programa ";MATERIAL: PEEK",
  desenho, gaxetas) o PEKK passa a se chamar PEEK; mesmas ferramentas (as do PTFE+BR).
- Peças guardadas com PEKK (memória do perfil, reabrir, histórico) abrem como PEEK; texto "PEKK" digitado também vira PEEK.

## 5.215.1 — PSA 109: T7D7 sem passar pelo interno da bucha no NBR/Viton (08/12/2026)
- Usuário: "ainda está descendo direto para o diâmetro interno da bucha e subindo" — a 5.214.0 só valia sem desbaste externo.
  Com desbaste externo (NBR, Viton, bucha maior que a peça) a T7D7 ainda ia em G0 até o Ø interno da bucha antes do desbaste e
  voltava a ele depois do desbaste para subir em G91 até o perfil. Agora vai do Ø externo direto ao desbaste e do desbaste
  direto ao início do perfil. Só o PSA 109.

## 5.215.0 — PSE 138: salvar o conjunto não acusa mais "JÁ EXISTE desenho" do próprio número (08/12/2026)
- Usuário: ao salvar a PSE 138 (84 x 101,6 x 8,5) 46888 apareceu "⚠ JÁ EXISTE desenho com essas medidas: 46888" — o aviso
  vinha da peça A (46888A) e da volta ao anel de teflon, que conferiam a pasta DESENHOS logo depois de gravar a 46888.
- No 💾 Salvar do conjunto (PSE 138 / PSE 102 R / PSE 104 R) a conferência fica só antes de gravar a 1ª peça. Programas iguais.

## 5.214.0 — PSA 109: T7D7 direto no externo e trocas em Z70 (08/12/2026)
- Usuário: "está descendo em G0 até o interno e depois sobe para o externo" — com a face feita pela T3D3, a T7D7 ainda ia em
  G0 até o Ø interno (resto do faceamento do PSA 108) e voltava ao externo. Agora vai direto ao início do perfil externo.
- "Recuo de no mínimo 70 mm para troca": todas as trocas de ferramenta do PSA 109 em Z ≥ 70 (antes T3D3 e T8D8 em Z50).
- Só o PSA 109; os outros perfis geram o mesmo programa.

## 5.213.0 — PSH 129: C, D e Descrição voltam ao padrão (08/12/2026)
- Usuário: "O PSH 129 não está voltando as configurações … os campos C e D e a Descrição" — ficavam com o valor da peça
  anterior (ex.: C 1,8 · D 0,5 · VEDADOR).
- Agora, como o chanfro (5.106.0), C e D voltam vazios (= tabela pela secção) e a Descrição volta "DH PSH 129": ao escolher o
  perfil, ao reabrir o Simulador e na peça seguinte depois de salvar. Só o PSH 129; programa não muda.

## 5.212.0 — Colar print também na Visualizar impressão (08/12/2026)
- Usuário: "na janela do desenho não consegui" — o passo **Desenho** abre direto a **Visualizar impressão**, e o botão/Ctrl+V
  da 5.211.0 só existiam na janela do desenho (📐).
- Barra da Visualizar impressão: **🖼 Colar print (Ctrl+V)** e **✕ Tirar print**; Ctrl+V vale nas duas telas.
- Programas não mudam (testar-perfis: 49 perfis, nenhum programa mudou).

## 5.211.0 — Print na folha do desenho (Ctrl+V) (08/12/2026)
- Usuário: desenho para o convencional cotado no Inventor — "não tem como eu tirar um print e colocar esse print na folha?"
  (levar as cotas do Inventor em DXF exige refazer numa folha .idw: o DXF do esboço sai sem as cotas).
- Janela do desenho: **🖼 Colar print (Ctrl+V)** — tira o print (Win+Shift+S) e aperta Ctrl+V na janela (ou clica no botão:
  cola da área de transferência ou escolhe uma imagem). O print entra no lugar das vistas; notas, carimbo e marca d'água ficam.
  Fundo cinza do Inventor fica transparente e a imagem é recortada no desenho. Sai na tela, na impressão e no PDF do W:.
- Vale só para a peça aberta (mesmas medidas); mudou a medida → volta o desenho normal. **✕ Tirar print** volta na hora.
- Programas e desenhos sem print não mudam (testar-perfis: 49 perfis, nenhum programa mudou).

## 5.210.0 — PSR 211: mais aperto no externo (08/12/2026)
- Usuário: "pouco o aperto no externo" do PSR 211 (era 1,0 fixo no Ø em qualquer tamanho).
- Campo "Aperto externo" vazio agora segue: até Ø 150 a mesma tabela do PSH 105 (0,8 até Ø20 · 1,0 até Ø50 · 1,5 até Ø150),
  **1,5** de Ø150 a 250 · **2,0** de 250 a 400 · **3,0** de 400 para cima (valores no Ø). Digitar no campo continua valendo.
- Só o PSR 211: o PSR 212 continua 1,0.

## 5.209.0 — Linhas da secção para o Inventor (DXF) (08/12/2026)
- Usuário: no 3D (STEP) o Inventor não deixou cotar no esboço da peça ("over-constrain… Driven Dimension") — "é melhor gerar só
  as linhas então".
- Botão "Baixar DXF" virou **📏 Linhas p/ Inventor (DXF)**: só as linhas da secção (em cima e embaixo do eixo), linha do eixo e
  os dois círculos da vista frontal. Agora com cabeçalho em mm, perfil sempre fechado e cada lado reto numa linha só (trechos
  alinhados juntos, sem trecho de comprimento zero) — no Inventor: Sketch → Insert → ACAD e cotar ângulos e paralelos.
- Conferido no Inventor 2027: abre e lê todas as linhas e círculos (ex.: PSA 110 16 + eixo + 2; PSE 106 58 + eixo + 2).
  Perfil sem secção própria (Ciclo várias peças) avisa em vez de gerar arquivo vazio. O 3D (STEP) continua no botão ao lado.
- Programas e desenhos não mudam.

## 5.208.0 — 3D da peça para o Inventor (STEP) (08/12/2026)
- Usuário: itens para o convencional precisam de cotas diferentes (ângulos e paralelos importantes) — "me manda o 3D e eu faço
  no Inventor as cotas que faltarem".
- Janela do desenho: botão **📦 3D p/ Inventor (STEP)** salva `<peça>.stp` com a peça como SÓLIDO (meia secção do perfil girada
  360°): reta em Z = cilindro, face = plano, chanfro = cone — arestas exatas, o Inventor cota Ø, alturas e ângulos direto.
  Z0 = face da frente. Furos radiais e rosca (só desenho) não entram; arcos do perfil vêm em trechos retos (cones curtos).
- Conferido no Inventor 2027: os 48 perfis com secção abrem como 1 sólido, volume igual à conta (Pappus) em todos. Perfil sem
  secção própria (Ciclo várias peças) avisa em vez de gerar.
- Programas e desenhos não mudam.

## 5.207.0 — PSG 104: rosca na vista isométrica (08/12/2026)
- Usuário: "na vista isométrica não saiu a rosca".
- A VISTA ISOMÉTRICA do PSG 104 com rosca usa o perfil com os filetes no furo (dente em V a cada passo, entre os chanfros do
  interno; no máximo 30 na vista): os anéis da rosca aparecem por dentro da peça.
- Só o PSG 104 com o campo Rosca preenchido; programas não mudam (testar-perfis: 49 perfis, nenhum programa mudou).

## 5.206.0 — PSG 104: filetes da rosca desenhados (08/12/2026)
- Usuário: "ficou apenas o risco, não fez o desenho da rosca" (5.203.0 só punha um traço fino no Ø maior).
- CORTE A-A (em cima e embaixo) e DETALHE B agora desenham os filetes: dente em V a cada passo, do furo (Ø int.) até o Ø maior,
  entre os chanfros do interno. Passo = o digitado (M30 x 1,5); só "M30" = passo grosso ISO; filete pequeno demais na escala do
  corte = desenha 1 a cada 2 (só a aparência). Vista frontal, chamada e nota continuam como na 5.203.0.
- Só o PSG 104 com o campo Rosca preenchido; programas não mudam (testar-perfis: 49 perfis, nenhum programa mudou).

## 5.205.0 — Desenho do 3D: furo passante dos dois lados na isométrica (08/12/2026)
- Usuário: "o furo ficou só de um lado na isométrica" (BUCHA 27 x 32 x 39,75 - 35823, furo Ø6,5 passante).
- A saída do outro lado do furo passante aparece na parede de dentro, vista pela boca da peça (recortada pelo Ø interno da boca).
- Só afeta desenhos do 3D com furo radial; programas não mudam.

## 5.204.0 — Desenho do 3D: furo radial na vista isométrica (08/12/2026)
- Usuário: "na vista isométrica não saiu o furo" e "com o detalhe do furo na isométrica deixa ela sem corte" (BUCHA 27 x 32 x
  39,75 - 35823, furo Ø6,5 passante).
- Peça do 3D com furo radial: a isométrica sai INTEIRA (sem o recorte de 1/4) e mostra o furo na parede de fora, no ângulo
  mais de frente para quem olha, na posição do comprimento igual à do 3D. As outras peças seguem com o recorte de 1/4.
- Só afeta desenhos do 3D com furo radial; programas e demais desenhos não mudam.

## 5.203.0 — PSG 104: rosca no interno, só no desenho (08/12/2026)
- Usuário: "tenho dois itens para fazer no perfil PSG 104 mas eles têm rosca no interno" / "quero só fazer o desenho, o programa já temos".
- Campo novo só no PSG 104: "Rosca no interno, só no desenho (ex.: M30 x 1,5 · vazio = sem rosca)". Vazio = desenho igual ao de antes.
- Com rosca: Ø maior da rosca em traço fino no CORTE A-A e no DETALHE B, 3/4 de círculo fino na VISTA FRONTAL, chamada "Rosca M30 x 1,5"
  e na nota "Rosca interna … (Ø int. = furo da rosca)". Ø maior tirado do "M30"; sem "M", Ø int. + 1,08 × passo.
- O programa não muda (testar-perfis: 49 perfis geraram, nenhum programa mudou).

## 5.202.0 — Desenho do 3D: furo radial (08/12/2026)
- Usuário: "mas eu preciso do furo de 6,5" (BUCHA 27 x 32 x 39,75, 35823, furo Ø6,5 passante a 6,5 da face).
- O STL agora é lido também nos furos radiais (vértices que não dão a volta na peça, com largura no eixo igual à largura em volta): Ø, posição e quantos.
- CORTE A-A: parede aberta no furo (em cima; embaixo também quando é passante), linha de centro, cota da face mais perto até o centro e chamada "FURO Ø 6,5 PASSANTE" (ou "FURO Ø…", "2 FUROS Ø…") para fora da peça, dentro da moldura. SECÇÃO ampliada também abre a parede; VISTA FRONTAL mostra o furo tracejado (o 1º em cima, no plano do corte). Inverter a peça leva o furo junto.
- Os outros 11 STL do repositório: nenhum furo achado, desenho igual. Programas não mudam.

## 5.201.0 — Desenho do 3D: corte fora de furos radiais (08/12/2026)
- Usuário: "acabei de tentar fazer o desenho deste item e não deu certo" (BUCHA 27 x 32 x 39,75, 35823, com furo radial Ø6,5). O plano do corte caía em cima do furo e a secção saía um trapézio de 32,6 em vez do tubo de 39,75.
- O corte do STL agora é feito em 12 ângulos e vale a secção que mais se repete (a da revolução; furos, rasgos e chatos ficam fora). Quando a do ângulo de antes já é a da maioria, sai igual.
- STL do repositório: 10 de 11 iguais; o VEDADOR 400 x 430 x 21 (46504) ganhou o canto interno de trás (Ø399 no fim da peça) que faltava. O furo radial não é desenhado (o desenho do 3D é só a revolução). Programas não mudam.

## 5.200.0 — Teflon: faca T5D5 só até 2 mm de secção (PSA 108 até 3) (08/12/2026)
- Usuário: "problemas nos cortes de peças em Teflon entre 2 e 3 mm de secção — até 2 mm pode manter a faca T5D5, acima de 2 mm bedame T8D8; se o perfil for PSA 108, até 3 mm T5D5".
- PTFE (puro, +BR, +GR, +FV, +CB, T46, MOL) e PEKK: corte com a faca T5D5 F0.22 só com secção de 1 a 2 mm; acima de 2 mm volta ao bedame T8D8 (antes a faca ia até 3 mm em todos os perfis).
- PSA 108 (e PSA 108 sem perda, c/ corte e ciclo sem chanfro) continua com a faca até 3 mm. PU, NBR e os outros materiais não mudam.

## 5.199.4 — PSH 138: texto do conjunto montado abaixo da peça (08/12/2026)
- Usuário: "sim, no PSH 138" (mesmo ajuste da 5.199.3). PSH 138: "CONJUNTO MONTADO", haste e "este desenho" começam 20 abaixo do ponto mais baixo dos dois anéis (o anel de teflon desce abaixo do Ø da haste). Programas não mudam.

## 5.199.3 — PSE 138: texto do conjunto montado abaixo da peça (08/12/2026)
- Usuário: "quero abaixar a escrita, está na frente da peça" (alojamento 115 x 126 x 3,2). O anel de borracha desce abaixo do Ø do fundo do alojamento e o texto "CONJUNTO MONTADO" (com o alojamento e "este desenho") ficava em cima dele.
- PSE 138: o texto começa 20 abaixo do ponto mais baixo dos dois anéis. Programas não mudam; PSH 138 e os outros desenhos iguais.

## 5.199.2 — PSE 138 (anel de Teflon): externo e interno param logo depois do bedame (08/12/2026)
- Usuário: "ainda está maior" (depois da 5.199.1). O externo e o interno iam 1,65 além da peça (Z−8,85 numa peça de 7,2) com bedame de 1 mm: entravam ~0,6 na peça seguinte.
- PSE 138 com bedame T8D8: os chanfros de trás seguem só 0,4 além do corte e o contorno termina ali (Z mais fundo = altura + 1,08; 75/90/7,5 → Z−8,283). O G92 volta à regra normal (15 + Z mais fundo + 0,15 → Z23,433 = 0,23 de face; era Z24,000 = 0,8). Borracha, PSH 138 e os outros perfis não mudam.

## 5.199.1 — PSE 138 (anel de Teflon): intervalo do G92 sem sobra em Z (08/12/2026)
- Usuário: "PSE 138 está com muito desbaste em Z no Teflon+Bronze, está quase 0,6 a mais".
- O intervalo era 15 + Z mais fundo do contorno + 0,15, e o contorno passa 1,65 além da peça (chanfros de trás): sobravam 0,8 mm para a face (ex.: 75/90/7,5 → G92 Z24,000).
- PSE 138 com corte no bedame T8D8: G92 Z = 15 + altura do anel + bedame 1 + 0,2 de face (75/90/7,5 → G92 Z23,400). Anel de borracha (faca T5D5), PSH 138 e os outros perfis não mudam.

## 5.199.0 — Desenho do 3D: canal do lado de dentro cotado como no DXF (07/12/2026)
- Usuário mandou o DXF do Inventor com o canal cotado "2 · 6 · 5,5" e o Simulador mostrava "2" e "8" (as duas paredes medidas da face), sem a profundidade.
- Na SECÇÃO do desenho puxado do 3D, canal no lado de dentro (fundo reto entre duas paredes que descem até o Ø interno): posição da 1ª parede a partir da face (2), a LARGURA do canal na mesma linha (6) e a PROFUNDIDADE dentro do canal (5,5).
- Peças sem esse canal saem iguais; programas e perfis não mudam.

## 5.198.1 — PSA 108: intervalo (G92) acompanha o bedame (07/12/2026)
- Usuário: "aumentando o bedame precisa aumentar o intervalo".
- PSA 108 com bedame diferente de 1 mm: o G92 Z passa a ser bedame + 0,1 (bedame 1,5 → G92 Z1.6; antes ficava Z1.1). Se o "Valor do G92 Z" foi mudado à mão (diferente de 1,1), vale o digitado.
- Com bedame 1 mm sai igual a antes; os outros perfis não mudam.

## 5.198.0 — PSA 108 com bedame de 1,5 mm (07/12/2026)
- Usuário: "preciso fazer um programa para várias peças na PSA 108 com um bedame de 1.5". Bedame de 1,5 fica na mesma T8D8.
- O campo "Espessura do bedame" do PSA 108 aceita de 0,8 a 1,5 mm (antes 0,8 a 1; acima de 1 dava "AVISE O RESPONSÁVEL"). O passo entre as peças e o corte usam a espessura digitada; a linha da ferramenta mostra NOSEW 1.5.
- Com o padrão (1 mm) o programa sai igual a antes. Os outros perfis que usam a mesma rotina (PSA 108 SEM PERDA, PSA 108 C, PSA 109/110/111, PSG, Programa Arruela) não mudam.

## 5.197.2 — TARUGO: não é mais "bucha especial" ao salvar (07/12/2026)
- Usuário: ao salvar o tarugo aparecia "bucha especial: vai salvar como número 7x10", mas a bucha não era especial.
- O nome do tarugo já é "TARUGO 7x10" (Ø x altura) e o Simulador lia esse "7x10" como sufixo de bucha digitada à mão. No TARUGO isso não acontece mais: salva como "046863.PIT" (só o número), como os outros perfis com bucha da tabela.
- Programas e desenhos não mudam; os outros perfis salvam igual.

## 5.197.1 — TARUGO grava no ARGUS (Ø interno 0 no nome do PDF) (07/12/2026)
- Usuário: ao salvar o tarugo 46862 10x10 aparecia "⚠ ARGUS: O nome do PDF não confirma as medidas e o número do programa" e nada era gravado.
- O PDF do tarugo se chama "TARUGO (0 X 10 X 10) 46862" (peça maciça, sem interno) e a conferência do ARGUS recusava qualquer medida 0. Agora o 1º número (Ø interno) pode ser 0; Ø externo e altura continuam tendo que ser maiores que 0. Item do ARGUS com o interno vazio também confere com o 0 do tarugo.
- Programas e desenhos não mudam.

## 5.197.0 — Programa pelo 3D / DXF: desbaste até 8 no Ø por passe (07/12/2026)
- Usuário (PSR E 56,8 x 71 x 9, DXF): "achei que está com muito passe o programa" → "Sim, 8 no Ø".
- `prog3DBuild`: desbaste por níveis até **8 no Ø** por passe (era 4); POM e Ø int < 20 continuam com 4. Pedaço de nível que o contorno já tira sozinho (no máx. 8 no Ø do passe anterior, contado só na peça, Z ≤ 0) não vira passe. Passes e acabamento terminam em **Z −(altura + bedame)** (era −altura − 1,65).
- PSR E em PU (bucha 50 x 72): interno de 5 para 2 passadas (contorno + acabamento) e externo de 5 para 2; fim em Z−10. Com bucha 40 x 94 (PTFE) os níveis continuam (94 → 87,1 → 80,2 → 73,4).
- Só o programa feito pelo 3D/DXF muda; teste dos perfis: os 49 perfis iguais.

## 5.196.1 — TARUGO: corte A-A com o chanfro a 45° (07/12/2026)
- Usuário: no CORTE A-A do desenho do tarugo o chanfro não aparecia a 45°.
- O corte usava uma escala no comprimento e outra no diâmetro (a peça ficava esticada). No TARUGO agora é a mesma escala nos dois sentidos, e o corte mostra a peça inteira (as duas metades, como a cota de Ø).
- Só o desenho do TARUGO muda; programas e os outros desenhos não mudam.

## 5.196.0 — Chrome não pergunta mais "Salvar senha?" no Simulador (07/12/2026)
- Usuário: aparecia a janela "Salvar senha?" do Chrome, com um número do formulário (ex.: 190,5) no lugar do usuário.
- Os campos de senha do login (entrar / primeiro acesso) e da 🔌 Conexão com o ARGUS viraram campo de texto mascarado (continua mostrando •••); o Chrome não os trata mais como senha de site. A senha continua sendo conferida e guardada como antes.
- Programas e perfis não mudam.

## 5.195.0 — POM e PEAD com secção acima de 7 mm: corte com metade da rotação (07/12/2026)
- Usuário: "alterar o corte para POM e PEAD secção acima de 7 mm diminuir o RPM igual fazemos no Celeron".
- POM e PEAD (Nylon / PEAD) com secção > 7 mm: depois de chamar a ferramenta de corte entra `G97 S` com metade da rotação (`;(POM: METADE DA ROTACAO NO CORTE)` / `;(PEAD: ...)`) e antes do G92 volta à rotação normal — a mesma regra do Celeron. Secção até 7 mm: como antes.
- Tabela de RPM (⚙️) cita POM / PEAD. Os outros materiais não mudam.

## 5.194.0 — Ciclo SEM CHANFRO com 1 peça: intervalo G92 Z1.1 (07/12/2026)
- Usuário: "quando for selecionado para fazer apenas 1 pç manter o intervalo em 1.1".
- Ciclo arruelas várias peças SEM CHANFRO com 1 peça por ciclo sai com `G92 Z1.1` (o 0,4 padrão continua para 2 ou mais peças). Se o campo do G92 for digitado com outro valor (diferente de 0,4), vale o digitado.
- Só o SEM CHANFRO muda.

## 5.193.0 — TARUGO: chanfro sugerido no campo e no desenho (07/12/2026)
- Usuário: "o chanfro sugerido não está aparecendo e o desenho parece o chanfro diferente".
- Campo "Chanfro externo 45°" vazio mostra a sugestão (ex.: "sugestão: 1,00" — 10 % da altura, de 0,2 a 1, a regra do PSA 108).
- Desenho: chamada "1 x 45°" nos dois chanfros da secção ampliada (o padrão do desenho avulso não cotava chanfro, então o desenho ficava sem o valor). Os dois chanfros são do mesmo tamanho (frente e trás), como no programa.
- Só o TARUGO muda; teste dos perfis: os outros 48 perfis iguais.

## 5.192.0 — Perfil TARUGO (peça maciça, sem interno) no grupo Arruelas (07/12/2026)
- Usuário: "faz um perfil chamado TARUGO onde não teremos interno, apenas externo e altura, e coloca no grupo de arruelas".
- Campos: material, Ø externo, altura, chanfro externo 45° (vazio = sugestão do PSA 108), Ø do tarugo (vazio = automático), RPT N0, peças por ciclo, bedame e nome. Sem interno e sem "Ordem externo / interno".
- Programa (absoluto, regras do PSA 108 sem o interno): faceamento até passar do centro (X−1), desbaste externo (máx. 8 no Ø, acabamento 2), acabamento com chanfro 45° na frente e atrás (G42; os chanfros de peças seguidas se encontram no meio do corte), corte até o centro, G92 / RPT como o PSA 108. Ferramentas pelo material como as arruelas (PU T2D2; Celeron T2D54 / T6D16 com metade da rotação no corte). PU / NBR / Viton com 1 peça cortam com a faca T5D5; com várias peças, bedame + o aviso de sempre. A secção do corte é o raio: acima de Ø29,6 corta com a T6D16 (bedame 2, G92 +1), menos PU / NBR / Viton com faca.
- Tarugo automático: PU pela tabela (só tarugos, sem furo), NBR / Viton pela ROT, outros Ø + 2.
- Desenho no padrão do desenho avulso (Ø no corte A-A, secção ampliada, isométrica); carimbo "TARUGO Ø30 x 10", sem Ø interno.
- Teste: PU Ø30 x 10 (tarugo Ø35, T2D2 / T5D5), PTFE+BR Ø50 (T6D16, G92 2,1), Celeron Ø40, NBR Ø60 (faca), POM Ø20 (T8D8), PU 3 peças (bedame + aviso); desenho sem erro. Teste dos perfis: os outros perfis geraram o mesmo programa.

## 5.191.0 — Vista isométrica das peças com corte mostra só o corte (07/12/2026)
- Usuário: "veja para os itens que temos corte mudar a vista isométrica para ficar apenas o corte".
- PSG 101, PSG 103, PSG 104 e PSA 108 C/ CORTE (com corte): a isométrica mostra a peça **inteira**, sem o recorte de 1/4, só com a **fenda do corte** na frente, inclinada no ângulo do corte (90° = reto). Fenda = serra 1,8 mm (corte sem perda: 0,5 mm), no mínimo 3% do Ø externo para aparecer no desenho. Sem corte e os outros perfis: igual a antes.

## 5.190.0 — Tela própria da peça do 3D / DXF, com o programa no simulador antes de salvar (07/12/2026)
- Usuário: "a tela que aparece no programa é de um outro perfil, precisamos criar uma tela para esses casos" e "preciso visualizar o programa antes de salvar igual o resto dos outros perfis".
- Abriu um DXF/STL no 🧊 → o painel "Gerar programa" troca o formulário do perfil pela **tela da peça do 3D**: perfil da peça (com a face Z0 marcada), Ø int x Ø ext x altura, **Material**, **Frente da usinagem (Z0)** e **Bucha** (vazio = automática). O programa é gerado na hora e aparece no simulador (mudou um campo = gera de novo), com a bucha, as ferramentas e os avisos na tela. Sem material (ou erro) o simulador fica vazio — não mostra mais o programa de outro perfil.
- Botões: **💾 Salvar programa + desenho** (a janela de dados já vem com "Gerar o programa também" marcado, a frente e a bucha da tela → .PIT, MCS 500, histórico, PDF e ARGUS), **👁 Ver desenho** e **⬅ Voltar aos perfis**. Os passos Medidas / Desenho / Salvar do topo usam a peça do 3D. Na tela do 3D somem os botões que salvavam / desenhavam o perfil antigo. Escolher um perfil ou abrir um programa sai da tela do 3D.
- Teste: VEDADOR (DXF) em PU (T2D2 / T2D12 / T5D5, aviso do rebaixo interno) e PTFE+BR frente da esquerda com bucha 50 x 95 (T7D7 / T4D4 / T8D8); janela de salvar com bucha e frente da tela; teste dos perfis: os 48 perfis geraram o mesmo programa.

## 5.189.0 — Opção de gerar o programa a partir do desenho do 3D / DXF (07/12/2026)
- Usuário: "agora quero que tenha uma opção para gerar o programa se necessário também".
- Janela de dados do desenho (💾 Salvar no W:): **"Gerar o programa também (Fagor + MCS 500)"**, com a **frente da usinagem (Z0)** (face da direita ou da esquerda do desenho) e a **bucha** (vazio = automática pelo material). Marcado: gera o programa, abre no simulador, mostra os avisos e pede OK; grava `NNNNNN.PIT` (Programas_CNC), `NNNNN.txt` (MCS 500) e o histórico; o desenho e o ARGUS vão com o programa. Nº do programa vazio = próximo livre.
- `prog3DBuild` (1 operação): face; externo e interno com desbaste por níveis (máx. 4 no Ø), entrando pelo que o nível anterior já tirou, + passe de contorno (acabamento + 1 no Ø) + acabamento pela ponta da ferramenta (tipPath R0,4); bedame T8D8 (1 mm, referência = lado da frente da lâmina) nas paredes viradas para trás — o externo desce a 45° atrás delas (regra do 46399); corte na face de trás; G92 = 15 + Z máximo + 0,15. Ferramentas por material como os anéis (pse138Tools): PU T3D3 / T2D2 / interno pelo Ø (T4D14 / T1D45 / T2D12) / faca T5D5; NBR e Viton faca T5D5; PTFE, POM, PEAD… T7D7 / T4D4 (T2D14 / T2D45) / bedame T8D8. Bucha: PU pela tabela (só com furo), NBR/Viton pela ROT, Teflon e plásticos Ø ± 2; nenhuma serve = tubo sob medida. G0 só no ar (andando pelo Ø seguro: bucha + 2 por fora, furo − 1 por dentro); faca/bedame aproximam a Ø + 10. Interno antes do externo pela regra do sobremetal (< 2 no Ø).
- Avisos (no programa como ";ATENCAO:" e na tela): canal/degrau na face da frente ou de trás (precisa ferramenta de forma / 2ª operação), interno com rebaixo pelas costas acima de 30° (fica material), rampa de mais de 45° virada para trás (o bedame deixa degraus), canal mais estreito que o bedame, bedame em PU/NBR, tubo sob medida. Não faz: Celeron, tarugo (bucha sem furo).
- Teste: VEDADOR 55,95 x 87,12 (DXF) em PU frente da direita → face, T2D2 por níveis + contorno, T2D12, corte T5D5, G92 26,2, aviso do rebaixo interno de 40°; frente da esquerda e PTFE+BR com bedame na parede e aviso da rampa; 46399 em PEAD com bucha 31 x 62 → bedame com 2 mergulhos até Ø48 na parede de Z −7 (como o programa aprovado); 46310, PSH 107 E, 46498, 46569 com os avisos certos. Salvar com pastas simuladas: grava .PIT, MCS 500 e histórico. Teste dos perfis: os 48 perfis geraram o mesmo programa.

## 5.188.0 — Desenho a partir do DXF do esboço do perfil (07/12/2026)
- Usuário: tentou abrir "VEDADOR (55.95 X 87.12 X 9.39).dxf" no 🧊 e deu "não é STL". Agora o 🧊 Desenho do 3D (botão, cartão da tela inicial e arrastar) aceita **.dxf** além de .stl.
- No Inventor: botão direito no esboço do Revolve → Exportar esboço como → DXF. Vêm as medidas EXATAS do esboço (sem facetas), com raios e arcos verdadeiros.
- `dxfProfile`: lê LINE, ARC, LWPOLYLINE e POLYLINE/VERTEX (bulge = arco); ignora linhas tracejadas (construção, DASHED/HIDDEN…); a linha de centro (CHAIN/CENTER) é o eixo (sem ela, o X do esboço). Linhas que se cruzam ou se sobrepõem (ex.: chanfro desenhado por cima do canto, como no DXF do VEDADOR) viram um mapa de regiões e o perfil é a maior região fechada. Depois segue o mesmo desenho do 3D (padrão de cotas, alturas da face, secção de trás, isométrica, janela de dados antes de salvar, ARGUS).
- Secção da face de trás: canto com chanfro mede até o Ø (a outra ponta do chanfro), não até a ponta do chanfro na face — no VEDADOR, 13,395 como no Inventor (e não 13,106). Nos STLs avulsos ela passou a dar valores redondos (46310 2,7; PSH 107 E 4,9; 46498 7; 46399 3,5).
- Canal aberto na face: o contorno do canal é o caminho que fica entre as duas bordas (antes, o com menos pontos — errava quando o resto do perfil tinha arcos).
- Teste: DXF do VEDADOR 55,95 x 87,12 x 9,39 → Ø 60,33 · 83,57 · 87,12 · 55,96 · 69,85 · 72,122, alturas 3,38 · 5,16 · 9,4, 6,83, secção de trás 13,395, Secção 15,58 (igual ao STL e ao Inventor, agora com o chanfro 0,5 x 30° de trás); DXF de teste com ARC + LWPOLYLINE com bulge (canal R0,5 na face) → Ø20 x Ø30 x 6, canal 0,5 com bordas Ø24 / Ø26. STLs avulsos sem erro. Teste dos perfis: os 48 perfis geraram o mesmo programa.

## 5.187.0 — Desenho do 3D: uma janela com os dados antes de salvar (07/12/2026)
- Usuário: "preciso que antes de salvar pergunte cód., programa, material — senão preciso alterar tudo na folha antes de salvar" (e "não vou fazer o programa, quero apenas o desenho" + "preciso salvar o PDF no cadastro").
- Desenho do 3D: 💾 Salvar no W: e 🖨 Imprimir abrem uma janela só com **Família / pasta**, **Nº do programa** (vazio = sem programa), **Cód. interno** (vazio = não grava no ARGUS), **Material** e **Desenhado**, já preenchida com o que estiver na folha. OK põe tudo no carimbo (e nos campos do desenho) e segue: salva o PDF no W: e, com Cód. interno, grava o PDF no cadastro do item no ARGUS na hora. Cancelar não salva nada. As perguntas soltas (família, programa, cód.) saíram do desenho do 3D; o Desenho do programa continua como estava.
- Teste: janela abre no Salvar; Cancelar devolve sem salvar; OK com 46861 / 45999 / "pu 95 shore azul" / "mateus c." leva PROGRAMA, CÓD., MATERIAL (maiúsculo) e DESENHADO para o carimbo. Teste dos perfis: os 48 perfis geraram o mesmo programa.

## 5.186.0 — Desenho do 3D: alturas medidas da face e secção de trás (07/12/2026)
- Usuário (VEDADOR 55,95 x 87,12 x 9,39): "faltou a cota da secção de trás e a altura do meio da peça". No desenho do Inventor dele: 3,38 · 5,16 · 9,4 medidas da face de trás e 13,395 na face de trás; o Simulador dava a cota corrida 3,38 · 1,78 · 4,24 (o 5,16 só somando) e só a secção total.
- Desenho do 3D: as alturas agora saem **medidas da face de trás** (cotas empilhadas, a de cima de todas é a largura total), em cima para o contorno de fora e embaixo para o de dentro — como a regra das alturas "medidas da face" do PSR 212 (5.83.0). E a **secção da face de trás** (espessura radial na face) à esquerda da peça, quando é diferente da secção total.
- VEDADOR 55,95 x 87,12: 3,38 · 5,16 · 9,4 em cima, 6,83 embaixo, 13,395 à esquerda e Secção 15,58 à direita. 46310, ANEL TC 29915, PSH 107 E, VEDADOR 46498 / 46399 / 46569 sem erro e nada fora da folha. Desenho do programa não muda. Teste dos perfis: os 48 perfis geraram o mesmo programa.

## 5.185.0 — Desenho do 3D: Ø exatos e sem cotas a mais (07/12/2026)
- Usuário (VEDADOR 55,95 x 87,12 x 9,39, STL "CONF AMOSTRA"): "tem algumas cotas que não têm necessidade e alguns valores estão com décimos errados no diâmetro". Inventor: Ø87,12 · 83,57 · 69,85 · 60,33 · 55,96; o Simulador dava 87,178 · 83,508 · 60,276 · 55,906 (±0,06), mais Ø57,68 e cotas 1,529 / 1,041 que não existem.
- Causa dos décimos: o centro da peça era o meio da caixa do STL; em STL de resolução baixa (~50 lados no círculo) ele sai ~0,03 deslocado. Agora o centro vem do ajuste de círculo dos anéis de vértices — Ø saem iguais ao modelo (o VEDADOR acima dá exatamente 87,12 · 83,57 · 69,85 · 60,33 · 55,96; ANEL TC 22,8 x 50,5 em vez de 22,778 x 50,536; VEDADOR 46498 Ø28 · 42 · 46 em vez de 28,008 · 42,026 · 46,026; o 46310 dá 9,6 x 16,7 — os ",006" do desenho de 17/11 eram esse erro).
- Cotas a mais: pontos que o corte cria no meio das faces inclinadas (o plano cruzando a diagonal das facetas) — como todo canto real de peça de revolução é um anel de vértices, ponto do corte longe de qualquer anel sai do contorno. E também: ponta de rampa que encosta em raio (fundo de canal) não leva Ø, e degrau a menos de 0,3 mm (ou 6 % da largura) da face é quebra-canto e não entra na cota corrida.
- Largura total da secção mais alta no desenho do 3D (não encavala com a cota corrida em peça alta e estreita).
- Conferido: VEDADOR 55,95 x 87,12 (Ø iguais ao Inventor; cota corrida 3,38 · 1,78 · 4,24 / 6,83 · 2,57), 46310 (mesmas cotas do aprovado, 10 Ø), ANEL TC 29915, PSH 107 E, VEDADOR 46498 / 46399 / 46569 sem erro. Desenho do programa não muda. Teste dos perfis: os 48 perfis geraram o mesmo programa.

## 5.184.0 — Desenho do 3D com as cotas no padrão aprovado (NBR 10126) (07/12/2026)
- Usuário: "precisamos melhorar as cotas em relação à norma, algo que já tínhamos falado, e replicar no desenho que foi puxado [do 3D]". O botão 🧊 Desenho do 3D ainda saía no modelo antigo (Ø com chamada na secção, chanfros "0,5 x 45°", raios, "… com o eixo"); o padrão aprovado em 19/11 (VEDADOR 46310 / 46707) era feito à mão em cada avulso.
- Agora o desenho do 3D sai sozinho no padrão: **todos os Ø só no CORTE A-A** (os do lado de trás à esquerda, os da frente à direita, o menor perto da peça, espaço 20 entre cotas; se um lado não cabe, o maior passa para o outro); **SECÇÃO ampliada** só com o contorno, a largura total, a **cota corrida do contorno de fora em cima e do de dentro embaixo** (só degraus e rampas do contorno; chanfro e canal de face ficam fora), a **profundidade dos canais abertos nas faces** e a **"Secção"** — sem Ø, chanfros, raios nem ângulos. Ponta de rampa que encosta em chanfro não leva Ø; as bordas dos canais das faces levam.
- Conferido com o STL do 46310: cotas corridas 0,8 · 1,5 · 2,2 · 1,5 e 1,5 · 3 · 1,5, canais 0,9 e 1,4, Secção 3,55 e 10 Ø no corte (iguais ao aprovado). Outros 5 STLs avulsos (ANEL TC 29915, PSH 107 E 46356, VEDADOR 46498 / 46399 / 46569): sem erro e nada fora da folha.
- O "Desenho do programa" não mudou (mesmo SVG da versão anterior em PSH 106, PSR 212, PSA 108 e PSE 127). Teste dos perfis: os 48 perfis geraram o mesmo programa.

## 5.183.0 — "Desenho do 3D (Inventor)" na tela inicial (07/12/2026)
- Usuário: "onde ficou o desenho que mando em 3D para fazer o PDF? ... precisa ser na tela inicial, não pode ser dentro de um perfil específico". O botão 🧊 só existia na barra do Gerar programa.
- Cartão novo na tela inicial: **🧊 Desenho do 3D (Inventor)** — "STL do Inventor → desenho em PDF (ou arraste o .stl para a tela)", ao lado de "Desenho do programa"; também aparece na pesquisa da tela inicial ("3d", "stl", "inventor").
- Escolher o arquivo ou arrastar o .stl com a tela inicial aberta fecha a tela inicial e abre direto a visualização do desenho (antes o desenho abria por baixo da tela inicial).
- Teste: STL de um anel 20 × 30 × 5 arrastado na tela inicial → desenho Ø20 × Ø30 × 5 na visualização (com Salvar no W: / Imprimir). Teste dos perfis: os 48 perfis geraram o mesmo programa.

## 5.182.0 — Vista isométrica com a peça em pé e o corte em cima (07/12/2026)
- Usuário: "virar a vista isométrica... virar o perfil para cima para que consigamos ver os detalhes". Mostradas 4 opções (A como estava, B mais de frente, C peça em pé com o corte em cima, D face da frente para nós); escolhida a **C**.
- `isoCutSVG`: a peça agora fica EM PÉ (eixo deitado) com o 1/4 retirado EM CIMA, na frente, vista a 30° de cima (antes: deitada, frente embaixo, 50°). O perfil do corte aparece grande e de pé, com a hachura. Vale para todos os desenhos com isométrica (Ø externo até 100), perfis e avulsos; lugar na folha não mudou (canto de baixo à direita; PSH 110 à esquerda).
- Teste: desenho do PSH 106 30 × 45 × 10 conferido; a isométrica sai sem erro nos 46 perfis que têm perfil (ciclo/semch já não montavam com os valores de teste, igual à versão anterior). Teste dos perfis: os 48 perfis geraram o mesmo programa.

## 5.181.0 — Material novo: PTFE+CB (Teflon + carbono) (07/12/2026)
- Usuário: "acrescenta o material Teflon + carbono ao Simulador".
- Nas listas de material de todos os perfis (gaxetas, raspadores, arruelas, guias, DP, DH, PSE 120/102 R/104 R/138, PSH 110, DUAL...), logo depois do PTFE+FV: "PTFE+CB (Teflon + carbono · mesmas ferram. do PTFE puro)".
- Mesmas regras do PTFE puro / +BR / +GR / +FV: ferramentas de Teflon, bucha de Teflon, passes, faca. Na linha ;MATERIAL sai "PTFE+CB". Texto livre antigo "TEFLON + CARBONO" / "PTFE+CB" é reconhecido como PTFE+CB.
- Teste: em cada perfil e cada lista de material (56 casos) o programa com PTFE+CB saiu idêntico ao PTFE+FV (só o nome do material muda). Teste dos perfis: os 48 perfis geraram o mesmo programa no padrão.

## 5.180.1 — Imagem do PSE 142 (DPD) nas cores do material (07/12/2026)
- Usuário: "a peça de cima coloca no marrom, já que vai ser em Teflon + BR; [o anel] coloca em preto". A imagem do PSE 142 (DPD) na janela "Escolha o perfil" (e no catálogo) era toda vermelha: agora a peça de cima é marrom (Teflon/bronze) e o anel redondo preto (borracha), no padrão do PSE 108 (DP). Mesma imagem do catálogo, só recolorida (WebP).
- Nenhum programa nem desenho mudou. Teste dos perfis: os 48 perfis geraram o mesmo programa.

## 5.180.0 — Tema de Natal mais caprichado (07/12/2026)
- Usuário: "acrescenta mais coisa, está bem fraquinho".
- Topo com degradê vermelho → verde e estrelinhas, logo "PS" branco com gorro maior, botões claros sobre o topo.
- Fio de luzes grandes (vermelho, amarelo, verde, azul) piscando, bolas de Natal balançando penduradas dentro do topo (sem cobrir os quadros).
- Selo com contagem: "🎄 Faltam N dias para o Natal!" até 23/12, "🎅 Feliz Natal!" em 24 e 25, "🎄 Boas Festas!" de 26 a 30, "🎆 Feliz Ano Novo!" de 31/12 a 6/1.
- Neve bem mais forte (75 flocos, maiores, ❄ e ❅), agora também com "reduzir animações" do Windows (o botão 🎄 desliga tudo).
- Papai Noel de trenó com as renas cruzando o topo a cada ~45 s ("✨ Ho Ho Ho!").
- Chão de neve no rodapé com boneco de neve, presente e árvore no canto direito (em cima da área do desenho, sem cobrir campos).
- Continua só na tela: nada pega clique, tudo some na impressão; desenhos, PDF e programas não mudam. Teste dos perfis: os 48 perfis geraram o mesmo programa.

## 5.179.0 — Tema de Natal (07/12/2026)
- Usuário: "coloca um tema especial por conta do Natal no Simulador".
- Liga sozinho de 1º/12 a 6/1 (Dia de Reis); fora disso o Simulador fica como sempre. No topo: listra vermelha/branca/verde, luzinhas piscando, gorro de Papai Noel no logo "PS" e o selo "🎄 Boas Festas!"; neve leve caindo (azul-clara no tema claro, branca no escuro), que não pega clique.
- Botão 🎄 ao lado do claro/escuro (só na temporada) liga/desliga; desligado fica lembrado só até o fim daquela temporada (no Natal seguinte liga de novo).
- Só a tela: impressão, desenhos, PDF e programas não mudam (neve e luzes somem na impressão; com "reduzir movimento" do Windows a neve não aparece e as luzes não piscam).
- Teste dos perfis: os 48 perfis geraram o mesmo programa.

## 5.178.0 — Desfazer a gravação no ARGUS (07/12/2026)
- Usuário: "preciso que acrescente um botão para desfazer no caso de digitar algum número errado na hora de salvar".
- Depois de cada gravação direta aparece no topo **↩ Desfazer ARGUS (item N)**; a janela 🔌 ARGUS lista as últimas 15 gravações deste PC, cada uma com ↩ Desfazer (as já desfeitas aparecem como "desfeito").
- Desfazer: volta ANEXO1, ANEXO2 e PS_ID_CODPROGRAMA do item para os valores de ANTES (guardados brutos no `argus-gravacoes.log`, com `id`), só se o item ainda está como o Simulador deixou (se alguém mexeu depois, não desfaz e avisa); relê e confere. Apaga o pedido da fila do Kuru (`<item>_<programa>.json` ou o `feitos\..._simulador.json`, só se é o mesmo PDF) para ele não gravar de novo o item errado; se o Kuru já tinha concluído, avisa para conferir o programa nas OPs. O programa criado no ARGUS (PS_INF_PROD) fica.
- Gravações feitas antes da 5.178.0 não têm os valores de antes guardados e não aparecem na lista.
- Teste com banco simulado: grava → desfaz (volta Anexo 1 vazio, Anexo 2 antigo, sem programa; pedido sai da fila) → desfazer de novo recusa → item alterado depois recusa. Teste dos perfis: os 48 perfis geraram o mesmo programa.

## 5.177.0 — ARGUS pergunta quando o perfil do desenho não bate com o item (07/12/2026)
- Usuário (item 46848 cadastrado como VEDADOR no ARGUS, desenho PSG 104; o Simulador gravou só o programa e avisou "Anexo NÃO"): "quando acontecer isso me perguntar".
- Perfil ou medidas do PDF diferentes do item no ARGUS → o Simulador PERGUNTA antes de gravar: OK = grava o PDF no Anexo (e o programa) mesmo assim; Cancelar = grava só o programa (como antes / como o Kuru). A confirmação leva a assinatura do cadastro mostrado (se o item mudou no ARGUS entre a pergunta e a gravação, não grava).
- Anexo gravado assim não vai para a fila do Kuru (ele marcaria conflito de perfil): o registro vai direto para `_PEDIDOS ARGUSeitos\<item>_<programa>_simulador.json` com `anexoForcado`. Nesse caso o Kuru não preenche o programa nas OPs.
- Teste com banco simulado (VEDADOR × PSG 104): 1ª chamada pergunta e não grava; Cancelar grava só o programa; OK grava PDF + programa; assinatura velha recusa. Teste dos perfis: os 48 perfis geraram o mesmo programa.

## 5.176.0 — Senha do ARGUS digitada uma vez vale para todos os PCs (07/12/2026)
- Usuário: "preciso colocar isso fixo no código depois de colocar a primeira vez a senha" → combinado: NÃO no código (o repositório no GitHub é público e é a senha SYSDBA do banco); fica num arquivo no W:, na pasta do Simulador (`Arruela Padronizada\_argus\conexao.dat`), cifrado com AES (a chave está no código: protege contra quem abre o arquivo por curiosidade, não contra quem tem o W: e o código).
- 🔌 ARGUS → "Testar e salvar": só grava depois que o ARGUS aceita a senha; grava no W: e neste PC (DPAPI). Os outros PCs leem a do W: sem digitar (a do W: vem primeiro, para valer a troca de senha). "Esquecer senha" apaga as duas (pergunta antes: vale para todos os PCs). A janela diz de onde veio a senha ("do W:, vale para todos os PCs" / "só deste PC").
- Teste: cifrar/decifrar com acento, leitura do arquivo, sem arquivo = sem conexão, senha recusada não grava nada. Teste dos perfis: os 48 perfis geraram o mesmo programa.

## 5.175.1 — Botão 🔌 ARGUS no topo (07/12/2026)
- Usuário: "não achei o botão" (estava só na janela Desenho da peça). Agora fica no topo, ao lado de "Entrar": vermelho "🔌 ARGUS: sem senha" enquanto a conexão não está salva neste PC, "🔌 ARGUS ✔" quando está. Sem a senha, a mensagem de salvar diz "só na fila — para gravar na hora no ARGUS, clique em 🔌 ARGUS no topo e digite a senha".
- Teste dos perfis: os 48 perfis geraram o mesmo programa.

## 5.175.0 — Anexo e programa gravados no ARGUS na hora de salvar (07/12/2026)
- Usuário: "queria que fizéssemos algo para fazer essa parte de salvar [os anexos no ARGUS] junto com o resto ao mesmo tempo" → opção 2 (gravar direto no banco). A fila `_PEDIDOS ARGUS` tinha 212 pedidos parados (68 pendentes desde 11/11): o Kuru só aplica a fila na estação principal do Castor (PS03) com a "leitura automática" ligada.
- Novo `argus/Argus.ps1` + `argus/lib` (FirebirdSql.Data.FirebirdClient 10.3.4 do NuGet, licença IDPL; System.Threading.Tasks.Extensions 4.6.0 e System.Runtime.CompilerServices.Unsafe 6.1.0, MIT): o `Servidor Simulador.ps1` atende `/argus/estado|conexao|esquecer|conferir|vincular` (só no próprio PC, só pelo Simulador: same-origin + cabeçalho `X-Simulador`).
- Ao salvar/imprimir o desenho com o Cód. interno, o Simulador grava direto no banco do ARGUS (Firebird 172.16.99.40) `PRODUTOS.ANEXO1` (ou `ANEXO2` se o Anexo 1 tem outro PDF e o 2 está livre) e `PS_ID_CODPROGRAMA` (cria o `PS_INF_PROD` tipo PR se o número não existe, pelo gerador do ARGUS), com as MESMAS regras do Kuru (`argusSimuladorBanco.js` / `argus-simulador.cjs`): item inativo/ausente/duplicado não grava; perfil ou medidas do PDF diferentes do item → grava só o programa; os dois anexos ocupados → só o programa; item com OUTRO programa ou trocar o Anexo 1 → pergunta (confirm) antes, com a assinatura do cadastro mostrado; depois de gravar relê o item e confere. Registro local em `%LOCALAPPDATA%\FastSealCreatorrgus-gravacoes.log` (antes/depois).
- Mensagem: "✔ ARGUS: item 46110 — Anexo 1 + programa 46198 gravados" ou o motivo na hora. O pedido continua indo para a fila (com `gravadoPeloSimulador`): o Kuru acha o cadastro já certo, conclui e preenche o programa nas OPs. Sem conexão configurada, fora do servidor ou com erro: só a fila, como antes.
- Botão **🔌 ARGUS** na janela do desenho: servidor/porta/banco/usuário preenchidos, a senha o usuário digita uma vez (testa a conexão antes de salvar); fica em `%LOCALAPPDATA%\FastSealCreatorrgus-conexao.json` criptografada pelo Windows (DPAPI, só este usuário deste PC). "Esquecer senha" apaga.
- Teste: regras conferidas com cadastros simulados (vazio, mesmo PDF, Anexo 1 ocupado → Anexo 2, dois ocupados + outro programa, perfil errado, medida errada, PDF fora de DESENHOS, número errado no nome); servidor de teste: biblioteca carrega no RunspacePool, conexão com senha errada é recusada pelo ARGUS e nada é salvo, pedido sem o cabeçalho ou de outro site → 403. Gravação real no ARGUS ainda não testada (falta a senha). Teste dos perfis: os 48 perfis geraram o mesmo programa.

## 5.174.0 — Agente de desenhos pelo 3D do Inventor (06/12/2026)
- Usuário: "quero que crie um agente para poder fazer os desenhos: gero o arquivo no Inventor, o 3D, e envio em STL, pode ser para colocar direto no simulador o desenho e já gerar o PDF". Arquivo novo `.claude/agents/desenhos-stl.md` (agente "desenhos-stl" do Claude Code): o que pedir antes (família/pasta, número do programa, material, observação/bucha, quem desenhou, Cód. interno), como levar o STL para o Simulador do usuário (http://localhost:8765, que grava no W:) sem as janelas que travam o navegador do app (`rev3DOpen` com o arquivo, leitura pelo servidor quando o STL está no W:), conferir Ø int × Ø ext × largura e a face da frente, preencher o carimbo, mostrar o desenho e salvar com `saveDrawingPdf` (PDF em DESENHOS<família><família (medidas) programa> + pedido ARGUS), sem substituir PDF existente sem perguntar. Peças que precisam de cotas próprias seguem o modelo de `Desenhos avulsos/` / `Programas avulsos/`.
- Teste no navegador do app (sem gravar no W:): STL de um anel 20 × 30 × 5 gerado na página → `rev3DOpen` leu Ø20 × Ø30 × 5, família "VEDADOR TESTE", pasta "VEDADOR TESTE (20 X 30 X 5) 36435", desenho com vista frontal, corte A-A, secção e isométrica, PDF de 425 KB. Teste dos perfis: os 48 perfis geraram o mesmo programa.
- Nenhum programa nem desenho mudou (só o número do topo do Simulador).

## 5.173.0 — Agente de perfis do Simulador (06/12/2026)
- Usuário: "gostaria que fizesse um agente para poder fazer alterações nos perfis do simulador e criar novos perfis também". Arquivo novo `.claude/agents/perfis-simulador.md` (agente "perfis-simulador" do Claude Code): de onde tirar as regras (programas .PIT, desenhos do W:, perfil parecido), onde fica cada coisa no Simulador (GEN, geometria, PROF_GROUPS, listas, conjunto U + A, PSE 108/PSE 142), regras de usinagem que já deram retrabalho, a regra do perfil pedido, como testar no navegador do app e como entregar na main (VERSION + topo, CHANGELOG, PR e merge).
- Nenhum programa nem desenho mudou (só o número do topo do Simulador).

## 5.172.0 — Versão no topo do Simulador (06/12/2026)
- Usuário: "sim" (coloco o número da versão no topo da tela, ao lado de "Simulador CNC · Torno"?). O topo mostra agora "Simulador CNC · Torno v5.172.0" — dá para conferir na hora se o Simulador aberto é o mais novo (versão velha: feche e abra de novo pelo atalho Abrir Simulador).
- Regra nova no CLAUDE.md: toda versão nova sobe o `VERSION` e o número do topo juntos; o `testes/testar-perfis.js` falha se forem diferentes.
- Nenhum programa nem desenho mudou (teste de todos os perfis: nenhum programa mudou).

## 5.171.0 — Perfil novo PSE 142 (DPD): PSE 108 com canal no interno para o O-ring (06/12/2026)
- Usuário: "fazer o PSE 142 DPD, ele vai ser um PSE 108 só com um canal para melhor encaixe do anel O-ring". Cartão novo PSE 142 (DPD) em Pistão (EM TESTE, imagem do catálogo): é o PSE 108 (DP) inteiro (mesmo formulário, material, bucha, tolerâncias, peças por ciclo) + canal em arco no Ø INTERNO, no meio da altura.
- Canal igual aos 17 programas PSE 142 do Fast Seal (PS18B): raio = secção do O-ring, profundidade 0,17 × secção do anel (≈ 0,2), terras de 0,2 depois dos chanfros (passou disso, a profundidade diminui). O-ring pela altura do anel (até 2,7 → 1,78 · até 3,5 → 2,62 · até 5,5 → 3,53 · até 7,5 → 5,33 · acima 6,99). Campos: O-ring secção, raio e profundidade do canal (vazio = automático).
- Programa: no acabamento interno (G41) o trecho reto ganha `G01 Z… / G03 X(Ø int.) Z… R…` em cada peça, e a linha `; (PSE 142 DPD - CANAL INTERNO R… PROF. … LARG. … - O-RING …)`. Ex.: 35,66 x 38 x 3,6 → G03 X35.660 Z-2.971 R3.530 (de Z-0.629). Arquivo "DPD …", desenho na pasta PSE 142 com o canal no detalhe B e a nota do canal.
- PSE 108 (DP) e Arruela ISO não mudaram (teste de todos os perfis: 48 geram, nenhum programa mudou em relação à main).

## 5.170.0 — PSA 110 / PSA 111: outros chanfros editáveis — todos de uma vez ou só um (06/12/2026)
- Usuário: "deixa um valor podendo editar o tamanho dos outros chanfros, a sugestão, e podendo mudar em apenas 1, podendo mudar todos eles". No PSA 110 e no PSA 111, depois do chanfro grande e do ângulo: campo "Outros chanfros — TODOS" (vazio = sugestão do PSA 108, que aparece no campo) e um campo para cada chanfro pequeno (vazio = o de todos):
  - PSA 110: só o externo de TRÁS (45°), só o interno da FRENTE e só o interno de TRÁS (30°, em Z);
  - PSA 111: só o externo da FRENTE e só o externo de TRÁS (45°), só o interno de TRÁS (30°, em Z).
- Programa: o chanfro da frente diferente do de trás troca o início do perfil (interno da frente no PSA 110, externo da frente no PSA 111); a linha `;PSA 110/111 - ...` lista os dois quando são diferentes. Avisos se os chanfros passarem da altura ou da secção.
- Desenho: cada chamada e as notas com a medida de cada chanfro.
- Os campos de chanfro do PSA 110 / 111 (grande, todos e cada um) não ficam lembrados: o perfil abre sempre na sugestão.
- Com os campos vazios os programas saem iguais aos da 5.169.0. Teste de todos os perfis: 48 geram, nenhum programa mudou; teste do 3D ok.

## 5.169.0 — Perfil novo PSA 111: arruela com chanfro grande no interno da frente (06/12/2026)
- Usuário: "agora quero que faça a PSA 111, onde o chanfro vai ser na parte interna; vamos usar os mesmos parâmetros". Perfil novo `psa111` em Arruelas (janela "Escolha o perfil", com a imagem do catálogo, e lista): igual ao PSA 110, mas o chanfro grande fica no INTERNO da FRENTE (face do Z0).
- Mesmos campos do PSA 110: "Chanfro GRANDE interno da FRENTE, em Z" (vazio = metade da secção no raio, limitado pela altura e pela secção; o campo mostra a sugestão) e "Ângulo do chanfro grande (° com o eixo)", já com 45 e sem ficar lembrado. Chanfros externos (frente e trás, 45°) e o interno de trás (30°) saem pela sugestão do PSA 108, sem campos.
- Programa: o do PSA 108 de 1 peça (ferramentas por material, bucha automática, absoluto, corte) com linha `;PSA 111 - CHANFRO GRANDE NO INTERNO DA FRENTE ...`; o acabamento do interno começa no chanfro grande; chanfro com mais de 1 mm no raio ganha passes de desbaste paralelos a ele antes do acabamento (máx. 8 no Ø, 2 no Ø para o acabamento), descendo só até onde o desbaste interno já desce.
- Desenho espelhado como o PSA 110 (frente à direita): chanfro grande embaixo à direita no detalhe B e no corte A-A, cotas e notas com o ângulo.
- Teste de todos os perfis: 48 geram; só o psa111 (novo) mudou; teste do 3D ok.

## 5.168.0 — Perfil novo PSE 104: PSE 102 + O-ring da PSE 103 (06/12/2026)
- Usuário: "com esses mesmos parâmetros faz a PSE 104, que vai ser o conjunto da PSE 103 e a PSE 102". Perfil novo `pse104` em Pistão (janela "Escolha o perfil" e lista), marcado EM TESTE. Gaxeta do PSE 102 (degrau 45° sem parede reta, externo inteiro com a T2D2, paralelo) com o canal de O-ring do PSE 103 (O-ring no Ø médio, ferramenta de perfil, secção automática ou campo), como o PSE 104 R faz com o PSE 102 R.
- Calço (peça A) igual ao do PSE 102: 45° + paralelo, Ø externo = alojamento − 0,2, POM padrão. Bucha da gaxeta e do calço na mesma tela; um 💾 Salvar grava a gaxeta e o calço (número + A), programa + desenho, e imprime os 2. Programa `%PSE104` / `%PSE104-A`.
- Os outros perfis não mudaram (teste de todos os perfis: 47 geram, só o pse104 novo).

## 5.167.0 — PSA 110: no formulário só o chanfro grande (06/12/2026)
- Usuário: "os outros chanfros eu não vou editar, apenas o que quero editar é o chanfro maior". O formulário do PSA 110 fica só com o chanfro grande: medida (em Z) e ângulo, logo depois da altura. Saíram os campos do chanfro externo de trás, do chanfro interno e do ângulo do interno de trás — esses saem sempre pela sugestão do PSA 108 (interno de trás a 30°), como já saíam com os campos vazios.
- Programa e desenho iguais aos da 5.166.0 (os campos tirados já vinham vazios). Teste de todos os perfis: 46 geram, nenhum programa mudou.

## 5.166.0 — PSA 110: ângulo do chanfro grande editável, padrão 45° (06/12/2026)
- Usuário: "deixa como padrão 45 graus mas também podendo editar o valor do ângulo". Campo novo "Ângulo do chanfro grande (° com o eixo)", já preenchido com 45. Como os outros chanfros do Simulador, o chanfro grande é medido em Z e o ângulo é com o eixo (no raio = Z × tg do ângulo). O campo não fica lembrado: o PSA 110 abre sempre com 45°.
- Chanfro grande vazio = ocupa metade da secção no raio (em Z = metade da secção ÷ tg do ângulo), limitado pela altura e pela secção; o campo mostra a sugestão.
- Programa: acabamento e passes de desbaste do chanfro seguem o ângulo (passes paralelos ao chanfro, máx. 8 no Ø, 2 no Ø para o acabamento); linha `;PSA 110 - CHANFRO GRANDE ... EM Z X 30` quando não é 45. Ângulo fora de 0 a 90 → usa 45 e avisa.
- Desenho: chanfro grande com o ângulo digitado no detalhe B, no corte A-A e nas notas ("Chanfro externo frente (grande): 8,70 em Z x 30°").
- Com 45° o programa sai igual ao da 5.165.0. Teste de todos os perfis: 46 geram, nenhum programa mudou; teste do 3D ok.

## 5.165.0 — PSE 102: medida do material da gaxeta e do calço na mesma tela (06/12/2026)
- Usuário: "tem a opção para colocar a medida do material para já salvar os dois programas também". Campos novos "Calço: bucha / tubo Ø interno / Ø externo" (vazio = automático), além de "Gaxeta: bucha Ø interno / Ø externo". O 💾 Salvar do conjunto grava cada programa com a medida dele (ex.: gaxeta 112x140, calço 124x136). Antes o calço pegava a bucha digitada da gaxeta.
- Nenhum programa mudou (teste de todos os perfis: 46 geram, todos iguais à main); conferido o salvar do conjunto com as duas medidas.

## 5.164.0 — PSE 102: salva gaxeta e calço num clique, como o PSH 110 (06/12/2026)
- Usuário: "na hora de salvar irei salvar os dois desenhos e programas, o da arruela com a letra A no final" / "não é melhor colocar igual a PSH 110". PSE 102 com a GAXETA (U) escolhida: um 💾 Salvar grava a gaxeta (pergunta número, Cód. interno e "Quem desenhou?") e o calço com o mesmo número + A, programa + desenho de cada um, e imprime os 2 desenhos (como o PSE 138). Com o calço (A) escolhido, salva só ele. Botão 🖨 Imprimir os 2 no PSE 102. Pedido ARGUS só da gaxeta.
- Nenhum programa mudou (teste de todos os perfis: 46 geram, todos iguais à main); fluxo do salvar conferido (046123 + 046123A, 2 desenhos).

## 5.163.0 — PSA 110: desenho espelhado, chanfro grande à direita (06/12/2026)
- Usuário: "inverte o desenho na folha — todo desenho precisa sair igual e no programa, para ficar de fácil entendimento para o processo". O desenho do PSA 110 (corte A-A, detalhe B e isométrica) sai espelhado: a frente com o chanfro grande fica à DIREITA, igual à imagem do catálogo e ao lado do Z0 na máquina (face que o programa usina primeiro). Cotas dos chanfros trocadas de lado junto.
- O programa não mudou (o chanfro grande já é feito na face do Z0). Só o PSA 110; teste de todos os perfis: 46 geram, nenhum programa mudou; teste do 3D ok.

## 5.162.0 — PSE 102: Ø externo do calço pelo alojamento, folga 0,2 (06/12/2026)
- Usuário: "altera para calcular em relação ao alojamento, deixar 0,2 de folga para o alojamento com a arruela montada". O Ø externo do calço (peça A) agora é o Ø do alojamento (Ø externo da peça) − 0,2 (antes era o corpo da gaxeta + 0,2). Ex.: 121,2 x 133,8 x 9 → calço Ø133,60 (antes Ø133,37). O campo em Parâmetros fixos virou "Calço (peça A): folga para o alojamento no Ø" (vazio = 0,2).
- A gaxeta (peça U) não mudou. Teste de todos os perfis: 46 geram, nenhum programa mudou; calço conferido à parte.

## 5.161.0 — PSA 110: cartão com a imagem do catálogo (06/12/2026)
- Usuário: "mantém a imagem que estava antes". O cartão do PSA 110 (janela "Escolha o perfil" e tela inicial) volta a mostrar a imagem do catálogo (chanfro grande em cima à direita), em vez do desenho feito pelo perfil. Programa e desenho não mudaram.
- Teste de todos os perfis: 46 geram, nenhum programa mudou.

## 5.160.0 — Perfil novo PSA 110: arruela com chanfro grande no externo da frente (06/12/2026)
- Usuário: "faz para mim a PSA 110" / "ela tem um chanfro maior na parte externa frontal" (imagem do catálogo no Simulador). Perfil novo `psa110` em Arruelas (janela "Escolha o perfil" e lista): PSA 108 de 1 peça com o chanfro do EXTERNO da FRENTE (face do Z0) grande, a 45°. Os outros três chanfros e todas as regras (ferramentas por material, bucha automática, desbaste, absoluto, corte) são as do PSA 108.
- Campo novo "Chanfro GRANDE externo da FRENTE 45°": vazio = metade da secção (como a imagem do catálogo), limitado pela altura e pela secção. O "Chanfro externo" vira o de TRÁS.
- Programa: linha `;PSA 110 - CHANFRO GRANDE ...`; o acabamento do externo começa no chanfro grande. Chanfro maior que 1 mm ganha passes de desbaste a 45° antes do acabamento (máx. 8 no Ø por passe, deixa 2 no Ø para o acabamento).
- Desenho: chanfro grande cotado (ex.: 5,00 x 45°) no detalhe B, frente à esquerda como nos outros desenhos.
- Teste de todos os perfis: 46 geram; só o psa110 (novo) mudou.

## 5.159.0 — PSE 102: calço um pouco acima da gaxeta no Ø externo (06/12/2026)
- Usuário: "deixa ele um pouco acima da gaxeta na parte externa". O calço (peça A) sai com o Ø externo 0,2 maior que o corpo da gaxeta (ex.: 121,2 x 133,8 x 9 → calço Ø133,37, gaxeta Ø133,17). Campo novo em Parâmetros fixos: "Calço (peça A): Ø externo acima do corpo da gaxeta" (vazio = 0,2).
- A gaxeta (peça U) não mudou. Teste de todos os perfis: 45 geram, nenhum programa mudou (o teste gera a gaxeta); calço conferido à parte.

## 5.158.0 — PSE 102: encaixe do PU sem parede reta, externo inteiro com a T2D2 (06/12/2026)
- Usuário: "o encaixe no PU não pode ter parede reta, precisa fazer o externo inteiro com a T2D2". O degrau da gaxeta não tem mais a face reta: do Ø externo desce em 45° direto até o Ø do degrau e segue o paralelo até o fim — o externo inteiro é a T2D2 (a face reta a T2D2 não alcança, porque fica para trás).
- Calço: 0,2 de face na frente, 45° de (largura do degrau − 0,2) e o paralelo (vazio = metade do 45°, o mesmo de antes). Altura do calço = 45° + paralelo, por isso ficou mais alto. Campo "lr" (altura) dá o paralelo pela diferença.
- Só o PSE 102 mudou (teste de todos os perfis: 45 geram, só o pse102 diferente da main).

## 5.157.0 — PSH 110 em Viton / NBR corta com a faca T5D5 (04/12/2026)
- Usuário: "programa 46652, material é Viton, por que o corte foi com T8D8?". No PSH 110 só o PU cortava com a T5D5; NBR e Viton pegavam a T8D8 (lista das arruelas). Agora NBR / Viton cortam com a faca T5D5 (F0,220), como o PU e as gaxetas. Teflon / PEAD / POM seguem com a T8D8. Só o PSH 110 mudou (o PSH 110 30° não).
- Teste de todos os perfis: 45 geram, nenhum programa mudou (o exemplo do PSH 110 é PU).

## 5.156.0 — Só o desenho: desenho AJUSTADO junto do correto (04/12/2026)
- Usuário: "preciso salvar esse desenho junto com outro — fiz uns ajustes na peça para fazer com a bucha que temos; tem que deixar o desenho correto salvo e o desenho ajustado". No 📐 Só o desenho, digitar o número + um texto (ex.: `46815 AJUSTADO INTERNO`) grava o PDF na pasta do desenho que já existe com esse número (mesmo que as medidas do ajustado sejam outras), com o texto no nome: `PSE 106 (236.5 X 254 X 7.9) 46815 AJUSTADO INTERNO.pdf`. O desenho correto e o pedido ARGUS não são mexidos. Só o número continua como antes.
- Nenhum programa mudou (teste de todos os perfis: 45 geram, todos iguais à main).

## 5.155.3 — Desenho VEDADOR 42006: seta com o material em cada peça (04/12/2026)
- Usuário: "coloca uma seta com o material escrito em cada peça". Na secção do conjunto os balões 1 / 2 e a legenda viraram setas com "VITON (42006)" e "PTFE+BR (42006A)" encostando em cada peça. PDF regravado no W:. Simulador não mudou.

## 5.155.2 — Desenho VEDADOR 42006: secção 2,85 (04/12/2026)
- Usuário: "coloca a secção de 2,85". Secção do Viton atrás (Ø24,8 → Ø30,5) cotada à esquerda, acima do 1,2 do anel; balão 1 mudou de lugar. PDF regravado no W:. Simulador não mudou.

## 5.155.1 — Desenho avulso VEDADOR (22.2 X 30.5 X 5.9) 42006, conjunto (04/12/2026)
- Usuário: "faz um desenho, essa peça é um conjunto" — cód. interno 41926; 1 = VITON (042006), 2 = PTFE+BR (042006A, anel encaixado dentro).
- `Programas avulsos/VEDADOR (22.2 X 30.5 X 5.9) 42006/item.js` (`des42006()`): secção dos 2 corpos do STL — Viton Ø22,2 (nervuras) x Ø30,5 x 5,9 com Ø29 na face, rebaixo Ø24,8 x 2,1 atrás; anel Ø22,4 x Ø24,8 x 2,1 com chanfros 0,2. Secção com as duas peças em hachuras diferentes e balões 1 / 2, Ø só no corte A-A, isométrica do conjunto.
- PDF gravado no W: (`DESENHOS\VEDADOR\VEDADOR (22.2 X 30.5 X 5.9)\... 42006.pdf`); o "... 42006A.pdf" do Mastor ficou. Simulador não mudou.

## 5.155.0 — Gaxetas baixas: chanfro do calcanhar 0,2 (04/12/2026)
- Usuário: "chanfros do calcanhar muito grandes para peças baixas — menor que 5 mm altera para 0,2 e deixa externo e interno no mesmo valor". Gaxetas (pseFscGeom: PSE/PSH 106, 105, 101, 107, 117… e PSE 102 R / 104 R / 120 / 138) com altura < 5: chanfro do calcanhar 0,2 x 45° no externo e no interno (antes pela secção: 0,5 / 0,75 / 1,0, e o interno a 30°). Altura 5 ou mais segue a tabela de antes. Campo "Chanfro do calcanhar" digitado continua valendo. Raspadores PSR não mudaram.
- Teste de todos os perfis: 45 geram, nenhum programa mudou (os exemplos do teste têm altura ≥ 5). Conferido PSE 106 50x62x4: 0,20 x 45° nos dois lados.

## 5.154.0 — Parâmetros fixos voltam ao original no item seguinte (04/12/2026)
- Usuário: "nos parâmetros fixos, sempre que houver alteração, voltar para o original na seguinte". Todos os perfis: o que for mudado em "Parâmetros fixos" vale só para o item que está sendo salvo. Depois do 💾 Salvar, ao mexer na peça seguinte, os parâmetros fixos voltam ao original (o campo que está sendo digitado fica); ao escolher o perfil de novo ou reabrir o Simulador também começam no original (antes voltavam os do último item salvo). Medidas, material etc. continuam lembrados como antes; "Alterar programa" segue reabrindo com os parâmetros do programa.
- Nenhum programa mudou (teste de todos os perfis: 45 geram, todos iguais à main).

## 5.153.0 — Desenho sem a assinatura do aprovado (04/12/2026)
- Usuário: "tira a assinatura de aprovado do desenho" (todos os desenhos; só a assinatura). O carimbo continua com o nome em APROVADO, mas a linha ASSINATURA não traz mais o nome em letra de assinatura do aprovador. A assinatura do DESENHADO (quando preenchido) continua.
- PDFs já gravados no W: não mudam. Nenhum programa mudou (teste de todos os perfis: 45 geram, todos iguais à main).

## 5.152.0 — Nylon no PSR 102 (04/12/2026)
- Usuário: "acrescenta Nylon no PSR 102". Nylon entra na lista de material só do PSR 102, com as mesmas ferramentas e regras do PTFE puro (face T3D3, externo T7D7, interno T4D4, corte T8D8, bucha Ø int − 2 / Ø ext + 2); linha ;MATERIAL e desenho saem "NYLON".
- Os outros perfis não têm a opção e não mudaram (teste de todos os perfis: 45 geram, nenhum programa mudou).

## 5.151.1 — Desenho avulso ANEL TC COM ABA (73 X 93 X 4.4) 46809 (04/12/2026)
- Usuário: "faz o desenho" — cód. interno 46686, programa 46809, TEFLON PURO, secção do STL do Inventor.
- `Programas avulsos/ANEL TC COM ABA (73 X 93 X 4.4) 46809/item.js` (`des46809()`): alma 2,4 do Ø73 ao Ø93, aba 2 x 1,2 (Ø90,6) na face do Z0 (à direita, como o `046809.PIT`), lóbulos R1,5 (centro Ø83, Ø80–Ø86) dos dois lados, largura total 6 / 4,4. Padrão dos avulsos: Ø só no corte A-A, secção com 6 / 4,4 / 1,6 / 2,4 / 2 / 1,2 / 3 / 10, isométrica.
- PDF gravado no W: (`DESENHOS\ANEL TC COM ABA\ANEL TC COM ABA (73 X 93 X 4.4)\`). Simulador não mudou.

## 5.151.0 — 04/12/2026
- PSE 102: paralelo no encaixe. Mesma altura do calço (largura do degrau − 0,2); o 45° vai até o Ø do degrau e o resto é reto
  (paralelo) no Ø do degrau do PU e no interno do calço. Campo novo "Paralelo do encaixe" (vazio = metade da altura do calço), porque
  depende do encaixe. A face reta no Ø externo fica com o que sobra da largura do degrau. Só o PSE 102 mudou (teste dos 45 perfis).

## 5.150.0 — 04/12/2026
- PSE 102: encaixe do calço em 45° direto, sem o paralelo. O degrau da gaxeta desce 0,2 reto no Ø externo e vai a 45° até a face de
  trás (sem o trecho reto no Ø do degrau). Calço mais baixo: altura = largura do degrau − 0,2 (campo "lr" muda a altura); o interno do
  calço é 45° inteiro (sem o chanfro de trás a 30°, campo cAI e c45 saíram). Só o PSE 102 mudou (teste dos 45 perfis).

## 5.149.0 — Material Latão (04/12/2026)
- Usuário: "PSA 108 com corte ... MATERIAL LATÃO, acrescenta ele". Latão entra na lista de material das arruelas / guias (corte com a T6D16; externo/interno T7D7/T4D4 só como base — o programa da peça já existe, 34452). No desenho sai "Latão".
- Nenhum programa mudou (teste de todos os perfis: 45 geram, todos iguais à main).

## 5.148.0 — PSA 108 em PU: primeiro afastamento em Z100 (03/12/2026)
- Usuário: "faz essa mesma alteração nessa aqui, mas só quando as ferramentas forem para PU". PSA 108 com material PU (ferramentas T2D2 / T1D45-T2D12 / T5D5): a linha logo depois do N10 sai G0 Z100 (era G0 Z50), como o Ciclo SEM CHANFRO (5.147.0). PSA 108 em outros materiais, PSA 108 SEM PERDA e os demais perfis seguem iguais (teste de todos os perfis: só o psa108 mudou).

## 5.147.0 — Ciclo SEM CHANFRO: primeiro afastamento em Z100 (03/12/2026)
- Usuário: "alterar esse primeiro afastamento de G0 Z50 para G0 Z100 abaixo do N10". Ciclo arruelas várias peças SEM CHANFRO: a linha logo depois do N10 sai G0 Z100 (era G0 Z50). Os outros afastamentos e perfis seguem iguais (teste de todos os perfis: só o semch mudou).

## 5.146.0 — PSR 101: desbaste interno no tarugo (03/12/2026)
- Usuário: "fiz uma PSR 101 prog 46660 tarugo de 35 e não colocou desbaste no interno". O PSR 101 só desbastava o interno quando a bucha tinha furo; do tarugo (Ø int. 0) ia direto para o acabamento. Agora usa a regra do tarugo dos outros perfis (PSR 102 / gaxetas): passes retos, 1º a Ø13 (ou Ø int − 1,5), depois +8 no Ø até ~2 abaixo do acabamento, cada um até o Z final.
- Só o PSR 101 com tarugo mudou.

## 5.145.0 — PSR 118: face e externo de uma vez com a T7D7; desbaste 1 mm mais curto atrás (03/12/2026)
- Usuário: "está faceando com a T7D7 e depois afastando e fazendo o externo com ela; nesses casos colocar tudo de uma vez". Teflon (face e externo com a T7D7): depois da face segue direto para o externo, sem G0 Z70 e sem chamar a T7D7 de novo (como o PSE 138). NBR / PU (face T3D3) seguem iguais.
- Usuário: "de trás reduzir o desbaste em 1 mm em Z". Os passes de desbaste (externo e interno) param 1 mm antes do fim do acabamento; o acabamento continua até o fim.
- Só o PSR 118 mudou (teste de todos os perfis: 45 geram).

## 5.144.1 — VERSION corrigido (03/12/2026)
- O merge da 5.143.1 (PSE 102 com calço mais baixo) entrou na main depois da 5.144.0 (PSR 118) e deixou o VERSION em 5.143.1. Código das duas está na main; só o número sobe para 5.144.1.

## 5.144.0 — PSR 118: campos pela peça, valores sugeridos preenchidos, passe único pela regra, tolerância no Ø externo (03/12/2026)
- Usuário: "coloca como externo peça, altura peça". Campos "Ø externo peça (mm)" e "Altura peça (mm)" (eram Ø alojamento D / Altura H).
- Usuário: "o resto dos valores preenche com os sugeridos". B, C, D, R, convite, paralelo, alívio e chanfros aparecem preenchidos com o sugerido e acompanham as medidas enquanto não forem trocados; ao reabrir, voltam ao sugerido.
- Usuário: "coloca para tirar em um passe o material, igual à regra dos outros". Menos de 5 no Ø de sobra na bucha = passe único (só o acabamento); mais que isso, passes de até 8 no Ø deixando 2 para o acabamento.
- Usuário: "tolerância no diâmetro externo também". Ø externo como o PSH 129 (0 / −0,2…−0,8 pelo Ø).
- Só o PSR 118 mudou (teste de todos os perfis: 45 geram).

## 5.143.1 — PSE 102: calço mais baixo, 45° só no canto (03/12/2026)
- Usuário: "achei muito grande a altura do calço" (escolheu: altura do 102 R, 45° só no canto). Calço com a altura do PSE 102 R (1,5 · 2 · 2,5 · 3 pela secção) e a mesma espessura; o degrau desce reto e só o canto de dentro é 45° (metade da altura do calço; campo novo "c45"). O calço tem o mesmo 45° no interno da frente e encaixa no canto. Ex.: 121,2 × 133,8 × 9 → calço 2,00 de altura (antes 4,32), canto 45° de 1,0.
- Teste: 45 perfis geraram programa; só o PSE 102 mudou.

## 5.143.0 — perfil novo PSE 102 (calço 45°) (03/12/2026)
- Usuário: "faz a PSE 102, utiliza a PSE 102 R como base, ela vai um calço em 45 graus encaixando" (escolheu: degrau chanfrado 45°). Mesma gaxeta U do PSE 102 R (lábios, canal, apertos, bucha), mas a parede do degrau é a 45°: da aresta do corpo desce 0,2 reto e vai a 45° até o Ø do degrau. A T2D2 faz o degrau inteiro (sem a passada da T6D6).
- Peça A = calço (POM por padrão, lista de materiais das arruelas): a frente do interno é o mesmo 45° (espessura − 0,2), então encaixa no degrau sem folga. Campo "lr" = largura do calço no Ø do degrau (1,5 · 2 · 2,5 · 3 pela secção, como o 102 R); no Ø externo o calço fica lr + a face 45° (= altura do calço / corte). Programa da peça A: mesmo número + "A".
- Desenho do conjunto mostra o calço encaixado ("calço 45°" e "degrau 45°"). Marcado como PERFIL EM TESTE.
- Teste: 45 perfis geraram programa; só entrou o PSE 102 (os outros, inclusive o PSE 102 R, iguais).

## 5.142.0 — material novo PEKK (03/12/2026)
- Usuário: "acrescenta material PEKK nos materiais, mesmas ferramentas de PTFE+BR". PEKK entra nas listas de material (arruelas/guias, gaxetas, anéis, datalist da peça) e segue todas as regras do PTFE+BR: T7D7/T4D4 (T2D14 em furo pequeno), faca do teflon, bucha automática, sobremetal.
- Teste: 44 perfis geraram programa, nenhum mudou; com PEKK cada perfil gera o mesmo programa do PTFE+BR (só o nome do material muda).

## 5.141.3 — PSE 101: canal um pouco mais fundo (03/12/2026)
- Usuário: "Sim, no PSE 101" (o canal mais fundo da 5.141.2 também no PSE 101). Canal 0,6 × secção (PSE 105: 0,5), como nos programas PS01P, que já saíam mais fundos. Ex.: 100×120×12 → fundo do canal em Z −6,0 (105: Z −5,0), raio do fundo 0,75.
- Teste: 44 perfis geraram programa; só o PSE 101 mudou.

## 5.141.2 — PSH 101: canal um pouco mais fundo (03/12/2026)
- Usuário: "aumenta um pouco a profundidade do canal na 101". Canal do PSH 101 20 % mais fundo que o do PSH 105 (0,6 × secção em vez de 0,5; com altura < secção, 0,6 × altura). Ex.: 100×120×12 → fundo do canal em Z −5,0 (105: Z −4,0); o raio do fundo se ajusta sozinho (0,75) para a abertura ficar entre 40° e 50°. Campo "profundidade do canal" digitado continua valendo. Só o PSH 101 (o PSE 101 não mudou).
- Teste: 44 perfis geraram programa; só o PSH 101 mudou.

## 5.141.1 — PSH 101: lábio de baixo mais baixo que o externo (03/12/2026)
- Usuário: "a psh 101 o lábio de baixo é menor que o lábio externo na altura". A face do lábio interno volta a ser recuada 0,12 × secção (como no PSH 105 e nos RS01P com recuo, ex. 026250: 0,8 em secção 6,35); vazio no campo = 0,12 × secção.
- Teste: 44 perfis geraram programa; só o PSH 101 mudou.

## 5.141.0 — Perfis novos PSH 101 e PSE 101 (para aprovar) (03/12/2026)
- Usuário: "gera o psh 101 e o pse 101 para eu poder aprovar vou testar e ver como fica".
- Regras tiradas dos programas do Fast Seal (cópia local dos .PIT): o PSH 101 sai do RS01P, a mesma base do PSH 105 (241 programas RS01P × 429 PSH105-P — canal, lábios e apertos iguais ao nosso PSH 105 dentro de 0,1 mm). Diferença: 60 % dos RS01P têm a **face plana** (sem recuo do lábio interno) → PSH 101 = PSH 105 com recuo 0 (o campo continua para digitar).
- PSE 101 = Fast Seal PS01P (15 programas): igual ao PSE 105 (lábio externo recuado), com **folga externa 0,5** (mediana dos programas; o 105 usa 0,7).
- Conferido: PSH 101 76,2×88,9×7,94 sai com o externo igual ao RS01P 026250 e o canal na mesma profundidade (3,17); PSE 101 113×125×14 com a folga externa 0,5 do PS01P 026258.
- Os dois entram na janela "Escolha o perfil" (saem da lista "sem gerador ainda" do catálogo). Teste: 44 perfis geraram programa; só os 2 novos mudaram.

## 5.140.0 — PSR 118: cota até a ponta do lábio, secção do outro lado, tolerâncias do PSH 129 (03/12/2026)
- Usuário: "está errada a cota, quero do interno até a ponta do lábio e joga a cota da secção total para o outro lado". A cota da 5.139.0 (lábio → Ø ext.) saiu; no lugar, cota do furo até a ponta do lábio (D + convite) com +0,1 / −0,05. A secção total foi para o lado do corpo (esquerda); à direita ficam D e a cota até a ponta.
- Usuário: "nos diâmetros interno e altura a tolerância é a mesma do PSH 129": Ø interno 0 / −(0,2…0,8 pelo Ø, como o PSH 129) e altura 0 / −0,1 (campo vazio = padrão). Nenhum programa mudou.

## 5.139.0 — PSR 118: cota da outra parte da secção (03/12/2026)
- Usuário: "preciso de uma cota na outra parte da secção também". Desenho do PSR 118: cota do lábio até o Ø externo (secção − D) em sequência com a cota D, com a mesma tolerância +0,1 / −0,05. Nenhum programa mudou.

## 5.138.0 — PSR 118: imagem do perfil sem cortar o O-ring (03/12/2026)
- Usuário: "ajusta a imagem, está cortando a imagem". No quadro do PSR 118 (tela inicial e "Escolha o perfil") a bolinha do O-ring saía para fora do quadro; agora o enquadramento conta o O-ring. Nenhum programa mudou.

## 5.137.0 — PSR 118: paralelo na ponta do lábio (03/12/2026)
- Usuário: "coloca um paralelo nesta parte da ponta pelo menos 0,2". Na frente do lábio, reta no Ø da ponta (padrão 0,2, mínimo 0,2; campo "Paralelo na ponta do lábio") antes do convite; o convite (0,5 em 0,6) começa depois do paralelo. Desenho ("ponta Ø… · paralelo 0,20") e programa do externo.
- Só o PSR 118 mudou (teste de todos os perfis: 42 geram).

## 5.136.0 — PSR 118: secção e lábio com tolerância, chanfros de 0,4 (03/12/2026)
- Usuário: "coloca cota na secção com tolerância, pode usar a mesma tolerância da PSH 129; coloca uma cota na secção menor do interno até o lábio; reduz o chanfro da frente no interno, no máximo 0,4, e coloca um chanfro na parte externa com no máximo 0,4".
- Desenho: Secção com +0,1 / −0,05 (como o PSH 129) e cota nova D (do furo até o lábio) com a mesma tolerância.
- Chanfro 45° da frente do furo: padrão 0,4 e no máximo 0,4 (era 0,5). Chanfro 45° novo onde o raio R do O-ring chega no Ø externo: padrão 0,4, no máximo 0,4 (campo "Chanfro 45° onde o raio R chega no Ø externo"); aparece no desenho e no programa (externo).
- Só o PSR 118 mudou (teste de todos os perfis: 42 geram).

## 5.135.0 — Perfis novos de hoje marcados como EM TESTE (03/12/2026)
- Usuário: "os perfis que acrescentamos hoje colocar como teste". PSE 138, PSH 138, PSE 104 R e PSR 118: selo laranja EM TESTE no cartão (tela inicial e janela "Escolha o perfil") e aviso "PERFIL EM TESTE — confira a primeira peça antes de produzir." ao gerar. Lista em `PROF_TESTE`: quando o perfil for aprovado na máquina, é só tirar de lá.
- Nenhum programa mudou (teste de todos os perfis).

## 5.134.0 — Perfil novo PSR 118: raspador com O-ring por fora (03/12/2026)
- Usuário: "vamos trabalhar agora em cima da psr 118" com a tabela padrão (A = secção, B, C, D, R/anel) e a foto do convite na ponta. Gerador `psr118` (Raspadores): Ø haste, Ø alojamento e altura; B, C, D e R saem da tabela (alturas 3,3 · 3,9 · 4,6 · 5,6 · 5,8 · 7,7 · 7,9 · 8,9) e podem ser digitados. Fora da tabela: linha mais próxima, proporcional (aviso para conferir).
- Forma tirada dos programas do W: (manuais 017665, 019472, 021681 e Fast Seal PSR118DR 030652/046734): lábio na frente com convite (0,5 a mais no raio em 0,6), raio R do O-ring tangente ao lábio até a face do corpo, chanfros 0,3 x 45° no corpo; furo com chanfro 0,5 x 45°, reto C, alívio 0,5 a 45° e chanfro de trás a 30°.
- Material padrão PTFE+BR (T7D7 face/externo, T4D4 interno, T8D8 corte). Desenho com B, C, D, R, ponta do convite e o O-ring tracejado — serve para os PSR 118 que só têm programa. Os outros perfis não mudaram.

## 5.133.0 — Opção para ocultar os perfis que ainda não fazemos (03/12/2026)
- Usuário: "coloca uma opção para poder ocultar os perfis que ainda não fazemos". Caixa "Ocultar perfis que ainda não fazemos" na tela inicial (ao lado de Perfis) e na janela "Escolha o perfil": marcada, somem os cartões do catálogo sem gerador (apagados); ficam só os perfis com gerador. A escolha fica guardada neste computador e vale nas duas telas. Nenhum programa mudou.

## 5.132.0 — Perfil novo PSE 104 R: PSE 102 R + O-ring do PSE 103 (03/12/2026)
- Usuário: "faz agora o PSE 104 R, vai tomar como padrão a PSE 102 R e a PSE 103, é um conjunto das duas". Fast Seal PS07A (desenhos em DESENHOS\PSE 104 R).
- Gaxeta, lábios, recuo do lábio externo, degrau atrás e ANEL DE APOIO (peça A = número + A, POM padrão) com as regras do PSE 102 R; canal = alojamento de O-ring do PSE 103 (O-ring no Ø médio, secção automática = a maior até 0,57 × secção, campos de O-ring como no PSE 103), feito com a ferramenta de perfil (T4D62 para 3,53).
- Conferido com o desenho do Fast Seal 65 x 80 x 12 (29687): O-ring 3,53 x Ø int. 68,97, lábios Ø81,5 / Ø63,5, degrau Ø73,25. Diferenças pequenas que vêm das regras do PSE 102 R (recuo 0,83 x 0,67; largura do anel 2 x 2,10).
- Programa: face T3D3 → canal do O-ring → externo T2D2 → degrau T6D6 → interno → faca T5D5. Desenho, salvar com o anel A, buchas e lista de perfis como o PSE 102 R. Só o PSE 104 R mudou (teste de todos os perfis: 41 geram).

## 5.131.0 — Perfil novo PSH 138 (RS20A): PSE 138 com os anéis invertidos; DHR vira PSH 124 (03/12/2026)
- Usuário: "agora faz o PSH 138, ele é igual ao PSE 138 só que os anéis são invertidos" e "altera o PSH 138 de antes para PSH 124 (DHR)".
- **PSH 138** (Veio/haste): anel de teflon na haste (peça U = número) + anel de borracha por fora (peça A = número + A). Entradas: Ø da haste, Ø do fundo do alojamento, largura. Regras do Mastor RS20A (aba V) = espelho do PS20A; chanfros como 045338 / 045338A (teflon 0,9 na haste e 0,25 por fora; borracha pela secção por fora e 0,45 por dentro). Mesmas ferramentas do Fast Seal (teflon T7D7 face+externo, T4D4, T8D8; borracha T3D3, T7D7, T4D4, faca T5D5). Tudo do PSE 138: salvar as 2 peças, conjunto montado, imprimir os 2, buchas de cada anel, PTFE+BR padrão.
- O antigo PSH 138 (DHR, PTFE + O-ring) passa a se chamar **PSH 124 (DHR)** (lista, nome do arquivo e pasta de desenho PSH 124). Programa dele igual.
- Teste de todos os perfis: 40 geram; só o PSH 138 (novo) mudou.

## 5.130.0 — NBR e Viton com a mesma regra de bucha do PU (03/12/2026)
- Usuário: "os materiais padrão em NBR e Viton já sugerir para os perfis que vamos fazer utilizando a regra que te passei para o PU". NBR / Viton: a bucha automática é a mais barata (R$/mm) da tabela ROT que serve, com 1 mm de folga; se nenhuma ROT serve, tubo sob medida com o aviso "nenhuma bucha da lista serve" (como no PU) — não usa mais a lista do PU como reserva.
- Regra registrada para os perfis novos (CLAUDE.md): a bucha sai sempre por buchaPick / buchaOf, que já escolhem a tabela pelo material. Texto de ajuda atualizado (NBR e Viton não precisam mais da bucha digitada). Custo da bucha por peça com o preço ROT (não mais "estimado").

## 5.129.1 — PSE 138: face e externo de uma vez com a T7D7 (03/12/2026)
- Usuário: "sempre que for a T7D7 a facear e fazer o externo, fazer de uma vez sem afastamento". PSE 138 com a mesma ferramenta na face e no externo (anel de teflon, T7D7): depois da face segue direto para o externo — sem título, sem G0 Z70 e sem chamar a T7D7 de novo (como o 045731A do Fast Seal). Interno antes do externo (campo ou regra dos 2 mm) continua separado: face → interno → externo. Só o PSE 138 mudou.
- (Tinha saído como 5.128.7 por engano, depois da 5.129.0; o código foi junto no commit da 5.129.0.)

## 5.129.0 — Buchas ROT padrão no NBR e no Viton (03/12/2026)
- Usuário: "acrescenta esses materiais como padrão para utilizar em NBR e Viton" — catálogo de buchas ROT (20 medidas, Ø 10x50 a 370x410, altura 100 ou 60 mm, preço NBR e Viton). Em qualquer perfil com material NBR ou Viton a bucha automática agora é a mais barata (R$/mm) da tabela ROT que serve (1 mm de folga no Ø); se nenhuma ROT serve, segue a regra de antes. Bucha digitada não muda.
- Arruelas, PSH 110 e anéis de apoio em NBR / Viton, que antes pediam a bucha digitada / tubo sob medida, também sugerem a ROT.
- Painel "Buchas" mostra "Buchas ROT (NBR/Viton)" com código e preço de cada uma.

## 5.128.6 — PSE 138: face antes do interno, externo primeiro (03/12/2026)
- Usuário: "está fazendo o interno antes mas sem facear". A ordem automática externo/interno calculava o sobremetal com o Ø do ALOJAMENTO (75 → "sobremetal interno −7,64") e levava a face (bloco próprio da T7D7) junto com o externo, depois do interno. Agora, só no PSE 138: sobremetal pelos Ø da PEÇA, a face fica sempre no começo, e a ordem normal é externo e depois interno (como o PS20A do Fast Seal e os outros perfis); interno antes só pela regra dos 2 mm ou escolhido no campo Ordem externo / interno — sempre depois da face.
- Só o PSE 138 mudou (teste de todos os perfis).

## 5.128.5 — PSE 138: conjunto com o nome do material (03/12/2026)
- Usuário: "altera o nome que você colocou ao lado para PTFE+BR e NBR" — no CONJUNTO MONTADO, ao lado de cada anel, o material dele (padrão PTFE+BR e NBR; segue o material escolhido, ex. PU). Nenhum programa mudou.

## 5.128.4 — PSE 138: conjunto montado, salvar as 2 peças de uma vez, bucha de cada anel (03/12/2026)
- Usuário: "faz um desenho com os dois juntos, um conjunto igual ao PSH 110" — vista CONJUNTO MONTADO nas duas folhas (anel de teflon marrom por fora + anel de borracha por dentro, no alojamento tracejado, cota H; a peça da folha com contorno mais forte). Deitada: no alto, entre o Corte A-A e a vista frontal (vista frontal menor, como no PSH 110); em pé: ao lado da vista frontal.
- Usuário: "no PSH 110 tem a opção de salvar os 3 desenhos de uma vez e os programas também" — com o ANEL DE TEFLON escolhido, 💾 Salvar grava o teflon (número normal; pergunta número, Cód. interno e Quem desenhou) e o anel de borracha (mesmo número + A), programa + desenho de cada um, e imprime os 2. Com o anel de borracha escolhido salva só ele. Botão 🖨 Imprimir os 2.
- "Precisamos preencher as buchas de ambos os materiais": campos de bucha separados — anel de teflon (bi/bo) e anel de borracha (biR/boR); vazio = automática.
- Programas iguais (teste de todos os perfis: nenhum programa mudou).

## 5.128.3 — PSE 138: botão Ver desenho, teflon PTFE+BR (03/12/2026)
- Usuário: "quero o botão para poder visualizar o desenho" — 👁 Ver desenho e 📐 Desenho aparecem no PSE 138.
- Usuário: "o padrão sempre vai ser PTFE+BR" — material padrão do anel de teflon = PTFE+BR (;MATERIAL PTFE+BR, mesmas ferramentas T7D7 / T4D4 / T8D8) e o anel de teflon marrom na imagem do perfil.
- Numeração (usuário): teflon sempre com o número normal, NBR com o A no final — já era assim (peça U / peça A). Só o PSE 138 mudou (teste de todos os perfis).

## 5.128.2 — PSE 138: imagem com os dois anéis (03/12/2026)
- Usuário: "a imagem precisa ter os dois". Quadro do PSE 138 na escolha do perfil / tela inicial: anel de teflon (claro, por fora) + anel de borracha (escuro, por dentro), com as medidas de cada um. Programas sem mudança (teste de todos os perfis: nenhum programa mudou).

## 5.128.1 — PSE 138: anel de teflon + anel de borracha (03/12/2026)
- Usuário: "vai ser composto por dois itens, anel de teflon e anel de borracha". Nomes no Simulador: peça U = ANEL DE TEFLON, peça A = ANEL DE BORRACHA (era "arruela NBR/PU") — lista de perfis, campo Peça, materiais, 2ª linha do programa, nome do arquivo e nota do desenho. Medidas e programas iguais aos da 5.128.0; outros perfis sem mudança.

## 5.128.0 — Perfil novo PSE 138 (PS20A): anel PTFE + arruela NBR/PU (03/12/2026)
- Perfil **PSE 138** (Pistão), campo "Peça do conjunto": **U = anel de PTFE** (número do programa, PS20A-1) e **A = arruela NBR/PU** (número + A, PS20A-2). Digita-se o ALOJAMENTO: Ø do fundo d, Ø do cilindro D, largura H; as medidas das duas peças saem pelas regras do Mastor (`Claude contexto/pse138-parametros.md`).
- Programas no formato do Fast Seal (face, interno, externo, corte). PTFE: T7D7 / T4D4 / bedame T8D8. PU: face T3D3, externo T2D2, interno T4D14 / T1D45 / T2D12, faca T5D5. NBR: face T3D3, T7D7 / T4D4, faca T5D5. Conferido com 045731/045731A (75/90/7,5) e 046552/046552A (118/140/11): mesmos contornos (Ø ±0,02).
- Desenho de cada peça com as medidas dela (Corte A-A + Detalhe B), nota com o alojamento. Depois de salvar o anel, o formulário passa para a arruela A (como o PSE 120).
- Os outros perfis geram o mesmo programa de antes (teste de todos os perfis: só o PSE 138 mudou).

## 5.127.2 — PSE 138 (PS20A): regras tiradas do Mastor (03/12/2026)
- `Claude contexto/pse138-parametros.md`: parâmetros dos programas (anel PTFE + arruela NBR/PU) e regras do Mastor FSC PS20A (aba V, 21 medidas, erro máx. 0,02): Ø/secção/altura/chanfros dos dois anéis. Base para o gerador do PSE 138; o Simulador ainda não mudou.

## 5.126.2 — ANEL TC 29915: altura total 5,5 (03/12/2026)
- Usuário: "altura total da peça é 5,5" (o STL tem 5,445). Lóbulos passam de 0,7725 para 0,8 em cada face (0,8 + 3,9 + 0,8); alma, chanfros e R0,881 iguais. PDF regravado no W:. O Simulador não mudou.

## 5.126.1 — Desenho ANEL TC 22,8 x 50,5 x 5,5 (29915) em Teflon puro (03/12/2026)
- Usuário: "faz o desenho deste item" (cód. interno 28748, programa 29915, T7D7 / T3D3 / T4D4 / T8D8, usinagem em 2 lados). `Programas avulsos/ANEL TC (22.8 X 50.5 X 5.5) 29915/`: desenho do STL no padrão aprovado — alma 3,9 de Ø22,8 a Ø50,5, chanfros 0,5, lóbulos R0,881 (Ø28,8 a Ø32,4) nas duas faces, largura 5,445. PDF em DESENHOS\ANEL TC\ANEL TC (22.8 X 50.5 X 5.5)\ e pedido ARGUS `28748_29915.json` na fila. O Simulador não mudou.

## 5.127.1 — Catálogo: DPD = PSE 142 e TGH = PSO 115 (03/12/2026)
- Usuário: "dpd é o mesmo que o pse 142", "tgh é o pso 115". O catálogo fica com um card só para cada um: "PSE 142 (DPD)" e "PSO 115 (TGH)" (a pesquisa acha pelos dois nomes); DPD e TGH saíram da lista.
- Programas não mudam. Teste: 38 perfis geraram programa, nenhum mudou em relação à main.

## 5.127.0 — Catálogo completo de perfis na escolha do perfil (03/12/2026)
- Usuário: "acrescenta essa lista de perfil ao nosso simulador" (PARTS-SEALS - LISTA DE PERFIS.pdf) "se quiser pode acessar ao nosso site … veja o que fica melhor".
- Janela "Escolha o perfil" e tela inicial: em cada família, depois dos perfis que já têm gerador, entram os do catálogo que ainda não têm (100 perfis), apagados e com "sem gerador ainda". Família nova "Rotativos (PSO)". Clicar mostra a imagem maior e o que falta para criar o gerador; a pesquisa da tela inicial acha esses perfis pelo código ou pela família.
- Imagens do site parts-seals.com.br/produtos (mais nítidas e com mais perfis que o PDF: DH/DP, PSR 118B, PSG 45, TGH…), recortadas e reduzidas a 224×160 webp, embutidas no HTML (+366 kB).
- Programas não mudam. Teste: 38 perfis geraram programa, nenhum mudou em relação à main.

## 5.126.0 — Material novo: PTFE+MOL (molibdênio) (03/12/2026)
- Usuário: "acrescenta ao simulador ptfe+mol". Entra em todas as listas de material, com as mesmas regras do PTFE puro / +BR / +GR / +FV / +T46: ferramentas de Teflon (T7D7 / T4D4, T2D14 abaixo do mínimo da T4D4, bedame T8D8; faca T5D5 na secção de 1 a 3 com 1 peça), bucha automática Ø int − 2 / Ø ext + 2, passe único saindo de bucha. Na linha ;MATERIAL sai "PTFE+MOL"; o texto "PTFE + MOL" em programas/desenhos antigos é reconhecido.
- Teste: 38 perfis geraram programa, nenhum mudou em relação à main.

## 5.125.6 — PSA 108: "Peças por ciclo" junto do RPT (02/12/2026)
- Usuário: "essa também" (PSA 108). O campo "Peças por ciclo (1 a 10)" saiu do topo e fica na mesma linha do "Nº de repetições RPT - N0", como nos outros perfis de arruela (5.125.4/5).
- Programas não mudam. Teste: 38 perfis geraram programa, nenhum mudou em relação à main.

## 5.125.5 — "Peças por ciclo" junto do RPT em mais 4 perfis (02/12/2026)
- Usuário: "essas aqui também faz essa alteração" (PSA 108 SEM PERDA, PSA 108 C/ CORTE, Ciclo arruelas várias peças com chanfro e SEM CHANFRO).
- O campo de peças por ciclo fica na mesma linha do "Nº de repetições RPT - N0" / "Número de ciclos - N0", como no PSG 101 (5.125.4). No SEM CHANFRO os dois descem para depois do material e das buchas. O PSA 108 (arruela) continua com o campo no topo.
- Programas não mudam. Teste: 38 perfis geraram programa, nenhum mudou em relação à main.

## 5.125.4 — PSG 101: "Peças por ciclo" junto do RPT (02/12/2026)
- Usuário: "desce o campo peças por ciclo para junto com o número de RPT".
- PSG 101: "Peças por ciclo (1 a 10)" saiu do topo e fica na mesma linha de "Nº de repetições RPT - N0". Só o PSG 101 (PSA 108 continua com o campo no topo).
- Programas não mudam. Teste: 38 perfis geraram programa, nenhum mudou em relação à main.

## 5.125.3 — O-ring: Ø interno sai da tela principal (02/12/2026)
- Usuário: "pode tirar o diâmetro da tela principal".
- Gaxetas com O-ring: na tela principal ficam só "O-ring: medida do anel" e a secção; o Ø interno do O-ring voltou para "Parâmetros fixos (aba Medidas)" e continua acompanhando a secção (centro no Ø médio) enquanto não for digitado.
- Programas não mudam. Teste: 38 perfis geraram programa, nenhum mudou em relação à main.

## 5.125.2 — O-ring: Ø interno acompanha a secção alterada (02/12/2026)
- Usuário (PSH 107 26,99 x 39,69 x 9,53): "alterei, mas o canal ficou deslocado". Em "Alterar" a secção foi para 2,62 e o Ø interno ficou 29,81 (o da secção 3,53) → centro do O-ring em 32,43 em vez de 33,34.
- Agora, em "Alterar", o Ø interno sugerido é pela secção escolhida (Ø médio − secção) e acompanha a secção enquanto não for digitado; nesse caso o canal fica centrado no Ø médio. Ø interno digitado continua valendo.
- Programas não mudam com a medida sugerida. Teste: 38 perfis geraram programa, nenhum mudou em relação à main.

## 5.125.1 — O-ring à vista no formulário (02/12/2026)
- Usuário: "onde fica?" — os campos do O-ring (5.125.0) ficavam dentro de "Parâmetros fixos (aba Medidas)", que vem fechado.
- Gaxetas com O-ring: "O-ring: medida do anel", secção e Ø interno do O-ring agora ficam junto das medidas, logo depois de "Medidas do alojamento?".
- Programas não mudam. Teste: 38 perfis geraram programa, nenhum mudou em relação à main.

## 5.125.0 — Gaxetas com O-ring: medida sugerida do anel (02/12/2026)
- Usuário: "para as gaxetas que vai anel O-ring quero uma opção que fique a medida sugerida para o anel e se precisar alterar deixar habilitado".
- PSE 103 / 107 / 118 e PSH 103 / 107 / 121 / 125: campo novo **"O-ring: medida do anel"** antes da secção e do Ø interno do O-ring.
  - **Medida sugerida** (padrão): os campos mostram a secção e o Ø interno que o programa usa (secção automática pela secção da peça; Ø interno = Ø médio − secção), travados, e acompanham as medidas da peça.
  - **Alterar**: os campos ficam liberados, começando na sugestão; o valor digitado vale.
- Programas não mudam com a medida sugerida. Teste: 38 perfis geraram programa, nenhum mudou em relação à main.

## 5.124.0 — Fila ARGUS: Anexo 1 ocupado → PDF no Anexo 2 (02/12/2026)
- Usuário: "para os que tiverem ocupado no Anexo 1, utilizar Anexo 2 do ARGUS". Na fila `_PEDIDOS ARGUS` havia 27 pedidos parados em "O cadastro já tem outro valor em: Anexo 1" (+ 11 com Anexo 1 e programa).
- `Kuru - fila ARGUS/filaPedidosArgus.js`: Anexo 1 com outro PDF e Anexo 2 vazio (ou já com este PDF) → grava o PDF no **Anexo 2** (o Anexo 1 não muda) + o programa; pedido vai para `feitos\` com `gravadoNoAnexo: 2`. Os dois anexos ocupados = como antes (grava só o programa, fica em conflito). Item com outro programa continua pedindo "Confirmar troca". Só vale quando o adaptador devolve `anexo2` (adaptador antigo = igual antes). `teste-fila.js` ganhou o teste 8.
- `RODAR FILA DE PROGRAMAS.md`: seção 0 com a regra nova e o adaptador (`lerItem` com `anexo2`, `gravarItem` com `{ anexo2 }`). Precisa ser aplicado no Kuru por quem mantém. Simulador não mudou.

## 5.123.0 — Desenho avulso PSR E (20 X 28 X 4.3 X 8) 46769 com interno reto (02/12/2026)
- Usuário: refazer o desenho do Mastor (PSR118DR) "com o interno reto, sem esse rebaixo, apenas chanfro nos dois lados do interno".
- `Desenhos avulsos/PSR E (20 X 28 X 4.3 X 8) 46769/desenho.js` (`des46769()`): Ø20 x Ø28 x 8, colar 3,7 com chanfro 0,25 x 45°, R0,64 na raiz do lábio (Ø21,8), lábio em cone até Ø22,6 com 0,6 reto na ponta; interno Ø20 reto em todo o comprimento com chanfro 0,3 x 45° nos dois lados. Padrão dos avulsos: Ø só no corte A-A, secção com 0,9 / 1,3 / 4, isométrica.
- PDF do Mastor guardado como "... - MASTOR.pdf"; o novo foi gravado no W:. Simulador não mudou.

## 5.122.0 — PSR 102 sem os raios R0,4 (alarme na máquina, 46625) (02/12/2026)
- Usuário: "PROG 46625 está dando alarme na máquina sobre o raio, em alguns casos; preciso tirar os raios de 0,4".
- Causa: no acabamento externo e interno saía um arco que começa e termina no mesmo ponto (`G1 X372.753 Z-15.600` seguido de `G3 X372.753 Z-15.600 R0.400`; idem `G2 X349.647 Z-15.600` no interno) — a máquina dá alarme.
- PSR 102 (`semRaios` no fim do `psr102Build`): todo `G2/G3 … R` vira `G1` até o mesmo ponto; arco no mesmo ponto sai. A reta corta o canto no máximo ~0,03 mm a mais. Só o PSR 102 mudou; os outros perfis seguem com os raios.
- Programas 046625 330X390 / 330X445 (.PIT e MCS 500 .txt) corrigidos direto no W: com a mesma troca (cópias antigas guardadas antes).
- Teste: 38 perfis geraram programa; só o psr102 mudou.

## 5.121.0 — Campos ESPECIAL voltam vazios ao reabrir (02/12/2026)
- Usuário: "hora que fizer alteração nos parâmetros especial, para a próxima que eu abrir zera para o valor original".
- Campos cujo texto começa com "ESPECIAL" (Ø dos lábios/calcanhares, comprimento e chanfro do lábio, profundidade/abertura/raio/Ø do canal) não voltam mais ao abrir o Simulador (`restoreForm`) nem ao escolher o perfil de novo (memória do perfil, `profMemLoad`): começam vazios = regra. Os outros campos continuam lembrados.
- Programas não mudam. Teste: 38 perfis geraram programa, nenhum mudou em relação à main.

## 5.120.0 — PSE 102 R: aperto pela tabela das gaxetas, igual ao PSE 106 (02/12/2026)
- Usuário: "diferença no padrão de aperto das gaxetas acima de 150: PSE 106 diferente da PSE 102 R" → escolheu "PSE 102 R usa a tabela inteira".
- PSE 102 R: aperto interno e externo vazios = Tolerâncias Gaxetas (TG_A / TG_D, como o PSE 106): 0,8 até Ø20 · 1,0 até 50 · 1,5 até 150 · 2,0 até 250 · 3,0 até 400 · 4,0 acima. Antes: 1,5 fixo em qualquer Ø.
- O aperto acima de 1,5 engrossa o lábio; o canal fica no mesmo lugar de antes (senão a abertura ia a 64–67° nos Ø grandes).
- Só o PSE 102 R mudou (peça U; o anel A não depende do aperto). Faixa Ø50–150 (o padrão 121,2 x 133,8) fica igual. Teste: 38 perfis geraram programa, nenhum mudou em relação à main.

## 5.119.2 — VEDADOR 36435: tolerâncias e ponta do STL novo (02/12/2026)
- Usuário: "coloca tolerância 6,2 ±0,1 / 20 ±0,1 / 5 ±0,1" e "a parte da face está errada, está com um degrau" (e refez o STL). Desenho refeito: ponta R0,5 tangente ao R8 e à reta do interno (sem o retinho de 0,37 na face), tolerâncias nas três cotas. PDF e pedido ARGUS regravados no W:. Só `Programas avulsos/`; Simulador não mudou.

## 5.119.1 — Desenho VEDADOR 6,2 x 20 x 5 (36435) (02/12/2026)
- Usuário: "faz um desenho para mim" (NYLON PRETO, tarugo Ø25, cód. interno 35929, programa 36435, T7D7 / T4D14 / T8D8). Desenho do STL no padrão aprovado (Ø só no corte A-A, face da ponta à direita), com R8 / R1 / 45° na secção. PDF em DESENHOS\VEDADOR\VEDADOR (6.2 X 20 X 5)\ e pedido ARGUS na fila. Só arquivos em `Programas avulsos/`; Simulador não mudou.

## 5.119.0 — Teflon: desbaste pela bucha digitada (01/12/2026)
- Usuário: "os itens em teflon que fazem em apenas um passe alterar para as vezes que for digitado material". Teflon (PTFE, +BR, +GR, +FV, +T46) saindo de bucha era sempre passe único (sem desbaste), mesmo com bucha grande — só aparecia um aviso. Agora desbasta pela bucha digitada, como os outros materiais: menos de 5 no Ø = passe único; senão passes de no máx. 8 no Ø até 2 do acabamento. Vale nas arruelas/guias/ciclos (PSA 108, 108 C/ CORTE, SEM PERDA, 109, PSG 101/103/104, ciclos) e no PSE 108 (DP) com bucha. Bucha automática (Ø int − 2 / Ø ext + 2) continua num passe só; o "1 passe só" do PSH 110 continua como opção. 38 perfis iguais no teste (padrão em PU).

## 5.118.2 — PSA 108 C/ CORTE: corte de 90° (01/12/2026)
- Usuário: "as arruelas com corte 90 não está mostrando no desenho". O ângulo do corte só valia abaixo de 90 — com 90 o Simulador usava 45 no comentário do programa (CORTE NO ACABAMENTO A 45 GRAUS), na vista "CORTE DA ARRUELA" e na nota do desenho. Agora o PSA 108 C/ CORTE aceita 90° (corte reto): programa, mensagem e desenho mostram 90°. Só esse perfil (as guias PSG seguem abaixo de 90). O caminho da ferramenta não muda; 38 perfis iguais no teste (padrão 45°).

## 5.118.1 — ✏️ Alterar programa: peças A / B (01/12/2026)
- Usuário: "como eu altero a bucha de itens que têm A e B? 46595A e 46595B POM 27x66". O ✏️ Alterar jogava a letra fora (procurava só o 046595 e pegava qualquer variante). Agora o número aceita a letra (46595A, 046595a, 46595 B → 046595A / 046595B): a troca de bucha e o 📂 Abrir configurações usam só a linha do histórico daquela peça, e salva como `046595A 27X66`. PSH 110 base / tampa: a bucha nova vai nos campos da base e da tampa (biF / boF), senão o perfil ignorava. Sem letra: só a peça sem letra (não pega mais o A / B). Geradores não mudaram (38 perfis iguais).

## 5.118.0 — Ciclo arruelas várias peças SEM CHANFRO em absoluto (01/12/2026)
- Usuário: "coloca esse perfil no absoluto no lugar do incremental". O Ciclo SEM CHANFRO (semch) agora sai em G90 absoluto pelo mesmo `toAbsolute` do PSA 108 / PSG 101 (5.114.0): sem as linhas G91, cada X / Z com o valor absoluto. Conferido em 7 combinações (PU, PTFE, POM, NBR, Celeron, PEAD com interno primeiro; 2 a 6 peças): movimentos iguais aos do incremental. Os outros perfis não mudaram (38 perfis geram).

## 5.117.7 — Programa do anel do PQ: 015154 101.6 (01/12/2026)
- Usuário: programa do PQ (anel 93,2 x 101,6 x 8, PTFE+BR, bucha 91x103) com o número 15154; o 015154.PIT já existia (outro anel), então variante `015154 101.6.PIT` / `15154 101.6.txt` (usuário: "coloca 101,6 na frente"). Face e externo T7D7, interno T4D4 com os alojamentos R2,5, canal e corte T8D8. Código em `Programas avulsos/`. O Simulador não mudou.

## 5.117.6 — Desenho do anel do PQ (88.6 X 101.6 X 8.3) 15154 (01/12/2026)
- Usuário: desenho só do perfil do anel (sem os O-rings) da imagem do Inventor + STL do PQ. PDF gravado em DESENHOS\PQ\PQ (88.6 X 101.6 X 8.3)\PQ (88.6 X 101.6 X 8.3) 15154.pdf com as tolerâncias da imagem; código em `Programas avulsos/`. Material e cód. interno não informados. O Simulador não mudou.

## 5.117.5 — LEIA-ME do 46725 com o PDF (01/12/2026)
- Faltava a linha do PDF na tabela de arquivos gravados do VEDADOR 46725. Só documentação.

## 5.117.4 — Desenho do VEDADOR (100 X 116.5 X 2 X 6.5) 46725 (01/12/2026)
- Usuário: "e o desenho". PDF no padrão aprovado dos avulsos (Ø só no corte A-A, secção ampliada com alturas e secções, Z0 à direita), PTFE + GRAFITE, bucha 98x121, cód. interno 46591, gravado em DESENHOS\VEDADOR\VEDADOR (100 X 116.5 X 2 X 6.5) 46725\. Código em `Programas avulsos/.../item.js`. O Simulador não mudou.

## 5.117.3 — Programa avulso VEDADOR (100 X 116.5 X 2 X 6.5) 46725 (01/12/2026)
- Usuário: programa do vedador 46725 (cód. interno 46591, PTFE+GR, bucha 98x121) do STL, com T7D7 externo (e face), T4D4 interno, T8D8 corte, T6D86 canal frontal e T4D97 rebaixo do canal (gancho L 2,5 x 1,6). Interno e externo em 1 passe até Z −7,8, externo antes do interno. Gravado 046725.PIT (Programas_CNC) e 46725.txt (MCS 500); cópias e LEIA-ME em `Programas avulsos/`. O Simulador não mudou.

## 5.117.2 — UHMW também nas gaxetas (PSH 106 etc.) (01/12/2026)
- Usuário: "não tem UHMW na PSH 106". As gaxetas/raspadores têm lista de material própria (GAX_MAT) e o UHMW tinha entrado só na das arruelas (5.116.0). Agora o UHMW está também na lista das gaxetas (PSH 106, PSE 106 e as outras com o campo Material), com as mesmas ferramentas e regras do PTFE puro (`isTeflon`): T7D7 / T4D4 / bedame T8D8, bucha automática Ø int − 2 / Ø ext + 2; linha `;MATERIAL: USER DEFINED UHMW …`. Nenhum programa mudou (38 perfis geram).

## 5.117.1 — Alterar programa acha número salvo sem os zeros (01/12/2026)
- Usuário: "dá erro que não tem o programa, mas foi feito ontem" (6728 CICLO 3 PÇ). Programa salvo com CICLO/bucha no nome fica sem os zeros na frente ("6728 CICLO 3 PÇ"), e o ✏️ Alterar completava o número para 006728 e só procurava assim. Agora 📂 Abrir configurações (histórico) e o Refazer com outra bucha (.PIT no Programas_CNC) acham o número com e sem os zeros. Geradores não mudaram.

## 5.117.0 — Alterar programa (só bucha): programa igual ao feito novo (01/12/2026)
- Usuário: "para alterar programa referente a bucha está ficando diferente o programa ao alterar e fazer novo". O ✏️ Alterar → só trocar a bucha remendava o desbaste do .PIT antigo (passes a mais), então não batia com um programa novo com a mesma bucha. Agora, se a peça está no histórico com as configurações (coluna Parametros), o Simulador abre o perfil com elas, troca só a bucha, gera de novo e salva como `NNNNNN BIxBO` (Programas_CNC + MCS 500, sem mexer no original nem no desenho) — o programa sai igual ao "fazer novo" com essa bucha. Peça fora do histórico (feita antes ou fora do Simulador), perfil sem campo de bucha ou programa que não usou a bucha digitada: continua o remendo do desbaste de antes. Conferido: PSA 108, PSE 106, PSH 106 e PSG 101 refeitos = programa novo; nenhum programa dos 38 perfis mudou.

## 5.116.0 — Material UHMW (01/12/2026)
- Usuário: "acrescenta o material UHMW". UHMW entrou na lista de material das arruelas, guias, ciclos, PSE 108, PSH 110 (macho/fêmea e intermediária) e anel de apoio (PSE 102 R / PSE 120), com as mesmas ferramentas e regras do PEAD: T7D7 / T4D4, T2D14 abaixo do Ø15, sem bucha automática; linha `;MATERIAL: UHMW`. As gaxetas (lista própria) não mudaram. Nenhum programa mudou (38 perfis geram).

## 5.115.0 — Desenho: medida do material (bucha) do programa no carimbo (01/12/2026)
- Usuário: "acrescenta nos desenhos a medida do material que foi feito o programa". Embaixo do MATERIAL do carimbo agora sai a bucha do programa ("Bucha Ø32 x Ø62", ou "Tarugo Ø…" quando o Ø int. é 0) em todos os desenhos — antes só as gaxetas (pela geometria, que continua igual). A medida vem da linha `;MATERIAL ... TUBE a/b` ou `;BUCHA AXB` do programa gerado (guardada na hora de gerar, então o PSH 110 com 3 peças leva a bucha de cada peça) e também no desenho feito do programa aberto. Programa sem bucha (`;BUCHA ----`) não escreve nada. Nenhum programa mudou (38 perfis geram).

## 5.114.0 — PSA 108 e PSG 101 em programação absoluta (30/11/2026)
- Usuário: "os operadores quase não mudam nada desta parte e no incremental eles não conseguem mudar nem o desbaste se for preciso; no absoluto é mais fácil". PSA 108 e PSG 101 saem sem G91: `toAbsolute` acompanha a posição linha a linha e troca cada X / Z incremental pelo absoluto (G92 Z redefine o Z, RPT recomeça igual); linhas que já eram absolutas ficam iguais; sai o comentário "VALOR PARA ALTERAR NA ALTURA". O gerador não mudou, então os outros perfis que usam o mesmo código (PSA 108 C/ corte e sem chanfro, PSA 109, PSG 103/104, ciclos) continuam incrementais. Conferido no leitor de G-code do Simulador: 1 e várias peças, POM, Celeron, PTFE, sem corte e interno primeiro — todos os movimentos (rápidos e cortes) iguais aos do incremental. Só psa108 e psg101 mudaram (38 perfis geram).

## 5.113.4 — Interno primeiro: facear antes (30/11/2026)
- Usuário: "em colocar o interno primeiro precisa facear a peça primeiro". Nos perfis em que a face é feita pela ferramenta do externo (arruelas, ciclos, PSA/PSG, ISO, DPR, DH, PSO), com o interno primeiro a ferramenta do externo agora FACEIA no começo ("; (FACE ANTES DO INTERNO)"), sai, vem o interno, e depois ela volta ao ponto onde a face terminou ("G0 X Z ; (VOLTA AO FIM DA FACE)", absoluto, depois o G91 se o externo é incremental) e faz o resto do externo. Gaxetas (face com a T3D3) já faceavam antes. Antes de cada bloco movido vai G90 (a subida em Z não fica incremental). Conferido com o leitor de G-code do Simulador: nos 38 perfis os cortes (G1/G2/G3, em coordenadas absolutas) são os mesmos nas duas ordens e a face é o 1º corte. Com os valores padrão só o DPR mudou (interno primeiro pelo automático, agora com a face antes).

## 5.113.3 — PSH 110: bucha da base/tampa separada da intermediária (30/11/2026)
- Usuário: "está selecionando o mesmo material para todas as peças; a medida do PU é diferente do POM". O PSH 110 tinha um par só de bucha para as 3 peças. Agora: "Bucha da intermediária Ø int./ext." (material da intermediária) e "Bucha da base e da tampa Ø int./ext." (material da base/tampa), cada uma com vazio = automática. Linha ;MATERIAL / TUBE, nome do arquivo (ex.: "… B (TAMPA) 40X66") e histórico usam a bucha da peça. Nenhum programa padrão mudou (38 perfis).

## 5.113.2 — PSO 109: raio com 3 casas (30/11/2026)
- Usuário: "no raio preciso que coloque até 3 casas depois da vírgula neste perfil". O R do G3 (externo) e do G2 (interno) sai com até 3 casas, como o X e o Z (secção 3,53: R1.76 → R1.765). Só o PSO 109 mudou (38 perfis geram).

## 5.113.1 — Ordem externo / interno: pouco sobremetal PRIMEIRO (30/11/2026)
- Usuário: "pouco sobremetal primeiro". No Automático o lado com menos de 2 mm de sobremetal no Ø vem primeiro: interno < 2 (e externo ≥ 2) → interno antes do externo; externo < 2 já é a ordem normal. Com os valores padrão: PSR 101 volta ao normal (externo primeiro) e o DPR (bucha 86 para Ø87 = 1 mm no interno) passa a fazer o interno primeiro. 38 perfis geram.

## 5.113.0 — Ordem externo / interno em todos os perfis (30/11/2026)
- Usuário: "quero uma opção para fazer o interno na frente ou o externo quando o material de sobremetal esteja abaixo de 2 mm das peças". Campo novo "Ordem externo / interno" em todos os perfis: **Automático** (padrão) = externo e depois interno, como sempre, menos quando a bucha deixa menos de 2 mm no Ø externo (bucha Ø ext − peça Ø ext) e 2 mm ou mais no interno — aí o interno vem primeiro (o lado com pouco sobremetal fica por último); **Externo primeiro**; **Interno primeiro**. Os blocos inteiros de cada ferramenta trocam de lugar (externo + ranhura T6D6 ↔ interno); face, canal T4D72 e corte ficam onde estão; cada bloco movido leva o G90/G91, avanço e rotação que valiam antes dele, e a subida em Z vira G0. Linha "; (INTERNO ANTES DO EXTERNO - SOBREMETAL EXTERNO x NO DIAMETRO)" no programa. Roda depois da regra do PU (5.99.7). O campo não fica lembrado de um item para o outro. Teste: os 38 perfis geram com "Interno primeiro" sem perder nem repetir linha; com os valores padrão só o PSR 101 mudou (bucha 72 para Ø71 = 1 mm → interno primeiro).

## 5.112.7 — PSH 110: gravar só a base ou só a tampa (30/11/2026)
- Usuário (046587): "por que não salvou o B?". O 💾 Salvar do conjunto gravou a intermediária e a base, e a tampa falhou (W: sem resposta na hora; o motivo ficou só na mensagem). Agora: cada peça A/B tenta mais uma vez se falhar; a mensagem diz qual peça não foi salva; e com BASE ou TAMPA escolhida em "Peça do conjunto" o 💾 Salvar grava SÓ essa peça (sugere o número da intermediária + A/B, sem pedido ARGUS). Com INTERMEDIÁRIA continua gravando as 3. Programas não mudaram (38 perfis).

## 5.112.6 — PSH 110: vista isométrica do lado esquerdo (30/11/2026)
- Usuário: "a PSH 110 joga a isométrica do lado esquerdo" / "joga para a esquerda essa". No PSH 110 a isométrica procura primeiro o espaço livre mais perto do canto de baixo à ESQUERDA (folha em pé: embaixo do corte A-A, maior; deitada: entre o corte A-A e o detalhe B). Os outros perfis continuam no canto de baixo à direita. Programas não mudaram (38 perfis).

## 5.112.5 — PSG 103 em PU: ferramentas do PU (30/11/2026)
- Usuário (PSG 103 7,7 x 18 x 5,9 PU): "aqui colocou a ferramenta T4D4 e está errado". O PSG 103 não passava pela regra do PU (o PSG 104 já passava, 5.99.32): agora PU → externo T2D2, interno T4D14 (< 11) / T1D45 (11 a 40) / T2D12 (≥ 40), corte faca T5D5; NBR/Viton → corte T5D5. Neste item: T2D2 / T4D14 / T5D5 (era T7D7 / T4D4 / T8D8). Outros materiais e perfis sem mudança (38 perfis).

## 5.112.4 — PSH 110: bico da base encaixa no entalhe da 1ª intermediária (30/11/2026)
- Usuário (PSH 110 Ø70 x 97 x 34, 2 intermediárias): "esse item está com um espaço em uma das peças". O ombro da base (Ø D − 0,15·S) fica abaixo da boca do entalhe da intermediária, então não encosta na face: o bico entra até os flancos de 45° encostarem (dM − a = 4,81 aqui, era 4,05). Sem a folga de 0,76 nos flancos e o conjunto volta a fechar H exato; a altura de cada peça sobe um pouco (11,72 → 11,91 neste item). Só o PSH 110 mudou (38 perfis geram).

## 5.112.3 — Número do programa: preencher a lacuna 046587–046669 (30/11/2026)
- Usuário: "preciso preencher essa lacuna de programas" (a sequência pulou de 046586 para 046670). `nextFreeProg` (Simulador) e `gerar.ps1` (lote) passam a dar o PRIMEIRO número livre a partir de 046587 (não mais o seguinte ao maior gravado); depois do buraco seguem pelos vagos (046671, …). O lote conta como ocupado .PIT, MCS 500 e Para conferir. Programas não mudaram (38 perfis).

## 5.112.2 — Isométrica: corte virado para a frente, vista mais de cima (30/11/2026)
- Usuário: "deixa a parte em corte para frente". O 1/4 retirado voltou para a frente (θ 0 a 90°, as duas faces do corte hachuradas à vista), frente da peça embaixo e fundo em cima, olhando a 50° de cima (era 35°) para a face de cima e o corte aparecerem bem. Programas não mudaram (38 perfis).

## 5.112.1 — Isométrica: frente embaixo, fundo em cima, recorte à direita (30/11/2026)
- Usuário: "desce a parte frontal dela, deixa a parte do fundo para cima". Tirado o espelhamento da 5.112.0 (vista de cima, normal) e o 1/4 retirado passou para o lado DIREITO (θ −90° a 0°): a peça não vira um C aberto para baixo e a secção hachurada aparece na ponta de cima do corte. Programas não mudaram (38 perfis).

## 5.112.0 — Vista isométrica no canto de baixo à direita, virada para cima (30/11/2026)
- Usuário: "colocar a vista isométrica no lado direito embaixo, nem que joguemos o desenho um pouco para o lado esquerdo" e "coloca a vista para cima, ela está virada para baixo". `isoAutoSVG` procura o canto de baixo à direita (acima das notas), do tamanho maior (≈200) para o menor; se não couber, desloca as vistas para a esquerda até a margem (notas e carimbo não mexem). Imagem espelhada na vertical: o recorte de 1/4 e a secção ficam em cima. PSR 211 (cotas ocupando a direita) fica onde couber. Programas não mudaram (38 perfis).

## 5.111.0 — Vista isométrica nos desenhos (Ø externo até 100) (30/11/2026)
- Usuário gostou da isométrica da BUCHA 35824 e pediu em todos os desenhos de peças com Ø externo até 100, com recorte de 1/4. `isoCutSVG`: peça deitada (face da frente em cima), feita a partir da secção (`profileOf`), 1/4 retirado na frente com os dois planos do corte hachurados, sombreado e arestas vivas. `isoAutoSVG`: mede o que já foi desenhado e põe a vista no maior espaço livre acima das notas (molduras das gaxetas contam só pela borda); sem espaço de 80 px, fica sem. `p.isoPropria` = desenho com a isométrica própria. Vale para todos os perfis e para os avulsos do 3D; os programas não mudaram (teste: 38 perfis, nenhum programa mudou).

## 5.110.0 — PSR 211: ângulo do raspador automático entre 75° e 65° (30/11/2026)
- Usuário: "corpo muito robusto" atrás; "espessura mínima 1 mm, ângulo entre 75 e 65". O campo **Ângulo do raspador com a face** foi para o formulário principal do PSR 211 (antes escondido nos parâmetros, fixo em 65°). Vazio = automático: o maior ângulo de 75° até 65° (de 1 em 1) em que o raspador fica com pelo menos 1 mm de espessura (raio) na raiz; valor digitado vale. Peças comuns saem a 75° (raiz mais fina, ex.: 100x112,5: Ø105,06 → Ø103,87); secção fina desce sozinha (40x46: 66°).
- Só o PSR 211 mudou: o PSR 212 continua 65° (campo nos parâmetros). Teste: 38 perfis geraram, só o psr211 mudou.

## 5.109.0 — Tabela de RPM no Simulador (30/11/2026)
- Tela inicial: card novo **⚙️ Tabela de RPM** (também acha pela pesquisa) abre a janela com a `RPM_TABLE` — faixas do maior Ø e o G97 S de cada uma, a coluna do Celeron (metade no corte) e as regras (campo Rotação S vazio = tabela; Ø = maior entre peça e bucha; no limite vale a faixa de baixo). Só consulta: os programas gerados não mudaram (38 perfis iguais à main).

## 5.108.7 — BUCHA 35824: furo atravessando o tubo + vista isométrica (30/11/2026)
- Desfeita a versão de "1 furo numa parede só" (o usuário: estava certo antes — é 1 furo que atravessa as duas paredes). Acrescentada a VISTA ISOMÉTRICA (à direita da vista frontal). PDF regravado no W:. O Simulador não mudou.

## 5.108.6 — Desenho BUCHA (27 X 32 X 66.5) 35824 em Teflon puro (30/11/2026)
- `Programas avulsos/BUCHA (27 X 32 X 66.5) 35824/`: desenho do croqui (pptx) do usuário — tubo Ø27 x Ø32 x 66,5, furo passante Ø6,5 no meio (1 furo atravessando as duas paredes), chanfros 0,5 x 45° — cód. interno 33567. PDF gravado no W: e pedido ARGUS `33567_035824.json` (o `035824.PIT` de 30/01 já existia e confere; não faz o furo). O Simulador não mudou.

## 5.108.5 — Contexto para outra IA (30/11/2026)
- `CONTEXTO PARA OUTRA IA.md`: resumo do Simulador (o que é, como roda, regras de trabalho, mapa do código, avulsos, regras de usinagem, fila ARGUS) para o ChatGPT trabalhar em paralelo. O Simulador não mudou.

## 5.108.4 — ANEL TC 42969 corrigido: é o 35.8 X 50.5 X 4 (30/11/2026)
- O usuário tinha mandado o 48 x 64 x 4 por engano. `Programas avulsos/ANEL TC (35.8 X 50.5 X 4) 42969/` (renomeado): desenho refeito do STL certo — alma de 2,1 de Ø35,8 a Ø50,5 com lóbulos R0,95 (Ø41,7 a Ø45,5), largura 4. PDF gravado no W:, PDF errado do 48 x 64 apagado e pedido ARGUS `42875_042969.json` criado (o `042969.PIT` de 08/07 confere com esta peça). O Simulador não mudou.

## 5.108.3 — Desenho ANEL TC (48 X 64 X 4) 42969 em Teflon puro (30/11/2026)
- `Programas avulsos/ANEL TC (48 X 64 X 4) 42969/`: desenho (cód. interno 42875, programa 42969) feito do STL — alma de 1,5 com dois lóbulos R1,25; gravado no W:. O `042969.PIT` que já existia é de outra peça (Ø35,8 x Ø50,5) e não foi mexido; sem pedido ARGUS. O Simulador não mudou.

## 5.108.2 — VEDADOR 46569: pré-desbaste do canal em V com a T7D7 (30/11/2026)
- Usuário: "preciso que seja feito o pré-desbaste do canal com a T7D7, estende em 45 graus". No 046569 a T7D7 (contorno e acabamento) segue os dois chanfros 0,2 do canal a 45° até se encontrarem (V em Z −8,35, Ø14,7 teórico, 0,3 acima do fundo); o bedame T8D8 só mergulha reto nas duas paredes (Z −7,4 e −8,3) até o Ø14,1. 046569.PIT e 46569.txt regravados no W:; desenho igual. O Simulador não mudou.

## 5.108.1 — Programa e desenho VEDADOR (8.1 X 17 X 16.6) 46569 em POM (30/11/2026)
- `Programas avulsos/VEDADOR (8.1 X 17 X 16.6) 46569/`: programa 046569 (POM, bucha Ø5 x Ø25: T3D3 face, T7D7 externo, T2D10 interno com o rebaixo Ø12,7 x 3,7, T8D8 canal Ø14,1 x 1,9 com chanfros 0,2 e corte) e desenho (cód. interno 46480) feitos do STL; gravados no W: com o pedido ARGUS 46480_046569. Z0 = face do rebaixo. O Simulador não mudou.

## 5.108.0 — Fila ARGUS: grava ao menos o programa (30/11/2026)
- Usuário: "preciso que ao menos o programa seja salvo". Na fila `_PEDIDOS ARGUS` havia 130 pedidos parados (85 em conflito/erro, a maioria por causa do Anexo 1), e nesses o Código do programa também não ia para o ARGUS.
- `Kuru - fila ARGUS/filaPedidosArgus.js`: problema SÓ no Anexo 1 (PDF não existe ou o item já tem outro Anexo 1) e o item sem programa → grava só o Código do programa; o pedido fica na fila com `programaGravado` para revisar o Anexo 1. Item com OUTRO programa continua esperando "Confirmar troca"; .PIT que não existe continua erro. `teste-fila.js` ganhou o teste 7.
- `RODAR FILA DE PROGRAMAS.md`: seção 0 com a regra nova para quem mantém o Kuru (incluindo as conferências próprias do Kuru — perfil/medidas do PDF valem só para o Anexo 1) e o adaptador `gravarItem` aceitando só `{ programa }`.
- O Simulador não mudou. Precisa ser aplicado no Kuru por quem mantém (copiar o módulo e rodar `node teste-fila.js`; aqui não há Node para rodar o teste).

## 5.107.2 — Ciclo arruelas SEM CHANFRO volta a gravar o desenho (30/11/2026)
- Usuário: "não está salvando os desenhos neste perfil". Desde a 5.98.11 o ciclo de várias peças não grava desenho (vale o do programa de 1 peça) — mas o SEM CHANFRO não tem programa de 1 peça antes. Agora ele salva como um programa normal: pergunta "Quem desenhou?", grava o PDF em DESENHOS\PSA 108 e imprime; o nome continua "… CICLO N PÇ". Também não pega mais o número de outro programa com as mesmas medidas sem perguntar (aparece o aviso "JÁ EXISTE desenho com essas medidas").
- Só o SEM CHANFRO; PSA 108, PSE 108 e os outros ciclos continuam sem gravar o desenho de novo. Teste dos 38 perfis: nenhum programa mudou.

## 5.107.1 — Ciclos de várias peças com a faca: intervalo (G92) 0,4 (30/11/2026)
- Usuário: "para os ciclos de várias peças corte com a faca na repetição precisamos diminuir o intervalo". O G92 padrão do Ciclo arruelas várias peças SEM CHANFRO e do PSA 108 SEM PERDA passa de 1,1 para 0,4. Digitado no campo continua valendo; o 1,1 antigo guardado na memória do perfil não volta.
- Teste dos 38 perfis: todos geram; só esses dois mudaram, e só na linha do G92. Ciclos com bedame (PSA 108, Ciclo com chanfro...) iguais.

## 5.107.0 — PSH 138 (DHR) com as regras do PSE 108 (DP), invertidas (30/11/2026)
- Usuário: "o PSH 124 (DHR) é o PSE 108 invertido, quero as mesmas regras". O PSH 138 (DHR) agora usa o mesmo ciclo do PSE 108 (função `isoCycle`), com os chanfros grandes no interno e o pequeno no externo:
  - Ø INTERNO (haste) → Secção → Altura; o Ø externo é calculado (Ø int + 2 × secção).
  - Altura e chanfros vazios = recomendados pela tabela do PSE 108 pela secção (chanfro externo do DP → chanfros internos frente/trás do DHR, ainda a 30° com o eixo; chanfro interno do DP → chanfro externo do DHR). Digitado vale; ao digitar Ø interno ou secção os chanfros voltam ao recomendado.
  - Peças por ciclo (1 a 10) e espessura do bedame, como o PSE 108 (2+ peças = bedame, com o alerta de PU/NBR/Viton).
  - Material (padrão PU) com as ferramentas da regra das gaxetas (PU: T2D2 / interno pelo Ø / faca T5D5), linha ;MATERIAL e Celeron como no DP.
  - Bucha (automática no PU e Teflon) com faceamento e desbaste externo/interno, como no DP.
  - Tolerância padrão dos Ø pelo tamanho (0,2 a 0,8), para MENOS (o DP é para mais); altura 0/−0,1.
- O programa padrão do DHR mudou (agora PU, bucha e altura pela tabela). PSE 108 e Arruela ISO: programas iguais (conferido 1 e 3 peças em PU, NBR, PTFE, POM e Celeron, e com chanfros diferentes). Teste dos 38 perfis: todos geram, só o DHR mudou.

## 5.106.0 — DH PSH 129: chanfro externo padrão pela secção (27/11/2026)
- Usuário: secção 2,65 (altura 4) → chanfro externo 0,3; secção 3,5 (altura 6) → 0,5. O campo "Chanfro externo 45°" agora é vazio = padrão: 0,3 até a secção 2,65 e 0,5 acima (antes fixo em 0,5). Digitado vale.
- O chanfro não volta da memória do perfil (fica sempre no padrão pela secção). Só o PSH 129 (PSE 125 igual).
- Teste dos 38 perfis: todos geram, nenhum programa padrão mudou (o padrão do PSH 129 é secção 6,5 → 0,5, como antes).

## 5.105.0 — Celeron: programa sem ":" e afastamentos em Z100 (27/11/2026)
- Usuário: a máquina não lê os ":" que ficam nos programas de Celeron. Em Celeron o programa sai sem nenhum ":" (;MATERIAL Celeron, ;(CELERON METADE DA ROTACAO NO CORTE), ;CELERON USINADO ...).
- Afastamentos do Celeron: G0 Z50 do início e Z70 / Z50 antes de trocar a ferramenta vão para Z100.
- Só Celeron (todos os perfis que têm Celeron: PSA 108, PSG 101/103/104, ciclos...). Os outros materiais iguais. Ler o material de um programa aberto aceita ;MATERIAL sem ":".
- Teste dos 38 perfis: todos geram, nenhum programa padrão mudou (nenhum padrão é Celeron).

## 5.104.4 — VEDADOR 46542: canal externo com borda de 1 mm dos dois lados (27/11/2026)
- Usuário: a borda do canal externo na frente é 1 mm (o STL tinha 1,406). Canal externo agora 1 / 6,2 / 1 (igual ao interno), fundo Ø387,77 em 4,1, raio R5,305 (G2 R4,905 na ponta). Programa e PDF regravados no W:. O Simulador não mudou.

## 5.104.3 — VEDADOR 46542: canal da face também em raio (27/11/2026)
- Usuário: "a face também é raio". Canal da face (0,5 de fundo, de Ø376,27 a Ø387,77) agora em R8,516 no programa (T3D3, G3 R8,116 na ponta, cantos R0,4) e no desenho. 046542, 46542.txt e o PDF regravados no W:. O Simulador não mudou.

## 5.104.2 — VEDADOR 46542: canais do externo e do interno em raio (27/11/2026)
- Usuário: "no externo e interno é raio, você fez em ângulo". O STL tem só 3 a 5 pontos em cada canal e o Simulador ligava com retas; agora o canal externo é R4,696 e o interno R5,533 (o raio que passa pelos pontos), no programa (G2/G3 com R − 0,4 na ponta, s15Path) e no desenho. 046542, 46542.txt e o PDF regravados no W:. O Simulador não mudou.

## 5.104.1 — Programa e desenho VEDADOR (374.17 X 389.6 X 8.2) 46542 em PU (27/11/2026)
- `Programas avulsos/VEDADOR (374.17 X 389.6 X 8.2) 46542/`: programa 046542 (PU, bucha 301 x 391: T3D3 face + canal em V da face, T2D2 acabamento, T2D12 em camadas, faca T5D5) e desenho (cód. interno 46516) feitos do STL; gravados no W:. O Simulador não mudou.

## 5.104.0 — "Salvar só o desenho" em todos os perfis com desenho (27/11/2026)
- O botão 📐 Salvar só o desenho (grava só o PDF em DESENHOS para um programa que já existe; não mexe no .PIT, MCS 500 nem histórico) aparecia só no PSE 108, PSG 101 e PSA 108 — agora aparece em todos os perfis que têm desenho (o Ciclo com chanfro não tem desenho próprio).
- Peça com letra (anel A do PSE 102 R / PSE 120, base A / tampa B do PSH 110): pode digitar o número com ou sem a letra — grava "…A.pdf" com o A no carimbo, sem duplicar a letra.
- Teste dos 38 perfis: todos geram, nenhum programa mudou.

## 5.103.2 — PSG 104: desbaste externo não desce mais até o faceado (27/11/2026)
- Usuário (programa 046540 200X236, Celeron): depois do desbaste do Ø externo e do desbaste do rebaixo a ferramenta descia em G0 até X(Ø int − 2,7) = X197,3 (posição do faceamento) e voltava em G91 até o início do perfil — duas vezes. Agora tira esses G0 e vai em G0 direto ao Ø de início do perfil (ex.: X219,428), como o PSA 108 desde a 5.76.1.
- 046540 200X236 regravado no W: (Programas_CNC e MCS 500) só com essa diferença. Só o PSG 104. Teste dos 38 perfis: todos geram, nenhum programa padrão mudou.

## 5.103.1 — PSG 104: desbaste em Z contínuo (sem passes duplicados) (27/11/2026)
- Usuário (PSG 104 205x230x9,95 Celeron, rebaixo Ø220 x 6,35): o desbaste externo e o interno iam em 2 etapas em Z e passavam o MESMO Ø duas vezes (X232 até Z−5,975 e de novo até Z−11,95). Agora cada Ø vai de uma vez até o fim, como no PSG 101 e PSG 103.
- Só o PSG 104. Teste dos 38 perfis: todos geram, nenhum programa padrão mudou (as medidas padrão não chegavam a ter etapas).

## 5.103.0 — PSE 120 com as mesmas mudanças do PSE 102 R (27/11/2026)
- Anel de apoio (A) em POM por padrão (era PTFE).
- Desenho com MATERIAL "PU+<material do anel>" e, embaixo, "PEÇA: PU (ANEL GT)" ou "PEÇA: POM (ANEL A)"; bucha uma linha abaixo.
- Salvando o anel: carimbo com o A no Nº do programa e a janela já sugere o número do ANEL GT + A; depois de salvar o ANEL GT o formulário passa para o anel A.
- Abre sempre no ANEL GT. PSE 102 R igual. Teste dos 38 perfis: todos geram, nenhum programa mudou.

## 5.102.0 — D45 nos outros materiais, montada na T2 (T2D45) (27/11/2026)
- PTFE, POM, PEAD, NBR e Viton: interno com o MENOR Ø trabalhado de 12 a 15 sai com a T2D45 (era a T2D14). Resto da regra igual: D14 < 10 · D81 10–12 (reto) · T4D4 ≥ 15. PU igual (T1D45 de 12 a 40).
- T2D45 com as regras da D45: chanfro interno de trás no máximo 30°, Ø mínimo 12, folgas de recuo da T1D45; no cadastro de ferramentas é a mesma D45 (T1 no PU, T2 nos outros).
- Teste dos 38 perfis: todos geram, nenhum programa padrão mudou (só peças com furo de 12 a 15 nesses materiais).

## 5.101.0 — Perfil novo PSA 108 SEM PERDA (corte com a faca T5D5) (27/11/2026)
- Mesma arruela do PSA 108 (chanfros, desbaste, ferramentas por material, bucha, desenho e pasta PSA 108), para ciclo de várias peças cortadas com a faca T5D5: sem o valor do bedame entre as peças (passo = altura) e corte com a T5D5 em F0,2 (campo "Avanço do corte com a faca").
- Sem o alerta de PU com várias peças (aqui a faca vale para qualquer nº de peças). Celeron: sai com a faca e um ATENÇÃO (Celeron não corta na faca).
- PSA 108 e os outros perfis iguais. Teste dos perfis: 38 geram, só o PSA 108 SEM PERDA é novo.

## 5.100.3 — PSE 102 R abre sempre na gaxeta U (27/11/2026)
- Ao escolher o PSE 102 R (ou reabrir o Simulador com ele) a peça é sempre a GAXETA (U); as outras configurações do último item continuam voltando. Antes, depois de salvar o anel, abria no anel (A).
- Só o PSE 102 R. Teste dos 37 perfis: todos geram, nenhum programa mudou.

## 5.100.2 — PSE 102 R: material da peça embaixo do PU+POM no desenho (27/11/2026)
- Carimbo: embaixo do "PU+POM" sai "PEÇA: PU (GAXETA)" no desenho da gaxeta e "PEÇA: POM (ANEL A)" no do anel (segue o material escolhido); a linha da bucha desceu uma linha.
- Só o PSE 102 R. Teste dos 37 perfis: todos geram, nenhum programa mudou.

## 5.100.1 — PSE 102 R: anel de apoio (POM) já sugere o número com A (27/11/2026)
- Salvando o anel (A), a janela do número já vem com o número da gaxeta + A (ex.: 046123A) e diz "anel de apoio POM do 046123".
- Depois de salvar e imprimir a gaxeta (U), o formulário passa sozinho para o anel A — o próximo 💾 Salvar é o do POM.
- Só o PSE 102 R (PSE 120 igual). Teste dos 37 perfis: todos geram, nenhum programa mudou.

## 5.100.0 — PSE 102 R: anel de apoio em POM por padrão e desenho "PU+POM" (27/11/2026)
- Material do anel (peça A) começa em POM (era PTFE).
- Desenho do conjunto sai com MATERIAL "PU+<material do anel>" (PU+POM; trocou o material do anel, troca no desenho).
- Ao salvar o anel (A), o carimbo sai com o A no Nº do programa (o arquivo já era "…A" no programa e no PDF).
- Só o PSE 102 R (PSE 120 igual). Teste dos 37 perfis: todos geram, nenhum programa mudou.

## 5.99.35 — Desenho VEDADOR (27 X 40 X 6) 34542 com o cód. interno 33841 (27/11/2026)
- `item.js` preenche o COD INTERNO 33841; PDF regravado no W:. O Simulador não mudou.

## 5.99.34 — Programa e desenho VEDADOR (27 X 40 X 6) 34542, ciclo de 3 peças (27/11/2026)
- `Programas avulsos/VEDADOR (27 X 40 X 6) 34542/`: ciclo de 3 peças no padrão PSA 108 + canal externo 3,8 até Ø28,7 com a T2D94 (bedame 3,8, 1 entrada por peça) e desenho no padrão aprovado (canal reto, sem chanfro na boca); gravados no W: (PDF do Mastor guardado como "- MASTOR.pdf"). O Simulador não mudou.

## 5.99.33 — PSG 104: cota da secção menor no desenho (26/11/2026)
- Pedido do usuário: o detalhe B do PSG 104 só cotava a secção total. Agora cota também a secção no rebaixo
  ((Ø rebaixo − Ø int.) / 2), ao lado da secção total, como já era no PSG 103. Só o desenho do PSG 104; programas iguais (37 perfis).

## 5.99.32 — PSG 104 em PU troca as ferramentas (26/11/2026)
- Pedido do usuário: no PSG 104, escolher PU não trocava as ferramentas. Agora, como no PSA 108 de 1 peça: PU → externo T2D2,
  interno T4D14 (< Ø11) / T1D45 (11 a 40) / T2D12 (≥ 40), corte com a faca T5D5; NBR / Viton → T7D7 / T4D4 e corte na faca T5D5.
  Secção > 14,8 em PU/NBR/Viton também corta com a faca (não vai mais para o bedame T6D16).
- Só o PSG 104: os outros materiais do PSG 104 e todos os outros perfis geram o mesmo programa (teste dos 37 perfis: nenhum mudou).

## 5.99.31 — POLIA MCS 3: corte A-A com as duas metades iguais (26/11/2026)
- A pedido do usuário, a metade de cima do corte A-A ficou igual à de baixo (furo Ø19 nas duas; o rasgo continua cotado na vista frontal); PDF regravado. O Simulador não mudou.

## 5.99.30 — POLIA MCS 3: corte A-A sem linhas dentro do furo (26/11/2026)
- A pedido do usuário, saíram do corte A-A as linhas dentro do furo (fundo do rebaixo em Z12 e canto do rasgo); PDF regravado. O Simulador não mudou.

## 5.99.29 — POLIA MCS 3: vista frontal girada 90° (26/11/2026)
- A pedido do usuário ("vira mais 45"), a vista frontal da POLIA MCS 3 ficou girada 90° (rasgo para a direita, corte A-A na horizontal) e um pouco menor, para não encostar nas cotas do corte; PDF regravado. O Simulador não mudou.

## 5.99.28 — POLIA MCS 3: vista frontal girada 45° (26/11/2026)
- A pedido do usuário, a vista frontal da POLIA MCS 3 (rasgo de chaveta, corte A-A e cotas do rasgo) ficou girada 45°; PDF regravado em `DESENHOS\MAQUINAS`. O Simulador não mudou.

## 5.99.27 — Desenhos avulsos CHAPA MCS 3 e POLIA MCS 3 (26/11/2026)
- `Desenhos avulsos/CHAPA MCS 3/desenho.js`: chapa 152 x 190 x 15 do STL, furo Ø95 +0,05/0 e 4 furos M8 passante a 45° em Ø130 +0,05/0 (vista frontal e lateral).
- `Desenhos avulsos/POLIA MCS 3/desenho.js`: polia existente — abrir furo Ø19 +0,05/0 e rasgo de chaveta 6 mm (vista frontal e corte A-A).
- PDFs gravados em `DESENHOS\MAQUINAS`; material em branco (não informado). O Simulador não mudou.

## 5.99.26 — Programa avulso VEDADOR (400 X 430 X 21) 46504 em PU (26/11/2026)
- `Programas avulsos/VEDADOR (400 X 430 X 21) 46504/`: programa 046504 (PU, bucha 327 x 444: T3D3, T2D2 em camadas, T6D6 atrás do colar, T2D12, faca T5D5) e desenho (cód. interno 46524) feitos do STL; gravados no W:. O Simulador não mudou.

## 5.99.25 — Programa avulso VEDADOR (9.7 X 16 X 5.5) 46499 em PEAD (26/11/2026)
- `Programas avulsos/VEDADOR (9.7 X 16 X 5.5) 46499/`: programa 046499 (PEAD, tarugo Ø20: T3D3, T7D7, T2D14, bedame T8D8) e desenho (cód. interno 46501) feitos do STL; gravados no W:. O Simulador não mudou.

## 5.99.24 — Programa avulso VEDADOR (28 X 46 X 26) 46498 em PU (26/11/2026)
- `Programas avulsos/VEDADOR (28 X 46 X 26) 46498/`: programa 046498 (PU, bucha 12 x 48: T3D3, T2D2, T1D45, T6D6 atrás do colar, faca T5D5) e desenho (cód. interno 42871) feitos do STL; gravados no W:. O pré-acabamento não passa no mesmo lugar do acabamento (parede do colar e atrás do colar), pedido do usuário. O Simulador não mudou.

## 5.99.23 — Desbaste volta a ser como na 5.99.17 (26/11/2026)
- A pedido do usuário, desfeitas as mudanças de desbaste das versões 5.99.18 a 5.99.22 (passe de 8 no Ø, passada de contorno dividida, passes iguais, padrão do Mastor, rápido no trecho já usinado, acabamento 4/8 no Ø). Desbaste e sobremetal voltam aos de antes; o assunto vai ser revisto depois com calma.

## 5.99.22 — Desbaste: sem passe no mesmo lugar; próximo passe a no máximo 8 do menor Ø do anterior (25/11/2026)
- Passe que segue o contorno não repassa onde o passe anterior já usinou (PSH 106 310x350x30 bucha 285x390: "tem passe que usina no mesmo ponto"): como no Mastor, recua, anda em rápido por cima do que sobrou (+0,5) e volta a cortar só onde ainda tem material.
- Cada passe fica a no máximo 8 no Ø do MENOR Ø do passe anterior; a passada de contorno também (antes podia chegar a 9).

## 5.99.21 — Desbaste no padrão do Mastor (níveis da bucha, passe não entra no perfil); contorno a 8 no Ø (25/11/2026)
- Base: programas do Mastor na Programas_CNC (045002, 045016, 045060, 045078, 045079…). Os níveis em X saem da bucha de 8 em 8 no Ø (externo e interno) até o ponto mais baixo da passada de contorno; o passe que chega no perfil segue o contorno (não entra nele) — nenhum passe tira mais que 8 em lugar nenhum. Em Z continua como estava (passes até o fim, +1/+2 do PU); o Z do Mastor (parar no perfil) não foi copiado.
- Passada de contorno (desbaste final) a 8 no Ø do acabamento, externo e interno (alR vazio = 4). Celeron, POM e Ø int < 20 com o sobremetal antigo do perfil. PSR 102 (desbaste próprio) não mudou.
- Ex.: PSH 106 310x350x20 bucha 300x390: externo 382 / 374 / 366 / 358 (segue o lábio) / contorno 354,9 / acabamento 346,9.

## 5.99.20 — Desbaste padronizado: passes iguais contados do menor Ø; acabamento 4 no Ø (25/11/2026)
- Desbaste interno e externo (gaxetas, raspadores, PSR, PSH 110, PSE 127…): a profundidade toda, da bucha até o ponto mais baixo (chanfro / ângulos), é dividida em passes IGUAIS de no máximo 8 no Ø, contados do menor Ø. Acima do perfil o passe é reto; nos ângulos segue o contorno. Ex.: PSH 106 310x350x20 bucha 300x390: 382,2 / 374,3 / 366,5 / 358,6 / 350,9 e acabamento 346,9.
- PSE/PSH 106 e família, PSE 120: sobremetal do acabamento 2 no raio (4 no Ø), era 3 (6 no Ø). Os que já eram 1,5 (3 no Ø) não mudam.

## 5.99.19 — Desbaste: passada de contorno contada do menor Ø, no máximo 8 no Ø (25/11/2026)
- Gaxetas e perfis com desbaste em contorno (ex.: PSH 106 310x350x20, bucha 300x390): do último passe reto (366) até o ponto mais baixo da passada de contorno (chanfro / ângulos, 352,8) ficavam 13,2 no Ø de uma vez. Agora essa profundidade, contada do menor Ø, é dividida em passadas de contorno iguais de no máximo um passe (8 no Ø): 359,4 e 352,8.

## 5.99.18 — Desbaste interno e externo: 8 mm por passe no Ø (25/11/2026)
- Gaxetas, raspadores, PSR, PSH 110, Dual, PSE 127, PSH 131…: campo "Desbaste ext./int.: quanto tirar por passada" vazio = 4 no raio (8 no Ø), era 3 (6 no Ø). Continua 3 (como antes) em Celeron, POM e peça pequena (Ø interno < 20). Valor digitado no campo continua valendo.
- Arruelas e guias (PSA 108, PSG…) já desbastavam no máximo 8 no Ø: não mudam.

## 5.99.17 — Alterar programa: troca a ferramenta interna quando a do programa não alcança a bucha nova (25/11/2026)
- ✏️ Alterar programa (ex.: 046496 com bucha 30x73): o 1º passe interno novo (Ø36,7) ficava abaixo do mínimo da T2D12 (Ø40) e dava erro "altere à mão". Agora troca a ferramenta do INSIDE pela do menor Ø trabalhado (PU: T4D14 / T1D45 / T2D12; outros: T2D14 / T4D4) e avisa na mensagem.

## 5.99.16 — PSH 110: salvar e imprimir as 3 peças de uma vez; desenho como sai usinado (25/11/2026)
- 💾 Salvar no PSH 110 grava intermediária (número normal), base (número + A) e tampa (número + B): programa (.PIT + MCS) e desenho de cada uma. Pergunta número, Cód. interno e "Quem desenhou?" só uma vez. Pedido ARGUS só da intermediária. No fim imprime os 3 desenhos (uma folha cada).
- Botão 🖨 Imprimir os 3: reimprime os 3 desenhos do conjunto depois.
- Desenho do PSH 110 espelhado: face da frente (Z0) à direita, igual sai usinado. Carimbo da base / tampa com o A / B no número.

## 5.99.15 — PSH 110: opção Teflon externo e interno em 1 passe (25/11/2026)
- PSH 110: campo "Teflon: externo e interno em 1 passe só" (Não / Sim). Com Sim e a peça em PTFE, sai sem desbaste: só o passe de acabamento no externo e no interno. Padrão Não (igual antes).

## 5.99.14 — PSH 110: interno da intermediária com a T2D1 (25/11/2026)
- PSH 110 intermediária (PTFE e outros que usavam a T4D4): o V de 45° nas costas do interno a T4D4 não faz (máx. 30°) → interno com a T2D1. Base, tampa e intermediária em PU não mudam.

## 5.99.13 — PSA 108: botão "Salvar só o desenho" (25/11/2026)
- PSA 108 ganha o 📐 Salvar só o desenho, igual ao PSE 108 / PSG 101: grava só o PDF em DESENHOS\PSA 108 para um programa que já existe.
- Desfeita a mudança da 5.99.12: o ciclo de várias peças volta a não gravar desenho (como na 5.98.11).

## 5.99.12 — Ciclo de várias peças sem desenho na pasta grava o desenho
- PSA 108 (e os outros ciclos): salvando o ciclo de N peças e ainda NÃO existe desenho com essas medidas em DESENHOS, grava o desenho (pergunta "Quem desenhou?" e imprime), como no salvar normal. Se o desenho já existe (feito com o programa de 1 peça), continua sem mexer.

## 5.99.11 — PSR 102: último passe do calcanhar a 1 mm por lado do acabamento (25/11/2026)
- Usuário (25,4x35,5 bucha 12x48): o passe X36 ficava a 0,25 por lado do Ø35,5. Agora o último passe reto do externo fica no
  mínimo em Ø ext + 2 (X37,5); o rebaixo termina nele. Só o PSR 102.

## 5.99.10 — PSR 102: um desbaste só no rebaixo da face (25/11/2026)
- Usuário (PSR 102 25,4x35,5x4,76x7,14 PU, bucha 12x48 e tarugo Ø40): o externo tinha passe de contorno a +5 no Ø ao longo da
  peça toda (com a bucha 48 passava por cima do passe X36 já feito) e no tarugo o rebaixo levava 2 desbastes (X34 + contorno).
  Agora o rebaixo da face leva UM desbaste (o contorno), que termina no Ø do último passe do calcanhar; os passes do lábio só
  quando o rebaixo é fundo (> 12 no Ø acima do contorno — ex.: 170x198 continua igual).

## 5.99.9 — PSG 101 também com "📐 Salvar só o desenho" (25/11/2026)
- Usuário: o PSG 101 também precisa salvar só o desenho (programa já existe). Mesmo botão do PSE 108 (5.99.8):
  grava só o PDF em DESENHOS\PSG 101\… Outros perfis sem o botão.

## 5.99.8 — PSE 108: botão "📐 Salvar só o desenho" (25/11/2026)
- Usuário: muitos itens já têm programa mas não têm desenho. No PSE 108, o botão pede o número do programa que já existe
  (avisa se não achar o .PIT), o Cód. interno e quem desenhou, e grava SÓ o PDF em DESENHOS\PSE 108 (DP)\… (+ pedido ARGUS
  se tiver código) e imprime, como o Salvar. Não grava .PIT, MCS 500 nem histórico.

## 5.99.7 — PU: externo (e canais do externo) antes do interno (25/11/2026)
- Usuário: nos itens de PU, o externo é feito antes do interno, e as outras ferramentas do externo (canal martelo T6D6 do
  PSR 211/212 e PSE 102 R, OUTSIDE 2 do PSE 120) vão juntas, antes do interno. Pós-processamento `puOutsideFirst`: só muda a
  ORDEM dos blocos (mesmas linhas). Face, canal frontal e corte no mesmo lugar.
- Mudam (PU): PSE 102 R, 103, 105, 106, 107, 118, 120 · PSH 103, 105, 106, 107, 108, 117, 121, 125 · PSR 211, 212.
  NBR, Viton, PTFE e os que já faziam o externo antes (PSH 110/131, PSR 101/102, PSE 127, dual, PSH 129, arruelas) iguais.

## 5.99.6 — Ciclo de várias peças sugere o número do programa de 1 peça pelo histórico (25/11/2026)
- Usuário (830): salvou o PSE 108 de 1 peça e logo o ciclo de 4 — o Salvar sugeriu número NOVO. A busca era na lista da pasta
  DESENHOS, guardada 10 min (ainda sem o desenho recém-salvo). Agora o ciclo procura no HISTÓRICO o programa de 1 peça com o
  mesmo perfil e medidas e sugere "000830" (a janela avisa: salva como "000830 CICLO 4 PÇ"). Salvar um desenho também atualiza
  a lista da família na hora.

## 5.99.5 — PSE 108: chanfros voltam ao recomendado ao digitar Ø externo ou secção (25/11/2026)
- Usuário: ao abrir o PSE 108 e digitar Ø ext / secção / altura, ficavam os chanfros do item anterior (memória do perfil e
  formulário salvo) e era preciso apagar. Agora digitar o Ø externo ou a secção limpa os chanfros (= recomendado da tabela);
  chanfro digitado depois vale. Só o PSE 108.

## 5.99.4 — PSE 108 (DP): Ø externo → secção → altura e chanfros recomendados pela tabela (25/11/2026)
- Usuário: preencher Ø externo, secção e depois altura (Ø interno = Ø ext − 2 × secção, só leitura).
- Chanfros (campo vazio = recomendado; digitado vale). Peças padrão [secção · altura · chanfro externo frente/trás · interno]:
  1,1·2·0,2·0,1 · 1,9·3·0,4·0,15 · 2,65·4·0,6·0,25 · 3,5·6·0,8·0,35 · 5·7,9·1·0,4 · 6,5·7,9·1·0,4. Fora do padrão: sugestão
  interpolada pela secção (arredonda a 0,05). Altura vazia = a da tabela. Alojamento (Fast Seal) também preenche a secção.
- Só o PSE 108; Arruela ISO, PSH 129, PSE 125 e PSO 109 iguais.

## 5.99.3 — Desenho do programa: reconhece o PSE 108 e usa o desenho padrão com os chanfros do programa (25/11/2026)
- Usuário (027780 é um PSE 108): o 📐 Desenho do programa saía como perfil especial. Agora, se o programa encaixa no PSE 108 (DP),
  a janela oferece "Usar o desenho padrão do PSE 108" com Ø/altura e CADA chanfro tirados do programa (externo frente/trás,
  interno frente/trás; 0 = sem chanfro, sem cota). O PSE 108 entra em 2º na lista e vem escolhido se for o mais parecido ou se o
  número já tem pasta em DESENHOS\PSE 108. Ø encaixado no X escrito no programa (11,8, não 11,806).
- Desenho padrão do PSE 108/Arruela ISO gerados pelo formulário: sem mudança.

## 5.99.2 — Programa aberto do Programas_CNC: o Desenho é o do programa (25/11/2026)
- Usuário (027780, PSE 108 do Fast Seal, 11,8x14x2): abrindo um programa existente (🔎 Ver programa, Histórico, arquivo ou
  colar), a etapa 4 Desenho / 👁 Ver desenho mostrava o perfil do FORMULÁRIO (PSE 108 novo, chanfro nos dois lados) e não o
  programa (faca em Z-2: chanfro só na frente). Agora fazem o 📐 Desenho do programa. Gerar pelo formulário volta ao normal.

## 5.99.1 — Teste de perfis sem abrir o navegador do usuário (25/11/2026)
- Usuário: o teste abria o navegador dele a cada vez. CLAUDE.md: rodar `testar-perfis.ps1` sempre com `-SemAbrir` e abrir a
  página no navegador interno do app. O Simulador não mudou.

## 5.99.0 — Cada perfil abre com as configurações do último item salvo (25/11/2026)
- Usuário: ao escolher o perfil (ex.: PSH 106), o formulário vem com as configurações da última PSH 106 salva (💾 Salvar), não
  com o padrão. Guardado por perfil no navegador (`ps_prof_<perfil>`; PSE 108 e Arruela ISO separados). Não voltam: tolerâncias
  do desenho (começam no padrão) e a bucha digitada (bi/bo). Antes do 1º Salvar de cada perfil continua o padrão.
- Correção: o "✏️ só trocar a bucha" gravava no histórico as configurações do formulário aberto (de outra peça); agora não grava.

## 5.98.13 — PSE 108 (DP) com D14: fim do interno recua no X do desbaste (25/11/2026)
- Usuário (PSE 108 8,5x10,9x2 PTFE+BR, tarugo): o acabamento interno da T2D14 recuava em X4.5 (Ø int − 4) e as costas da barra
  pegavam do outro lado do furo. Agora, com a D14 (T2D14/T4D14) e passe de desbaste, recua no mesmo X em que saiu o último
  passe de desbaste (X5.5). Só no PSE 108 (DP); outros perfis e ferramentas não mudaram.

## 5.98.12 — Ciclo de várias peças: número do programa de 1 peça e sem "Quem desenhou?" (25/11/2026)
- Usuário: o ciclo é feito depois do programa/desenho de 1 peça e só é reaberto para mudar peças por ciclo ou bedame.
  Ao salvar o ciclo (2+ peças), o aviso "JÁ EXISTE desenho com essas medidas" não aparece mais: o número sugerido é o do
  desenho existente (046140 → 046140 CICLO N PÇ). Também não pergunta "Quem desenhou?" (o desenho não é gravado, 5.98.11).

## 5.98.11 — Ciclo de várias peças: salvar não grava o desenho de novo (25/11/2026)
- Usuário: o desenho e o programa de 1 peça são feitos antes; no programa "CICLO N PÇ" (PSA 108, PSE 108, ciclo de arruelas)
  o salvar agora grava só o .PIT e o MCS 500 — sem regravar/perguntar o desenho e sem imprimir.
- 1 peça por ciclo continua igual (grava e imprime o desenho).

## 5.98.10 — NBR e Viton com os recuos do PU (25/11/2026)
- Usuário (PSH 107 28x38x10 NBR): recuos das ferramentas diferentes do PU. Agora o `puRetracts` (+1 no Ø, 5.81.0) vale também
  para NBR/Viton e o `retractRules` usa a folga da ferramenta que o PU usaria: T7D7 → folga da T2D2; interno → D45/D12/D14
  pelo menor Ø do bloco (mesma escolha do PU), com o Ø mínimo dessa ferramenta. A D14 (T2D14) continua com o recuo exato de 1.
- PU e PTFE não mudaram. Contorno (ferramentas, só-acabamento até 6 no Ø do PU) continua como era.

## 5.98.9 — Altura < secção: canal e lábios com altura ÷ 2 também no PSH 105, PSH 117, PSE 105, PSR 211 e PSR 212 (25/11/2026)
- Usuário: replicar a regra do PSH/PSE 106 (5.98.7/5.98.8). Lista `HM2_TYPES`; nos PSR vale a altura do corpo (hb).
- Altura ≥ secção e os outros perfis (PSH 108 etc.) não mudaram.

## 5.98.8 — PSH 106 / PSE 106: lábios com altura ÷ 2 (igual ao canal) quando a altura é menor que a secção (25/11/2026)
- Usuário: no 20x28x3 os lábios externo e interno ficavam com 2 (secção ÷ 2); agora acompanham o canal (1,5).
- Só PSH 106 e PSE 106; altura ≥ secção e os outros perfis (inclusive PSH 108) não mudaram.

## 5.98.7 — PSH 106 / PSE 106: canal com altura ÷ 2 quando a altura é menor que a secção (25/11/2026)
- Usuário (PSH 106 20x28x3): com altura < secção a profundidade do canal passa a ser altura ÷ 2 (antes secção ÷ 2:
  3 mm de altura ficava com canal de 2 mm; agora 1,5 mm). Altura ≥ secção continua secção ÷ 2.
- Só PSH 106 e PSE 106; PSH 108 (que usa a geometria do 106) e os outros perfis não mudaram.

## 5.98.6 — PSH 107 E 46356: cotas da secção no estilo novo + profundidade do canal com tolerância (24/11/2026)
Só o desenho avulso (`Programas avulsos/PSH 107 E (16 X 26 X 5.6) 46356`); o Simulador não mudou.
- Usuário (com imagem de exemplo): cada Ø da secção com linha de chamada horizontal e seta vertical, texto em pé ao lado
  da seta; sai a cota corrida de baixo (0,25 / 2,15 / 3 / 0,2). Ficam a largura 5,6, chanfros e ângulos em chamada.
- Profundidade do canal 3,2 0/−0,1 (dentro do canal) e abertura 2,9 0/−0,1 ao lado da face.

## 5.98.5 — PSH 107 E 46356: tolerâncias do canal no desenho (24/11/2026)
Só o desenho avulso (`Programas avulsos/PSH 107 E (16 X 26 X 5.6) 46356`); o Simulador não mudou.
- Usuário: abertura do canal entre 2,8 e 2,9 → cota 2,9 0/−0,1; Ø23,7 0/−0,1 e Ø17,9 +0,1/0.
- PDF do W: (`DESENHOS\PSH 107 E\PSH 107 E (16 X 26 X 5.6) 46356\`) regravado com a data de 24/11/2026.

## 5.98.4 — Material novo: PTFE+T46 (T-46) (24/11/2026)
Teste dos 37 perfis: todos geram; nenhum programa mudou. Em PTFE+T46 os 34 perfis com lista de material saem iguais ao
PTFE+GR, só muda o nome na linha ;MATERIAL (PSO 109: programa igual, o material vai para o desenho/histórico).
- Usuário: "acrescenta o material T-46" (no Simulador). Mesmas regras do PTFE puro / +BR / +GR / +FV: ferramentas de Teflon
  (T7D7 / T4D4, T2D14 abaixo de Ø14, bedame T8D8; faca T5D5 na secção de 1 a 3 com 1 peça), bucha automática Ø int − 2 /
  Ø ext + 2, passe único saindo de bucha. Na linha ;MATERIAL sai "PTFE+T46" (como no programa 017473). Texto "T-46" / "T46"
  em programas antigos é reconhecido como PTFE+T46.

## 5.98.3 — Alerta: PU / NBR com várias peças só no Ciclo SEM CHANFRO (24/11/2026)
Teste dos 37 perfis: todos geram; nenhum programa mudou.
- Usuário: "PU e NBR para fazer de várias peças apenas o perfil SEM CHANFRO, os outros coloca um alerta". PU, NBR e Viton
  (padrão do NBR) com 2 ou mais peças por ciclo em PSA 108, Ciclo com chanfro, PSA 108 C/ CORTE, PSA 109, PSG e PSE 108 (DP)
  mostram ATENÇÃO (faixa do topo e mensagem): fazer 1 peça por ciclo ou usar o Ciclo arruelas SEM CHANFRO. O programa continua
  saindo (com bedame). Com 1 peça ou nos outros materiais, sem alerta.

## 5.98.2 — Faca em várias peças só no Ciclo arruelas SEM CHANFRO (24/11/2026)
Teste dos 37 perfis: todos geram; nenhum programa mudou (padrões).
- Usuário: "apenas nesse modelo que vamos fazer com a faca várias peças" (Ciclo arruelas várias peças SEM CHANFRO).
  Com 2 ou mais peças por ciclo, os outros perfis não trocam mais o bedame pela faca T5D5: Ciclo com chanfro, PSA 108 C/ CORTE,
  PSA 109 e PSG em PTFE fino (secção 1 a 3), e PSE 108 (DP) em PU/NBR/Viton → bedame T8D8 (T6D16 acima de 14,8).
  Com 1 peça, como antes. O SEM CHANFRO continua com a faca em qualquer quantidade.

## 5.98.1 — PSA 108: várias peças por ciclo cortam com o bedame, não com a faca (24/11/2026)
Teste dos 37 perfis: todos geram; nenhum programa mudou (padrão = 1 peça).
- Usuário: "no PSA 108 quando fazemos para várias peças não colocar para fazer com a faca, apenas se for de 1 em 1".
  PSA 108 com 2 ou mais peças por ciclo corta com o bedame (T8D8; T6D16 com secção > 14,8 ou Celeron, G92 +1), em PU, NBR,
  Viton e PTFE fino. Com 1 peça continua a faca T5D5. Só o PSA 108 (Ciclo SEM CHANFRO e outros perfis iguais).

## 5.98.0 — PSO 109: campo Material (24/11/2026)
Teste dos 37 perfis: todos geram; nenhum programa mudou (PSO em PU igual ao de antes).
- Usuário: "preciso poder selecionar o material" (PSO 109). Campo Material com a lista completa (PU, NBR, Viton, PTFE puro,
  +BR, +GR, +FV, POM, Nylon/PEAD, Celeron). Usuário: "só o material" — o programa é o mesmo (T7D17 / interno pelo Ø / faca T5D5);
  o material vai para o desenho, o histórico e a bucha automática (Teflon: Ø int − 2 × Ø ext + 2, como nos outros perfis).
  O PSO fica fora da troca do interno pelo menor Ø e da meia rotação do Celeron.

## 5.97.4 — Interno pelo menor Ø: o recuo do passe no tarugo não conta mais (24/11/2026)
Teste dos 37 perfis: todos geram; com os valores padrão nenhum programa mudou. Do tarugo: PSR 102 22x30 PU (46428) e
22x32 PU passam de T4D14 para T1D45; PSR 102 14x22, PSR 101, PSH 105/117, PSE 106 e PSA 108 do tarugo ficam com a mesma ferramenta.
- Usuário: "programa 46428, veja por que o interno selecionou a D14". No tarugo o 1º passe é Ø13 e volta em G1 para Ø11,5 no
  fundo (recuo); a regra do menor Ø trabalhado (v5.92.0) contava esse 11,5 → faixa 10–12 com ângulo → D14. Agora só contam os
  movimentos que andam em Z (como já era nos programas em G91): menor Ø 13 → T1D45. Aplicado em todos os perfis do tarugo.

## 5.97.3 — Editar o programa: a edição não trava mais (24/11/2026)
Teste dos 37 perfis: todos geram; nenhum programa mudou.
- Usuário: "não estou conseguindo editar o programa, preciso mudar algumas coordenadas manual". Com a edição aberta, o gerador
  refazia o programa (campo do formulário mexido) e a caixa de texto sumia: ficava "Editando", sem o botão Editar, e o
  "Aplicar e simular" dava erro — só voltava recarregando a página. Agora carregar um programa fecha a edição (volta o Editar).

## 5.97.2 — PSH 110: aperto da intermediária no mínimo 0,5 no Ø (23/11/2026)
Teste dos 37 perfis: todos geram; com os valores padrão nenhum programa mudou (no padrão o aperto já passa de 0,5).
- Usuário: "estou achando muito pouco o aperto, coloca no mínimo 0,5 em relação ao diâmetro nominal". Lábios da frente da
  intermediária: Ø alojamento + aperto / Ø haste − aperto, aperto = maior entre 0,5 e 0,064·S + 0,07.
  Ex.: 36,35 x 44: Ø44,31 / Ø36,04 → Ø44,50 / Ø35,85. Base, tampa e PSH 110 30° não mudam.

## 5.97.1 — PSH 110 (chevron): entalhe da intermediária do tamanho do V — as peças encaixam (23/11/2026)
Teste dos 37 perfis (PSH 110 nas 3 peças): todos geram; só o PSH 110 mudou (o PSH 110 30° não muda).
- Usuário: "parece que uma peça está bastante dentro da outra no encaixe, elas precisam se encaixar" / "o canal parece mais raso".
  O entalhe da frente da intermediária era 0,4923·S − 1,035 (0,85 no 36,35 x 44) e o V de trás abre ±1,66: no conjunto o V
  entrava no corpo da peça seguinte. Agora o entalhe tem a abertura da base do V, a 45°: fundo (S − 0,5)/2 (1,66), e o V entra
  flanco com flanco até os ombros encostarem na face.
- Altura de cada peça pelo encaixe real de cada junta (base → 1ª, intermediária → intermediária, última → tampa); o conjunto
  continua fechando H exato. Ex.: 36,35 x 44 x 23,5 com 4 intermediárias: 4,62 → 4,87 cada. Sobreposição no conjunto montado: zero
  (conferido também em 50 x 65 x 30 e 100 x 120 x 40). Base e tampa com o mesmo formato; mudam só a altura.

## 5.97.0 — Interno com a D45 (T1D45): no máximo 30° pelas costas (23/11/2026)
Teste: os 37 perfis com os valores padrão e em PU com Ø 20, 33 e 45 (148 programas): todos geram; só mudaram PSH 117,
PSH 125, PSE 102 R e PSE 127 quando o interno é a T1D45 (Ø de 12 a 40). Com a D12 (Ø ≥ 40) e nos padrões, nada mudou.
- Usuário: "ajusta a D45, ela não faz chanfro de 45 graus atrás, no máximo 30". Com a T1D45:
  - PSH 117 / PSH 125: a saída do interno depois do V de trás (fora da peça) era 45° → 30°.
  - PSE 102 R: chanfro interno de trás 45° → 30° com o eixo (mesmo comprimento em Z; o desenho acompanha).
  - PSE 127: chanfro interno de trás (0,3) 45° → 30° com o eixo (o desenho acompanha).
- Ficaram como estão (são a forma da peça, não chanfro): PSH 110 intermediária (flanco do V a 45°, encaixe do conjunto) e o
  canal arredondado do interno do PSE 127 (a metade da frente do canal passa de 30°).

## 5.96.9 — PSG 103: desbaste em Z contínuo (23/11/2026)
Teste dos 37 perfis: todos geram; com os valores padrão nenhum programa mudou (peça curta já era uma etapa).
- Usuário: "o desbaste está em duas etapas, lembra da regra que precisa ser contínuo". O PSG 103 passa a desbastar cada Ø de
  uma vez até o fim em Z, como o PSG 101 (ex.: 181 x 200 x 12, bucha 171 x 207: era "EM Z 2 ETAPAS DE 6.775", agora um passe
  até Z −13,55). Só o PSG 103; PSA 108/109 e PSG 104 continuam iguais.

## 5.96.8 — PSG 103: cota da secção menor (parede do rebaixo) no detalhe B (23/11/2026)
Nenhum programa muda (teste dos 37 perfis: todos geram, nenhum programa mudou; só o desenho do PSG 103 mudou).
- Usuário: "preciso de cota nessa secção menor". O detalhe B do PSG 103 ganha a cota da parede do rebaixo
  ((Ø ext − Ø rebaixo) / 2, ex.: 181 x 200 x 12 com rebaixo Ø194 → 3), ao lado da secção total.

## 5.96.7 — VEDADOR 46399: desenho no cadastro 46245 (23/11/2026)
Simulador não muda (só `Programas avulsos`).
- PDF regravado com COD INTERNO 46245 e pedido `_PEDIDOS ARGUS\46245_046399.json` (Anexo 1 + programa 046399) na fila do Kuru.

## 5.96.6 — VEDADOR 46399: rampa do Ø48 a 45° (23/11/2026)
Simulador não muda (só `Programas avulsos`).
- Usuário: "essa descida coloca um ângulo de 45 graus, vai ficar menos material para o bedame". A T7D7 desce do Ø50,8 para o
  Ø48 a 45° (até Z −8,4); o bedame faz 2 mergulhos na parede. `046399.PIT` e `MCS 500` regravados no W:.

## 5.96.5 — VEDADOR 46399: passes até Z −25 (largura do bedame) (23/11/2026)
Simulador não muda (só `Programas avulsos`).
- Usuário: "em Z no final precisa ter no mínimo a medida do bedame, que é de 1 mm". Desbaste externo e furo vão até Z −25
  (face de trás + 1 do bedame). `046399.PIT` e `MCS 500` regravados no W:.

## 5.96.4 — VEDADOR 46399: 1 mm para o acabamento e nada saindo atrás da peça (23/11/2026)
Simulador não muda (só `Programas avulsos`).
- Usuário: "deixa pelo menos 1 mm para tirar no acabamento e a parte de trás não precisa sair fora da peça". Desbaste externo e
  interno deixa 1 no Ø; acabamento da T7D7 termina no fim do chanfro de trás (não segue o chanfro para fora), passes até Z −24,78,
  furo até Z −24,5; o bedame corta desde o Ø64. `046399.PIT` e `MCS 500` regravados no W:.

## 5.96.3 — VEDADOR 46399: Ø48, cone e chanfro de trás com a T7D7; bedame só na parede e no corte (23/11/2026)
Simulador não muda (só `Programas avulsos`).
- Usuário: "essa parte faz com a T7D7, o bedame faz só o paralelo nas costas". A T7D7 desce do Ø50,8 para o Ø48 numa rampa com
  a inclinação do cone e faz Ø48, cone e chanfro; o bedame T8D8 só tira a rampa até a parede reta em Z −7 e corta. `046399.PIT` e
  `MCS 500` regravados no W: (o desenho não muda).

## 5.96.2 — VEDADOR (33 X 50.8 X 24) 46399: programa e desenho avulso em PEAD (23/11/2026)
Simulador não muda (só arquivos novos em `Programas avulsos`).
- Secção tirada do STL do Inventor; frente = face do Ø50,8, uma operação, bucha 31 x 62. T3D3 face, T4D4 interno (rebaixo
  Ø47 x 4), T7D7 externo Ø50,8, bedame T8D8 faz o degrau Ø48, o cone, o chanfro de trás e o corte. Gravados no W:
  `046399.PIT`, `MCS 500\46399.txt` e o PDF na pasta do desenho.

## 5.96.1 — PSE 108 (DP): material volta a trocar as ferramentas depois de salvar (23/11/2026)
Nenhum programa padrão muda (teste dos 37 perfis: todos geram, nenhum mudou).
- Depois de salvar um programa, a primeira alteração na peça voltava as tolerâncias do desenho ao padrão e junto zerava o
  TIPO DA PEÇA (DP → "Automático"). O botão continuava mostrando PSE 108 (DP), mas o gerador virava Arruela ISO, sem material:
  trocar PU/NBR/PTFE não mudava nada (sempre T7D7 / T4D4 / T8D8). Agora o tipo da peça fica; as tolerâncias continuam voltando ao padrão.

## 5.96.0 — Abrir o Simulador sem ~130 consultas ao W: (22/11/2026)
Nenhum programa muda (teste dos 37 perfis: todos geram, nenhum mudou).
- Ao abrir, o Simulador procurava no W: a foto de cada ferramenta da biblioteca, uma por uma (2 consultas por ferramenta,
  ~130 no total, todas "não existe" — enchiam o console de erros 404). Agora lista a pasta `FERRAMENTAS SIMULADOR` uma vez
  e só lê as fotos que existem: 2 consultas, ~0,15 s em vez de ~3 s de tráfego no W:. As imagens do desenho saem iguais.

## 5.95.0 — Abrir Simulador mais rápido (22/11/2026)
A janela preta do "Abrir Simulador" demorava ~13 s neste PC. Causa: o DNS da rede `partsseals` (172.16.99.32) não
responde nomes da internet; cada nome novo esperava ~11 s até o Windows tentar o DNS do Wi-Fi, e o github.com só fica
guardado 60 s — quase toda abertura pagava essa espera. Agora ~1,5 s (DNS já respondido) e ~4 s (DNS frio).
- `atualizar.ps1`: pergunta o DNS antes (prazo de 3 s); se não responder, abre a versão já baixada na hora e baixa a nova
  escondido, por trás (`-SoBaixar`), para a próxima abertura. Todo pedido ao GitHub tem prazo. Sem versão baixada no PC, espera.
- `atualizar.ps1`: não espera mais 2 s no fim quando não há versão antiga para apagar.
- `abrir.ps1`: se o servidor que está rodando já é desta versão e responde, não religa (economiza ~2 s).
- `abrir.ps1`: não lê o Simulador inteiro do W: para comparar quando o tamanho e a data batem com a última cópia (~1 s).
- O log (`log.txt`) mostra quanto tempo a consulta ao GitHub levou.

## 5.94.0 — Cadastro de ferramentas: lâminas confirmadas pelo usuário (21/11/2026)
Só a biblioteca 🧰 Ferramentas (nenhum programa muda).
- **T8D8:** lâmina WNT 3002.1,0.13.L WPU7620 (1 mm) — saiu o "H1002".
- **T6D16:** lâmina MGMN 200 G H01 (2 mm, neutra) no suporte MGEHL 2020-2 — saiu o "H1002".
- **T6D6** e **T4D14:** afiadas fora de padrão (sem código de catálogo) — saiu o "H1000" da T6D6.
- **T4D74 / T4D84 (bedame 0,8):** suporte MB-E16-34-09R e pastilha MB-09R080-04-14L 1025.
- Suportes, pastilhas e lâminas: saíram os itens H1002 e H1000 (códigos que não existem).

## 5.93.0 — Cadastro de ferramentas: dados que faltavam (21/11/2026)
Só a biblioteca 🧰 Ferramentas (os geradores não leem esses campos; nenhum programa muda).
- Suportes e pastilhas dos .txt do W: (Suportes.txt, Pastilhas Para usinagem.txt, TABELA DE CODIGOS FERRAMENTAS.txt):
  T1D1, T4D4, T1D45, T7D7, T7D17, T6D16, T8D8, T6D26, T6D36, T2D13, T7D37.
- Ø mínimo pela regra do interno (5.92.0): D14 Ø4, D81 Ø10, D45 Ø12, D4 Ø15; D81 também na T2 (T2D81) e textos de uso
  da D14, D45 e D81 com a regra nova. Externos/internos de aço (D37, D44, D47, D51) com material "Aço".
- Ficaram para o usuário confirmar: lâmina da T8D8 e da T6D16 (txt × H1002), pastilha da T4D14, suporte do bedame 0,8 (D74/D84).

## 5.92.0 — Ferramenta do interno pela tabela nova e faca no PTFE fino (21/11/2026)
Regra do usuário (pelo MENOR Ø que a ferramenta trabalha):
- **PU:** D14 (T4D14) abaixo de Ø10 · **D81 (T4D81)** de 10 a 12 · D45 (T1D45) de 12 a 40 · D12 (T2D12) de 40 para cima.
- **PTFE, POM, PEAD, NBR e Viton:** D14 (T2D14) abaixo de Ø10 · **D81 (T2D81)** de 10 a 12 · D14 de 12 a 15 · D4 (T4D4) de 15 para cima.
- A D81 só faz interno **reto**: com chanfro, ângulo ou perfil no interno, de 10 a 12 fica a D14.
- Mudou: D45 no PU começa em Ø12 (era 11); D4 começa em Ø15 (era 14); NBR e Viton passam a seguir a coluna do PTFE (antes sempre D4);
  D14 faz a partir de Ø4 (era 3,5). Nas arruelas sem desbaste interno (bucha justa) a regra agora também vale.
- **Corte:** PTFE (puro, +BR, +GR, +FV) com secção de 1 a 3 mm corta com a **faca T5D5 F0.22** (antes bedame T8D8).
- Exemplos padrão dos 37 perfis: iguais.

## 5.91.0 — Regra da faca em PU também nos perfis antigos (21/11/2026)
- A regra da 5.89.0/5.90.0 (PU com sobremetal externo > 10 no Ø) agora vale também no **DH PSH 129, PSE 125 DPR, PSH 110, PSO 109
  e PSA 108**: passes de desbaste acima do Ø ext **+1 mm** em Z (> 15: **+2 mm**) e o corte (faca T5D5; no DPR o bedame) entra e
  recua a **10 mm acima da peça**, não mais pela bucha. No PSH 110 a saída do acabamento externo também fica a 10 mm da peça.
- O intervalo (G92) não muda. PSA 108: a faca já entrava a 10 mm, só o desbaste muda (PSA 108 C, PSA 109, PSG e ciclos iguais).
- NBR/outros materiais e PU com pouco sobremetal: iguais. PSH 110 30° não mudou.

## 5.90.0 — PU com sobremetal grande: saída do acabamento externo a 10 mm da peça (20/11/2026)
- Depois do acabamento externo (último passe da T2D2), a ferramenta subia em G0 até a bucha + 1/+2 (no PSR 211 PU bucha 40 acima:
  X154,5). Como o desbaste já tirou o material de cima, agora sobe só até **10 mm acima da peça** (maior Ø + 10; ex. X124,5) e volta em Z.
- Só quando vale a regra da 5.89.0 (PU com sobremetal externo > 10 no Ø), nos mesmos perfis. Os outros casos não mudam.

## 5.89.0 — PU com sobremetal grande: passes +2 mm e faca/T6 a 10 mm da peça (20/11/2026)
Regra do usuário (todos os perfis em PU com faca):
- **Sobremetal externo > 15 mm no Ø** (bucha ext − Ø ext): os passes de desbaste acima do Ø ext vão **2 mm** a mais em Z
  (de 10 a 15 continua +1 mm, regra de 09/11). O suporte da faca não pega no material que sobra. O intervalo (G92) não muda.
- **T5 (faca) e T6** entram e recuam a **10 mm acima da peça** (maior Ø + 10 no X), não mais pela bucha, quando a regra acima vale
  (PU com sobremetal > 10). Perfis: PSE/PSH do padrão Fast Seal (PSE 102 R, 103, 105, 106, 107, PSH 106, 107, 117…), PSR 211/212,
  PSE 120 e PSR 102. PSR 101 e DUAL já entravam assim.
- PSR 101 e PSE 120: o milímetro a mais dos passes de cima deixou de entrar no G92 (como já era nos outros perfis).
- Sem mudança: perfis que não são PU, PU com sobremetal até 10 mm e os modelos antigos (PSH 129 DH, PSE 125 DPR, PSH 110, PSO 109,
  PSA 108, arruelas e anel).

## 5.88.0 — Pedidos ARGUS que o Kuru recusava (20/11/2026)
Visto no Kuru Nuvem > Projeto > Pedidos do Simulador: 80 pedidos, 48 em conflito e 22 com erro.
- **PSE 102 R / PSE 120 (anel A) e PSH 110 (peças A/B):** o pedido apontava o PDF numa pasta com o "A" no fim
  (`…46354A\…46354A.pdf`), mas o desenho é salvo na pasta sem o "A" (`…46354\…46354A.pdf`) → "PDF não encontrado".
  Agora o pedido (e a mensagem "desenho: …") usa a pasta certa. Os 4 pedidos parados (46302–46305) foram corrigidos na fila
  e voltaram para "pendente" (cópia antes da correção em `%LOCALAPPDATA%\FastSealCreator\backup-pedidos-20261120`).
- **"Arquivo Fagor do programa não foi encontrado":** o programa tinha sufixo no nome (`046198 164X205.PIT`,
  `046203 9X30 CICLO 5 PÇ.PIT`) e o Kuru procurava só `046198.PIT`. O pedido agora leva o nome real em
  `"arquivoPrograma"`; se não existir programa com o número, o Simulador avisa na hora ("⚠ NÃO existe programa…").
  Especificação (`Claude contexto/ESPEC Kuru…`) e módulo `Kuru - fila ARGUS/filaPedidosArgus.js` já leem o campo
  (`node teste-fila.js` → TESTE OK, com o caso novo). **Falta quem mantém o Kuru ler `arquivoPrograma`** na versão dele.
- Programas gerados: os 37 perfis iguais à 5.87.0 (testar-perfis).

## 5.87.0 — Proteção contra travamento com vários PCs + Kuru (20/11/2026)
- Usuário (3 PCs com o Simulador + Kuru em modo automático): "travamento e instabilidade com todos acessados ao mesmo tempo".
  Teste com 4 servidores juntos no W: não mostrou lentidão; o risco real é o W: demorar ou sumir por alguns segundos.
- **A. Servidor atende vários pedidos ao mesmo tempo** (`Servidor Simulador.ps1`, até 16 atendentes): um pedido preso no W:
  não segura os outros. Medido: um "conferir pasta" no meio de 4 listas grandes levava 1,7 s → 0,02 s; com um pedido preso,
  os outros respondem em 0,03–0,1 s. O `/ping` responde sem passar pelo W:.
- **B. Tempo-limite com aviso claro** (Simulador): ler/procurar no W: espera no máximo 20 s, gravar 60 s. Passou disso →
  "NÃO salvo: O W: não respondeu em 20 s… Nada foi gravado — tente de novo" (na gravação: "confira na pasta se gravou").
  W: sem resposta não vira mais "arquivo não existe" (o "Substituir?" não é pulado) e não cai nas buscas de reserva.
- **C. Servidor se religa sozinho**: o processo vigia liga o servidor e, se ele cair, liga de novo (~3 s). Não religa se o
  "Abrir Simulador" desligou de propósito (outro servidor já responde), se a porta está ocupada ou se a versão foi apagada.
  Na tela: faixa vermelha "Servidor do Simulador desligado — religando sozinho…" (confere a cada 20 s) que some quando volta.
- **D. Kuru sem congelar** (`Kuru - fila ARGUS/filaPedidosArgus.js`): a varredura automática usa acesso ao W: que não trava
  a janela do Kuru; avisa no log se esperar o W: mais de 10 min. Botões iguais. `teste-fila.js` ganhou o teste "W: lento".
  **Quem mantém o Kuru precisa copiar o arquivo de novo** (o Kuru não baixa da main sozinho).
- Nenhum programa muda: testados os 37 perfis (iguais à main 5.86.0).
## 5.86.0 — Aviso de desenho/programa já existente + 📄 Documentos (POP-PS-001) na main (20/11/2026)
- Usuário aprovou trazer para a main as branches de teste de 17/11/2026 (`teste/duplicados` e `claude/documentos`, ajustadas à 5.85.1).
- **Já existe desenho com essas medidas** (pasta DESENHOS\<família>, folga 0,006; lista de cada família guardada 10 min):
  - ao gerar: "⚠ JÁ EXISTE desenho com essas medidas: 46025 — confira antes de salvar um novo";
  - ao salvar (programa novo): com número → OK salva um NOVO mesmo assim / Cancelar abre o existente no 🔎 Ver programa;
    sem número (desenho antigo) → pede o número do ARGUS: o programa salva com ele e a pasta do desenho ganha o número
    (servidor: `/fs/move` só renomeia dentro da mesma pasta de DESENHOS, nunca sobrescreve). Sem o servidor, avisa para renomear à mão.
  - Mantidas as mensagens da 5.70.3 ("NÃO salvo: …") quando alguma pergunta é cancelada.
- **📄 Documentos** na tela inicial: POP-PS-001 (PSA 108, PSG 101, PSH 106, PSE 106 e ciclos) embutido no Simulador + os arquivos
  da pasta `Arruela Padronizada\Documentos` do W:, se houver. O POP tem as fotos das telas: o arquivo passa de 1,35 para 2,8 MB
  (abertura medida +30 ms).
- Testes: 37 perfis geram, nenhum programa mudou; com o W: real, PSH 106 100 x 120 x 12 avisou o desenho já existente sem nº.

## 5.85.1 — Teste dos perfis: uma base por porta (20/11/2026)
- `testes\testar-perfis.ps1`: dois testes ligados ao mesmo tempo (ex.: `-Ref` diferente em outra `-Porta`) usavam o mesmo
  arquivo de base e um trocava a base do outro. Agora cada porta tem a sua (`base-8790.html`). Simulador e programas não mudam.

## 5.85.0 — Servidor mais rápido para salvar e abrir + teste dos perfis neste PC (20/11/2026)
- Pedido do usuário: "maior velocidade e desempenho e menos dúvida" (itens 1, 2 e 4 aprovados).
- **Salvar mais rápido**: o próximo número livre não lista mais a pasta Programas_CNC inteira (~50 mil arquivos, ~5 s pelo
  servidor). O servidor aceita filtro (`/fs/list?...&f=046*`) e o Simulador pede só os milhares do próximo número ("046*" e
  "047*": ~0,04 s). O "Alterar programa", quando não acha na lista guardada, também procura só "NNNNNN*". A lista inteira
  (Ver programa) ficou ~4x mais rápida (4,8 s → 1,3 s): o JSON é montado sem chamar função por arquivo. Mesmo número de antes
  (conferido: 046051 pelos dois jeitos).
- **Abrir mais rápido**: o servidor entrega a página da cópia local (o `Simulador CNC.html` ao lado do servidor, baixado pelo
  atualizador) e guarda na memória; só lê de novo se o arquivo mudar. Se a cópia do W: for mais nova (outro PC atualizou),
  serve a do W:, como antes. 1ª abertura 0,8 s → 0,08 s; funciona mesmo com o W: lento.
- **Teste dos perfis neste PC** (sem node/Playwright): `powershell -ExecutionPolicy Bypass -File testes\testar-perfis.ps1`
  abre `testes/testar-perfis.html`, que gera programa e desenho dos perfis na versão desta pasta e na main do GitHub e mostra
  quem falhou, quem mudou e a diferença linha a linha (~5 s). Opções: `-Ref <branch/commit>`, `-Base arquivo.html`, `-SemBase`.
- Programas não mudam: teste novo x main — "Todos os 37 perfis geraram programa. Nenhum programa mudou".
- Branch `teste/ferramentas` (5.70.0 de teste) apagada do GitHub: substituída pela 5.84.0.

## 5.84.0 — Ferramenta interna pelo menor Ø trabalhado e recuos do G0 por tabela (19/11/2026)
- Pedido do usuário: tirar dos programas de `Programas_CNC` (45.598 programas Fagor; época atual 025000–045999) as regras de
  ferramenta e de recuo, com prioridade abaixo de Ø40, e aplicar no Simulador.
- **Ferramenta interna pelo MENOR Ø que ela trabalha** (1º passe de desbaste / furo da bucha / acabamento), não pelo Ø final:
  PU T4D14 abaixo de Ø11 · T1D45 de 11 até 40 (só PU) · T2D12 a partir de 40 (nos programas: T2D12 só com menor Ø ≥ ~39;
  T1D45 de 11 a 39; T4D14 abaixo de ~10). PTFE/+BR/+GR/+FV, POM e PEAD: T4D4 a partir de Ø14, abaixo a D14 (T2D14).
  Externa não muda pelo Ø (T2D2 no PU desde Ø8). Ex.: PSA 108 40x60 bucha 32 → T1D45 (menor Ø 37); gaxeta 12x20 → T4D14
  (1º passe Ø8,5); 42x54 bucha 32 → T1D45; tarugo → T1D45 (1º passe Ø12,5). Campo "Ferramenta interna" digitado continua valendo.
  Gaxetas (estilo Fast Seal): gera de novo com a ferramenta certa (30° pelas costas / alcance mudam com ela). Arruelas e DP: troca
  o código. PSH 110 (ferramenta fixa no gerador): só aviso de ATENÇÃO quando não bate.
- **Recuos do G0 depois de cada passe**: folga mínima no Ø por ferramenta, material e faixa do Ø do passe (<11 · 11–21 · 21–30 ·
  30–40 · ≥40), pelas medianas dos recuos corrigidos à mão: T2D2 2 · 2 · 2,5 · 2,5 · 3; T7D7 1,5 (≥40 fora do PU: 2); T1D45
  2,5 · 3 · 3 · 3; T2D12 3,5 (≥40); T4D4 2 (≥40 fora do PU: 2,5). Recuo maior que já saía (bucha + 2, +1 do PU da 5.81.0) fica.
  Interno nunca abaixo do Ø mínimo da ferramenta (T2D12 39, T1D45 11, D14 3,5) nem, no tarugo, 1,5 abaixo do menor passe.
- **D14** (T4D14 no PU / T2D14 no PTFE, POM, PEAD — mesmo corretor "INTERNO AFIADO"): barra fina, recuo EXATO de 1 no Ø
  (0,5 nos furos pequenos, preso no Ø3,5), como nos programas corrigidos (moda 1, depois 0,5).
- Testes no navegador: os 37 perfis geram; 1032 casos (22 perfis × 12 medidas de Ø6 a Ø48 × PU/PTFE × bucha/tarugo) sem erro;
  1346 recuos mudados, nenhum ficou menor que antes (fora a D14).

## 5.83.3 — PSR 212: Ø do calcanhar interno dentro do corte A-A (19/11/2026)
- Usuário: "joga essa cota central dentro do desenho" (Ø40,54 no 40 x 48). A cota do Ø do calcanhar interno (com a tolerância)
  passa a ficar dentro do corte A-A, atravessando o furo no meio do trecho reto do calcanhar; as outras cotas de trás ficam mais juntas.
- Só o desenho do PSR 212; programas iguais (148 casos); desenho de todos os perfis gera (retrato e paisagem).

## 5.83.2 — PSR 212: alturas do desenho sem encavalar (19/11/2026)
- Usuário: "arruma essas da altura, está uma em cima da outra". As 4 cotas de altura da secção ampliada (lábio, altura menor, corpo,
  total) ficavam a 16 px uma da outra e a tolerância (0 / −0,2) batia na linha de cima; agora 26 px entre elas.
- Só o desenho do PSR 212; programas iguais. Teste no navegador: 148 programas iguais; desenho de todos os perfis gera (retrato e paisagem).

## 5.83.1 — PSR 212: desenho — só números nas alturas, secção total e secção de trás (19/11/2026)
- Usuário: "tira essas escritas" → as alturas da secção ampliada saem só com o número (sem "corpo" e "altura menor").
- "Preciso da secção total igual estava no padrão antigo": na frente, lábio ext. / abertura do canal / lábio int. em corrente e a
  secção total lábio ext. → lábio int. com a tolerância (40 x 48 x 5,5 x 7: 1,24 · 2,43 · 1,33 · 5 ±0,2).
- "Atrás a secção do diâmetro rebaixo até a ponta do lábio interno": (Ø degrau − Ø ponta int.) / 2 (ex.: (45,6 − 39) / 2 = 3,3).
  Saiu a cota "Secção 4,5" (calcanhar → ponta).
- Só o desenho do PSR 212; programas iguais.

## 5.83.0 — PSR 212: chanfro menor na altura menor + desenho no padrão novo de cotas (19/11/2026)
- Pedido do usuário: "diminui a proporção do chanfro na altura menor e atualiza o padrão de cotas e desenho que falamos mais cedo".
- Chanfro da aresta do degrau (na altura menor): metade do chanfro do perfil (mín. 0,2, de 0,05 em 0,05). Ex. 40 x 48 x 5,5 x 7:
  0,5 → 0,25 x 45° (T2D2 começa o chanfro em Z −3,95 em vez de −3,7; T6D6 entra em X48,5). Os outros chanfros iguais.
- Desenho do PSR 212 no padrão aprovado no VEDADOR 75 x 95 x 26: VISTA FRONTAL + CORTE A-A com todos os Ø (trás à esquerda, frente/
  canal à direita = Z0; tolerâncias como antes) e SECÇÃO (ampliada) só com o contorno, as alturas a partir da face (lábio, altura
  menor, corpo, altura total), o interno em cota corrida (rampa, calcanhar, lábio), profundidade e abertura do canal e a secção.
  Sem chanfros, raios nem ângulos.
- Só o PSR 212 muda (programa e desenho). Teste no navegador (148 casos): todos geram; só o PSR 212 mudou.

## 5.82.2 — PSR 212: "Altura menor" medida da face (19/11/2026)
- Usuário: "essa é a altura menor em relação à face". O campo passa a ser **"Altura menor — da face até o degrau (vazio = corpo −
  0,3 × corpo)"** (chave nova `hm`, para não ler errado valores antigos salvos): parede do degrau em Z = −(altura menor) e comprimento
  do degrau atrás = corpo − altura menor. Ex.: corpo 6,5 e altura menor 3,5 → T6D6 desce em Z −3,5 (igual ao antigo comprimento 3).
- Vazio: igual a antes (degrau 0,3 × corpo). Altura menor maior que o corpo: aviso "degrau curto demais".
- Desenho: a cota do degrau continua o comprimento atrás do corpo. Só o PSR 212.
- Teste no navegador (148 casos): todos geram; nenhum programa mudou com o campo vazio.

## 5.82.1 — PSR 212: campo "Altura menor" como a 1ª altura (19/11/2026)
- Pedido do usuário: o campo "Comprimento do degrau em Z, a partir da trás do corpo" passa a se chamar **"Altura menor — degrau,
  a partir da trás do corpo (vazio = 0,3 × corpo)"** e fica logo depois dos diâmetros, antes de "Altura do corpo".
- Mesmo valor e mesma conta de antes (chave `hs`): programa e desenho não mudam. Só o PSR 212.
- Teste no navegador (148 casos): todos geram; nenhum programa mudou.

## 5.82.0 — Itens em PU: até 6 mm no Ø para tirar = 1 passe só (19/11/2026)
- Pedido do usuário: "se for tirar pouco material nos diâmetros, até 6 mm, coloca em apenas 1 passe".
- Programas estilo Fast Seal (seções OUTSIDE / INSIDE) em PU: em cada lado, se o material a tirar no Ø for ≤ 6, saem os passes
  de desbaste e fica só o acabamento (FINISH). Externo: Ø ext. da bucha − menor Ø do acabamento externo; interno: maior Ø do
  acabamento interno − Ø int. da bucha (tarugo nunca). Ex.: PSE 106 padrão (bucha 96 x 129), interno 101,7 − 96 = 5,7 → só o
  acabamento; o externo (129 − 98,5... tira mais de 6) continua com desbaste.
- Com as medidas padrão mudam: PSE 103, 105, 106, 107; PSH 131; PSR 101, 211, 212; DUAL. Com bucha apertada também PSE 120, 127.
  Outros materiais e os perfis estilo planilha (arruelas, ISO, DH, DP...): iguais. G92 igual.
- Teste no navegador (148 casos: 37 perfis padrão / NBR / bucha apertada): todos geram; nas mudanças só saíram linhas de desbaste.

## 5.81.0 — Itens em PU: recuos do externo +1 mm e do interno −1 mm (padrão do PSR 102) (19/11/2026)
- Pedido do usuário: "nos itens em PU pode alterar para esse padrão externo e interno" (o do PSR 102, 5.80.4).
- Programas no estilo Fast Seal (seções OUTSIDE / INSIDE) com material PU: o recuo em G0 depois de cada passe (desbaste reto,
  contorno e acabamento) vai 1 mm (no Ø) mais para fora no externo e mais para dentro no interno, e o G0 de volta em Z acompanha.
  Furo no tarugo: recuo X − 0,5 → X − 1,5. Ex. PSE 106 padrão: X129,4 → X130,4 · X130 → X131 · X95,6 → X94,6 · X96,5 → X95,5.
- Mudam (em PU): PSE 102 R, 103, 105, 106, 107, 118, 120, 127; PSH 103, 105, 106, 107, 108, 110, 110 30°, 117, 121, 125, 131;
  PSR 101, 211, 212; DUAL. PSR 102 já estava assim (sem mudança). Face, canal frontal, T6D6 e corte: iguais.
- Não mudam: outros materiais (NBR, Viton, PTFE...) e os perfis no estilo planilha (arruelas, PSA/PSG, ISO, DH, DP, DHR, PSO),
  que já saem do material em G1 antes do G0.
- Teste no navegador (185 casos: 37 perfis × padrão/PU/NBR/outros): todos geram; só mudaram os X dos recuos em ±1; nenhum G0 de
  recuo fica dentro da faixa do G1 anterior.

## 5.80.4 — PSR 102: recuos do externo +1 mm e do interno −1 mm (19/11/2026)
- Pedido do usuário: "aumenta mais 1 mm no recuo do externo e menos 1 no interno" (no Ø). Ex. 120 x 138,6 x 10 x 18, bucha 101 x 142:
  - externo (T2D2): passes retos X136,4 → X137,4 e X130,4 → X131,4; contorno de desbaste X145,6 → X146,6; acabamento X143 → X144;
  - interno (T2D12): passes X106,6 → X105,6 e X112,6 → X111,6; contorno X112,6 → X111,6; acabamento X117 → X116;
    tarugo: recuo do furo X − 0,5 → X − 1,5.
- Só o PSR 102 muda (os outros perfis que usam o mesmo desbaste continuam iguais). Teste no navegador: 37 perfis geram
  programa; só o PSR 102 mudou.

## 5.80.3 — PSR 102: recuo do desbaste externo acima do caminho do G1 (19/11/2026)
- Usuário (120 x 138,6 x 10 x 14/18, PU, bucha 142): "linha verde em G1, a pontilhada em G0 — isso não pode". O contorno de
  desbaste da T2D2 sobe em G1 até X143,6 em cima do calcanhar e o recuo em G0 voltava em X142,4 (abaixo do G1, colado na bucha).
  Agora o recuo vai ao maior X do contorno (ou da bucha) + 2: `G0 X145.600 Z-18.900` / `G0 X145.600 Z3.000`.
- Só o PSR 102 muda. Teste no navegador: 37 perfis geram programa; só o PSR 102 mudou.

## 5.80.2 — PSR 102: recuo da T3D3 não passa mais em G0 por cima do lábio (19/11/2026)
- Usuário (120 x 138,6 x 10 x 18, PU, bucha 101 x 142): depois de facear o calcanhar (T3D3 em Z −8 até X129,73) o recuo era
  `G0 X129.730 Z5.000` — rápido em Z rente ao lábio (0,4 do contorno). Agora: `G1 X129.730 Z-7.800` (sai 0,2 da face),
  `G0 X139.600 Z-7.800` (acima do Ø ext. + 1) e `G0 X139.600 Z5.000`. G92 igual.
- Só o PSR 102 muda. Teste no navegador (sem Node neste PC): 37 perfis geram programa; só o PSR 102 mudou.

## 5.80.1 — Desenho não duplica mais o PDF que já existe com sufixo (19/11/2026)
- "Está duplicando os desenhos": a pasta já tinha "PSH 129 (235 X 245 X 7.9) 46359 - PU - PREPARACAO.pdf" (salvo pela impressão
  do navegador em 18/11) e o simulador, que só conferia o nome exato, gravou outro "… 46359.pdf". Agora ele acha
  "<nome> - ….pdf" na pasta, pergunta "Substituir?" e grava em cima DESSE arquivo (mesmo nome): um PDF só por desenho.
  Salvar em lote (manter o que existe) também reconhece. Regravar com o código novo usa o mesmo arquivo.
- No W: (últimos 10 dias) 23 pastas já estão com os dois PDFs; não foram mexidas.
- Programas: nenhum perfil mudou (37 perfis geram programa e desenho).

## 5.80.0 — Material novo: PTFE+FV (Teflon + fibra de vidro) (19/11/2026)
- Nas listas de material de todos os perfis (gaxetas, raspadores, arruelas, guias, DP, DH, PSE 120/102 R, PSH 110, DUAL...).
- Mesmas regras do PTFE puro / +BR / +GR: ferramentas de Teflon (T7D7 / T4D4, T2D14 abaixo de Ø14, bedame T8D8), bucha
  automática Ø int − 2 / Ø ext + 2, passe único saindo de bucha. Na linha ;MATERIAL sai "PTFE+FV". Texto livre "TEFLON + FV"
  ou "fibra de vidro" em programas antigos é reconhecido como PTFE+FV.
- Teste: 76 casos (37 perfis no padrão + cada lista de material) — padrão igual; em PTFE+FV cada perfil sai igual ao PTFE+GR
  (só o nome do material muda).

## 5.79.4 — PSA 108 e Ciclo SEM CHANFRO: ferramentas do PU e corte com a faca em PU / NBR (19/11/2026)
- Em PU (usuário escolheu "gaxetas PU com faca"): externo T2D2, interno T4D14 (Ø < 11) / T1D45 (11 a 40) / T2D12 (> 40),
  corte com a faca T5D5. Antes ficava T7D7 / T4D4 / T8D8 (PSA 108) ou T5D5 (SEM CHANFRO).
- Usuário: "PU e NBR só se corta com a T5D5" → no PSA 108 em PU, NBR e Viton (padrão do NBR) o corte é a T5D5, também com
  secção > 14,8 (antes ia para o bedame 2 T6D16 com G92 +1; agora G92 normal e espaço entre peças pelo campo do bedame).
  NBR / Viton: externo e interno continuam T7D7 / T4D4.
- PEAD, PTFE, POM, Celeron: iguais. PSA 108 C, PSG 101/103/104, PSA 109, Ciclo com chanfro e os outros perfis: iguais.
- Teste: 133 casos (37 perfis + arruelas em PU/NBR/PEAD/PTFE em 4 tamanhos) geram programa; só mudaram PSA 108 e SEM CHANFRO
  em PU/NBR.

## 5.79.3 — Ciclo arruelas SEM CHANFRO: interno já posiciona no Ø do 1º desbaste (19/11/2026)
- Igual ao PSA 108 (5.79.2): a T4D4 ia em G0 até X(Ø int da peça) a Z3 com a bucha ainda fechada e só depois para o 1º desbaste.
  Agora (34 x 40 x 2,5, bucha 13 x 46): T4D4 → G0 X19.333 Z3 → G1 Z-6 F.1. Sem desbaste interno: como antes.
- Só o SEM CHANFRO; os outros perfis iguais (teste dos 37 perfis).

## 5.79.2 — PSA 108: interno já posiciona no Ø do 1º desbaste (19/11/2026)
- PSA 108 34 x 40 x 2,5 com bucha 13 x 46: a T4D4 ia em G0 até X34 Z3 (Ø int da peça, 3 mm acima da face, com a bucha ainda
  fechada em 13) e só depois para X19.333. Agora: T4D4 → G0 X19.333 Z3 → desbaste. Perigoso em G0 tão perto da peça (usuário).
- Só o PSA 108 com desbaste interno. PSA 108 C, PSG 101/103/104, PSA 109 e os outros perfis: iguais (teste dos 37 perfis).

## 5.79.1 — Desbaste que só andava no Ø da bucha sai em TODOS os perfis (19/11/2026)
- O que foi feito no PSE 107 (5.78.1) agora vale para todos os perfis que usam o desbaste estilo Fast Seal, no externo e no
  interno: com bucha de pouco material, a passada de contorno ficava inteira no Ø da bucha (sem cortar nada), colada no
  lábio / no acabamento. Se nenhum ponto dela entra no material, ela sai; o acabamento externo ganha o F0.160.
- Com bucha Ø int − 2 / Ø ext + 2 mudam: PSE 102 R, 103, 105, 106, 107, 118, 120; PSH 103, 105, 106, 107, 108, 117, 121, 125;
  PSR 211, 212. Nas medidas padrão só o PSE 118 (interno em X96, na bucha). Com bucha normal: iguais.
- Teste: 71 casos (37 perfis no padrão + bucha apertada) geram programa; só saíram passes que não cortavam.

## 5.79.0 — Faca aproxima no mínimo 10 mm acima da peça em TODOS os perfis (19/11/2026)
- Pedido do usuário: a ferramenta de corte (faca T5D5, bedame T8D8 / T6D16) aproxima e recua no mínimo 10 (no Ø) acima do
  maior Ø da peça (lábio incluído). Quando já ficava mais longe (bucha grande, parâmetro maior), continua como antes — nunca
  chega mais perto do que chegava. Constante FACA_MIN = 10.
- Gaxetas/raspadores estilo Fast Seal (PSE/PSH 103, 105, 106, 107, 108, 117, 118, 121, 125, PSR 211/212): era Ø bucha + 0,2
  (ex.: 129,2) → maior Ø do contorno + 10 (ex.: 131,5). PSE 107 125x140x18: X150 → X151,5 (lábio em 141,5).
- PSE 102 R, PSE 120 (e anéis), PSE 127, PSH 131, PSH 110 A/B, PSR 101, PSR 102, DUAL: idem.
- Arruela ISO, PSE 108 (DP) e DHR: parâmetro "Corte: acima do Ø externo" vale no mínimo 10 (era 8).
- PSA 108, PSA 108 C, PSA 109, PSG 101/103/104, Ciclo arruelas: recuo do corte no mínimo 10 (era 4). SEM CHANFRO: posição
  do corte no mínimo 10 (era 8). Os passos do corte em G91 acompanham.
- Já ficavam a 10 ou mais (iguais): PSH 129, PSE 125, PSO 109, PSH 110 intermediária.
- Teste: 37 perfis + peças (44 casos) geram programa; só mudaram as linhas de aproximação/recuo da faca.

## 5.78.2 — PSE 107: faca aproxima 10 mm acima da peça (19/11/2026)
- Corte (T5D5 / T8D8) do PSE 107: o X de aproximação e de recuo era Ø da bucha + 0,2 (ex.: X142.2, colado no lábio).
  Agora é Ø externo da peça + 10 (ex.: 125 x 140 x 18 → X150). Bucha maior que isso: continua Ø da bucha + 0,2. G92 igual.
- Só o PSE 107 (pedido do usuário). Os outros perfis iguais (teste dos 37 perfis).

## 5.78.1 — PSE 107: sem o desbaste externo que só raspava o lábio (19/11/2026)
- PSE 107 125 x 140 x 18 com bucha 112 x 142: o desbaste externo ficava inteiro em X142 (o Ø da bucha, sem cortar nada) e passava
  a 0,27 mm (no raio) da ponta do lábio (X141,455). Agora, quando o desbaste externo não corta nada abaixo do Ø da bucha, ele sai
  do programa; o acabamento já começa com F0.160. G92 igual.
- Só o PSE 107 (pedido do usuário). Com bucha maior (ex.: 150) o desbaste continua igual; PSE 106, 118 e os outros perfis iguais.
- Teste dos perfis: 37 perfis geram programa; nenhum mudou no padrão.

## 5.78.0 — Perfis novos PSE 127 e PSH 131 na main (19/11/2026)
- PSE 127 (Fast Seal PS15P, pistão: lábio raiado por fora, canal raiado por dentro) e PSH 131 (RS15P, haste: espelhado).
- Regras dos programas do W: — ponta no meio da altura R 0,21 × secção; aperto do lábio 0,1 × secção + 0,28 no Ø; queda até a face
  0,1 × secção + 0,19; lado do canal Ø + 0,35 %, chanfros 0,3 × 45°; canal 0,5 × H de largura, 0,12 × secção de profundidade.
  Tudo em Parâmetros fixos. PSE 127 85x95x8,5 confere com o 029919 no lábio (X95.741 Z-4.413 R1.450).
- 18/11/2026: CONFERIDO NO FAST SEAL (aba V do PSE127 = PS15P e do RS15P, 40 tamanhos; diferença máx. 0,04 mm). Regras novas:
  calcanhar, ponta do lábio, lado do canal (±0,3 % + 0,013 × secção), canal 0,569 × altura, profundidade pela altura da peça (< 8)
  ou pela secção (≥ 8). Campo novo "Medidas do alojamento?" (Sim = altura menor como o METAL DIM do FSC: 8,5 → 8,19).
  Desenho como o do Fast Seal (PDFs 46216 e 46322): faixa reta ao lado do canal, chanfro 0,3 × 45°, ângulo do lábio (79° no
  108,03x116,3x7,2, tangente ao raio da ponta), na SECÇÃO a profundidade do canal e o lábio até o fundo; tolerância da altura ±0,1
  abaixo de 6 e ±0,2 de 6 para cima (como no FSC); com medida de peça (alojamento = Não) só para menos: 0 / −0,1 ou 0 / −0,2.
  Cotagem pela NBR 10126 / ISO 129 (pedido do usuário): DIÂMETROS só com os 4 Ø e o H — Ø do lábio e do calcanhar do lado do
  lábio, Ø do lado do canal e do fundo do lado do canal, nenhuma linha atravessando a peça, a menor perto da peça e o H por fora;
  largura do canal, faixa, chanfro e ângulo só na SECÇÃO (cota uma vez só); profundidade do canal dentro do canal e sem a cota
  lábio–fundo (cadeia fechada).
  Espessura das linhas pela NBR 8403 (só PSE 127 / PSH 131): contorno da peça 0,6 mm, linhas de cota e de chamada 0,25 mm.
  Cotas pela NBR 10126: tolerância com as mesmas casas da cota (H 8,19 ±0,20; 0/−0,20) e cotas paralelas a 10 mm da peça e
  7 mm entre si (mm de papel).
  Tabelas em `Claude contexto/fsc-ps15p-rs15p-medidas.md`. Continua com ATENÇÃO "perfil novo em teste". Os outros 34 perfis iguais.
- roughPasses: arco com raio próprio (it.R); os outros perfis não mudam (34 iguais).
- Liberado na main em 19/11/2026 (aprovado pelo usuário), junto com tudo da 5.72 à 5.77.

## 5.77.1 — Ciclo arruelas SEM CHANFRO: sem a volta em rápido abaixo da bucha depois do desbaste (19/11/2026)
- Mesmo problema corrigido no PSA 108 (5.76.1): depois do desbaste externo o programa ia em G0 até X(Ø int − 2,7) e subia
  de novo em G91 até o Ø ext. Agora o desbaste termina direto no Ø ext (ex.: 101,6 x 114,14 bucha 91 x 125: G0 X114.14).
- O desbaste em Z já parava no mesmo Z do acabamento (folga) — não mudou. Sem desbaste: igual.
- Teste dos perfis: 35 perfis geram programa; nenhum mudou no padrão; só os casos com desbaste externo do SEM CHANFRO.

## 5.77.0 — PSE 108 (DP): campos de BUCHA (19/11/2026)
- Campos novos "Bucha Ø interno" e "Bucha Ø externo" (só DP). Vazio = automática como nas arruelas (PU pela tabela de buchas;
  Teflon Ø int − 2 / Ø ext + 2); o campo mostra a sugestão.
- Com bucha: linha ;BUCHA, faceamento do maior Ø ext + sobra até o menor Ø int − sobra, rotação pelo maior Ø e desbaste
  (máx. 8 no Ø, acabamento 2) no externo e no interno até o fim do acabamento em Z. Teflon saindo de bucha: passe único.
- Ex.: DP 60 x 67 x 7 em PU com bucha 50 x 80 → face X84 a X46, desbaste externo X74,5 e X69, interno X58, até Z-8.
- Arruela ISO e os outros perfis: iguais (teste dos 35 perfis sem mudança no padrão).

## 5.76.2 — PSH 129 (DH): T2D2 volta em G0 antes do desbaste (19/11/2026)
- Na 5.76.0 o PU passou a facear com a T3D3 e trocar para a T2D2 em Z100; o 1º passe do desbaste externo (ex.: G01 Z-5 F0.15)
  descia em G1 desde o Z100. Agora, depois da troca, vai em G0 até X(Ø ext + sobra) Z3 e só então desbasta.
- Só o PSH 129 em PU (com T3D3). Teste dos perfis: 35 perfis geram programa; só o PSH 129 mudou (1 linha a mais).

## 5.76.1 — PSA 108: sem a volta em rápido até X88.3 depois do desbaste (19/11/2026)
- Programa 46341 (bucha 91 x 125): depois do desbaste externo o programa ia em G0 até X88.3 (Ø int da bucha − 2,7) e
  subia de novo com G91 X24.49 até o início do perfil. Agora o desbaste termina direto no início do perfil: G0 X112.79 / G91 / G1 Z-2.525.
- Só o PSA 108 com desbaste externo. Sem desbaste, PSA 108 C/ CORTE, PSG 101/103/104 e PSA 109: iguais.
- Teste dos perfis: 35 perfis geram programa; nenhum mudou no padrão; só o caso 46341 mudou.

## 5.76.0 — PSH 129 (DH): ferramentas trocam com o material (regra das gaxetas, igual ao DP) (19/11/2026)
- Antes o DH usava a regra das arruelas: só o Celeron trocava, o resto ficava com T7D7 / T4D4 / T8D8. Agora (usuário: "PU diferente"),
  a mesma regra que o PSE 108 (DP) ganhou na 5.75.2:
  - PU: face T3D3 · externo T2D2 · interno T4D14 (Ø < 11), T1D45 (11 a 40), T2D12 (> 40) · corte T5D5 F0.22
  - NBR e Viton: T7D7 / T4D4 / corte T5D5 F0.22
  - PTFE puro, PTFE+BR, PTFE+GR: T7D7 / T4D4 (T2D14 abaixo de Ø14) / bedame T8D8
  - POM, PEAD e Celeron: como antes (Celeron T2D54 / T2D64 / T6D16)
- Ferramenta trocada à mão nos parâmetros continua valendo. G92 / RPT iguais.
- Teste dos perfis: 35 perfis geram programa; só o PSH 129 mudou.

## 5.75.2 — PSE 108 (DP): ferramentas trocam com o material (regra das gaxetas) (19/11/2026)
- Antes o DP usava a regra das arruelas: quase todo material ficava com T7D7 / T4D4 / T8D8. Agora (usuário escolheu a regra das gaxetas):
  - PU: externo T2D2 · interno T4D14 (Ø < 11), T1D45 (11 a 40), T2D12 (> 40) · corte T5D5 F0.22
  - NBR e Viton: T7D7 / T4D4 / corte T5D5 F0.22
  - PTFE puro, PTFE+BR, PTFE+GR: T7D7 / T4D4 (T2D14 abaixo de Ø14) / bedame T8D8
  - POM, PEAD e Celeron: como nas arruelas (Celeron T2D54 / T2D64 / T6D16)
- Ferramenta trocada à mão nos parâmetros continua valendo. Arruela ISO continua igual.
- Teste dos perfis: 35 perfis geram programa; nenhum mudou com os valores padrão.

## 5.75.1 — PSA 108: desbaste não passa do fim do acabamento em Z (19/11/2026)
- Programa 46341 (PSA 108 101,6 x 114,14 x 2, PEAD, bucha 91,6 x 120): o desbaste externo e o interno desciam até Z-3,55,
  0,475 (o prolongamento) além do fim do acabamento (Z-3,075). No simulador parecia um 2º faceamento fora da peça.
  Agora o desbaste para no mesmo Z do acabamento: −(N × altura com prolongamentos + paralelo − prolongamento).
- Só o PSA 108. PSA 108 C/ CORTE, PSG 101/103/104 e PSA 109 (mesmo gerador) continuam iguais; com bedame 2 (Celeron), como antes.
- Teste dos perfis: 35 perfis geram programa; só o PSA 108 mudou (só as linhas G1 Z do desbaste).

## 5.75.0 — Carimbo com ASSINATURA preenchida; PSE 108 (DP) com material (19/11/2026)
- Carimbo do desenho: "ASS." virou "ASSINATURA" por extenso e já sai com o nome de quem desenhou e de quem aprovou em letra
  de assinatura (azul) — não precisa assinar à mão. Nome comprido diminui para caber na coluna.
- PSE 108 (DP): campo novo "Material — só PSE 108 (DP)", com a mesma lista e ferramentas das arruelas (linha ;MATERIAL;
  Celeron T2D54/T2D64/T6D16; T2D14 no interno abaixo de Ø14 em PTFE/POM/PEAD). O material vai também no desenho.
  A Arruela ISO (mesmo gerador) continua igual: programa e desenho sem material, como antes.
- Teste dos perfis: 35 perfis geram programa; nenhum mudou com os valores padrão.

## 5.74.0 — PSA 108: chanfro sugerido pela secção também (18/11/2026)
- PSA 108 e PSA 108 C/ CORTE: chanfro sugerido (externo 45° e interno 30°) era só 10 % da altura e ficava grande na secção fina.
  Agora = o menor entre 10 % da altura e 15 % da secção, de 0,2 a 1 mm, arredondado em 0,1 (nunca maior que antes).
  Ex.: 100x104x8 de 0,8 para 0,3; 50x53x5 de 0,5 para 0,2; 40x60x8 continua 0,8. Chanfro digitado no campo continua valendo.
- Só o PSA 108 e o PSA 108 C/ CORTE mudam (PSA 109, PSG e todos os outros perfis saem iguais).

## 5.73.2 — PSR 212: sem o chanfro interno da ponta (18/11/2026)
- PSR 212: igual ao PSR 211 (5.73.1) — tirado o chanfro do interno na ponta do raspador (era 0,5 a 45°), no programa e no desenho;
  saiu também o campo "Raspador: chanfro da ponta". G92 igual. Os chanfros do degrau externo continuam.
- Só o PSR 212 muda (todos os outros perfis saem iguais).

## 5.73.1 — PSR 211: sem o chanfro interno da ponta (18/11/2026)
- PSR 211: tirado o chanfro do interno na ponta do raspador (0,2 a 0,4 a 30°), no programa e no desenho — o interno desce pela
  rampa até o Ø da ponta e segue reto. G92 igual. PSR 212 continua com o campo do chanfro da ponta.
- Só o PSR 211 muda (todos os outros perfis saem iguais).

## 5.73.0 — Perfil novo PSA 108 C/ CORTE (18/11/2026)
- PSA 108 C/ CORTE (aba Arruelas): o PSA 108 (mesmo programa e desbaste em etapas) com o corte em ângulo do PSG 101 — campo do
  ângulo (30 · 45 · 60°), serra 1,8 no acabamento, POM e Celeron usinados 0,9 maiores nos Ø, comentário do corte no programa
  (`%PSA108C …`), vista "CORTE DA ARRUELA" e nota do corte no desenho. Pasta do desenho: DESENHOS\PSA 108\PSA 108 C CORTE (…).
- O PSA 108 e os outros perfis não mudam (238 programas de teste iguais).

## 5.72.1 — PSR 211 e PSR 212: externo sempre 2 mm além da peça (18/11/2026)
- PSR 211 e PSR 212 (os perfis da T6D6): desbaste e acabamento externos vão até Z −(altura + 2) no mínimo, em qualquer material.
  O campo "Largura do bedame do canal de trás" (chave `bed`) aparecia com 1 — o mesmo nome do bedame das arruelas — e o externo
  parava em altura + 1 (ex.: PSR 211 20 x 25 x 4 x 5 parava em Z −6, agora Z −7). Bedame maior que 2 continua valendo.
- Só esses dois perfis mudam: conferido em 34 perfis × 6 variações (os outros saem iguais).

## 5.72.0 — PSG 101: opção sem corte (18/11/2026)
- PSG 101 (guia): campo **Corte da guia** (Com corte / Sem corte), igual ao PSG 103/104. Sem corte = sem serra, sem o acréscimo
  de 0,9 nos Ø (POM/Celeron), cabeçalho `;PSG 101 (GUIA) - PECA SEM CORTE`, desenho sem a vista do corte e nota "Sem corte".
- Com corte (padrão) o programa sai igual ao de antes (conferido POM, PU, Celeron e PEAD). PSG 103/104: sem mudança (o campo vem do 101).

## 5.71.0 — Desenho do programa entra no cadastro do item (ARGUS) + PSH 107 E 46356 (18/11/2026)
- Desenho do programa (📐): o Imprimir / PDF pergunta o Cód. interno, salva o PDF em DESENHOS e grava o pedido ARGUS
  (Anexo 1 + programa) — antes só pelo 💾 Salvar no W: e só se o Cód. interno fosse digitado ali. O 💾 Salvar no W: também
  aparece no desenho do programa reconhecido como perfil padrão. Desenho do 3D e perfis padrão: sem mudança.
- `Programas avulsos/PSH 107 E (16 X 26 X 5.6) 46356/`: peça do STL do Inventor em UHMW (= PEAD), bucha 12 x 35. Programa no padrão do
  PSH 107 (T3D3 · canal frontal reto 2,9 x 3,2 com o bedame T1D86 · T2D14 · T7D7 · T8D8) e desenho na folha Parts Seals pelo
  "Desenho do 3D", invertido (face do canal à direita = Z0 do programa) e com a cota da abertura do canal.
- Geradores de programa não mudam.

## 5.70.4 — PSE 102 R: Cód. interno uma vez só (18/11/2026)
- PSE 102 R: a gaxeta (U) e o anel de apoio (A) usam o mesmo Cód. interno; ao salvar o anel ele não pergunta de novo.
- Programas não mudam (34 perfis iguais).

## 5.70.3 — Salvar: diz por que não salvou (18/11/2026)
- Salvar programa: se o número, o Cód. interno ou "Quem desenhou?" for cancelado (ou o arquivo já existir e não for substituído),
  aparece "NÃO salvo: …" com o motivo, em vez de ficar parado em "Procurando o próximo número livre…" (visto no PSE 102 R peça A).
- Programas não mudam (34 perfis iguais).

## 5.70.2 — DUAL SEAL na aba Estáticos; cards de perfil só com o código (18/11/2026)
- Escolha do perfil: DUAL SEAL saiu da aba "Simétricos" (removida) e foi para "Estáticos", junto do PSO 109.
- Cards de perfil mostram só o código, sem a descrição embaixo.
- Programas não mudam (34 perfis iguais).

## 5.70.1 — Tela inicial: hora/data e pesquisa; topo sem o cabeçalho (17/11/2026)
- Tela inicial: **hora e data** no canto direito (atualiza sozinha) e **barra de pesquisa** (perfil pelo código ou descrição,
  atalho, ou nº do programa → Ver programa; Enter abre o 1º resultado, Esc limpa; sem acento / maiúscula).
- Topo: saiu a linha do cabeçalho do programa embaixo do título (escondida).
- Programas não mudam (34 perfis iguais).

## 5.70.0 — Tela inicial, tema escuro, passo a passo; PSH 138 (DHR); ajustes do Dual Seal (17/11/2026)
- **Tela inicial** (abre depois do login; botão 🏠 Início no topo): atalhos Novo programa, Ver programa, Alterar programa,
  Pastilhas, Abrir arquivo, Desenho do programa, Histórico, Ferramentas + perfis por família com descrição curta (PROF_DESC).
- **Tema escuro** (botão 🌙/☀️, lembra a escolha; 1ª vez segue o Windows) e acabamento mais limpo (sombras, foco, logo).
  A folha do desenho e a impressão continuam brancas; o canvas da simulação usa as cores do tema (--canvas-*).
- **Passo a passo** no gerador: Perfil → Medidas → Simulação → Desenho → Salvar (clicar leva ao passo; feito = verde).
- Topo: saíram "Colar programa" e "Exemplo" (escondidos).
- **PSH 124 (DHR) → PSH 138 (DHR)** (nome, quadro e pasta DESENHOS\PSH 138 (DHR), que é a do W:).
- DUAL SEAL: nome curto, miniatura vermelha, altura 0/−0,2 (Tudo alojamento ±0,2).
- Programas não mudam (34 perfis iguais).

## 5.69.0 — Perfil novo DUAL SEAL (S03) (17/11/2026)
- Pedido do usuário: **DUAL SEAL** (base Fast Seal S03), grupo novo "Simétricos" na janela de perfis. Dois lábios por fora e dois
  por dentro: lábios a H/4 e 3H/4, vales na face, no meio e atrás; altura dos lábios no raio 0,1 × secção + 0,23 (tirado dos 49
  programas S03 do W:; 037806 100x110x8 confere: 110,72 / 109,26 / 99,28 / 100,74). Secção ±0,1, altura ±0,2.
- Campo **Medidas** (3 opções): Padrão (Ø de haste/alojamento — lábios com aperto —, altura da peça) · Medidas da peça (pontas
  dos lábios no Ø digitado, altura igual) · Tudo alojamento (Ø como o padrão, altura −10 %, máx. 0,7 mm até H10; acima a regra das gaxetas).
- Programa como o Fast Seal (`%S03`): FACING DOWNWARD T3D3, OUTSIDE T2D2, INSIDE (T4D14 < Ø11, T1D45 até Ø40, T2D12), CUTTING T5D5;
  bucha automática, tarugo, PTFE, G92 = 15 + Z mais fundo + 0,15. Lábio interno limitado a 30° para T1D45/T4D14/T4D4 pelas costas (ATENÇÃO).
- Desenho DIÂMETROS + SECÇÃO; pasta DESENHOS\DUAL SEAL\DUAL SEAL (I X O X H) nº. Os outros 33 perfis não mudaram.
- A regra nova das ferramentas internas (T2D12 só de Ø40 para cima etc.) fica em versão de teste separada, ainda não publicada.

## 5.68.0 — Controle de pastilhas (17/11/2026)
- Pedido do usuário: botão **🧰 Pastilhas** (ao lado do 🔎 Ver programa) — estoque das pastilhas/insertos com baixa manual.
  Cadastro (código, descrição, ferramentas que usam, local, saldo, mínimo), **Baixa** (qtd, máquina, motivo, obs., usuário
  logado; não deixa baixar mais que o saldo), **Entrada** (qtd, NF/obs.), ✎ editar/ajustar saldo (vira "ajuste" no histórico),
  excluir (histórico fica). Saldo ≤ mínimo: linha vermelha "⚠ comprar" e contador no botão. Histórico com busca; Exportar (CSV/Excel).
- Dados em `W:\...\Arruela Padronizada\pastilhas.json` pelo servidor (o mesmo para todos os PCs, como o usuarios.json);
  cada operação relê o arquivo antes de gravar. Sem W: fica no navegador, com aviso. `pastilhas.json` no .gitignore.
- Programas e desenhos não mudam (33 perfis iguais).

## 5.67.2 — PSR 211: Ø da ponta é a 1ª cota de trás (17/11/2026)
- Desenho do PSR 211 (vista DIÂMETROS): a cota do Ø da ponta do raspador (lábio int., com tolerância) passa a ser a primeira
  do lado de trás, encostada na peça; as outras (calcanhar int., ponta ext., raiz, Ø ext.) andam uma casa para fora.
- PSR 212 e programas sem mudança (33 perfis geraram, nenhum programa mudou).

## 5.67.1 — PSR 211: chanfro de trás a 30° e desenho sem cotas de chanfro (17/11/2026)
- Pedido do usuário (19,05x25,4x4,4x7): o chanfro da ponta do raspador (atrás, interno) é cortado pelas costas da T1D45 —
  agora a **30° com o eixo** (antes 45°), tamanho no raio **0,1 × secção, entre 0,2 e 0,4** (antes 0,5). Chanfro só de estética:
  o campo "Raspador: chanfro da ponta" saiu do PSR 211 (sempre automático).
- Desenho do PSR 211: sem as cotas de chanfro (lábios, corpo e ponta).
- PSR 212 não muda (continua 0,5 a 45°, com o campo). 33 perfis geraram; só o PSR 211 mudou de programa.

## 5.67.0 — Material PTFE+GR (17/11/2026)
- Pedido do usuário: **PTFE+GR** (PTFE com grafite) na lista de materiais das gaxetas/raspadores, das arruelas/guias e do
  anel de apoio (PSE 120 / PSE 102 R). Mesmas regras e ferramentas do PTFE puro e do PTFE+BR (T3D3, T7D7, T4D4 —
  T2D14 abaixo de Ø14 —, T8D8; bucha com 2 mm de sobremetal; passe único saindo de bucha). Linha `;MATERIAL: PTFE+GR`.
- `Claude contexto/Rotina/gerar.ps1` reconhece "PTFE+GR" no desenho. Programas dos outros materiais não mudam (33 perfis iguais).

## 5.66.8 — VEDADOR 10 X 16 X 6 (46310): secção ampliada só com alturas e secção (17/11/2026)
- Usuário: "não precisa cotar os raios e chanfros, preciso apenas das alturas dos rebaixos e secções igual já fazemos".
  Secção ampliada: largura 6, alturas do externo em cota corrida (0,8 · 1,5 · 2,2 · 1,5), do interno (1,5 · 3 · 1,5),
  profundidade dos canais das faces (0,9 e 1,4) e Secção 3,55. Sem raios, chanfros nem ângulos. Só este desenho.

## 5.66.7 — VEDADOR 10 X 16 X 6 (46310): desenho com os Ø só no corte A-A (17/11/2026)
- Usuário: "ficou muito poluído, colocar os diâmetros só na parte de cima". Os 10 Ø (cada canal e degrau) vão no
  corte A-A, 5 de cada lado; a secção ampliada fica só com larguras, chanfros, ângulos e raios. Só este desenho
  (`gerar_desenho.js` da pasta); o Desenho do 3D do Simulador não muda.

## 5.66.6 — VEDADOR 10 X 16 X 6 (46310): desenho (17/11/2026)
- Desenho do 3D em PDF na pasta do programa (`VEDADOR (9.606 X 16.706 X 6) 46310.pdf`): programa 46310, PU, frente da
  usinagem (canal fundo e aresta Ø16,706) à direita. Simulador não muda.

## 5.66.5 — VEDADOR 10 X 16 X 6 (46310): peça desvirada (17/11/2026)
- Usuário: "fez ao contrário". A frente (OP1) agora é a face do canal fundo (1,4) e da aresta Ø16,706; o lábio Ø14,988 e o
  canal de 0,9 ficam atrás e vão na OP2. Canal externo Ø14,088 passa para Z −3,7 a −5,2. Simulador não muda.

## 5.66.4 — VEDADOR 10 X 16 X 6: programa 46310 (17/11/2026)
- Pedido do usuário (STL do Inventor): `Programas avulsos/VEDADOR (10 X 16 X 6) 46310/` com `046310.PIT` (OP1) e
  `046310 OP2.PIT` (peça virada: face de trás + canal de trás) + MCS 500 (`46310.txt`, `46310 OP2.txt`). PU, tarugo Ø20.
- Canais das faces com ferramenta de forma: T4D92 / T4D93 provisórios (confirmar T/D). Simulador não muda.

## 5.66.3 — PSE 102 R: altura do anel de apoio para menos e lista de materiais (16/11/2026)
- Desenho do PSE 102 R: a altura do anel de apoio sai com tolerância para menos (0/−0,1) nas chamadas do anel, nas duas vistas
  (como no PSE 120).
- "Material do anel" do PSE 102 R virou lista, igual à do PSE 120: PTFE puro, PTFE+BR, POM, PEAD, PU, NBR, Viton e Celeron;
  ferramentas e tubo seguem o material como nas arruelas. Com PTFE (padrão) o programa do anel continua igual.
- A gaxeta e os outros perfis sem mudança.

## 5.66.2 — PSE 102 R: anel de apoio com o mesmo Ø externo do corpo da gaxeta (16/11/2026)
- O Ø externo do anel de apoio agora é o Ø do corpo da gaxeta (Ø ext. − folga externa), antes Ø ext. − 0,3 (− 0,2 até Ø100)
  como no Fast Seal. Ex.: 121,2 x 133,8 x 9 → anel Ø128,26 x Ø133,17 x 2 (antes Ø133,50); no desenho o anel fica 2,45 de
  espessura para o degrau de 2,52 (a diferença é a folga do Ø interno do anel, degrau + 0,1 %).
- Muda o desenho do PSE 102 R e o programa do anel (peça A); a gaxeta e os outros perfis sem mudança.

## 5.66.1 — PSE 120: um desenho para as duas peças e paralelo de 0,6 no fim do externo (16/11/2026)
- Desenho: um só para o ANEL GT e o anel de apoio (o do conjunto). A peça A não tem mais desenho próprio; a altura do anel de
  apoio aparece com tolerância para menos no desenho do conjunto: "anel de apoio Ø... x Ø... x 2,00 0/−0,1 (2x)" nas duas vistas.
- ANEL GT: o externo (T2D2) termina com um paralelo (reta) de 0,6 no fim do perfil, já fora da peça — a descida a 45° de
  trás para 0,6 antes do fim (altura + 2). Ex.: 83,5 x 96 x 7 → G1 X89,674 Z-8,4 / G1 X89,674 Z-9.
- Programa do anel (A), o PSE 102 R e os outros perfis sem mudança.

## 5.66.0 — PSE 120: anel de apoio com desenho próprio, altura para menos e mais materiais (16/11/2026)
- Só o PSE 120 (usuário: os outros ficam como estão). Peça A (anel de apoio) do PSE 120: o desenho agora é do ANEL (Corte A-A + Detalhe B, como as arruelas), com
  as medidas do anel (Ø int., Ø ext., largura = H) e a altura para menos: H 0/−0,1 quando o campo de tolerância da altura está
  vazio. Chanfros cotados (45° no externo e na frente do interno, 30° atrás no interno). O ANEL GT continua com o desenho do
  conjunto.
- "Material do anel" virou lista com os materiais das arruelas: PTFE puro, PTFE+BR, POM, PEAD, PU, NBR, Viton e Celeron.
  As ferramentas seguem o material como nas arruelas (Celeron: T2D54 / T2D64 / T6D16; os outros T7D7 / T4D4, corte T8D8;
  T2D14 no interno abaixo de Ø14 em PTFE, POM e PEAD). Tubo: PU pela lista de buchas; os outros sob medida (−2 / +2 no Ø).
- Com PTFE (padrão) o programa do anel continua igual. O PSE 102 R (gaxeta e anel, campo de material em texto) e os outros
  perfis sem mudança (33 perfis).

## 5.65.1 — PSE 120: peça principal se chama "ANEL GT" (16/11/2026)
- No campo "Peça do conjunto" do PSE 120 a peça principal aparece como "ANEL GT" (antes "GAXETA (U)"). O anel de apoio
  continua "ANEL DE APOIO (A)". Só o nome mudou: programas, desenhos e o número ao salvar iguais (33 perfis).
  O PSE 102 R continua com "GAXETA (U)".

## 5.65.0 — Perfil novo: PSE 120 (16/11/2026)
- Gerador "PSE 120" (base Fast Seal PS16P; nome só "PSE 120" na escolha do perfil) no grupo Pistão, com "Peça do conjunto": GAXETA (U) ou ANEL DE APOIO (A).
- Regras tiradas do acabamento REAL dos programas PS16P (a passada manual com G42 que os operadores põem depois do contorno do
  Fast Seal): lábio = bulbo de raio R (0,214 × altura) no meio da altura com retas a 45° tangentes; topo Ø ext. + 0,9 / 1,1 / 1,5
  (até Ø40 / Ø100 / acima); assentos dos anéis com largura (H − 2R) / 2 e Ø = Ø int. + 0,8 × secção; interno com chanfro
  0,08 × secção a 45° na frente e 30° atrás. Programa: face T3D3, externo T2D2, interno, "OUTSIDE 2" T6D6 no assento de trás,
  corte T5D5; externo até a altura + 2 (bedame). Conferido com o 045740: interno igual (Z −0,9 a −6,9) e a mesma forma da passada G42.
- Como o usuário avisou, o desenho tem leve diferença do Fast Seal: segue o programa (canto vivo na raiz do lábio, onde o
  desenho do Fast Seal mostra R0,63). Anéis de apoio desenhados nos dois assentos.
- Peça A: anel de apoio em PTFE (2 por conjunto), Ø int. = assento + 0,1, Ø ext. = Ø ext., largura do assento, chanfros 0,2
  (como o 045740A; externo igual). Salva com o mesmo número + "A".
- O programa do anel (PSE 102 R e PSE 120) agora é uma função só (fscRingBuild); o anel do PSE 102 R continua igual.
- Imagem da escolha do perfil com os dois anéis de apoio (como a do PSE 102 R).
- Os outros 32 perfis geram os mesmos programas, desenhos e imagens de antes.

## 5.64.5 — PSE 102 R: anel da imagem de escolha alinhado (16/11/2026)
- O anel de apoio no quadro do PSE 102 R ficava com folga e mais alto que a gaxeta. Agora fica encaixado no degrau, com a
  mesma largura e o topo alinhado com o corpo, contorno igual ao da gaxeta. Programas iguais (32 perfis).

## 5.64.4 — PSE 102 R: imagem da escolha com o anel de apoio (16/11/2026)
- O quadro do PSE 102 R na janela "Escolha o perfil" mostrava só a gaxeta. Agora mostra também o anel de apoio (arruela,
  em branco) no degrau de trás. Programas iguais (32 perfis).

## 5.64.3 — PSE 102 R: nome só "PSE 102 R" (16/11/2026)
- Na escolha do perfil o nome aparecia "PSE 102 R (U com degrau para o anel de apoio)". Agora fica só "PSE 102 R".
  Programas iguais (32 perfis).

## 5.64.2 — Arruela ISO: tolerância da altura para menos (16/11/2026)
- Arruela ISO: com o campo de tolerância da altura vazio, o desenho sai com H 0/−0,1 (para menos, como PSA 108 e DP).
  Digitado no campo continua valendo. Só a Arruela ISO muda (o PSE 108 / DP continua 0/−0,1 como antes); programas iguais (32 perfis).

## 5.64.1 — PSE 102 R: externo da gaxeta vai até 2 além da altura (16/11/2026)
- Gaxeta (U) do PSE 102 R: o desbaste e o acabamento do externo (T2D2) agora descem até a altura + 2 (antes + 1), porque o
  bedame do corte, que faz o canal atrás da peça, tem 2 de largura. Ex.: altura 9 → externo até Z-11,4 (antes Z-10,4).
  O intervalo entre peças (G92) sobe 1 mm junto (25,55 → 26,55 no exemplo 114 × 142 × 9 do teste).
- Anel de apoio (A) e os outros 31 perfis geram os mesmos programas de antes.

## 5.64.0 — PSE 102 R: programa do anel de apoio (peça A) (16/11/2026)
- Campo "Peça do conjunto" no PSE 102 R: GAXETA (U) ou ANEL DE APOIO (A). A peça A gera o programa do anel em PTFE (campo
  "Material do anel"), como os programas "NNNNNNA" do Fast Seal (PS05P-2): face e externo T7D7, interno T4D4, corte T8D8 na
  largura do anel; medidas do anel = as do desenho do conjunto (Ø int. = degrau + 0,1 %, Ø ext. = Ø ext. − 0,2 / 0,3).
- Chanfros proporcionais à espessura t do anel, tirados dos anéis 045617A / 045639A / 045626A: externo 45° 0,042 × t (frente e
  trás), interno 45° 0,105 × t na frente, interno de trás a 30° com o eixo 0,063 × t em Z. Conferido com o 045639A: interno e
  externo a menos de 0,05 mm.
- Salvar: a gaxeta salva com o número normal e o anel com o MESMO número + "A" (ex.: 045639 e 045639A); o desenho do anel vai
  na mesma pasta como "…A.pdf" (como no PSH 110).
- Os outros perfis e a gaxeta (U) do PSE 102 R geram os mesmos programas e desenhos de antes.

## 5.63.0 — Perfil novo: PSE 102 R (U de pistão com degrau para o anel de apoio) (16/11/2026)
- Gerador "PSE 102 R" (base Fast Seal PS05P) no grupo Pistão: entradas Ø int., Ø ext. e altura; opcionais largura do anel
  (comprimento do degrau) e Ø do degrau. Regras tiradas de 195 programas PS05P do Programas_CNC e dos desenhos do Fast Seal
  (DESENHOS\PSE 102 R): apertos 1,5 / 1,5 no Ø; folga externa 0,25 + 0,06 × secção; lábio externo recuado 0,11 × secção com
  chanfro a 52° com o eixo; lábios com secção/2; canal assimétrico com fundo no Ø médio, prof. secção/2, R 0,08 × secção
  (mín. 0,5); degrau do anel Ø int. + 1,1 × secção, largura 1,5 / 2 / 2,5 / 3 pela secção, feito pela T6D6
  (";( OUTSIDE HAMMER GROOVE )" como no Fast Seal); chanfro interno de trás 45° 0,5 (secção ≥ 7,5: 0,8).
- Conferido com o 045639 (121,2 × 133,8 × 9): externo, interno e canal a menos de 0,1 mm do programa do Fast Seal.
  Desenho no padrão PSE (Diâmetros + Secção) com o anel de apoio desenhado no degrau, como no Fast Seal.
- Os outros 31 perfis geram os mesmos programas e desenhos de antes.

## 5.62.0 — Login: usuários só no W:, iguais em todos os computadores (16/11/2026)
- A tela "Primeiro acesso" dizia "Sem acesso ao W: os usuários ficam só neste computador", parecendo que cada PC tinha os
  seus usuários. Agora os usuários ficam só no W: (`PADRONIZAÇÃO\Arruela Padronizada\usuarios.json`) e valem em qualquer
  computador. Sem W:, o Simulador não cria mais administrador local: avisa que não encontrou o W:, oferece
  "🔓 Ligar a pasta PROJETOS do W:" (fora do servidor) e "Tentar de novo". Cadastrar/trocar senha sem W: avisa que nada foi
  gravado. Programas iguais (31 perfis).

## 5.61.2 — Desenho do programa: Programa Nº do programa aberto (16/11/2026)
- 📐 Desenho do programa saía com o Programa Nº (e o Cód. interno) da peça anterior (ex.: programa 726 com "27077"). Agora o
  número vem do programa aberto (nome do arquivo) e o Cód. interno da peça anterior é apagado; a folha da tela e a da
  impressão são atualizadas juntas. Programas iguais (31 perfis).

## 5.61.1 — Material do desenho segue o perfil (PSG 101 em PEAD saía PTFE+BR) (16/11/2026)
- O campo MATERIAL do cabeçalho do desenho vale mais que o material do perfil e ficava guardado de uma peça para outra (até
  depois de fechar o Simulador): um "PTFE+BR" digitado uma vez ia em todos os desenhos. Agora é apagado ao trocar o material do
  perfil ou o perfil; digitado depois, vale só para aquela peça. Na 1ª abertura desta versão ele é limpo uma vez.
- Programas iguais (31 perfis); só o material do desenho.

## 5.61.0 — 📐 Desenho do programa (testado pelo usuário na cópia de teste) (16/11/2026)
- Botão "📐 Desenho do programa": digita o número → procura no Programas_CNC (como o ✏️ Alterar programa) → abre no
  simulador → folha de desenho com cotas. Em branco = programa aberto na tela. Para peças sem perfil padrão.
- Peça = material que sobra da 1ª volta do programa (externa tira de fora, interna de dentro, de face pela frente, bedame
  solta a peça). Desenho virado como na usinagem (frente à direita).
- Janela "Desenho do programa": pede o MATERIAL (sugere o ;MATERIAL do programa) e as TOLERÂNCIAS do perfil padrão mais
  parecido (compara o formato; dá para trocar ou "sem tolerância"). Se for PSH 129, oferece o desenho padrão do PSH 129 com as
  medidas tiradas do programa (mostra a diferença, ex.: chanfro a mais).
- Cotas: Ø ext./int. só no corte A-A com tolerância; cota da secção com tolerância; detalhes do lado de fora cotados em cima e
  os de dentro embaixo; canal cotado pela profundidade.
- Não muda nada dos perfis padrão nem do desenho do 3D (31 programas iguais; teste do 3D ok).

## 5.60.1 — PSG 101: chanfro sugerido com 15 % da secção (16/11/2026)
- Usuário achou grande o 0,8 do Ø100 x Ø108 x 9,7 e escolheu 0,6: a sugestão passa a ser o menor entre 10 % da altura e
  **15 %** da secção (era 20 %), de 0,2 a no máximo 1 mm. Ex.: 100x108x9,7 → 0,6; 50x55x9,7 → 0,4; 60x70x15 → 0,8; 80x84x9,7 → 0,3.
- Só o PSG 101 muda; os outros 30 perfis geram o mesmo programa.

## 5.60.0 — PSG 101: chanfro sugerido conforme a secção e a altura (16/11/2026)
- Pedido do usuário: algumas guias saíam com chanfros grandes demais. A sugestão do PSG 101 (chanfro externo e interno, quando o
  campo fica vazio) agora é o MENOR entre 10 % da altura e 20 % da secção, de 0,2 a no máximo 1 mm, arredondada em 0,1.
  Ex.: Ø50 x Ø55 x 9,7 (secção 2,5) passa de 0,97 para 0,5; Ø100 x Ø108 x 9,7 → 0,8; Ø60 x Ø70 x 15 → 1.
- Chanfro digitado no campo continua valendo. Só o PSG 101 muda (PSA 108/109, PSG 103/104 iguais; os outros 30 perfis geram o
  mesmo programa de antes).

## 5.59.0 — Celeron: corte com metade da rotação (16/11/2026)
- Pedido do usuário: no Celeron o corte gira na metade da rotação.
- Logo depois de chamar a ferramenta de corte (T6D16) entra `G97 S<metade> M3 ;(CELERON: METADE DA ROTACAO NO CORTE)`;
  antes do `G92` volta a rotação do início (`;(ROTACAO NORMAL)`), porque o RPT volta para o N10, que fica depois do G97 do começo.
- Vale para todo programa em Celeron (arruelas, PSA 108/109, PSG 101/103/104, PSH 110 base/tampa). Os outros materiais não mudam
  (31 perfis com os valores padrão: programas iguais aos da 5.58.1).

## 5.58.1 — Desenho do programa sai do Simulador até o teste (16/11/2026)
- O usuário quer testar antes: o botão "📐 Desenho do programa" (5.58.0) foi retirado da versão normal. O teste é numa cópia
  separada ("Simulador CNC - TESTE desenho do programa.html"). O Simulador fica igual ao 5.57.3.

## 5.57.3 — PSE 125 (DPR): imagem certa na janela "Escolha o perfil" (16/11/2026)
- Troca a miniatura do PSE 125 (DPR) pela imagem enviada pelo usuário (lábio por fora, O-ring por dentro). Programas iguais.

## 5.57.2 — PSR 211/212: rampa interna de trás menos inclinada com as alturas próximas (16/11/2026)
- Com altura total perto da altura do corpo (raspador baixo), a rampa interna de trás ficava curta (1,24 × diferença) e
  muito inclinada (41° a 84° com o eixo). Agora ela tem no mínimo o comprimento para 20° com o eixo (o ângulo dos padrões)
  e avança para a frente, sem mexer nos Ø; limite de sempre (0,3 antes do lábio interno). Rampa digitada continua valendo.
- Com raspador de 3 mm ou mais nada muda (padrões iguais; 31 perfis iguais no teste).

## 5.57.1 — PSE 108: peças por ciclo voltam a valer depois de reabrir (16/11/2026)
- Ao reabrir o Simulador, o "Tipo da peça" não voltava (ficava "Automático"), então o PSE 108 gerava só 1 peça por ciclo
  mesmo com outro número no campo. Agora o tipo volta junto com as medidas (e o botão do perfil mostra PSE 108).
  "Alterar programa → Abrir configurações" também atualiza o botão do perfil. Nenhum programa dos 31 perfis mudou.

## 5.57.0 — Alterar programa: abrir as configurações da peça salva (16/11/2026)
- Pedido do usuário: no ✏️ Alterar programa, botão **📂 Abrir configurações da peça**. Digita o número e o Simulador põe de
  volta no formulário as medidas e opções com que o programa foi salvo (mesmo perfil, material, bucha, peças por ciclo,
  RPT, tolerâncias do desenho, parâmetros fixos). Aí é só mudar (ex.: peças por ciclo, tolerâncias atualizadas) e
  💾 Salvar, que sugere o mesmo número (pergunta antes de substituir um arquivo que já existe).
- Vem do histórico (Programas_CNC\Historico Simulador CNC.csv, coluna Parametros). Pega a gravação mais nova daquele
  número; programas salvos antes dessa coluna, pelo lote ou pelo "só trocar a bucha" avisam que não têm as configurações.
- A troca de bucha continua igual, logo abaixo ("Ou: só trocar a bucha"). Programas e desenhos não mudam (31 perfis conferidos).

## 5.56.1 — 16/11/2026
- PSA 109: no DESENHO o canal (raio na face) passou para o outro lado (perfil espelhado no Detalhe B; chamadas dos
  chanfros e do R acompanham). O programa CNC não mudou (31 perfis iguais).

## 5.56.0 — Login com senha: quem entra vai no DESENHADO (16/11/2026)
- Pedido do usuário: ao abrir o Simulador aparece **Entrar** (usuário + senha). O nome de quem entrou vai sozinho no
  **DESENHADO** do carimbo (APROVADO continua MATEUS C.). Fica logado até fechar o navegador; botão **👤 nome** no topo:
  trocar a senha, sair / entrar com outro usuário.
- **Primeiro acesso**: cria o administrador (MATEUS C. + senha). O administrador cadastra usuários, troca a senha ou remove.
- Usuários em `W:\...\PROGRAMAÇÃO\PADRONIZAÇÃO\Arruela Padronizada\usuarios.json` (o mesmo em todos os computadores,
  pelo servidor); a senha fica só como hash SHA-256 com sal. Sem W: os usuários ficam só no computador.
- É identificação de quem desenhou, não um cofre (quem tem o arquivo abre sem login). A rotina em lote e os testes
  automáticos não mostram a tela de login. Programas não mudam (conferido nos 31 perfis).

## 5.55.0 — Marca d'água Parts Seals + carimbo (aprovado / desenhado) (16/11/2026)
- Pedido do usuário: **marca d'água** em todos os desenhos (perfis padrão e Desenho do 3D): o logo Parts Seals repetido,
  reto, em fileiras alternadas, a 15% (testado na impressão: 7% quase não aparecia), atrás das vistas e cotas, dentro da
  moldura e acima do carimbo.
- Carimbo: **APROVADO = MATEUS C.** por padrão. **DESENHADO = quem desenhou**: começa vazio e, ao imprimir/salvar o desenho
  (💾 Salvar, Imprimir / PDF, 💾 Salvar no W:), pergunta uma vez "Quem desenhou?" e fica guardado no computador. Nos
  computadores que já tinham "MATEUS C." guardado no desenhado, ele passa para o aprovado (uma vez só).
- Programas não mudam (conferido nos 31 perfis).

## 5.54.0 — Desenho do 3D salva no W: (16/11/2026)
- Pedido do usuário (os desenhos do 3D são de itens fora de padrão): na prévia do desenho do 3D, botão **💾 Salvar no W:**.
  Pergunta a **família** (pasta em DESENHOS, ex.: VEDADOR, PSE 124 E; vem o nome do arquivo), o **número do programa**
  (se não estiver no painel; vazio = sem programa) e o **Cód. interno** (vazio = sem). Grava como os perfis padrão:
  `DESENHOS\<família>\<família> (Ø int X Ø ext X largura) <programa>\….pdf` e, com Cód. interno, o pedido em
  `_PEDIDOS ARGUS` (Anexo 1 no ARGUS).
- Sem número de programa, o nome da pasta não fica mais com espaço sobrando no fim. Programas não mudam.

## 5.53.1 — PSA 108: desbaste sem duplicar nos outros materiais (16/11/2026)
- Usuário: no PU o desbaste está certo; em Nylon, POM, NBR, Viton e Celeron saía duplicado (ex.: 100x120x22, bucha 50x70:
  116 linhas, cada Ø passava 2 vezes em 2 etapas em Z). Agora o PSA 108 desbasta em Z de uma vez em todos os materiais,
  como no PU (90 linhas; o programa em Nylon fica igual ao do PU, menos a linha do material).
- Só o PSA 108 mudou: PSA 109, PSG 101/103/104 e os ciclos de arruela continuam iguais (conferido em todos os materiais).


## 5.53.0 — Desenho a partir do 3D do Inventor (16/11/2026)
- Pedido do usuário: botão novo **🧊 Desenho do 3D (Inventor)** (ou arrastar o arquivo para a tela). No Inventor:
  **Arquivo → Exportar → Formato CAD → STL** (unidade mm, resolução Alta). O `.ipt` não abre fora do Inventor.
- Para peça de revolução (anel, vedação, bucha, raspador): acha o eixo sozinho, tira a secção exata da peça (cantos
  encaixados nos vértices do 3D) e abre a folha Parts Seals com **vista frontal, corte A-A e secção ampliada** com cotas
  automáticas: largura total, Ø de cada degrau (diâmetros que não couberem vão na nota), larguras em cota corrida,
  chanfros (agrupados), ângulo das rampas com o eixo e raios. O nome do arquivo vira a descrição; o resto do carimbo se
  preenche no painel ao lado. "Imprimir / PDF" salva o PDF.
- Novo `testes/testar-3d.js` (VEDADOR 272x291x19 em dois eixos). Programas não mudam (conferido nos 31 perfis).

## 5.52.2 — PSR 212: chanfro maior no desbaste da T2D2 (16/11/2026)
- Pedido do usuário (só PSR 212): a T2D2 continua o 45° do chanfro da aresta do degrau até 0,2 mm (no raio) acima do Ø do
  degrau (Ø109,2 com o degrau padrão 108,8) e segue reto até o 45° de trás. Tira o material do degrau antes da T6D6.
- Na peça o chanfro continua 0,5: a T6D6 corta a parede e o Ø do degrau depois. Desenho não muda.
- Os outros perfis geram o mesmo programa de antes (conferido nos 31).

## 5.52.1 — Ferramentas: o D (corretor) é o código principal (16/11/2026)
- Usuário: o D é fixo e identifica a ferramenta; o T muda conforme a máquina. Na aba Torre CNC (agora "corretores D") cada
  ferramenta aparece com o **D em destaque** (T2D13 menor ao lado), a linha diz "Corretor D13 (fixo) · posição T2 (muda
  conforme a máquina)", a lista vem em ordem de D e a busca acha por "d13".
- Aviso quando o mesmo D está em duas ferramentas (hoje: D14, D24 e D51) e ao cadastrar um D que já existe.
- Ferramenta pedida com um T diferente é achada pelo D. Programas e desenhos dos 31 perfis iguais a antes (conferido).


## 5.52.0 — PSR 212: chanfro do degrau pela T2D2 + passes na parte de trás (16/11/2026)
- Pedido do usuário (só PSR 212): o **chanfro da aresta do degrau** agora é feito pela **T2D2** (ferramenta do externo), no
  acabamento: desce o chanfro e segue no Ø de baixo dele até o 45° de trás. A T6D6 não faz mais esse chanfro; entra direto
  na parede do degrau.
- Campo novo **"Passes da T6D6 na parte de trás — degrau + raspador"** (vazio = 1, até 10). Com mais de um passe, cada passe
  repete o caminho do degrau e do raspador mais raso (cada ponto desce 1/n da sua profundidade, sem passar do acabamento);
  o último é o acabamento. Cada passe vem marcado `;( PASSE k/n )` no programa.
- Os outros perfis geram o mesmo programa de antes (conferido nos 31 com `testes/testar-perfis.js`).

## 5.51.0 — Ferramentas: lista de corretores da fábrica (16/11/2026)
- Lista enviada pelo usuário (DESENHOS\CORRETORES FERRAMENTA\CORRETORES FERRAMENTA.txt) entrou na aba Torre CNC: de 23 para
  60 ferramentas. Cada uma mostra o nome que tem na lista (ex.: T2D13; (BDM INT 2mm)), com o ponto de zero quando a lista diz.
- As 37 novas (bedames internos, frontais, ferramentas de aço, broca, rosca, facas…) são só da biblioteca: nenhum gerador as
  usa. Tipos novos no filtro: Bedame interno e Broca / rosca / outro. A torre aparece em ordem de T e D.
- Campo novo para editar: nome na lista de corretores. Programas e desenhos dos 31 perfis iguais a antes (conferido).

## 5.50.2 — Campo "vazio = …" nunca mais trava o programa + teste de todos os perfis (16/11/2026)
- Pedido do usuário: era o 2º perfil novo que não gerava por pedir "Preencha" num campo opcional. Agora todo campo cujo
  texto diz "vazio = …" é opcional automaticamente (não depende mais de uma lista à parte que dava para esquecer).
- Faltando um campo obrigatório, a faixa laranja do topo diz o nome do campo e que o programa NÃO foi gerado (antes
  aparecia só "Preencha: ds" em letra pequena e o código do programa anterior continuava na tela).
- Novo `testes/testar-perfis.js` (para o Claude rodar antes de todo merge): gera programa e desenho de todos os perfis e
  confere que todo perfil aparece na janela "Escolha o perfil". Teria pegado os dois erros do PSR 212.
- Programas não mudam (conferido nos 31 perfis).

## 5.50.1 — PSR 212 gera o programa com o degrau vazio (16/11/2026)
- O PSR 212 não gerava o programa: com o Ø e o comprimento do degrau vazios (que deveriam usar o padrão) aparecia
  "Preencha: ds" e o código na tela continuava o do programa anterior. Os dois campos agora são opcionais, como diz o
  texto. Só o PSR 212 muda (esses campos só existem nele).

## 5.50.0 — Ferramentas: área separada com cadastro e edição (16/11/2026)
- Pedido do usuário: uma parte só de ferramentas, com tudo o que tem. O botão 🧰 Ferramentas agora abre uma área
  separada (tela cheia, ← Voltar ao Simulador) com duas abas:
  - **Torre CNC (T/D)**: as ferramentas dos programas (posição, corretor, uso, materiais, foto) + campo **suporte**;
  - **Suportes, pastilhas e lâminas**: 33 itens com os códigos dos .txt de ferramentas do W: (Suportes.txt, Pastilhas
    Para usinagem.txt, TABELA DE CODIGOS FERRAMENTAS.txt, ferramentas Seal Maker) e as lâminas H1111 / H1002 / H1000.
- **➕ Cadastrar** e **✏️ Editar** em todas; **Voltar ao original** nas que vieram prontas; **Apagar** nas cadastradas e
  nos itens. Fica salvo em PROJETOS\FERRAMENTAS SIMULADOR\ferramentas.json (vale em todos os PCs; sem acesso à pasta,
  só neste PC). Antes de gravar, lê o arquivo mais novo (não apaga o que outro PC mudou).
- Os programas não mudam: os geradores continuam com as ferramentas deles. Só o nome da ferramenta no quadro
  FERRAMENTAS do desenho acompanha a edição. Conferido: os 31 perfis geram o mesmo programa e o mesmo desenho de antes.

## 5.49.2 — PSR 212 aparece na escolha pela imagem (16/11/2026)
- O PSR 212 não aparecia para o usuário: estava só no menu de lista (escondido) e faltava no grupo **Raspadores** da
  janela "Escolha o perfil". Agora aparece ao lado do PSR 211. Programas não mudam.

## 5.49.1 — Mapa da pasta W: para o Claude (16/11/2026)
- Novo `Claude contexto/mapa-pasta-W.md`: onde ficam no W: os programas (Fagor e MCS 500), os desenhos por perfil, os
  modelos de programa da PADRONIZAÇÃO, as ordens de serviço por perfil, as ferramentas (códigos de suportes e pastilhas),
  manuais, pós-processadores e catálogos. Só documentação: o Simulador não muda.


## 5.49.0 — PSR 212: perfil novo (PSR 211 com degrau no externo) (16/11/2026)
- Novo perfil **PSR 212** no menu e na escolha pela imagem (Raspadores), com a foto do catálogo enviada pelo usuário.
- Geometria = PSR 211 (frente do PSH 105 + raspador a 65°) com um **degrau no externo, atrás do corpo**: Ø maior na frente (lado do canal), Ø do degrau menor atrás, junto do raspador.
- Campos novos: **Ø do degrau** (vazio = Ø ext. − 0,6 × secção) e **comprimento do degrau** em Z a partir da trás do corpo (vazio = 0,3 × corpo). Chanfro do calcanhar nas duas arestas do degrau.
- Programa: o externo da T2D2 fica igual ao do PSR 211 (ela não corta parede virada para trás). O degrau (chanfro da aresta, parede, Ø do degrau e chanfro de trás) é feito pela **T6D6** antes do raspador a 65°.
- Desenho: cota do Ø do degrau (DIÂMETROS), comprimento e profundidade do degrau e chanfro da aresta (SECÇÃO), degrau na nota do raspador.
- Os outros perfis geram o mesmo programa de antes (conferido em todos).
- Valores padrão do degrau são estimados pela foto: conferir com um programa/desenho real de PSR 212.

## 5.48.2 — Aviso de ATENÇÃO aparece na faixa do topo (14/11/2026)
- O usuário não via o aviso (ficava só no texto pequeno embaixo do formulário). Agora todo aviso de ATENÇÃO de qualquer
  perfil abre a faixa no topo, em laranja (erros continuam em vermelho), com "AVISE O RESPONSÁVEL antes de usar este
  programa." A faixa some sozinha quando as medidas voltam a não ter aviso. Programas não mudam.

## 5.48.1 — Avisos pedem para avisar o responsável (14/11/2026)
- Pedido do usuário: todo aviso de ATENÇÃO (ex.: profundidade acima do limite da T2D2/T2D12 no PSH 110) termina com
  "AVISE O RESPONSÁVEL antes de usar este programa.", e a faixa vermelha de erro (programa ou desenho) também pede para
  avisar o responsável. Só muda a mensagem na tela; os programas não mudam.

## 5.48.0 — Erros de programa e desenho aparecem na tela (todos os perfis) (14/11/2026)
- Pedido do usuário: qualquer erro ao gerar um programa ou montar um desenho aparece na tela, numa faixa vermelha no topo
  (perfil + motivo + "tire um print e mande para o Claude"), com × para fechar. Antes falhava calado ou travava.
- Programa: a mensagem embaixo do formulário vira "ERRO: …"; quando volta a gerar certo, a faixa some sozinha.
- Desenho: a folha mostra "ERRO NO DESENHO" e o PDF com erro não é salvo.
- Travamento: os laços do desbaste (roughPasses, desbaste da intermediária do PSH 110/110 30°, furo no tarugo) param
  com erro em vez de congelar a tela quando chega uma medida inválida.
- Erros inesperados em qualquer parte do Simulador também aparecem na faixa.
- Nenhum programa ou desenho que já funcionava mudou (conferido nos 37 casos).

## 5.47.8 — PSR 101: tolerância do h2, só o chanfro novo no formulário, bucha automática (14/11/2026)
- Desenho: o h2 tem a mesma tolerância do h1 (0 / −0,2).
- Formulário principal: só o chanfro novo (canto do degrau). Quebra 45° do corpo e chanfros de trás voltaram para
  Parâmetros fixos; o aperto da ponta estava duplicado (formulário e Parâmetros fixos) e ficou só em Parâmetros fixos.
- Bucha: os campos mostram "automática: …" e o quadro de buchas aparece, como nos outros perfis (PSR 101 entrou na
  lista da bucha automática). Os outros perfis não mudam (conferido).

## 5.47.7 — PSR 101: não trava ao editar; chanfros no formulário (14/11/2026)
- **Travava ao mudar as medidas**: digitando um chanfro (ex.: 0,45) ele passava por "0", o canto ficava com dois pontos
  iguais e o cálculo do percurso entrava em laço — a tela congelava. Agora pontos repetidos saem antes do cálculo
  (chanfro 0 = canto vivo) e, com medidas impossíveis no meio da digitação (Ø alojamento menor que a haste, h1 ≥ h2,
  lábio fora do degrau…), o PSR 101 não calcula: só mostra o aviso em vermelho até a medida fechar.
- Os 4 chanfros (canto do degrau, quebra 45° do corpo, trás externo 60°, trás interno 30°) e o aperto da ponta foram para
  o formulário principal, logo abaixo das alturas (antes ficavam em "Parâmetros fixos", que vem fechado).
- Programas e desenhos de todos os perfis, inclusive o PSR 101 nas medidas normais, iguais a antes (conferido).

## 5.47.6 — PSR 101: furo reto (14/11/2026)
- Pedido do usuário: o furo de trás (d + 1,0, ex.: Ø64 no 63x71) fica inteiro nessa medida, sem ângulo: a rampa de 19° da
  ponta vai direto até o furo e ele segue reto até o chanfro de trás (que continua igual). Antes ia até d + 0,45 e subia em
  cone até d + 1,0, como o Fast Seal. O campo "Fim da rampa interna" vazio agora = igual ao furo. Só o PSR 101 muda.

## 5.47.5 — PSR 101: desenho no padrão do PSR 102 (14/11/2026)
- O desenho do PSR 101 agora usa o mesmo padrão do PSR 102: vistas DIÂMETROS e SECÇÃO, alturas H / h2 / h1 em cima
  (medidas de trás), Ø em ordenadas (alojamento, furo, ponta, lábio e degrau), secções, altura do degrau, distância da
  ponta à face e chamadas de todos os chanfros e ângulos. Função própria: o desenho do PSR 102 não muda (conferido).
- Todos os chanfros do PSR 101 têm campo em Parâmetros fixos (quebra 45° do corpo, chanfro do canto do degrau, chanfro de
  trás externo e interno).

## 5.47.4 — PSR 101: chanfro no canto do degrau (14/11/2026)
- Pedido do usuário: o paralelo do degrau (Ø D − 2/3/4) ganha um chanfro de 45° no canto do lado do lábio: 0,3 / 0,4 / 0,5
  pela secção (até 4 / até 6 / acima de 6), com campo para mudar. Só o PSR 101 muda (conferido).

## 5.47.3 — PSR 101: chanfro de trás do interno a 30° (14/11/2026)
- Pedido do usuário: o chanfro de trás do interno passa de 50° para 30° com o eixo (mesmo tamanho no raio: 0,35; secção
  acima de 6: 0,5). Muda o programa e o desenho só do PSR 101; os outros perfis não mudam (conferido).

## 5.47.2 — PSR 101: desenho invertido (14/11/2026)
- O desenho do PSR 101 (corte, detalhe e DXF) agora tem o corpo à esquerda e o lábio à direita, como no desenho do Fast
  Seal. O programa não muda; os outros perfis não mudam (conferido).

## 5.47.1 — PSR 101: gera ao editar (14/11/2026)
- O PSR 101 não gerava pela tela: os campos opcionais novos (aperto, degrau, chanfros…) não estavam na lista de campos que
  podem ficar vazios e a tela parava em "Preencha: ap". Os campos do PSR 101 ganharam nomes próprios (r1…) e só eles
  entraram na lista; os outros perfis não mudam (conferido).

## 5.47.0 — PSR 101: perfil novo (raspador com degrau) (14/11/2026)
- Perfil novo **PSR 101** no seletor e em Raspadores na escolha pela imagem (imagem enviada pelo usuário). O PSR 102 e
  todos os outros perfis geram o mesmo programa e o mesmo desenho de antes (conferido).
- Medidas como nas pastas do W: **d x D x h1 x h2 x H**: h1 = de trás até a face do degrau, h2 = de trás até o começo do
  lábio, H = total (ex.: 63 x 71 x 4 x 5 x 7).
- Regras tiradas dos 68 programas PSR101-P do Fast Seal no W:, por secção S (até 4 / até 6 / acima de 6):
  - degrau Ø D − 2 / 3 / 4; ponta do lábio d − 1,1 / 1,4 / 1,8, a 0,25 da face;
  - lábio por fora até o degrau no Ø médio; quebra de 45° do degrau para o corpo 0,3 (acima de 6: 0,6);
  - interno: chanfro da frente a 55°, rampa a 19° até d + 0,45 (acima de 6: d + 1,0), furo d + 1,0 atrás;
  - chanfros de trás: externo a 60° com a face (0,35 / 0,65 / 0,6), interno a 50° (0,35; acima de 6: 0,5).
- Conferido contra 034436 (63x71), 039816 (90x99) e 019031 (300x315): degrau, quebra, corpo, chanfro de trás e ponta
  saem iguais ao Fast Seal; rampa e furo a menos de 0,1. Todas as regras têm campo para mudar.

## 5.46.2 — PSH 110 30°: imagem mais nítida (14/11/2026)
- A imagem do card (79x52 px) foi ampliada 4x (316x208, bicúbica + realce de bordas): o card mostra a imagem reduzida em
  vez de esticada, com menos borrão. Para ficar nítida de verdade, precisa de uma imagem original maior.

## 5.46.1 — PSH 110 30°: imagem na escolha pela imagem (14/11/2026)
- O card do PSH 110 30° na escolha do perfil pela imagem usa a imagem enviada pelo usuário (antes era o desenho do perfil).
- Confirmado pelo usuário: o conjunto do PSH 110 30° fecha EXATO a altura do alojamento (não como o FSC, que fazia 7–9% mais alto).

## 5.46.0 — PSH 110 30°: perfil novo (chevron a 30°) (14/11/2026)
- Perfil novo **PSH 110 30°** no seletor e na escolha pela imagem (Veio). É um perfil próprio: as próximas mudanças pedidas
  para ele valem só nele. O PSH 110 de 45° e todos os outros perfis geram o mesmo programa de antes (conferido).
- Regras tiradas dos programas VPA02A30º do W: (S = secção):
  - flancos do V a **30° com o eixo** (entalhe da frente, V de trás da intermediária e bico da base);
  - entalhe com **fundo redondo R = 0,2·S − 0,4** feito com a T3D3 (G2/G3), passadas de 1 em 1 mm como no Fast Seal:
    intermediária 0,666·S de fundo, tampa 0,5795·S − 0,174;
  - paralelo atrás da intermediária = reta do bico da base = **0,4·S** (campo para mudar);
  - lábios da intermediária com aperto +0,40 no Ø na frente, terminando em D / d;
  - base Ø D − 0,2·S / d + 0,2·S; tampa D − 0,2 / d + 0,2; chanfro de trás 0,0571·S + 0,232 (tampa 0,06 menor),
    externo a 45° e interno a 32°.
- Do PSH 110: as três peças com a mesma altura e o conjunto fechando exato a altura do alojamento (encaixe flanco com
  flanco), nomes intermediária / base (A) / tampa (B), salvar com número, número + A e número + B (número sugerido
  separado do PSH 110 de 45°), reta de 0,6 em Z no fim do externo/interno, limite de 14 no Ø da T2D2/T2D12 e desbaste
  escalonado do V de trás.
- Interno da intermediária em PU: T2D12 a partir de Ø40, T1D45 de Ø20 até Ø40, T4D14 abaixo de Ø20 (como nos VPA02A30º).
- Desenho com "V 30° · fundo · R", conjunto montado e nota próprios. Desenhos vão para a pasta `PSH 110 30°`.

## 5.45.2 — PSG 103 / PSG 104: chanfro do degrau do rebaixo mais fácil de achar (13/11/2026)
- O campo chama "Chanfro 45° do degrau do rebaixo" e mostra a sugestão (ex.: 0,76). Digitar um valor muda o chanfro no
  programa e no desenho; 0 = canto vivo.

## 5.45.1 — PSH 110: interno da intermediária só até Ø haste 21 (13/11/2026)
- Intermediária em PU: interno com T2D12 a partir de Ø40 e com T1D45 de Ø40 até Ø21. Abaixo de Ø21 o V de 45° não dá
  para fazer: aparece o aviso "use outro perfil".

## 5.45.0 — Mudança só no perfil pedido: desbaste contínuo só no PSG 101; peças por ciclo só no PSE 108
- Regra do usuário: **quando falamos de um perfil, a mudança vale só para aquele perfil**, a não ser que ele peça para mais.
- Desbaste em Z num passe contínuo (5.44.0) agora vale **só no PSG 101**. PSA 108, PSA 109, PSG 103, PSG 104 e os ciclos
  voltam a ser como na 5.42.0 (etapas de até 20 mm acima de 10 mm; campos "máximo por etapa" e "vai de uma vez" de volta).
- Peças por ciclo (5.37.0) agora vale **só no PSE 108 (DP)** escolhido; a Arruela ISO volta a 1 peça (campo indica "só PSE 108").

## 5.44.0 — Arruelas / PSG: desbaste em Z sempre num passe contínuo
- Pedido do usuário: "só tem que dividir o desbaste em alguns perfis quando a ferramenta for cavar no diâmetro; nos outros
  perfis é um passe contínuo linear". Nas arruelas e guias (PSA 108, PSA 109, PSG 101/103/104, ciclos) o desbaste **não é
  mais dividido em etapas em Z**, qualquer que seja o comprimento: cada passada no Ø vai de uma vez até o fim
  (ex.: PSG 101 com 25 de altura → Z −26,55 direto; antes 2 etapas de 13,275). Substitui a 5.43.0.
- Saíram os campos "Desbaste em Z: máximo por etapa" e "até este comprimento vai de uma vez". O limite de 40 mm (peças por
  ciclo) continua.

## 5.43.0 — Arruelas / PSG: desbaste em Z sem ir "até o meio e de novo"
- Pedido do usuário (PSG 101, já corrigido antes na 5.20.2 para peças até 10 mm): peça de 9,7 de altura dá 11,25 mm de
  desbaste em Z e saía em 2 etapas (até o meio da peça e depois de novo até o fim). Agora até **20 mm** (o máximo por etapa)
  o desbaste em Z vai **de uma vez**; só acima disso divide em etapas de até 20 mm (pelo menos 2).
- Vale para PSA 108, PSA 109, PSG 101/103/104 (não PU, que já ia de uma vez). Campo `zMin` padrão 20 e nunca menor que o
  máximo por etapa (formulários salvos com 10 também passam a usar 20).

## 5.42.0 — PSE 108 (DP): tolerância dos diâmetros maior, igual ao PSE 125
- Pedido do usuário: tolerância padrão dos diâmetros do PSE 108 (campo vazio), cada Ø pelo seu tamanho, para mais:
  até Ø50 → +0,2/0 · até Ø100 → +0,3/0 · até Ø200 → +0,4/0 · até Ø300 → +0,6/0 · acima → +0,8/0 (antes +0,07/0 em todos).
  Altura continua 0/−0,1. Tolerância digitada = usa a digitada.

## 5.41.0 — PSH 110: limite de profundidade da T2D2/T2D12 e desbaste da parte de trás da intermediária
- Pedido do usuário: na intermediária em PU, a **T2D2** (externo) e a **T2D12** (interno) vão no máximo **7 mm de profundidade no raio
  (14 no Ø)**, contados do lábio da frente. Acima disso o percurso para no limite (segue reto em Z) e aparece **ATENÇÃO** com a
  profundidade pedida (ex.: 200x260 → 24,49 no Ø) — o V de trás fica incompleto e precisa de outra ferramenta.
- **Desbaste da parte de trás** da intermediária em passadas de contorno escalonadas (sobremetal 1,5 + 3 mm por passada, do maior
  para o menor) em vez de uma passada só — ex.: 140x170 (S 15) → passadas com 4,5 e 1,5 de sobremetal antes do acabamento.
  Seções pequenas (ex.: 50x65) continuam iguais.

## 5.40.1 — PSH 110: reta em Z no fim do externo e do interno da intermediária
- Pedido do usuário: na intermediária, o V de trás vai até a face de trás (borda do paralelo) e segue **reto em Z mais 0,6**, no
  externo e no interno; o desbaste termina nesse mesmo Z (como nos programas do Fast Seal). Ex.: 50x65x35 → externo X59,375 e
  interno X55,625 até Z −8,278 (ponta da ferramenta).
- Campo novo em Parâmetros fixos: "Intermediária: reta em Z no fim do externo/interno" (vazio = 0,6).

## 5.40.0 — PSH 110: paralelo atrás da intermediária
- Pedido do usuário: a parte de trás da intermediária não tem mais canto vivo — a ponta em V vira um **paralelo** (face reta) de
  **0,25 × secção** (igual à reta do bico da base; 1,88 no 50x65). Os flancos de 45° continuam os mesmos, então o encaixe e a altura
  do conjunto não mudam. No programa a ponta fica dentro do corte e o corte (T5D5) passa o paralelo inteiro.
- Campo novo em Parâmetros fixos: "Paralelo atrás da intermediária" (vazio = 0,25 × secção; 0 = ponta viva). Desenho com a chamada
  "paralelo".

## 5.39.1 — PSH 110: nomes das peças (base, intermediária, tampa)
- Pedido do usuário: a peça do meio passa a se chamar **INTERMEDIÁRIA**; a do canal (entalhe) frontal, **TAMPA** (B); a do ângulo
  grande na face (ponta em V), **BASE** (A). Mudou no seletor da peça, nos campos (quantidade e materiais), no comentário do
  programa, no nome do arquivo ("… INTERMEDIARIA" / "… A (BASE)" / "… B (TAMPA)") e no desenho/conjunto montado.
  Números ao salvar sem mudança: intermediária = número, base = número + A, tampa = número + B.

## 5.39.0 — PSH 110: salvar meio / A / B, campo Altura e imagem nova
- Salvar (pedido do usuário): os **anéis do meio** salvam com o número normal (030249.PIT / 30249.txt); o **macho** com o mesmo
  número + **A** (030249A) e a **fêmea** + **B** (030249B). Ao salvar o macho ou a fêmea, o número sugerido é o do último meio
  salvo. Os desenhos das 3 peças ficam na mesma pasta do conjunto: `PSH 110 (50 X 65 X 35) 30249…30249.pdf`, `…30249A.pdf`,
  `…30249B.pdf`, como no W:.
- Campo "Altura do alojamento" passa a se chamar só **Altura** (no PSH 110 são a mesma coisa).
- Imagem nova do PSH 110 na escolha pela imagem (enviada pelo usuário).

## 5.38.0 — PSH 110: desenho do conjunto montado
- Pedido do usuário: toda folha do PSH 110 ganha a vista **CONJUNTO MONTADO** — meia secção ampliada com o macho (virado, ponta
  para dentro), os n anéis do meio encaixados e a fêmea, dentro do contorno do alojamento (tracejado), com a cota H total e
  "macho + n anéis + fêmea · altura de cada peça". Cada peça entra (altura − entalhe) depois da anterior, fechando H exato.
- Folha em pé: à direita da vista frontal. Folha deitada: vista frontal um pouco menor e o conjunto embaixo dela.

## 5.37.0 — PSE 108 (DP): peças por ciclo
- Pedido do usuário: o PSE 108 (DP) ganhou o campo **Peças por ciclo (1 a 10)**, como o PSA 108. Vale também para a
  Arruela ISO (mesmo gerador). Com 1 peça o programa sai igual ao de antes.
- Peça i começa em Z −(i−1) × (altura + bedame). Entre as peças o externo e o interno descem pelo chanfro de trás até o
  meio do espaço do bedame e sobem pelo chanfro da frente da peça seguinte (comentário ";(PECA n)"). O bedame corta cada
  peça ("; (CORTE PECA n)") e o G92 fica no último corte. Campo **Espessura do bedame** (padrão 1; T6D16 = 2 automático).
- 1ª linha ";N PECAS POR CICLO"; o nome do arquivo leva "CICLO N PÇ"; custo por peça e "Peças por ciclo" dividem por N.

## 5.36.0 — Perfil novo PSH 110 (chevron, base VPA01B do Fast Seal)
- Novo gerador **PSH 110**: conjunto chevron de 3 peças — **MACHO** (A, -1: ponta em V na frente), **FÊMEA** (B, -2: entalhe
  em V na frente) e **ANÉIS DO MEIO** (-3: entalhe na frente, ponta atrás, lábios com aperto). Entradas: Ø haste, Ø alojamento,
  altura do alojamento e **quantidade de anéis do meio**; campo "Peça do conjunto" escolhe qual programa sai.
- Regras tiradas dos programas VPA01B do W: (S = secção): macho Ø D − 0,15·S / d + 0,15·S; fêmea D − 0,03·S / d + 0,03·S;
  meio com aperto na frente 0,064·S + 0,07 e lábios até D − 0,5 / d + 0,5; V 45° com entalhe do meio 0,4923·S − 1,035 e da
  fêmea 0,4349·S − 0,165 (rasgo no fundo com a T3D3, igual aos programas); bico do macho com reta de meia-largura 0,125·S;
  chanfro de trás de macho/fêmea 0,0571·S + 0,232. Conferido com o 033704 (50x65x35): diâmetros 65,55 / 63,88 / 64,78,
  secções 8,05 / 6,38 / 7,28, reta 1,88 e chanfro 0,66 iguais ao desenho do Fast Seal.
- Alturas **iguais** nas 3 peças e o conjunto fecha **exato** a altura do alojamento (usuário): cada peça =
  (H + (n + 1) × entalhe) / (n + 2). Ex.: 50x65x35 com 5 anéis → 7,28.
- Materiais (usuário): meio **PU** (T3D3 face e V, T2D2, T2D12/T1D45, T5D5), macho e fêmea **PEAD** (T7D7, T3D3 no V da fêmea,
  T4D4/T2D14, T8D8); campos para trocar. RPT do meio = quantidade − 1 (vazio).
- Desenho da peça escolhida com as medidas reais dela; arquivo "PSH 110 dxDxH MEIO / A (MACHO) / B (FEMEA)". Só o VPA01B
  (as variações VPA03A, VPA02A 30° e o meio SS11A-P ficam para depois).

## 5.35.0 — PSE 125 (DPR): mesma tabela padrão e tolerância do PSH 129
- Pedido do usuário: as medidas padrão do PSH 129 valem também para o PSE 125 (DPR). Altura (A), secção do rebaixo
  frontal (C) e profundidade do rebaixo (D) vazias = tabela pela secção (B), proporcional fora da tabela; E = 10° (padrão).
- Tolerância padrão dos diâmetros pelo tamanho (Ø interno e Ø externo cada um pelo seu): até Ø50 → 0,2 · até Ø100 → 0,3 ·
  até Ø200 → 0,4 · até Ø300 → 0,6 · acima → 0,8. Como é pistão (espelho do DH), fica **para mais: +valor/0** (antes +0,13/0).
  Altura 0/−0,1.
- Rotina em lote (`gerar.ps1`) usa o mesmo para o PSE 125.

## 5.34.0 — PSH 129 (DH): linha da secção 6,5 e tolerância dos diâmetros pelo tamanho
- Tabela padrão ganhou a linha **secção 6,5 → A 8 · C 4 · D 2,8** (pedido do usuário). Entre 5 e 6,5 fica proporcional
  (ex.: 5,75 → C 3,75); acima de 6,5, proporcional à linha de 6,5 (ex.: 8 → A 9,846 · C 4,923 · D 3,446).
- Tolerância padrão dos diâmetros (campo vazio), Ø interno e Ø externo cada um pelo seu tamanho, valor cheio:
  até Ø50 → 0/−0,2 · até Ø100 → 0/−0,3 · até Ø200 → 0/−0,4 · até Ø300 → 0/−0,6 · acima de Ø300 → 0/−0,8
  (antes 0/−0,13 em todos). Altura continua 0/−0,1. Tolerância digitada = usa a digitada.
- Rotina em lote (`gerar.ps1`): o PSH 129 também usa a tabela padrão (altura/rebaixo vazios) e essa tolerância.

## 5.33.1 — PSH 129 (DH): secção 5 com C = 3,5
- Pedido do usuário: na secção 5 a secção do rebaixo frontal (C) passa de 4 para **3,5** (A 8 · C 3,5 · D 2,8).
  Os valores proporcionais acompanham (ex.: secção 6,5 → C 4,55; secção 4 → C 2,75).

## 5.33.0 — PSH 129 (DH): medidas padrão pela secção (13/11/2026)
- Tabela do usuário (A altura · B secção total · C secção do rebaixo frontal · D profundidade do rebaixo; E = ângulo de 10°,
  que já era o padrão): B 1,1 → A 2 · C 0,7 · D 0,7; B 1,9 → 3 · 1,2 · 1; B 2,65 → 4 · 1,65 · 1,3; B 3,5 → 6 · 2,25 · 2;
  B 5 → 8 · 4 · 2,8.
- Altura (A), secção do rebaixo (C) e profundidade do rebaixo (D) agora começam **vazias = tabela pela secção**; o valor
  aparece no campo ("tabela: …"). Digitou = usa o digitado.
- Secção fora da tabela = **proporcional**: entre duas linhas, proporcional entre elas (ex.: B 3 → A 4,824 · C 1,897 ·
  D 1,588); abaixo de 1,1 ou acima de 5, proporcional à linha da ponta (ex.: B 6,5 → A 10,4 · C 5,2 · D 3,64).

## 5.32.2 — PSA 109: canal da face mais fundo
- Pedido do usuário ("canal muito raso"): a profundidade padrão do canal passa a ser **12 % da altura** e o raio sai da conta
  para o arco caber entre os paralelos (ex.: 52 x 57,1 x 2,9 → prof. 0,35 e R1,34; antes 0,21 e R2,04).
- Profundidade digitada = usada; raio digitado (sem profundidade) = a profundidade sai da conta.

## 5.32.1 — PSA 109: paralelo na face junto ao externo e ao interno
- Pedido do usuário: a face do PSA 109 tem um **paralelo** (parte reta) de **10 % da secção** junto ao externo e outro junto ao
  interno (medidos depois do chanfro da frente); o arco do raio fica entre os dois. Campo novo "Paralelo na face" (vazio = 10 %).
- O raio continua 4/5 da secção e a **profundidade sai da conta** (ex.: 52 x 57,1 x 2,9 → R2,04, prof. 0,21). Se a profundidade
  for digitada, o raio é que sai da conta. Programa (T3D3), desenho e nota atualizados.

## 5.32.0 — Perfil novo PSA 109 (arruela com raio na face)
- Novo gerador **PSA 109** (arruelas): o PSA 108 com um **raio na face da frente** (canal raso em arco, centrado no Ø médio):
  raio = **4/5 da secção**, profundidade = **15 % da altura** (campos "Raio na face" e "Profundidade do canal" para testar
  outros valores).
- Chanfros da **frente menores** que os de trás: campos novos "Chanfro externo/interno da FRENTE" (vazio = metade do de trás);
  os de trás são os campos de sempre (vazio = sugestão). Todos editáveis.
- Programa: **T3D3 faz a face e o canal** (G41, G3 de fora para dentro em Z0), antes da T7D7; a T7D7 não faceia mais (só
  posiciona no ar) e faz o externo com o chanfro da frente menor; T4D4 interno idem; bedame como no PSA 108. 1 peça por ciclo
  (a face das peças seguintes sai do bedame).
- Desenho com o raio na face, as chamadas dos 4 chanfros e do raio, e nota própria; imagem do perfil em Arruelas.

## 5.31.1 — Desenho: detalhe B sobe na folha em pé
- Pedido do usuário: na folha A4 em pé, o **detalhe B** (secção ampliada) subiu para o canto de cima à direita — antes ficava
  colado na vista frontal e o topo da folha ficava vazio. Vale para os desenhos do tipo arruela (PSA 108, PSG 101/103/104,
  ISO/DP, DH, DHR, DPR, PSO). Peças de secção grande descem só o necessário para a cota H não sair da folha. Folha deitada sem
  mudança.

## 5.31.0 — Perfil novo PSG 104 (guia com rebaixo externo)
- Novo gerador **PSG 104** (guias): igual ao PSG 103, mas o rebaixo fica no **Ø externo** (campos "Ø do rebaixo externo" e
  "Altura do rebaixo"). Uma peça por vez, opção "Com corte" / "Sem corte", chanfros editáveis (vazio = sugestão limitada a 30 %
  da parede do rebaixo). Exemplo padrão com secção 5: Ø50 x Ø60 x 9,7, rebaixo Ø56 x 4.
- No torno o rebaixo é feito pela face de entrada (a T7D7 não faz degrau reto nas costas): o externo faz o chanfro no Ø do
  rebaixo, o rebaixo até a altura, o degrau reto até o Ø externo e segue até o chanfro de trás (desbaste do rebaixo quando sai
  5 ou mais no Ø). No desenho o rebaixo aparece na face oposta, como no PSG 103.
- PSG 103 e PSG 104: a seta do chanfro do lado do rebaixo agora aponta para o canto do rebaixo.
- PSG 103 e PSG 104: **chanfro 45° no canto vivo do rebaixo** (quina do degrau): campo novo "Chanfro 45° no canto do rebaixo"
  (vazio = sugestão = chanfro da guia limitado a 40 % do degrau; 0 = sem chanfro). Programa: degrau + chanfro antes de seguir no
  Ø; desenho com a chamada do chanfro; aviso se o chanfro for maior que o degrau.
- Imagem do perfil em Guias: "PSG 104 (GUIA)".

## 5.30.1 — PSG 103: rebaixo na face oposta no desenho, exemplo com secção 5
- Pedido do usuário: no desenho o rebaixo interno fica na **face oposta** (lado direito do detalhe B, como na imagem do
  perfil). No torno ele continua sendo feito pela face de entrada (a T4D4 não faz degrau reto nas costas) — a peça é simétrica,
  só muda o lado em que o rebaixo aparece. Comentário do programa: "USINADO PELA FACE DE ENTRADA".
- Exemplo padrão com **secção 5**: Ø50 x Ø60 x 9,7, rebaixo Ø54 x 4. Sem o campo de peças por ciclo (uma de cada vez).
- Chanfros externo e interno continuam editáveis (vazio = sugestão).

## 5.30.0 — Perfil novo PSG 103 (guia com rebaixo interno)
- Novo gerador **PSG 103** (guias): mesmo padrão do PSG 101 (material, acréscimo de 0,9 no POM/Celeron, chanfros, corte em
  ângulo, tolerâncias, secção +0/−0,05) com **rebaixo interno** na face da frente: campos novos **Ø do rebaixo interno** e
  **Altura do rebaixo**. O rebaixo fica na frente porque a T4D4 não faz degrau reto nas costas.
- Campo **Corte da guia**: "Com corte" (como o PSG 101) ou **"Sem corte"** — sem serra, sem o acréscimo nos Ø, sem a vista do
  corte no desenho e nota "Sem corte".
- Programa: o do PSG 101 com 1 peça por ciclo; o interno faz o chanfro no Ø do rebaixo, o rebaixo até a altura, o degrau reto
  até o Ø interno e segue até o chanfro de trás (com desbaste do rebaixo quando sai 5 ou mais no Ø).
- Chanfro sugerido = o da guia (10 % da altura), limitado a 30 % da parede da frente ((Ø ext. − Ø rebaixo) / 2); aviso se os
  chanfros não couberem na parede.
- Desenho com o rebaixo no detalhe B (cota da altura e Ø do rebaixo) e nota; imagem do perfil em Guias: "PSG 103 (GUIA)".

## 5.29.0 — Perfil novo PSE 125 (DPR): PSH 129 (DH) invertido para pistão
- Novo gerador **PSE 125 (DPR)** (pistão): igual ao PSH 129 (DH), espelhado — lábio de PTFE no **Ø externo** (encosta no
  cilindro) com degrau na face da frente por fora, flanco 100° e base 10° (mesmos campos A, B, C, D do DH; entrada = Ø externo
  do bico), O-ring ativador por DENTRO. Interno liso com chanfro nos 2 cantos a **30° com o eixo** (limite da T4D4 nas costas,
  mesmo critério do PSH 124).
- Programa no formato do DH (face, desbaste externo, externo do lábio com G42, interno com G41, bedame, RPT; material e bucha
  como no DH). Tolerâncias padrão: diâmetros +0,2/0 (com a regra de 2/3: +0,13/0), altura 0/−0,1, secção +0,1/−0,05.
- Desenho com as cotas do degrau, ângulos e nota própria; imagem do perfil (enviada pelo usuário) em Pistão: "PSE 125 (DPR)".

## 5.28.2 — Nomes nos quadros: PSH 124 (DHR), PSH 129 (DH), PSG 101 (GUIA)
- Na escolha pela imagem, esses três perfis aparecem com o nome pedido pelo usuário: **PSH 124 (DHR)**, **PSH 129 (DH)**
  (antes "DH PSH 129") e **PSG 101 (GUIA)**. Nome do programa, do arquivo e das pastas do W: sem mudança.

## 5.28.1 — PSH 124 (DHR): os dois chanfros internos a 30°
- Pedido do usuário: chanfro interno da FRENTE também a **30° com o eixo** (antes 45°), igual ao de trás. Os dois campos
  são o tamanho no raio; em Z ficam ÷ tg30 (ex.: 0,8 no raio → 1,39 em Z). Programa (T4D4), desenho e nota atualizados.

## 5.28.0 — Perfil novo PSH 124 (DHR): PSE 108 (DP) invertido
- Novo gerador **PSH 124 (DHR)** (veio): anel de PTFE para HASTE, igual ao PSE 108 (DP) só que invertido — os chanfros
  GRANDES ficam no INTERNO e o pequeno no EXTERNO (O-ring ativador por fora).
- Chanfro interno da frente: chF x 45°. Chanfro interno de TRÁS: mesmo tamanho no raio (chT), mas a **30° com o eixo**
  (a T4D4 faz no máximo 30° nas costas), por isso fica mais comprido em Z (chT ÷ tg30). Chanfro externo: chE em Z x 60°
  (como o interno do DP). Padrão 50 x 57,5 x 4, chanfros 0,8 / 0,8 / 0,2.
- Programa no mesmo formato do DP (T7D7 face + externo com G42, T4D4 interno com G41, T8D8 bedame, RPT).
- Tolerâncias padrão (campo vazio): diâmetros 0/−0,1 (com a regra de 2/3: 0/−0,07), altura 0/−0,1, secção +0,1/−0,05.
- Desenho (detalhe B com as chamadas dos chanfros e nota própria) e imagem do perfil em Veio. O bloco de alojamento do DP
  não foi copiado.

## 5.27.0 — Perfil novo PSH 125 (PSH 117 + O-ring do PSH 107)
- Novo gerador **PSH 125** (veio): perfil do PSH 117 (lábio interno recuado 0,12 × secção, folga do calcanhar interno
  0,134 × secção, lábio de estabilidade V atrás) com o canal do O-ring do PSH 107 (secção automática = a maior até
  0,57 × secção, ou campo "O-ring: secção"; centro no Ø médio ou pelo "O-ring: Ø interno").
- Programa: faceamento T3D3 igual ao 117 (face Z0, raio, rampa até o eixo do canal no Z do recuo) e ";( FRONT GROOVE )" com a
  ferramenta de perfil do O-ring. Cabeçalho `%PSH125`. Desenho com V, recuo e O-ring; imagem do perfil em Veio.

## 5.26.0 — Perfil novo PSH 121 (PSE 118 com as regras de PSH)
- Novo gerador **PSH 121** (veio): = PSH 107 (externo sem folga, folga do calcanhar interno pela tabela, O-ring no canal com
  a ferramenta de perfil), só o chanfro frontal 45° dos lábios = **1/4 do PSH 107** (espessura do lábio ÷ 12), como o PSE 118.
  Ex.: 100x120x12 → 0,26 x 45° (no 107: 1,03).
- Programa com cabeçalho `%PSH121`, desenho e imagem do perfil (enviada pelo usuário) em Veio na escolha pela imagem.

## 5.25.0 — Perfil novo PSE 118 (PSE 107 com chanfro dos lábios 1/4)
- Novo gerador **PSE 118** (pistão): tudo igual ao PSE 107 (O-ring no canal, folgas, ferramenta de perfil do canal), só o
  chanfro frontal 45° dos lábios = **1/4 do PSE 107** (espessura do lábio ÷ 12 em vez de ÷ 3). Ex.: 100x120x12 → 0,26 x 45°
  (no 107: 1,03). "ESPECIAL: chanfro frontal" continua valendo.
- Programa com cabeçalho `%PSE118`, desenho e imagem do perfil (enviada pelo usuário) em Pistão na escolha pela imagem.

## 5.24.0 — Perfil novo PSE 103 (PSE 105 + O-ring do 107)
- Novo gerador **PSE 103** (pistão): lábios, folga externa 0,7 e lábio EXTERNO recuado (0,12 × secção) iguais ao PSE 105;
  no canal, o O-ring do PSE/PSH 107 (secção automática = a maior até 0,57 × secção, ou campo "O-ring: secção"; centro no
  Ø médio ou pelo "O-ring: Ø interno"). É o espelho do PSH 103.
- Programa: faceamento T3D3 igual ao PSE 105 (face do lábio externo no Z do recuo, rampa até a borda do lábio interno, face Z0)
  e depois ";( FRONT GROOVE )" com a ferramenta de perfil do O-ring (só entra e volta). Cabeçalho `%PSE103`.
- Desenho com o O-ring e o recuo; imagem do perfil (enviada pelo usuário) em Pistão na escolha pela imagem.

## 5.23.4 — PSH 108: imagem 3D nova
- Imagem do PSH 108 na escolha pela imagem trocada pela imagem 3D enviada pelo usuário (canal raso de fundo reto).

## 5.23.3 — PSH 108: imagem sem o texto
- Imagem do PSH 108 na escolha pela imagem recortada sem o "PSH108" escrito (o código já aparece embaixo do quadro).

## 5.23.2 — Escolha pela imagem: só o código do perfil
- Nos quadros de "Escolher pela imagem" aparece só o código (PSH 108, PSE 107, DH PSH 129…), sem a descrição entre
  parênteses; o nome completo continua ao passar o mouse e no botão do perfil. Ciclos, Arruela ISO e PSE 108 (DP) sem mudança.

## 5.23.1 — PSH 108: canal com a abertura do 106, fundo reto e dois raios
- Canal do PSH 108 refeito (pedido do usuário): **mesma abertura na face do PSH 106**, 1/3 da profundidade, **fundo reto** e um
  raio no canto externo e outro no interno, de **0,5 a 1 mm** (0,4 × profundidade; campo "ESPECIAL: raio do canal" continua
  valendo). Flancos no mesmo ângulo do 106. Ex.: 100x120x12 → abertura 5,75, prof. 1,67, 2x R0,65.
- Programa: em cada nível, cada lado faz flanco + raio + fundo reto até o meio do canal (T3D3).
- Desenho: "2x R" no raio do canal e "canal fundo reto, 2x R…" nas notas. Imagem nova do PSH 108 na escolha do perfil.
- Demais perfis sem mudança (fundo reto só no PSH 108).

## 5.23.0 — Perfil novo PSH 108 (PSH 106 com canal raso)
- Novo gerador **PSH 108** (veio): tudo igual ao PSH 106 (externo sem folga, lábios, calcanhar, chanfros), só o canal com
  **1/3 da profundidade** do PSH 106 (secção ÷ 6 em vez de secção ÷ 2).
- O canal mantém o raio do fundo e o ângulo dos flancos do PSH 106 (ex.: 100x120x12 → prof. 1,67, R1,5, 40,1°); por isso a
  abertura na face fica menor e os lábios mais grossos. "ESPECIAL: profundidade do canal" continua valendo.
- Programa com cabeçalho `%PSH108`, desenho e imagem do perfil (enviada pelo usuário) na escolha pela imagem, em Veio.

## 5.22.1 — PSH 103: imagem nova na escolha do perfil
- Trocada a imagem do PSH 103 em "Escolher pela imagem" (Veio) pela imagem 3D enviada pelo usuário (lábio recuado com O-ring).

## 5.22.0 — Perfil novo PSH 103 (PSH 105 + O-ring do PSH 107)
- Novo gerador **PSH 103** (veio): lábios, folga do calcanhar interno (0,134 × secção) e lábio interno recuado
  (0,12 × secção) iguais ao PSH 105; no canal, o O-ring do PSH 107 (secção automática = a maior até 0,57 × secção,
  ou campo "O-ring: secção"; centro no Ø médio ou pelo "O-ring: Ø interno").
- Programa: faceamento T3D3 igual ao PSH 105 (face Z0, raio, rampa até o eixo do canal no Z do recuo) e depois
  ";( FRONT GROOVE )" com a ferramenta de perfil do O-ring (só entra e volta), igual ao PSH 107. Cabeçalho `%PSH103`.
- Desenho com o O-ring e as cotas do recuo; imagem do perfil (enviada pelo usuário) na escolha pela imagem, em Veio.

## 5.21.24 — Tolerâncias dos diâmetros reduzidas em 1/3 (todos os perfis)
- Tolerâncias automáticas dos DIÂMETROS × 2/3 (2 casas): PSA 108 / sem chanfro / PSG 101 (tabela ±0,1…0,5 → ±0,07…0,33),
  PSO 109 (Ø int.), DH PSH 129 (0/−0,2 → 0/−0,13), DP (+0,1 → +0,07), gaxetas e raspadores PSE/PSH/PSR 211 (lábios ±0,5 → ±0,33,
  calcanhar ±0,3 → ±0,2 etc., também nas notas).
- Não mudam: altura, secção, raio do canal e o que for digitado em "Tolerâncias do desenho".

## 5.21.23 — PSR 211: Ø do lábio também na parte de trás
- Vista DIÂMETROS: a cota do Ø do lábio (ex.: Ø198 ±0,8), que já aparecia na frente, agora também aparece do lado de trás,
  puxada da ponta do raspador (mesmo Ø e mesma tolerância).

## 5.21.22 — PSA 108: ângulo do chanfro interno de TRÁS
- Campo novo "Ângulo do chanfro interno de TRÁS (° com o eixo, vazio = 30)". O comprimento em Z continua o do chanfro interno.
- Programa: a volta do perfil interno (X+ Z−) usa o ângulo escolhido; com várias peças, um ajuste em X no meio do bedame
  volta para o chanfro da frente da peça seguinte (30°). Cabeçalho mostra "(TRAS X ang)".
- Desenho: perfil, chamada do chanfro de trás e nota com o ângulo novo. Aviso se passar de 30° (a T4D4 faz no máximo 30° nas costas).
- Vazio = programa idêntico ao anterior.

## 5.21.21 — Tolerância da secção no bloco "Tolerâncias do desenho"
- Nova linha **Secção** (sem / ± / + / − / + e −) junto de Ø interno, Ø externo e Altura, em todos os perfis com desenho
  (PSA 108, ciclos, ISO/DP, PSG 101, PSO 109, PSE/PSH, PSR 102/211, DH PSH 129).
- "sem" = continua a tolerância padrão do perfil (ex.: PSA ±0,1, PSG +0/−0,05, gaxetas pela tabela); escolhendo outra, ela vai para a cota da secção no desenho.

## 5.21.20 — VEDADOR (272 x 291 x 19): corte A-A refeito e material TEFLON + GR
- Corte A-A em escala real (sem a largura esticada), com a VISTA FRONTAL (anel Ø291/Ø272 e linha de corte A-A) ao lado.
- Material do carimbo: TEFLON + GR.

## 5.21.19 — Desenho custom VEDADOR (272 x 291 x 19)
- `Desenhos custom/VEDADOR (272 X 291 X 19)` (.js / .pdf / .png): programa 46219, cód. interno 46146, medidas do esboço do Inventor
  (rampa 45° de Ø289 a Ø272, fundo 1,5, degrau 9 até Ø277, canal 2,3 x 3 com boca 4 na face).

## 5.21.18 — T2D14 no interno abaixo de Ø14 (PTFE, PTFE+BR, POM, PEAD)
- Arruelas (PSA 108, ciclos com e sem chanfro, PSG 101) em PTFE puro, PTFE+BR, POM e Nylon/PEAD: a T4D4 faz no mínimo Ø14;
  com Ø interno menor que 14 o interno passa a ser a **T2D14**.
- Gaxetas/raspadores em PTFE / PTFE+BR: mesma regra (interno T2D14 abaixo de Ø14, se o campo de ferramenta estiver vazio).
- Catálogo de ferramentas: incluída a T2D14.

## 5.21.17 — 11/11/2026
- **Ciclo arruelas várias peças SEM CHANFRO** agora tem desenho (👁 Ver desenho / 📐 e PDF ao salvar), igual ao da PSA 108
  sem os chanfros (cantos vivos, sem chamadas de chanfro), com as mesmas tolerâncias da PSA 108 e nota "Sem chanfro · Ciclo N pç".
  Pasta/nome do PDF: PSA 108 (como as arruelas).

## 5.21.16 — 11/11/2026
- Bedame 2 (Celeron / secção > 14,8): o **acabamento** agora termina no **mesmo Z do desbaste** (fim da faixa do corte), sem
  degrau — o paralelo no fundo do chanfro passa a ser meio bedame + sobreposição (1,025 em vez de 0,6). Ex.: PSG 101 35x40x5,6
  Celeron: desbaste e acabamento até Z−7,6; peça seguinte começa em Z−7,7. Conferido na simulação: nada passa para a peça seguinte.

## 5.21.15 — 11/11/2026
- Bedame 2 (Celeron / secção > 14,8): desbaste em Z **um pouco mais fundo** — vai até o **fim da faixa do corte** (último corte
  + 2 mm do bedame = N × B6 + sobreposição), 0,1 mm antes da peça seguinte. Ex.: PSG 101 35x40x5,6 Celeron, 1 peça:
  desbaste até Z−7,6 (era −7,175); acabamento continua em Z−7,175; peça seguinte começa em Z−7,7. Conferido na simulação de
  todos os movimentos: nada passa para a peça seguinte. Bedame 1: sem mudança.

## 5.21.14 — 11/11/2026
- Corrige de vez (5.21.11 / 5.21.13): com bedame 2 (Celeron ou secção > 14,8) **uma peça entrava na outra** e o X saía
  "invertido" (degrau subindo para o Ø da peça depois do chanfro). O trecho a mais do acabamento foi **retirado**: o acabamento
  volta a ser como sempre (paralelo no fundo do chanfro) e é o **desbaste que para no mesmo Z do acabamento**,
  −(N × B6 + paralelo − meio bedame), dentro da faixa do corte. Ex.: PSG 101 35x40x5,6 Celeron, 1 peça: desbaste e acabamento
  até Z−7,175; a peça seguinte começa em Z−7,7 (avanço do G92).
- Conferido com simulação de todos os movimentos (Celeron 1 e 3 peças, com e sem bucha; POM 50x90; Nylon 60x92): nenhuma
  ferramenta de externo/interno passa do início da peça seguinte. Bedame 1 (outros materiais, secção ≤ 14,8): sem mudança.

## 5.21.13 — 11/11/2026
- Corrige (5.21.11): no Celeron com RPT/várias peças **uma peça entrava na outra** — o trecho a mais do acabamento (até o fim do
  desbaste) era feito no diâmetro do fundo do chanfro e passava ~0,45 mm para dentro da peça seguinte. Agora o acabamento sai
  do chanfro para o **Ø da peça** e só então desce até o fim do desbaste (`;(ATE O FIM DO DESBASTE, NO DIAMETRO DA PECA)`),
  no externo e no interno. Conferido na trajetória: nada abaixo do Ø da peça dentro da peça seguinte.
- As regras do bedame 2 valem também para **secção > 14,8** (PSA 108 / PSG 101 / ciclo, qualquer material): campo do bedame
  mostra 2 (travado) e acabamento até o fim do desbaste pelo Ø da peça (G92 +1 e T6D16 já eram assim).

## 5.21.12 — 11/11/2026
- Celeron: o campo **"Espessura do bedame"** passa a mostrar **2** (travado) quando o material é Celeron — também com várias
  peças por ciclo (intervalo entre os cortes = altura + 2 − sobreposição, G92 +1). Ao trocar para outro material o campo volta
  ao valor de antes (1).

## 5.21.11 — 11/11/2026
- **Celeron** (PSA 108, PSG 101, Programa Arruela/ciclo): corta sempre com a T6D16, então agora entra a mesma regra da
  secção > 14,8 — **bedame 2** nas peças (intervalo entre peças e comprimento do desbaste já contam os 2 mm) e **G92 +1 mm**.
  O "+1 em Z" da 5.21.3 deixa de ser somado à parte (já está no bedame 2).
- PSA 108 / PSG 101 em Celeron: o **acabamento** (externo e interno) desce até o **mesmo Z do desbaste** (paralelo final
  + meio bedame). Ex.: PSG 101 35x40x5,6, 1 peça: desbaste e acabamento até Z−8,15. Outros materiais: sem mudança.

## 5.21.10 — 11/11/2026
- Nome do programa salvo (Programas_CNC e MCS 500) com várias peças por ciclo: o **CICLO N PÇ** vai logo depois do número —
  `045000 CICLO 5 PÇ.PIT` / `45000 CICLO 5 PÇ.txt`; com bucha especial `045001 CICLO 5 PÇ 9X30.PIT` (antes `045001 9X30 CICLO 5 PÇ`).
  Vale agora também para o **Programa Arruela/ciclo** (antes só PSA 108 / PSG 101). Desenho e pedido ARGUS continuam só com o número.

## 5.21.9 — 11/11/2026
- Corrige: **desenho saindo sem MATERIAL**. O carimbo só preenchia sozinho nos PSE/PSH/PSR; nas arruelas (PSA 108, ciclo),
  guias (PSG 101) e DH PSH 129 ficava vazio quando o campo Material do cabeçalho não era digitado. Agora vale, nesta ordem:
  o que for digitado no cabeçalho > o material escolhido no perfil (ex.: POM, PTFE+BR, Celeron, NBR / borracha) > a linha
  `;MATERIAL` do programa. PSO 109 e Arruela ISO não têm material no perfil: continuam pelo campo do cabeçalho.

## 5.21.8 — 11/11/2026
- Tela Gerar programa: tirado (a pedido) o botão **📁 MCS 500** (só escondido; a pasta continua fixa pelo servidor e o
  Salvar Fagor + MCS 500 grava como antes).

## 5.21.7 — 11/11/2026
- Tela Gerar programa: tirado (a pedido) o botão **⧉ Copiar** (só escondido; o código continua).

## 5.21.6 — 11/11/2026
- **Programas salvos** (histórico) não aparece mais embaixo da tela ao abrir: só aparece e só carrega quando clica em
  **📋 Histórico**. Clicar de novo (ou em **Fechar**) esconde. O Simulador abre mais rápido (não lê o CSV da rede na abertura).
  Salvar continua gravando no histórico normalmente.

## 5.21.5 — 11/11/2026
- Tela Gerar programa: tirados (a pedido) os botões **⧉ Copiar MCS**, **📁 Programas_CNC** e o do **cadeado** (🔓 PROJETOS /
  🔒 FIXO (servidor)). As pastas continuam fixas pelo servidor; Salvar Fagor + MCS 500 grava como antes.

## 5.21.4 — 11/11/2026
- Novo botão **👁 Ver desenho** (ao lado de "Salvar Fagor + MCS 500"): abre a visualização do desenho da peça atual **antes de
  salvar**, sem pedir o Cód. interno e sem gravar nada. Aparece nos perfis que têm desenho (como o botão 📐 Desenho).

## 5.21.3 — 11/11/2026
- Arruelas e guias em **Celeron** (PSG 101, PSA 108 e Programa Arruela/ciclo): o desbaste externo e interno vai **1 mm mais
  fundo em Z**, porque o corte é com a T6D16 (bedame 2 mm). Ex.: PSG 101 50x55x9,7, 1 peça: Z−11,25 → Z−12,25. O comentário do
  desbaste ganha `+1 EM Z: CORTE COM D16 2MM`. Se a peça já usa bedame 2 (secção > 14,8), não soma de novo. Outros materiais: igual.

## 5.21.2 — 11/11/2026
- PSG 101 (guia) em **Celeron**: chanfro externo a **30°** (como o interno: medida em Z, 30° com o eixo; no X entra
  2 × Z × tg 30°). Programa (`;... CHANFRO EXT 0.970 X 30 ...`), perfil e cotas do desenho seguem o ângulo. Outros materiais e
  os outros perfis continuam com 45° (programas e desenhos conferidos iguais aos de antes).

## 5.21.1 — 11/11/2026
- PSG 101 (guia) — regras do corte (usuário):
  - o corte é feito **depois, no acabamento**, em ângulo: campo novo **"Ângulo do corte da guia (°)"** (30 · 45 · 60, padrão 45);
  - serra de **1,8 mm**: por isso POM e Celeron saem **+0,9 nos Ø**. Os outros materiais também são cortados, mas **sem perda**
    (medida nominal);
  - programa: `;PSG 101 (GUIA) - CORTE NO ACABAMENTO A 45 GRAUS - SERRA 1.8 (POR ISSO +0.9 NOS DIAMETROS)` ou `... - SEM PERDA`;
  - desenho: a abertura aparece na vista frontal e há a vista nova **"CORTE DA GUIA (vista de fora)"**, com o ângulo;
  - tolerância da **secção +0 / −0,05** no desenho do PSG 101.

## 5.21.0 — 11/11/2026
- Novo perfil **PSG 101 (guia)**, no grupo "Guias" da escolha por imagem (imagem do catálogo enviada pelo usuário). É uma cópia
  do PSA 108 (mesmo programa, chanfros, tolerâncias, bucha, desbaste, D16 acima de 14,8), com regras próprias:
  - padrão mais alto (50 x 55 x **9,7**) e material padrão POM;
  - **POM e Celeron: usinado 0,9 mm maior nos dois diâmetros** (param. `psgAcr`); o desenho e o nome do arquivo ficam
    com a medida nominal, e o programa traz a linha `;POM: USINADO 0.90 MAIOR NOS DIAMETROS (...)`;
  - linha `;PSG 101 (GUIA) - DEPOIS DE USINADA: CORTE DA GUIA (PARAMETROS DO CORTE A DEFINIR)` — o corte será definido depois;
  - arquivos: `PSG 101 <dint>x<dext>x<h>`, desenhos em `DESENHOS\PSG 101\`.

## 5.20.3 — 11/11/2026
- Novo: **`RODAR FILA DE PROGRAMAS.md`** — guia para o operador do Kuru Nuvem ligar a fila `_PEDIDOS ARGUS` (Anexo 1 + Código do
  programa no ARGUS) com segurança: módulo isolado e testado `Kuru - fila ARGUS/filaPedidosArgus.js` (só `fs`/`path`, modo
  simular, liga/desliga, uma estação, lock, conflito sem sobrescrever, nada apagado) + `teste-fila.js` (tem que dar TESTE OK).
## 5.20.2 — 11/11/2026
- Corrige: **PSA 108 com desbaste duplicado** em peça curta (ex.: 1 peça 50x60x2,9, bucha 30x70: comprimento 4,45 mm saía em
  2 etapas de 2,225, repetindo o mesmo passe). Agora até **10 mm** de comprimento (param. `zMin`) o desbaste em Z vai de uma vez;
  acima disso continua em etapas de até 20 mm, pelo menos 2.
- Corrige: depois de salvar, a mensagem "NÃO salvo" do PDF voltou a ficar vermelha (5.20.1 tinha desligado sem querer).
## 5.20.1 — 11/11/2026
- Corrige: **desenho parou de abrir para imprimir** depois de salvar (5.20.0) — a volta das tolerâncias ao padrão trocava os dados
  da peça do desenho por uma versão sem o tipo do perfil. Agora as tolerâncias voltam ao padrão quando o usuário começa a peça
  seguinte (mexe numa medida depois de salvar); a impressão da peça salva continua com as tolerâncias dela.
- Mexer numa tolerância com a prévia aberta regera na hora (antes o desenho ficava 250 ms sem o tipo da peça).
## 5.20.0 — 11/11/2026
- **Teflon (PTFE puro e PTFE+BR) em todos os perfis**: ao escolher o material, a bucha sugerida já vem com **2 mm de sobremetal**
  no interno e no externo, a partir dos Ø extremos da peça (lábios com aperto): Ø int − 2 × Ø ext + 2. Ex.: PSE 106 100x120 PTFE
  → 96,5 x 123,5 (PU continua pela tabela). Vale para PSE/PSH 105/106/107/117, PSR 102, PSR 211, DH e PSO (arruelas já eram assim).
  Bucha digitada igual à sugerida não vira exceção (sem sufixo).
- **Tolerâncias do desenho voltam ao padrão em todo item novo**: ao trocar de perfil, depois de salvar um programa e ao abrir o
  Simulador (não são mais lembradas de um item para o outro).
## 5.19.1 — 11/11/2026
- Desenho: fotos das ferramentas no carimbo **cerca de 2× maiores** (usuário: "muito pequeno") — com ferramentas, o nome e a
  linha de medidas sobem no quadro DESCRIÇÃO e as fotos ocupam o resto da altura.
## 5.19.0 — 11/11/2026
- Desenho: no carimbo (quadro DESCRIÇÃO) as ferramentas do programa saem com a **FOTO** da 🧰 biblioteca, o código e o nome,
  na ordem em que entram (ex. PSH 107 NBR: T3D3 · T2D72 · T4D4 · T7D7 · T5D5). Sem foto: quadro vazio com o código.
  Fotos coladas pelo usuário (📷, salvas no W:) também entram. As imagens vão no desenho como PNG (o PDF aceita).
## 5.18.8 — 11/11/2026
- Biblioteca: **T6D6** com a foto real da lâmina **H1000** de 2 mm (do usuário; antes a ficha dizia H1001).
## 5.18.7 — 11/11/2026
- Biblioteca: **T6D16** com a foto real do bedame H1002 (2,0 mm) e **T8D8** com a mesma foto trocando a medida para **1,0 mm**
  (a T8D8 é igual, só que de 1 mm — usuário).
## 5.18.6 — 11/11/2026
- Biblioteca: **T5D5** com a foto real da faca H1111 (do usuário).
## 5.18.5 — 11/11/2026
- Biblioteca: **T2D12** com a foto própria (H100, pastilha do lado de cima), mandada pelo usuário.
## 5.18.4 — 11/11/2026
- Biblioteca: **T2D2 e T2D12** com a foto real do suporte H100 (do usuário), com o corretor (D2 · lado de dentro / D12 · lado de cima).
## 5.18.3 — 11/11/2026
- Biblioteca: **fotos de verdade** do usuário (vista de cima) onde a foto chegou como arquivo: T1D1 (H200 + VCGT 110304),
  T4D4 e T1D45 (mesmo suporte H200; pastilha DCGT 070204) e T4D14 (as 2 barras R0.3 · 4.9 / R0.2 · 3.5), com o corretor.
- Tirados os redesenhos que não batiam com as fotos (T2D2, T2D12, T5D5, T8D8, T6D16, T6D6): ficam "foto pendente" até o usuário
  colar a foto (📷 / Ctrl+V) ou mandar de novo. T3D3 e perfis do anel continuam.
## 5.18.2 — 11/11/2026
- Biblioteca: as ferramentas que tinham ficado sem desenho ganharam o **redesenho da foto que o usuário mandou**, com o corretor:
  T2D2 / T2D12 (suporte H100, lado de dentro / de cima), T1D1 (H200 + VCGT 110304), T4D4 e T1D45 (H200 + DCGT 070204),
  T4D14 (2 barras R0.3 · 4.9 / R0.2 · 3.5), T5D5 (faca H1111), T8D8 (H1002 1 mm), T6D16 (H1002 2 mm), T6D6 (H1001 2 mm).
  Foto colada pelo usuário (📷) continua tendo prioridade sobre o desenho.
## 5.18.1 — 11/11/2026
- Biblioteca: perfis do anel com o **mesmo desenho da imagem do usuário** (cabeça em meio círculo maior que o corpo), só com o
  corretor e a medida em cada um (D42 · 1,78 / D52 · 2,62 / D62 · 3,53 / D72 · 5,33 / D82 · 6,99).
## 5.18.0 — 11/11/2026
- Biblioteca: **fotos reais pelo próprio Simulador** — clicar no quadro da foto e colar (Ctrl+V) ou usar 📷 Foto para escolher o
  arquivo. Ficam em `W:\Parts\PartsSeals\PROJETOS\FERRAMENTAS SIMULADOR\<código>.png` (aparecem em todos os PCs); sem acesso à
  pasta PROJETOS (abriu pelo arquivo sem liberar a pasta), ficam só naquele PC.
- Tirados os desenhos de pastilha que estavam errados (usuário: só o da T3D3 estava certo — ficou).
- Perfis do anel (T4D42/52/62/72/82, T2 em NBR/Viton): desenho da ferramenta **inteira na medida do anel** — corpo reto com a
  largura do O-ring (1,78 / 2,62 / 3,53 / 5,33 / 6,99) e ponta em meio círculo (R = metade).
## 5.17.0 — 11/11/2026
- Corte (usuário): **secção da peça > 14,8 → corta com a T6D16 (bedame H1002 de 2 mm) no lugar da T8D8** (1 mm), em todos os
  geradores que usam a T8D8 (PSA 108, ciclos de arruela, ISO, DH, gaxetas/raspadores em PTFE). Como a lâmina é 1 mm mais grossa:
  o **G92 sobe 1 mm** e, nas arruelas, o bedame vira 2 (intervalo entre as peças acompanha). Comentário da ferramenta: NOSEW 2.
  Mensagem ao gerar avisa a troca. (Antes só avisava "ATENÇÃO".)
- Biblioteca: **T6D6** (canal martelo 65° do PSR 211) = lâmina **H1001 de 2 mm**.
## 5.16.5 — 11/11/2026
- Biblioteca: **T8D8** = bedame **H1002 de 1 mm** de espessura (antes a ficha dizia 2 mm).
- Biblioteca: **T6D16** (corte do Celeron) = bedame **H1002 de 2 mm**.
- T8D8 corta secção de peça de no **máximo 14,8 mm**: ao gerar um programa com T8D8 e secção maior, o Simulador mostra ATENÇÃO.
## 5.16.4 — 11/11/2026
- Biblioteca (usuário): **T1D45 = igual à T4D4** (pastilha DCGT 070204, rômbica 55°, R0,4, máx. 30° nas costas).
  A foto do suporte H200 com VCGT 110304 é da **T1D1** (nova na biblioteca; os geradores ainda não usam).
- **T5D5** = lâmina de corte tipo faca **H1111**.
## 5.16.3 — 11/11/2026
- Biblioteca: **T4D14** (interno pequeno, Ø int < 11) com as duas opções de barra das fotos: R0,3 · 4,9 e R0,2 · 3,5.
## 5.16.2 — 11/11/2026
- Biblioteca (fotos do usuário): **T1D45** = suporte H200 com pastilha **VCGT 110304** (rômbica 35°, R0,4);
  **T4D4** = suporte igual, pastilha **DCGT 070204** (rômbica 55°, R0,4) — faz no máximo **30° nas costas**.
  Ficha mostra o código da pastilha; a busca também acha pela pastilha (ex.: "VCGT").
## 5.16.1 — 11/11/2026
- Biblioteca: **T2D2 e T2D12 = o mesmo suporte H100** na posição T2 — lado de DENTRO = D2 (externo), lado de CIMA = D12 (interno);
  pastilha rômbica 35° (tipo V) com raio de ponta 0,4 (foto do usuário). Busca da biblioteca agora também procura nas observações (ex.: "H100").
## 5.16.0 — 11/11/2026
- Desenho: o carimbo (quadro DESCRIÇÃO) mostra as **FERRAMENTAS** que o programa da peça usa, na ordem em que entram,
  com o nome da 🧰 biblioteca (ex.: "T3D3 Faceamento · T4D72 Perfil do anel O-ring 5,33 · T2D12 Interno grande · T2D2 Externo PU ·
  T5D5 Corte"). Sai também no PDF salvo. Desenho custom: lista em `customTools` (vazio = não mostra).
- Biblioteca: T8D8 = "Bedame" (arruelas de todos os materiais menos Celeron + gaxetas em PTFE).
- Biblioteca: T3D3 = pastilha rômbica 35° (tipo V) com **raio de ponta 0,4** (usuário); desenho da pastilha no lugar da foto até a foto chegar.
## 5.15.0 — 11/11/2026
- Simulador: **🧰 Biblioteca de ferramentas** (botão ao lado do Histórico). 21 ferramentas que já usamos, pelo corretor (T = posição,
  D = corretor): T3D3, T2D2, T7D7, T7D17, T4D4, T4D14, T1D45, T2D12, T1D51, T1D11, T5D5, T8D8, T6D6, T2D54, T2D64, T6D16 e os
  perfis do anel T4D42/52/62/72/82 (T2Dx2 em NBR/Viton). Cada uma com uso, materiais, Ø mínimo e as regras dos programas; busca e
  filtro por tipo. Na legenda do simulador, clicar na ferramenta abre a ficha dela.
- Fotos: espaço reservado ("foto pendente"); as fotos vão embutidas em `FERR_FOTO` quando o usuário mandar.
## 5.14.2 — 11/11/2026
- Desenho custom **PSE 124 E (15.9 X 25.5 X 3.25)** (`Desenhos custom/`): secção em U com fundo R1,85, lábios Ø16 / Ø25,
  canal 2,3 (Ø23, fundo 2,1, abertura (2,5) até Ø(18)), conforme o DESENHO COTADO.png do Inventor; corte A-A + secção ampliada.
## 5.14.1 — 11/11/2026
- `Abrir Simulador.bat`: corrige "O processo não pode acessar o arquivo ...\FastSealCreator\app porque ele está sendo usado"
  — o servidor ligado rodava de dentro da pasta `app` e o .bat tentava desligá-lo por um endereço que não existe (`/api/quit`).
  Agora cada versão vai para `app-<commit>`; o servidor novo é ligado e só depois as pastas antigas são apagadas
  (se ainda estiverem em uso, ficam para a próxima vez). O servidor não roda mais de dentro da pasta da versão.
- O `.bat` agora só baixa e roda `Iniciar\atualizar.ps1` da main: as próximas correções chegam **sem trocar o .bat**.
## 5.14.0 — 11/11/2026
- Material **VITON (FKM)** novo nas gaxetas/raspadores e nas arruelas, com o mesmo padrão do NBR (externo T7D7, interno T4D4,
  face/corte como no PU, bucha digitada). Linha `;MATERIAL: USER DEFINED VITON ...`. Rotina (`gerar.ps1`) reconhece VITON/FKM.
- PSE 107 / PSH 107 em **NBR e VITON**: a ferramenta do anel (canal do O-ring, FRONT GROOVE) vai na posição **T2**
  (T4D42 → T2D42, T4D52 → T2D52, … T4D82 → T2D82). PU e PTFE continuam em T4.
## 5.13.1 — 11/11/2026
- `Abrir Simulador.bat`: corrige "Não existe um objeto no caminho especificado C:\Users\JSLSBO~1" — a pasta TEMP vem com o nome
  curto (usuário com espaço) e o Expand-Archive não aceita. Agora baixa e descompacta em `%LOCALAPPDATA%\FastSealCreator`
  com o ZipFile do .NET. Baixa **só a `main`** (antes: a branch com o maior VERSION).
- `CLAUDE.md`: regra de sempre levar tudo para a `main` (PR + merge) e subir a versão a partir da main.
## 5.13.0 — 11/11/2026
Junta as branches paralelas (5.12.0 servidor/celular, 5.7.x Cód. interno/cancelar/PLUG) com esta.
- **`Iniciar\Abrir Simulador.bat`** (fica na Área de Trabalho): pega no GitHub a versão mais nova (a branch com o maior `VERSION`;
  só baixa se mudou) em `%LOCALAPPDATA%\FastSealCreator\app`, copia o `Simulador CNC.html` para
  `W:\...\PADRONIZAÇÃO\Arruela Padronizada` (só se mudou), religa o `Servidor Simulador.ps1` desta versão (mantém o `-Rede`
  do celular se estava ligado) e abre `http://localhost:8765` — pastas fixas, não pede pasta.
  Rede da empresa: usa o proxy do Windows com o login do usuário, tenta também o `curl.exe` do Windows e lê a lista de branches
  pelo github.com (sem a API). Mostra o motivo de cada falha e grava em `%LOCALAPPDATA%\FastSealCreator\log.txt`.
  Sem GitHub e sem nada baixado: abre a cópia do W:.
- Servidor: `/fs/read` manda a data do arquivo (X-Mtime); o Simulador usa como `lastModified`.
- ✏️ Alterar programa: acha o programa que só existe com a bucha no nome (`046158 194X222.PIT`); várias variantes → sem CICLO,
  a mais nova. Quando não acha, diz por quê (pasta, variantes, só .txt no MCS 500). Aceita `.pit` minúsculo.
- Desenhos custom: `Desenhos custom/PSO 11 E R (153.5 X 180 X 11.25)` (corpo + anel GR06) e `render.js` (gera PDF/PNG).
## 5.12.0 — 10/11/2026
- **Celular**: `Servidor Simulador.ps1 -Instalar -Rede` (PowerShell como administrador) abre o servidor para o Wi-Fi da empresa
  (reserva da porta 8765 + regra no Firewall, perfis Domínio/Privado) e cria na área de trabalho `Simulador no celular.txt` com o link
  `http://<IP do PC>:8765/entrar?k=<senha>`. Abrindo esse link uma vez, o celular fica com a senha (cookie de 1 ano) e usa o Simulador
  inteiro: gerar, simular e **salvar no W:** (Programas_CNC, MCS 500, DESENHOS, pedido ARGUS). Sem a senha: recusa. Senha em
  `%APPDATA%\SimuladorCNC\senha.txt`. Só funciona dentro da empresa, com o PC ligado. `-Desinstalar` também tira a porta e o Firewall.
- Simulador na tela do celular: cabeçalho e barras quebram linha, nada passa da largura da tela (antes cortava à direita).
- Não testado no Windows (sem PowerShell aqui): o modo -Rede, a senha e o Firewall.
## 5.11.0 — 10/11/2026
- **Pastas fixas** (`Servidor Simulador.ps1`, novo): servidor local em PowerShell que liga junto com o Windows (`-Instalar`). O Simulador
  aberto por **http://localhost:8765** (atalho "Simulador CNC (fixo)" na área de trabalho) grava direto em `W:\Parts\PartsSeals\PROJETOS`
  (Programas_CNC, MCS 500, DESENHOS, _PEDIDOS ARGUS, histórico), sem escolher pasta e sem pedir permissão. Segurança: só localhost,
  só dentro de PROJETOS, não apaga, recusa pedido de outro site (Sec-Fetch-Site) e Host diferente de localhost.
- Simulador: aberto pelo servidor, o botão vira "🔒 FIXO (servidor)". Aberto pelo arquivo com o servidor ligado, aparece "🔒 Abrir FIXO",
  que abre pelo servidor levando as buchas e os ajustes guardados no navegador (ps_*).
- Pelo servidor, o "próximo número livre" confere a pasta toda (também `046140 CICLO 5 PÇ`, `037512 53X91`), não só `NNNNNN.PIT`.
- Testado com servidor de teste em Python (mesma API). O `Servidor Simulador.ps1` não foi testado no Windows (sem PowerShell aqui).
## 5.10.0 — 10/11/2026
- Simulador: botão **🔓 PROJETOS** = pasta única `W:\Parts\PartsSeals\PROJETOS`. Escolhe uma vez; o Programas_CNC, o MCS 500 e o DESENHOS
  saem dela. Nos outros dias o navegador só pede **Permitir** (1 clique, no 🔓 PROJETOS ou no Salvar), sem escolher pasta. Antes eram
  3 pastas separadas, e no Salvar só a 1ª era liberada (o navegador dá uma permissão por clique), então o DESENHOS tinha que ser escolhido de novo.
  O botão fica com contorno laranja quando falta liberar. Os botões 📁 de cada pasta continuam para quem não usar a pasta única.
## 5.9.4 — 10/11/2026
- Arruelas em Teflon (PTFE puro e PTFE+BR): bucha **automática** com 2 mm de sobremetal nos 2 diâmetros (Ø int − 2 × Ø ext + 2;
  ex.: 20x28 → 18X30), em vez de "----". Bucha digitada igual à sugerida não vira exceção no nome; diferente → "NNNNNN BIxBO".
- PSA 108: custo "por peça" e "Peças/ciclo" do histórico agora usam as peças por ciclo (antes contava 1 e mostrava o custo do ciclo).
## 5.9.3 — 10/11/2026
- Arruelas em Teflon saindo de **TARUGO**: desbaste interno com o 1º passe em **Ø16** e depois passes de no máximo **8 no Ø**
  até Ø int − 2 (acabamento 2). Ex.: 30x38 → Ø16, 22, 28; 50x58 → Ø16, 24, 32, 40, 48. Ø int pequeno (Ø int − 2 < 16): 1º passe em Ø int − 2.
  Só Teflon (PTFE puro e PTFE+BR); PU e os outros continuam como antes (tarugo começa em Ø7).
## 5.9.2 — 10/11/2026
- Arruelas em Teflon: o passe único (externo e interno) vale só para peça que sai de **BUCHA** (tubo). Saindo de **TARUGO**
  (Ø int. 0), desbasta normal (máx. 8 no Ø, acabamento 2), com o limite de 40 mm e as etapas em Z de até 20 mm, e sem o aviso do passe único.
## 5.9.1 — 10/11/2026
- PSA 108 em **PU**: sem a regra da v5.8.0 (limite de 40 mm e desbaste em Z em etapas). PU volta a sair igual a antes
  (conferido: mesmas linhas da v5.7.0), com a bucha automática da tabela. A regra fica para NBR, POM, Nylon, Celeron e Teflon
  (no Teflon só o limite de 40 mm, porque ele não tem desbaste). O nome "NNNNNN CICLO N PÇ" continua para todos.
## 5.9.0 — 10/11/2026
- Arruelas (PSA 108, ciclo e ciclo sem chanfro) em **Teflon** (PTFE puro e PTFE+BR): externo e interno num **passe só** (o de
  acabamento), sem passes de desbaste nem etapas em Z, porque a bucha de Teflon fica bem próxima da medida nos diâmetros.
  ATENÇÃO se a bucha digitada deixar 5 mm ou mais no Ø (externo ou interno). PU, NBR e os outros materiais não mudam.
## 5.8.0 — 10/11/2026
- PSA 108 (Simulador): desbaste em Z com limite de **40 mm** de comprimento (param. `zMax`): as peças por ciclo ficam limitadas a
  (40 − paralelo) ÷ (altura + bedame − sobreposição), com ATENÇÃO quando passar. O desbaste nunca vai de uma vez: é dividido em
  etapas de até **20 mm** (param. `zSeg`), **sempre pelo menos 2**. Cada etapa passa todos os Ø, de fora para dentro, antes de descer.
  Os outros ciclos de arruela (ciclo/semch) não mudam.
- PSA 108 com várias peças por ciclo: o arquivo leva a quantidade no número, `046140 CICLO 5 PÇ.PIT` / `46140 CICLO 5 PÇ.txt`
  (Simulador ao salvar e Rotina\gerar.ps1). Com 1 peça, o nome continua só o número.
- Exemplo testado: 50 x 58 x 2, 1 pç com RPT N11 (12 peças, 3,1 mm por peça) e 6 pç por ciclo com RPT N1 (12 peças, 17,85 mm por ciclo).
## 5.7.0 — 10/11/2026
- Rotina\gerar.ps1: desenho gerado pela rotina agora também grava o pedido do ARGUS (Anexo 1 = PDF + Código do programa) em
  `DESENHOS\_PEDIDOS ARGUS\<item>_<programa>.json`, igual ao Simulador. Antes só o Simulador na tela gravava, e as OPs da rotina
  (ex.: 31205/2) ficavam fora da fila. Vale também quando o PDF já existia. Item vazio ou com letra: anota na obs.
- Rotina\pedidos_argus.ps1: `-Item <cod> -Programa <num> [-Pdf <caminho>]` cria o pedido de um desenho já salvo; sem `-Pdf`, acha
  o PDF em `DESENHOS\<PERFIL>\<... NNNNN>\` pelo número do programa.
### Branch paralela (números repetidos, já incluída na 5.13.0)
#### 5.7.2 — 10/11/2026
- Rotina\cancelar.ps1 (novo): cancela programa duplicado — MOVE (não apaga) .PIT/variantes, .txt do MCS 500, pasta do desenho
  e pedido ARGUS para `Rotina\backup\cancelados\<num>`, anota em `Rotina\Programas cancelados.csv`. Confere que o original existe
  e pede S para confirmar. Uso: `cancelar.ps1 -Num 046166 -Dup 046125` (046166 feito em duplicado do 046125).
#### 5.7.1 — 10/11/2026
- Prévia de impressão: o botão **Imprimir / PDF** (e o Ctrl+P com a prévia aberta) pergunta o **Cód. interno** ANTES da
  janela de impressão, já preenchido com o código da peça (Enter confirma, Cancelar não imprime). Não precisa mais fechar
  a prévia para editar. Se o código mudou depois de salvar, regrava o PDF em DESENHOS e o pedido ARGUS com o código novo.
- Correção: o pedido ARGUS da impressão só usa o último desenho salvo se for da MESMA peça.
#### 5.7.0 — 10/11/2026
- Simulador (desenho): pergunta o **Cód. interno (item)** ANTES de mostrar o desenho — no botão do desenho e no
  Salvar programa (depois do número, antes de gravar o PDF/pedido ARGUS). Uma vez por peça (`askCod`, chave `pieceFile`):
  peça nova começa em branco (não reaproveita o código do item anterior); Cancelar não abre o desenho / não salva.
#### 5.6.3 — 10/11/2026
- Desenho avulso: `Desenhos avulsos/PLUG (18 X 53.3)/` — PLUG Ø18 x 53,3 (colar Ø18 x 2, canal Ø11 x 2,5, corpo Ø12,
  chanfro 1 x 45°, furo Ø4,1 x 5,5 ponta 118°) na folha Parts Seals (drawingSVG modo "custom"); PDF/SVG/PNG + `gerar_desenho.js`.
  Chanfros 0,5 x 45° e quebra 0,2 estimados da imagem (não cotados). Material/programa/cód. interno em branco.
## 5.6.2 — 10/11/2026
- ESPEC Kuru: a tela "Pedidos do Simulador" fica na aba Projeto do Kuru (não na Usinagem CNC nem no Pargus).
## 5.6.1 — 10/11/2026
- Documentação: `Claude contexto/ESPEC Kuru - pedidos ARGUS do Simulador.md`, a especificação para o Kuru Nuvem ler a fila
  `DESENHOS\_PEDIDOS ARGUS` e gravar sozinho o Anexo 1 e o Código do programa no ARGUS (usuário quer automático ao salvar).
## 5.6.0 — 10/11/2026
- Simulador (desenho): campo **"Cód. interno (item) → Anexo 1 ARGUS"**. Com ele preenchido, ao salvar o desenho (Salvar programa)
  ou ao clicar em Imprimir na prévia, o Simulador grava um pedido em `DESENHOS\_PEDIDOS ARGUS\<item>_<programa>.json`
  (item, programa, caminho do PDF). Código vazio ou com letra: não grava e avisa na mensagem.
- Rotina\pedidos_argus.ps1 (novo): lista a fila (confere se o PDF existe) e marca `-Feito` (move para `feitos`) ou `-Erro`.
  Quem aplica é o Claude pelo Kuru > Pargus > Catálogo de Itens: Anexo 1 = PDF, Código do programa, F9 Salvar no ARGUS.
  O Simulador não grava direto no ARGUS (só o Kuru grava; senha do banco não é usada).
## 5.5.0 — 10/11/2026
- PSA 108 (desenho): tolerância dos diâmetros por faixa (`PSA_DIA_TOL`, quanto menor o Ø menor a tolerância):
  Ø até 30 = ±0,1 · até 80 = ±0,2 · até 150 = ±0,3 · até 300 = ±0,4 · acima = ±0,5. Altura 0/−0,1. **Secção ±0,1** (antes sem tolerância).
  Vale quando o campo de tolerância está vazio (antes ±0,2 fixo). Função `psaTolFill(p)`.
- Rotina\gerar.ps1 (harness): chama `psaTolFill` — antes os desenhos PSA 108 gerados pela rotina saíam sem tolerância no Ø e na altura.
- Inclui alteração do Simulador feita em 09/11 (fora desta conversa, não commitada): material das gaxetas/raspadores em lista
  (PU / NBR / PTFE puro / PTFE+BR) e ferramentas do NBR = as das arruelas.
## 5.4.0 — 10/11/2026
- Rotina\gerar.ps1: `"forcar": true` no job agora também passa pela conferência de duplicados com resultado **JA EXISTE**
  (antes só liberava VERIFICAR). Uso: o usuário pede programa NOVO mesmo havendo antigo (ex.: 31140/1 PSA 108 123x128x7,
  que tinha só as variantes antigas do 025650 → gerados 046135 = 1 peça e 046136 = 4 peças por ciclo).
## 5.3.0 — 09/11/2026
- Croqui (Simulador CNC.html): campo INTERVALO trocado por **COD INTERNO** (código do item do cadastro);
  no formulário do desenho o campo "Intervalo" virou "Cód. interno (item)" (`data-d="cod"`).
- Croqui: texto do bloco **Quantidade** centralizado (estava à esquerda).
- gerar.ps1: passa o código do item do job (`item`) para o COD INTERNO do desenho.

## 5.2.0 — 09/11/2026
- O CADASTRO do Kuru manda (os cabeçalhos dos .PIT estão errados na maioria):
  - jobs ganham `"cad": {"prog": "...", "bucha": "..."}` lidos de OP → Visualizar Cadastro → aba Part Seals;
  - `gerar.ps1`: Código do programa preenchido → JA EXISTE (não gera); código sem .PIT na pasta → VERIFICAR;
    bucha do cadastro (`AxB` ou `TARUGO N`) vira bi/bo do programa.
- `duplicados.ps1`: cabeçalho sozinho não confirma mais; precisa do desenho do mesmo número ou da altura do corte (senão VERIFICAR).
- Rotina documentada: passo "cadastro de cada OP" antes de montar os jobs.

## 5.1.1 — 09/11/2026
- duplicados.ps1: desenho com as mesmas medidas só confirma o programa se o cabeçalho do .PIT for do mesmo perfil
  (025382 = desenho PSH 106 mas programa RS01P; 031951.PIT = arquivo MCS) → senão VERIFICAR.
- Correção: cabeçalho `PSHPSE106` virava um texto só ("PSH106 PSE106") e não casava com PSH106/PSE106.
- 046112 (duplicado do 046012) movido para backup; planilha de controle da 31042/12 apontada para 046012.

## 5.1.0 — 09/11/2026
- Nova conferência de programa duplicado (`Claude contexto/Rotina/duplicados.ps1`), usada pelo `gerar.ps1` ANTES de reservar número:
  - cabeçalhos de todos os .PIT nos 2 formatos (`PSR 102 110X125X9X12` e `PSR102-P 110.000/125.000/9.000`), perfil sem sufixo -P/-M;
  - cabeçalho cortado em 21 caracteres: último número comparado como prefixo;
  - cabeçalho sem altura total (PSR do Simulador) ou cortado: confirma pelo desenho do mesmo número ou pela altura do corte (Z da faca);
  - pastas de desenho `DESENHOS\<PERFIL>\<PERFIL> (a X b X c [X d]) NNNNN` com as mesmas medidas → programa NNNNN.
  - Resultado: JA EXISTE (não gera, só atribuir) / VERIFICAR (provável; não gera sem `"forcar": true` no job) / NOVO.
- Motivo: a OP 31042/12 (PSR 102 110x125x9/12) ganhou o 046112, mas já existiam 046012 e 004446; 046115 (PSH 106 35x45x10) repetia 025382/031951.
- Uso sozinho: `duplicados.ps1 -JobsFile jobs_dd-MM-aaaa.json` (só confere, não grava).

## 5.0.0 — 09/11/2026
- Primeira versão no GitHub (base do que já estava no W: em 09/11/2026).
- Simulador CNC.html: gera Fagor .PIT + MCS 500 + desenho PDF para PSE/PSH 105/106/107, PSH 103, PSE 103, PSE 118, PSH 121, PSH 125, PSH 124 (DHR), PSE 125 (DPR), PSH 110, PSG 103, PSG 104, PSA 109, PSH 108, PSH 117, PSR 102/211,
  DH PSH 129, PSO 109, arruelas (ISO, ciclo com/sem chanfro); Alterar programa (só desbaste); Ver programa.
- Rotina noturna (`Claude contexto/Rotina/*.ps1`): gerar, revisar, controle, imprimir, regerar, índice de .PIT, pit2mcs.

## 5.129.1 — PSE 138: face e externo de uma vez com a T7D7 (03/12/2026)
- Usuário: "sempre que for a T7D7 a facear e fazer o externo, fazer de uma vez sem afastamento". PSE 138 com a mesma ferramenta na face e no externo (anel de teflon, T7D7): depois da face segue direto para o externo — sem título, sem G0 Z70 e sem chamar a T7D7 de novo (como o 045731A do Fast Seal). Interno antes do externo (campo ou regra dos 2 mm) continua separado: face → interno → externo. Só o PSE 138 mudou.
(a versão tinha saído como 5.128.7 por engano, depois da 5.129.0; o código já foi junto no commit da 5.129.0)

