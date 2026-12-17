import { Menu, RefreshCw, Clock } from 'lucide-react'

// Textos do indicador de conexão com a API
const TEXTOS_STATUS = {
  online: 'API conectada',
  offline: 'API desconectada',
  conectando: 'Conectando...',
}

function Header({ titulo, subtitulo, status, atualizando, ultimaAtualizacao, aoAtualizar, aoAbrirMenu }) {
  let textoHorario = 'Aguardando dados'
  if (ultimaAtualizacao) {
    textoHorario = 'Atualizado às ' + ultimaAtualizacao.toLocaleTimeString('pt-BR')
  }

  return (
    <header className="header">
      <div className="header-esquerda">
        <button className="botao-icone botao-menu" onClick={aoAbrirMenu} title="Abrir menu">
          <Menu size={22} />
        </button>
        <div>
          <h1>{titulo}</h1>
          <p>{subtitulo}</p>
        </div>
      </div>

      <div className="header-direita">
        <span className={'status status-' + status}>
          <span className="status-ponto"></span>
          {TEXTOS_STATUS[status]}
        </span>

        <span className="header-horario">
          <Clock size={15} />
          {textoHorario}
        </span>

        <button className="botao botao-secundario" onClick={aoAtualizar} disabled={atualizando}>
          <RefreshCw size={16} className={atualizando ? 'girando' : ''} />
          <span>Atualizar</span>
        </button>
      </div>
    </header>
  )
}

export default Header;