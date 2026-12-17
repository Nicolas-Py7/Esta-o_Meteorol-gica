import { formatarValor } from '../services/api'

// Gráfico de linha feito apenas com SVG (sem biblioteca externa).
// dados: lista de { rotulo, valor } da leitura mais antiga para a mais recente
function Grafico({ dados, cor, unidade, casas }) {
  if (dados.length < 2) {
    return (
      <div className="grafico-vazio">
        São necessárias pelo menos duas leituras para desenhar o gráfico.
      </div>
    )
  }

  // Tamanho do desenho
  const largura = 640
  const altura = 260
  const esquerda = 56 // espaço para os números do eixo Y
  const direita = largura - 16
  const topo = 20
  const base = altura - 34 // espaço para os horários embaixo

  // O menor e o maior valor definem a escala vertical
  const valores = dados.map((item) => item.valor)
  let menor = Math.min(...valores)
  let maior = Math.max(...valores)
  if (menor === maior) {
    menor = menor - 1
    maior = maior + 1
  }

  // Converte a posição da leitura em coordenada X
  function calcularX(indice) {
    return esquerda + (indice / (dados.length - 1)) * (direita - esquerda)
  }

  // Converte o valor da leitura em coordenada Y (valores maiores ficam mais em cima)
  function calcularY(valor) {
    return base - ((valor - menor) / (maior - menor)) * (base - topo)
  }

  // Lista de pontos no formato "x,y x,y x,y" usada pela linha
  const pontosLinha = dados
    .map((item, indice) => calcularX(indice) + ',' + calcularY(item.valor))
    .join(' ')

  // A área colorida é a linha fechada até a base do gráfico
  const pontosArea = `${calcularX(0)},${base} ${pontosLinha} ${calcularX(dados.length - 1)},${base}`

  // Três linhas de referência: maior valor, meio e menor valor
  const referencias = [maior, (maior + menor) / 2, menor]

  const primeiraLeitura = dados[0]
  const ultimaLeitura = dados[dados.length - 1]

  return (
    <svg viewBox={`0 0 ${largura} ${altura}`} className="grafico-svg">
      {referencias.map((valor) => (
        <g key={valor}>
          <line x1={esquerda} x2={direita} y1={calcularY(valor)} y2={calcularY(valor)} className="grafico-grade" />
          <text x={esquerda - 10} y={calcularY(valor) + 4} textAnchor="end" className="grafico-texto">
            {formatarValor(valor, casas)}
          </text>
        </g>
      ))}

      <polygon points={pontosArea} fill={cor} opacity="0.12" />

      <polyline
        points={pontosLinha}
        fill="none"
        stroke={cor}
        strokeWidth="2.5"
        strokeLinejoin="round"
        pathLength="1"
        className="grafico-linha"
      />

      {/* Um círculo por leitura. O <title> mostra o valor ao passar o mouse. */}
      {dados.map((item, indice) => (
        <circle key={indice} cx={calcularX(indice)} cy={calcularY(item.valor)} r="4" fill={cor} className="grafico-ponto">
          <title>
            {item.rotulo} — {formatarValor(item.valor, casas)} {unidade}
          </title>
        </circle>
      ))}

      <text x={calcularX(0)} y={altura - 10} className="grafico-texto">
        {primeiraLeitura.rotulo}
      </text>
      <text x={direita} y={altura - 10} textAnchor="end" className="grafico-texto">
        {ultimaLeitura.rotulo}
      </text>
    </svg>
  )
}

export default Grafico;