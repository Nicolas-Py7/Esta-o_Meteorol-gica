import {
  LayoutDashboard,
  History,
  Cpu,
  CloudSun,
  Info,
  Settings,
  Radio,
  X,
} from 'lucide-react'

// Itens do menu lateral: id da página, texto e ícone
const ITENS_MENU = [
  { id: 'dashboard', nome: 'Dashboard', icone: LayoutDashboard },
  { id: 'historico', nome: 'Histórico', icone: History },
  { id: 'sensores', nome: 'Sensores', icone: Cpu },
  { id: 'previsoes', nome: 'Previsões', icone: CloudSun },
  { id: 'sobre', nome: 'Sobre', icone: Info },
  { id: 'configuracoes', nome: 'Configurações', icone: Settings },
]

function Sidebar({ paginaAtual, aoNavegar, aberta, aoFechar }) {
  return (
    <>
      {/* Fundo escuro que aparece atrás do menu no celular */}
      {aberta && <div className="sidebar-fundo" onClick={aoFechar}></div>}

      <aside className={aberta ? 'sidebar aberta' : 'sidebar'}>
        <div className="sidebar-logo">
          <div className="logo-icone">
            <CloudSun size={24} />
          </div>
          <div className="logo-texto">
            <strong>Estação</strong>
            <span>Meteorológica</span>
          </div>
          <button className="botao-icone sidebar-fechar" onClick={aoFechar} title="Fechar menu">
            <X size={20} />
          </button>
        </div>

        <p className="sidebar-secao">Menu</p>

        <nav className="sidebar-menu">
          {ITENS_MENU.map((item) => {
            const Icone = item.icone
            const ativo = paginaAtual === item.id
            return (
              <button
                key={item.id}
                className={ativo ? 'menu-item ativo' : 'menu-item'}
                onClick={() => aoNavegar(item.id)}
              >
                <Icone size={19} />
                <span>{item.nome}</span>
              </button>
            )
          })}
        </nav>

        <div className="sidebar-rodape">
          <div className="sidebar-rodape-icone">
            <Radio size={18} />
          </div>
          <div>
            <strong>ESP32</strong>
            <span>Coleta por sensores</span>
          </div>
        </div>
      </aside>
    </>
  )
}

export default Sidebar;