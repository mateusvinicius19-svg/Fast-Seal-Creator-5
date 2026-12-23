# PSO 110 e PSO 111: parâmetros (5.377.0, 23/12/2026)

- PSO 110 = eixo = PSH 124 (`GEN.dhr`) + canal no centro do Ø interno. PSO 111 = camisa = PSE 108 (`GEN.iso`, tipoP dp) + canal no
  centro do Ø externo. O gerador chama o do perfil de origem e só troca o trecho reto do acabamento (`canalCPatch`): o que mudar
  no PSH 124 / PSE 108 vale também aqui.
- Fonte: imagens do catálogo e programas da rede (R10C, R11C, PS18P; ex.: 041261, 012123, 012124, 037697, 033368, 025734).

| | PSO 110 (interno) | PSO 111 (externo) |
|---|---|---|
| Profundidade no raio | 0,06 × altura (mín. 0,12) | 0,08 × altura (mín. 0,15) |
| Lados com o eixo | 30° (costas da ferramenta) | 45° |
| Fundo | R0,5 (mín. 0,45: ponta R0,4 com G41/G42) | igual |
| Arco | G03 | G02 |

- Limites: profundidade até 0,25 × secção; sobra ao menos 0,2 mm de face reta entre o canal e cada chanfro (senão reduz e avisa).
- Campos opcionais: `cvP` profundidade, `cvA` ângulo, `cvR` raio do fundo (vazio = tabela acima).
- Tolerâncias: 110 = PSH 124 (Ø para menos), 111 = PSE 108 (Ø para mais); altura 0/−0,1; secção +0,1/−0,05.
- Ainda não usinado: conferir a primeira peça.
