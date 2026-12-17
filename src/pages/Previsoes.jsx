import { CircleCheck, FlaskConical, Construction, Database } from 'lucide-react'
import { SENSORES, formatarValor, formatarDataHora } from '../services/api'

// Esta página separa claramente:
// 1) Medições reais (vindas da API)
// 2) Previsões (funcionalidade ainda em desenvolvimento — nenhum valor é inventado)
function Previsoes({ leituras }) {
  const ultimaLeitura = leituras.length > 0 ? leituras[0] : null

  return (
    <div className="previsoes">
      <div className="legenda">
        <span className="legenda-item legenda-real">
          <CircleCheck size={16} /> Medição real: valor lido pelos sensores
        </span>
        <span className="legenda-item legenda-previsao">
          <FlaskConical size={16} /> Previsão: valor estimado por cálculo
        </span>
      </div>

      <section className="painel painel-real">
        <div className="painel-cabecalho">
          <div>
            <h3>Medições reais</h3>
            <p>
              {ultimaLeitura
                ? 'Leitura de ' + formatarDataHora(ultimaLeitura.data_hora)
                : 'Nenhuma leitura disponível no momento'}
            </p>
          </div>
          <span className="selo selo-normal">Real</span>
        </div>

        {ultimaLeitura ? (
          <div className="grade-mini">
            {SENSORES.map((sensor) => {
              const Icone = sensor.icone
              return (
                <div key={sensor.campo} className="mini-card" style={{ '--cor-sensor': sensor.cor }}>
                  <Icone size={18} />
                  <span>{sensor.nome}</span>
                  <strong>
                    {formatarValor(ultimaLeitura[sensor.campo], sensor.casas)} {sensor.unidade}
                  </strong>
                </div>
              )
            })}
          </div>
        ) : (
          <p className="texto-suave">
            <Database size={16} /> Quando houver leituras armazenadas, elas aparecerão aqui.
          </p>
        )}
      </section>

      <section className="painel painel-previsao">
        <div className="painel-cabecalho">
          <div>
            <h3>Previsões</h3>
            <p>Estimativas para as próximas horas</p>
          </div>
          <span className="selo selo-previsao">Previsão</span>
        </div>

        <div className="em-desenvolvimento">
          <div className="em-desenvolvimento-icone">
            <Construction size={32} />
          </div>
          <h3>Funcionalidade em desenvolvimento</h3>
          <p>
            A estação ainda não gera previsões. Por isso, nenhum valor previsto é exibido aqui. Quando essa
            funcionalidade estiver pronta, as previsões aparecerão nesta área, sempre identificadas com o selo
            “Previsão” e separadas das medições reais.
          </p>
        </div>

        <div className="grade-mini">
          {SENSORES.map((sensor) => {
            const Icone = sensor.icone
            return (
              <div key={sensor.campo} className="mini-card mini-card-vazio">
                <Icone size={18} />
                <span>{sensor.nome}</span>
                <strong>Indisponível</strong>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}

export default Previsoes;