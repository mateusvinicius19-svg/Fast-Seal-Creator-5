# Kuru — Folha de processo na listagem diária dos operadores

Botão em cada linha da listagem. O operador clica e vê a folha do programa: ferramentas na ordem, medidas que cada uma dá, em qual
corretor mexer e as opções de fixação. É só consulta.

## Como funciona
O botão abre o Simulador do próprio PC em `http://localhost:8765/#folha=046587`. O Simulador acha a folha na pasta da peça e mostra.
O Kuru **não lê nem grava nada na rede** e não precisa de servidor: é só um endereço, como no "Alterar programa".

- Não pede login e não mexe no programa que estiver aberto no Simulador.
- Conjunto (gaxeta e anel) ou ciclo: a folha abre com uma lista para trocar de peça.
- Programa alterado depois que a folha foi salva: abre com aviso vermelho.
- Programa sem folha: a tela diz que ainda não tem.

## Para colocar no Kuru
1. Copie `folhaProcesso.js` inteiro, sem editar, e carregue na página da listagem.
2. Em cada linha, ponha o botão com o número do programa daquela OP (o "Código do programa" do item):

```js
KuruFolha.botao(celula, "46587");                                  // completa para 046587
KuruFolha.botao(celula, "46587", { classe: "btn btn-sm", texto: "Folha" });   // com o estilo do Kuru
```

Linha sem programa válido não ganha botão. Em React ou outro framework, use só o endereço:

```jsx
<a href={KuruFolha.url(op.programa)} target="FolhaProcesso">Folha de processo</a>
```

Teste: abra `exemplo.html` em um PC com o Simulador ligado e troque os números por programas reais.

## O que precisa
- Simulador **5.466.0** ou mais novo, ligado no PC do operador (o atalho Abrir Simulador já atualiza). Celular, tablet ou PC sem o Simulador: não abre.
- Folha já gravada: sai no Salvar do Simulador, ou em Configurações → Folhas dos programas salvos para os antigos.

A folha é o arquivo `DESENHOS\<família>\<pasta da peça>\<nome do .PIT> - FOLHA DE PROCESSO.html`.
