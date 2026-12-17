import { RefreshCw, WifiOff, Database } from 'lucide-react'
import { Aviso } from '../components/Card'
import { SENSORES, lerNumero, formatarValor, formatarDataHora, avaliarSensor } from '../services/api'

function Sensores({ leituras, carregando, erro }) {
  if (carregando) {
    return <Aviso icone={RefreshCw} girar titulo="Carregando sensores..." />
  }

  // A leitura mais recente (ou null se não houver nenhuma)
  const ultimaLeitura = leituras.length > 0 ? leituras[0] : null

  return (
    <div className="sensores">
      {erro && leituras.length === 0 && (
        <Aviso icone={WifiOff} tipo="erro" titulo="Sem conexão com a API" texto={erro} />
      )}

      {!erro && leituras.length === 0 && (
        <Aviso
          icone={Database}
          titulo="Nenhuma leitura disponível"
          texto="Os sensores estão listados abaixo, mas ainda não há valores registrados."
        />
      )}

      <div className="grade-sensores">
        {SENSORES.map((sensor) => {
          const Icone = sensor.icone
          const valor = ultimaLeitura ? ultimaLeitura[sensor.campo] : null
          const temValor = lerNumero(valor) !== null
          const status = avaliarSensor(sensor, valor)

          return (
            <article key={sensor.campo} className="sensor-detalhe" style={{ '--cor-sensor': sensor.cor }}>
              <div className="sensor-cabecalho">
                <div className="sensor-icone">
                  <Icone size={28} />
                </div>
                <span className={temValor ? 'conexao conexao-ativa' : 'conexao'}>
                  <span className="ponto"></span>
                  {temValor ? 'Enviando dados' : 'Sem dados'}
                </span>
              </div>

              <h3>{sensor.titulo}</h3>
              <p className="sensor-funcao">{sensor.funcao}</p>

              <div className="sensor-valor">
                <span className="sensor-numero">{formatarValor(valor, sensor.casas)}</span>
                <span className="sensor-unidade">{sensor.unidade}</span>
                <span className={'selo selo-' + status.classe}>{status.texto}</span>
              </div>

              <dl className="sensor-dados">
                <div>
                  <dt>Unidade de medida</dt>
                  <dd>{sensor.unidade}</dd>
                </div>
                <div>
                  <dt>Campo na API</dt>
                  <dd>
                    <code>{sensor.campo}</code>
                  </dd>
                </div>
                <div>
                  <dt>Última leitura</dt>
                  <dd>{ultimaLeitura ? formatarDataHora(ultimaLeitura.data_hora) : '--'}</dd>
                </div>
              </dl>
            </article>
          )
        })}
      </div>
    </div>
  )
}

export default Sensores;