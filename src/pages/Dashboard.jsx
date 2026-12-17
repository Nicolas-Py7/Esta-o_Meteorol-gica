import { useState } from 'react'
import { RefreshCw, WifiOff, Database, Clock, Activity, TriangleAlert } from 'lucide-react'
import Card, { Aviso } from '../components/Card'
import Grafico from '../components/Grafico'
import { SENSORES, lerNumero, formatarValor, formatarDataHora, formatarHora } from '../services/api'

function Dashboard({ leituras, carregando, erro, pontosGrafico }) {
  // Sensor exibido no gráfico principal
  const [campoGrafico, setCampoGrafico] = useState('temperatura')

  if (carregando) {
    return <Aviso icone={RefreshCw} girar titulo="Carregando leituras..." texto="Buscando dados na API." />
  }

  if (erro && leituras.length === 0) {
    return <Aviso icone={WifiOff} tipo="erro" titulo="Sem conexão com a API" texto={erro} />
  }

  if (leituras.length === 0) {
    return (
      <Aviso
        icone={Database}
        titulo="Nenhuma leitura disponível"
        texto="A API respondeu, mas ainda não existem leituras armazenadas. Assim que o ESP32 enviar dados, eles aparecerão aqui."
      />
    )
  }

  // As leituras chegam ordenadas da mais recente para a mais antiga
  const ultimaLeitura = leituras[0]
  const leituraAnterior = leituras[1] || null

  // Pega as últimas N leituras e inverte para ficar em ordem cronológica no gráfico
  const leiturasRecentes = leituras.slice(0, pontosGrafico).reverse()

  const sensorGrafico = SENSORES.find((sensor) => sensor.campo === campoGrafico)
  const dadosGrafico = leiturasRecentes
    .map((leitura) => ({
      rotulo: formatarHora(leitura.data_hora),
      valor: lerNumero(leitura[campoGrafico]),
    }))
    .filter((ponto) => ponto.valor !== null)

  // Quantos sensores enviaram valor na última leitura
  const sensoresAtivos = SENSORES.filter((sensor) => lerNumero(ultimaLeitura[sensor.campo]) !== null).length

  // Calcula mínimo, média e máximo de um sensor nas leituras recentes
  function calcularResumo(campo) {
    const valores = []
    for (const leitura of leiturasRecentes) {
      const valor = lerNumero(leitura[campo])
      if (valor !== null) {
        valores.push(valor)
      }
    }

    if (valores.length === 0) {
      return null
    }

    let soma = 0
    for (const valor of valores) {
      soma = soma + valor
    }

    return {
      minimo: Math.min(...valores),
      maximo: Math.max(...valores),
      media: soma / valores.length,
    }
  }

  return (
    <div className="dashboard">
      {erro && (
        <div className="faixa-alerta">
          <TriangleAlert size={18} />
          A última atualização falhou. Os dados abaixo são da última consulta bem-sucedida.
        </div>
      )}

      <section className="destaque">
        <div className="destaque-info">
          <span className="destaque-rotulo">
            <Clock size={15} /> Última leitura recebida
          </span>
          <h2>{formatarDataHora(ultimaLeitura.data_hora)}</h2>
          <p>Dados coletados pelo ESP32 e armazenados no PostgreSQL.</p>
        </div>
        <div className="destaque-numeros">
          <div>
            <strong>{leituras.length}</strong>
            <span>leituras salvas</span>
          </div>
          <div>
            <strong>
              {sensoresAtivos}/{SENSORES.length}
            </strong>
            <span>sensores com dados</span>
          </div>
        </div>
      </section>

      <section className="grade-cards">
        {SENSORES.map((sensor) => (
          <Card
            key={sensor.campo}
            sensor={sensor}
            valor={ultimaLeitura[sensor.campo]}
            valorAnterior={leituraAnterior ? leituraAnterior[sensor.campo] : null}
          />
        ))}
      </section>

      <section className="grade-dashboard">
        <div className="painel">
          <div className="painel-cabecalho">
            <div>
              <h3>Monitoramento</h3>
              <p>Últimas {leiturasRecentes.length} leituras</p>
            </div>
            <div className="abas">
              {SENSORES.map((sensor) => (
                <button
                  key={sensor.campo}
                  className={campoGrafico === sensor.campo ? 'aba ativa' : 'aba'}
                  style={{ '--cor-sensor': sensor.cor }}
                  onClick={() => setCampoGrafico(sensor.campo)}
                >
                  {sensor.nome}
                </button>
              ))}
            </div>
          </div>
          <Grafico
            key={campoGrafico}
            dados={dadosGrafico}
            cor={sensorGrafico.cor}
            unidade={sensorGrafico.unidade}
            casas={sensorGrafico.casas}
          />
        </div>

        <div className="painel">
          <div className="painel-cabecalho">
            <div>
              <h3>Indicadores</h3>
              <p>Mín · Média · Máx no período</p>
            </div>
            <Activity size={20} className="texto-destaque" />
          </div>

          <ul className="lista-resumo">
            {SENSORES.map((sensor) => {
              const Icone = sensor.icone
              const resumo = calcularResumo(sensor.campo)
              const ativo = lerNumero(ultimaLeitura[sensor.campo]) !== null
              return (
                <li key={sensor.campo} style={{ '--cor-sensor': sensor.cor }}>
                  <div className="resumo-icone">
                    <Icone size={18} />
                  </div>
                  <div className="resumo-texto">
                    <strong>
                      <span className={ativo ? 'ponto ponto-ativo' : 'ponto ponto-inativo'}></span>
                      {sensor.nome}
                    </strong>
                    {resumo ? (
                      <span>
                        {formatarValor(resumo.minimo, sensor.casas)} · {formatarValor(resumo.media, sensor.casas)} ·{' '}
                        {formatarValor(resumo.maximo, sensor.casas)} {sensor.unidade}
                      </span>
                    ) : (
                      <span>Sem dados no período</span>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </section>
    </div>
  )
}

export default Dashboard;