# PSO 104 e PSO 105 — parâmetros (23/12/2026)

Fontes: programas da rede (`I:\PROJETOS\Programas_CNC`) e desenhos do Mastor nas pastas `DESENHOS\PSO 104` / `PSO 105`. Cabeçalho R05A = PSO 104, R06A = PSO 105.
O Mastor fica em outro PC e não foi aberto: a regra foi calculada a partir de 12 programas. Código: `DENTE_*` / `dente*` no `Simulador CNC.html`
(o programa sai do `rotgBuild`, o mesmo do PSO 115 / 116).

## Forma
- PSO 104: eixo. Dentes a 45° no Ø interno; Ø externo liso com dois chanfros a 45°. PSO 105: camisa, o contrário.
- PSO 104 R e PSO 105 R são outros perfis (sem gerador).

## Medidas (I, O, H = alojamento; s = (O − I) / 2; folgas no Ø)
| | regra (PU, NBR, Viton) |
|---|---|
| Ponta dos dentes, PSO 104 | I + 0,1·s + 0,002·I − 0,525 |
| Ponta dos dentes, PSO 105 | O − (0,1·s + 0,002·O − 0,525) |
| Lado liso, PSO 104 | O + 0,12·s + 0,002·O |
| Lado liso, PSO 105 | I − (0,12·s + 0,002·I) |
| Altura da peça | H − 0,147·s, tirando no máximo 12 % de H |
| Chanfro do lado liso | 0,08·altura − 0,012·s (mín. 0,2) |
| Passo dos dentes | 0,3·s (0,8 a 3,3) |
| Quantidade | os que cabem na altura (mín. 1), centrados |
| Ombro antes do 1º dente | Ø da ponta ± passo |

- PTFE e outros duros: folga 0,04·s até 0,50 nos dentes e 0,02·s até 0,25 no liso, altura = H (046250 e 046252 têm +0,50 / +0,25).
- Medidas da peça prontas: sem folga nenhuma.

## Suposições
- Limite de 12 % na altura: nas peças baixas (038557, 038558, 038559, 046375) a altura real foi igual à digitada; nas outras segue 0,147·s.
- Limite do passo em 3,3: 046250 usou 3,21 e 046252 usou 3,37.
- Folga do PTFE proporcional à secção: só há exemplos com secção 12,7 e 17,5, todos no PSO 104.
- Em 2026, três PSO 104 (044088, 045368, 046375) saíram com a ponta uns 0,3 a 0,4 menor que a regra: parece aperto pedido à mão. Usar o campo "Ø na ponta dos dentes".
- Tolerâncias do desenho lidas nos PDFs do Mastor: Ø externo +0,04/−0,2; altura e secção ±0,1 (±0,2 a partir de 6).

## Programa
- PU: T3D3, T2D2, interna T4D14 / T1D45 / T2D12 pelo menor Ø, corte T5D5. PTFE: T7D7, T4D4, T8D8 (T6D16 na secção acima de 14,8).
- Flanco de trás dos dentes internos: 45° com T2D12; 32° com T1D45 e T4D4 (como no Mastor). O desenho mostra 45°.

## Conferência
- 14 programas refeitos (032043, 042603, 022017, 044088, 045368, 046375, 038494, 038495, 046250, 046252, 038557, 038558, 038559, 042604): contorno do
  acabamento igual até 0,01 mm e mesma ferramenta interna. Em 044088, 045368, 046375, 046250, 046252, 042604 e nos três 0385xx foi preciso digitar o que o operador mudou.
- Falta: primeira peça na máquina.
