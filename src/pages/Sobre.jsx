import { Cpu, Server, Database, Monitor, Shapes, ArrowRight, Target } from 'lucide-react'

// Tecnologias usadas no projeto
const TECNOLOGIAS = [
  { nome: 'ESP32', descricao: 'Microcontrolador que lê os sensores e envia os dados pela rede.', icone: Cpu },
  { nome: 'FastAPI', descricao: 'Backend em Python que recebe e disponibiliza as leituras.', icone: Server },
  { nome: 'PostgreSQL', descricao: 'Banco de dados que armazena o histórico das leituras.', icone: Database },
  { nome: 'React + Vite', descricao: 'Interface web que apresenta os dados ao usuário.', icone: Monitor },
  { nome: 'Lucide React', descricao: 'Biblioteca de ícones usada na interface.', icone: Shapes },
]

// Etapas do caminho que o dado percorre
const ETAPAS = ['Sensores', 'ESP32', 'FastAPI', 'PostgreSQL', 'React']

function Sobre() {
  return (
    <div className="sobre">
      <section className="painel">
        <h2 className="titulo-secao">Sobre o projeto</h2>
        <p className="paragrafo">
          A Estação Meteorológica é um sistema de monitoramento ambiental. Sensores conectados a um ESP32
          medem temperatura, umidade do ar, umidade do solo, pressão atmosférica e luminosidade. Essas
          informações são enviadas para uma API em FastAPI, armazenadas em um banco PostgreSQL e exibidas
          nesta interface web.
        </p>

        <div className="fluxo">
          {ETAPAS.map((etapa, indice) => (
            <div key={etapa} className="fluxo-item">
              <span className="fluxo-etapa">{etapa}</span>
              {indice < ETAPAS.length - 1 && <ArrowRight size={18} className="fluxo-seta" />}
            </div>
          ))}
        </div>
      </section>

      <section className="painel">
        <h2 className="titulo-secao">
          <Target size={20} /> Objetivo
        </h2>
        <ul className="lista-objetivos">
          <li>Coletar dados ambientais de forma automática e contínua.</li>
          <li>Armazenar as leituras para consulta e análise do histórico.</li>
          <li>Apresentar as informações de forma clara, com cards, gráficos e tabelas.</li>
          <li>Permitir exportar os dados para uso em planilhas e relatórios.</li>
        </ul>
      </section>

      <section>
        <h2 className="titulo-secao">Tecnologias utilizadas</h2>
        <div className="grade-tecnologias">
          {TECNOLOGIAS.map((tecnologia) => {
            const Icone = tecnologia.icone
            return (
              <article key={tecnologia.nome} className="tecnologia">
                <div className="tecnologia-icone">
                  <Icone size={22} />
                </div>
                <h3>{tecnologia.nome}</h3>
                <p>{tecnologia.descricao}</p>
              </article>
            )
          })}
        </div>
      </section>
    </div>
  )
}

export default Sobre;