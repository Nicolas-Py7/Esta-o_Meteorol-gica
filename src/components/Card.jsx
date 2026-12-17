import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { lerNumero, formatarValor, avaliarSensor } from '../services/api'

// Card de um sensor no Dashboard.
// sensor: objeto da lista SENSORES | valor: leitura atual | valorAnterior: leitura anterior
function Card({ sensor, valor, valorAnterior }) {
  const Icone = sensor.icone
  const numero = lerNumero(valor)
  const anterior = lerNumero(valorAnterior)
  const status = avaliarSensor(sensor, valor)

  // Porcentagem da barra de progresso (limitada entre 0 e 100)
  let porcentagem = 0
  if (numero !== null) {
    porcentagem = ((numero - sensor.minimo) / (sensor.maximo - sensor.minimo)) * 100
    porcentagem = Math.min(100, Math.max(0, porcentagem))
  }

  // Diferença em relação à leitura anterior
  let variacao = null
  if (numero !== null && anterior !== null) {
    variacao = numero - anterior
  }

  let IconeVariacao = Minus
  let textoVariacao = 'Sem leitura anterior para comparar'
  if (variacao !== null) {
    if (variacao > 0) IconeVariacao = TrendingUp
    if (variacao < 0) IconeVariacao = TrendingDown
    const sinal = variacao > 0 ? '+' : ''
    textoVariacao = `${sinal}${formatarValor(variacao, sensor.casas)} ${sensor.unidade} desde a anterior`
  }

  return (
    <article className="card-sensor" style={{ '--cor-sensor': sensor.cor }}>
      <div className="card-topo">
        <div className="card-icone">
          <Icone size={22} />
        </div>
        <span className={'selo selo-' + status.classe}>{status.texto}</span>
      </div>

      <p className="card-nome">{sensor.nome}</p>
      <p className="card-valor">
        {formatarValor(valor, sensor.casas)}
        <span className="card-unidade">{sensor.unidade}</span>
      </p>

      <div className="barra">
        <div className="barra-preenchida" style={{ width: porcentagem + '%' }}></div>
      </div>

      <p className="card-variacao">
        <IconeVariacao size={14} />
        {textoVariacao}
      </p>
    </article>
  )
}

// Caixa de aviso usada nas páginas (carregando, erro, lista vazia etc.)
export function Aviso({ icone, titulo, texto, tipo = 'info', girar = false }) {
  const Icone = icone
  return (
    <div className={'aviso aviso-' + tipo}>
      {Icone && (
        <div className="aviso-icone">
          <Icone size={26} className={girar ? 'girando' : ''} />
        </div>
      )}
      <h3>{titulo}</h3>
      {texto && <p>{texto}</p>}
    </div>
  )
}

export default Card;