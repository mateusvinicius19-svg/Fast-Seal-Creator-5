# Kuru — Alterar programa (tela das máquinas)

Popup para os operadores do CNC trocarem **a bucha** ou **o bedame / peças por ciclo** de um programa que já existe,
direto da tela das máquinas do Kuru. As duas opções são as do **✏️ Alterar programa** do Simulador CNC.

## Como funciona
1. O operador clica em **ALTERAR PROGRAMA** (botão no estilo do PAINEL PROJETO).
2. Escolhe **Alterar bucha** ou **Alterar bedame**.
3. Digita o número do programa (ou já vem da OP) e os valores novos:
   - bucha: Ø interno × Ø externo (0 = tarugo);
   - bedame: espessura do bedame e/ou peças por ciclo (vazio = não muda).
4. **Abrir no Simulador** abre o Simulador CNC do próprio PC (`http://localhost:8765`) já no Alterar programa, com o
   programa buscado e os valores novos em amarelo. O operador entra com o usuário dele (se pedir), confere e clica em
   **Refazer e salvar**. Quem grava o programa (Programas_CNC + MCS 500) é o Simulador, como sempre.

O Kuru não grava nada na pasta da rede e não precisa de servidor: é só um endereço.

## Para colocar no Kuru
- Arquivo: `alterarPrograma.js` (JavaScript puro, sem bibliotecas). Exemplo pronto: `exemplo.html`.
- Botão: `KuruAlterar.botao(elementoDaBarra, () => ({ programa: "046048" }))`
- Ou abrir direto: `KuruAlterar.abrir({ programa: "046048" })` · já numa opção: `KuruAlterar.abrir({ programa: "046048", opcao: "bucha" })`
- Endereço do Simulador (padrão): `KuruAlterar.config.simulador = "http://localhost:8765/"`
- Depois de enviar: `aoEnviar: (pedido, url) => { … }` (para registrar no histórico do Kuru, se quiser).

Se preferir fazer a tela no próprio Kuru, basta abrir este endereço (na mesma aba nomeada `FastSealSimulador`):

```
http://localhost:8765/#alterar=046048&o=bucha&bi=20&bo=40
http://localhost:8765/#alterar=046048&o=bedame&bed=3&n=4
```

| parâmetro | o que é |
|---|---|
| `alterar` | número do programa (6 dígitos; peça A/B: `046595A`) |
| `o` | `bucha` ou `bedame` |
| `bi`, `bo` | bucha Ø interno / Ø externo (ponto decimal) |
| `bed`, `n` | espessura do bedame / peças por ciclo (omitir = não muda) |

Precisa do Simulador **5.303.0** ou mais novo (abre pelo atalho Abrir Simulador, que já baixa a versão nova).
Usuário **Consulta** não altera programas (o Simulador avisa).
