import { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Footer from './components/Footer'
import Dashboard from './pages/Dashboard'
import Historico from './pages/Historico'
import Sensores from './pages/Sensores'
import Previsoes from './pages/Previsoes'
import Sobre from './pages/Sobre'
import Configuracoes from './pages/Configuracoes'
import { listarLeituras, ordenarPorData, CONFIGURACOES_PADRAO } from './services/api'
import './App.css'

// Título e subtítulo exibidos no Header para cada página
const TITULOS = {
  dashboard: { titulo: 'Dashboard', subtitulo: 'Visão geral das condições ambientais' },
  historico: { titulo: 'Histórico', subtitulo: 'Todas as leituras armazenadas' },
  sensores: { titulo: 'Sensores', subtitulo: 'Detalhes de cada sensor da estação' },
  previsoes: { titulo: 'Previsões', subtitulo: 'Medições reais e previsões' },
  sobre: { titulo: 'Sobre', subtitulo: 'Conheça o projeto' },
  configuracoes: { titulo: 'Configurações', subtitulo: 'Personalize o funcionamento do sistema' },
}

const CHAVE_CONFIGURACOES = 'estacao-meteorologica-config'

// Lê as configurações salvas no navegador (localStorage)
function lerConfiguracoesSalvas() {
  try {
    const salvas = localStorage.getItem(CHAVE_CONFIGURACOES)
    if (salvas) {
      return JSON.parse(salvas)
    }
  } catch (erroLeitura) {
    // Se der erro na leitura, usa o padrão
  }
  return CONFIGURACOES_PADRAO
}

function App() {
  const [paginaAtual, setPaginaAtual] = useState('dashboard')
  const [menuAberto, setMenuAberto] = useState(false)
  const [leituras, setLeituras] = useState([])
  const [carregando, setCarregando] = useState(true) // primeira carga
  const [atualizando, setAtualizando] = useState(false) // qualquer atualização
  const [erro, setErro] = useState('')
  const [ultimaAtualizacao, setUltimaAtualizacao] = useState(null)
  const [configuracoes, setConfiguracoes] = useState(lerConfiguracoesSalvas)

  // Busca as leituras na API e guarda no estado (mais recentes primeiro)
  async function carregarLeituras() {
    setAtualizando(true)
    try {
      const dados = await listarLeituras()
      setLeituras(ordenarPorData(dados, 'desc'))
      setErro('')
      setUltimaAtualizacao(new Date())
    } catch (erroConexao) {
      setErro('Não foi possível conectar à API. Verifique se o backend FastAPI está em execução na porta 8000.')
    } finally {
      setCarregando(false)
      setAtualizando(false)
    }
  }

  // Primeira busca, quando o sistema abre
  useEffect(() => {
    carregarLeituras()
  }, [])

  // Atualização automática: repete a busca a cada "intervalo" segundos
  useEffect(() => {
    if (!configuracoes.atualizacaoAutomatica) {
      return
    }
    const temporizador = setInterval(carregarLeituras, configuracoes.intervalo * 1000)
    // Ao mudar o intervalo (ou sair), o temporizador antigo é cancelado
    return () => clearInterval(temporizador)
  }, [configuracoes.intervalo, configuracoes.atualizacaoAutomatica])

  // Salva as configurações no estado e no navegador
  function salvarConfiguracoes(novasConfiguracoes) {
    setConfiguracoes(novasConfiguracoes)
    localStorage.setItem(CHAVE_CONFIGURACOES, JSON.stringify(novasConfiguracoes))
  }

  function navegar(pagina) {
    setPaginaAtual(pagina)
    setMenuAberto(false)
    window.scrollTo(0, 0)
  }

  // Situação da conexão mostrada no Header
  let status = 'online'
  if (carregando) status = 'conectando'
  if (erro) status = 'offline'

  // Escolhe qual página mostrar
  function mostrarPagina() {
    if (paginaAtual === 'historico') {
      return <Historico leituras={leituras} carregando={carregando} erro={erro} aoAtualizar={carregarLeituras} />
    }
    if (paginaAtual === 'sensores') {
      return <Sensores leituras={leituras} carregando={carregando} erro={erro} />
    }
    if (paginaAtual === 'previsoes') {
      return <Previsoes leituras={leituras} />
    }
    if (paginaAtual === 'sobre') {
      return <Sobre />
    }
    if (paginaAtual === 'configuracoes') {
      return <Configuracoes configuracoes={configuracoes} aoSalvar={salvarConfiguracoes} />
    }
    return (
      <Dashboard
        leituras={leituras}
        carregando={carregando}
        erro={erro}
        pontosGrafico={configuracoes.pontosGrafico}
      />
    )
  }

  return (
    <div className="app">
      <Sidebar
        paginaAtual={paginaAtual}
        aoNavegar={navegar}
        aberta={menuAberto}
        aoFechar={() => setMenuAberto(false)}
      />

      <div className="conteudo">
        <Header
          titulo={TITULOS[paginaAtual].titulo}
          subtitulo={TITULOS[paginaAtual].subtitulo}
          status={status}
          atualizando={atualizando}
          ultimaAtualizacao={ultimaAtualizacao}
          aoAtualizar={carregarLeituras}
          aoAbrirMenu={() => setMenuAberto(true)}
        />

        {/* A key faz a animação de entrada rodar a cada troca de página */}
        <main className="pagina" key={paginaAtual}>
          {mostrarPagina()}
        </main>

        <Footer />
      </div>
    </div>
  )
}

export default App