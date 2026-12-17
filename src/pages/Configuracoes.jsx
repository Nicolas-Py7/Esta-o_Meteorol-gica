import { useState } from 'react'
import { Timer, ChartLine, Server, Save, RotateCcw, CircleCheck } from 'lucide-react'
import { CONFIGURACOES_PADRAO } from '../services/api'

// Opções de intervalo de atualização (em segundos)
const OPCOES_INTERVALO = [
  { valor: 5, texto: '5 s' },
  { valor: 10, texto: '10 s' },
  { valor: 30, texto: '30 s' },
  { valor: 60, texto: '1 min' },
  { valor: 300, texto: '5 min' },
]

// Opções de quantidade de leituras exibidas no gráfico
const OPCOES_PONTOS = [10, 20, 30, 50]

function Configuracoes({ configuracoes, aoSalvar }) {
  // Cópias locais: só vão para o App quando o usuário clicar em "Salvar"
  const [intervalo, setIntervalo] = useState(configuracoes.intervalo)
  const [automatica, setAutomatica] = useState(configuracoes.atualizacaoAutomatica)
  const [pontos, setPontos] = useState(configuracoes.pontosGrafico)
  const [salvo, setSalvo] = useState(false)

  function salvar() {
    aoSalvar({
      intervalo: intervalo,
      atualizacaoAutomatica: automatica,
      pontosGrafico: pontos,
    })
    setSalvo(true)
    setTimeout(() => setSalvo(false), 2500)
  }

  function restaurarPadrao() {
    setIntervalo(CONFIGURACOES_PADRAO.intervalo)
    setAutomatica(CONFIGURACOES_PADRAO.atualizacaoAutomatica)
    setPontos(CONFIGURACOES_PADRAO.pontosGrafico)
  }

  return (
    <div className="configuracoes">
      <section className="painel">
        <div className="config-titulo">
          <div className="config-icone">
            <Timer size={20} />
          </div>
          <div>
            <h3>Atualização automática</h3>
            <p>Busca novas leituras na API de tempos em tempos.</p>
          </div>
          <button
            className={automatica ? 'interruptor ligado' : 'interruptor'}
            onClick={() => setAutomatica(!automatica)}
            aria-pressed={automatica}
            title={automatica ? 'Desligar' : 'Ligar'}
          >
            <span></span>
          </button>
        </div>

        <p className="config-rotulo">Intervalo de atualização</p>
        <div className={automatica ? 'opcoes' : 'opcoes desativadas'}>
          {OPCOES_INTERVALO.map((opcao) => (
            <button
              key={opcao.valor}
              className={intervalo === opcao.valor ? 'opcao ativa' : 'opcao'}
              onClick={() => setIntervalo(opcao.valor)}
              disabled={!automatica}
            >
              {opcao.texto}
            </button>
          ))}
        </div>
      </section>

      <section className="painel">
        <div className="config-titulo">
          <div className="config-icone">
            <ChartLine size={20} />
          </div>
          <div>
            <h3>Gráfico do Dashboard</h3>
            <p>Quantidade de leituras recentes exibidas no gráfico.</p>
          </div>
        </div>

        <div className="opcoes">
          {OPCOES_PONTOS.map((quantidade) => (
            <button
              key={quantidade}
              className={pontos === quantidade ? 'opcao ativa' : 'opcao'}
              onClick={() => setPontos(quantidade)}
            >
              {quantidade} leituras
            </button>
          ))}
        </div>
      </section>

      <section className="painel">
        <div className="config-titulo">
          <div className="config-icone">
            <Server size={20} />
          </div>
          <div>
            <h3>Conexão com o backend</h3>
            <p>
              As requisições para <code>/api</code> são redirecionadas pelo Vite para{' '}
              <code>http://127.0.0.1:8000</code>.
            </p>
          </div>
        </div>
      </section>

      <div className="config-acoes">
        {salvo && (
          <span className="config-salvo">
            <CircleCheck size={16} /> Configurações salvas
          </span>
        )}
        <button className="botao botao-secundario" onClick={restaurarPadrao}>
          <RotateCcw size={16} /> Restaurar padrão
        </button>
        <button className="botao" onClick={salvar}>
          <Save size={16} /> Salvar
        </button>
      </div>
    </div>
  )
}

export default Configuracoes;