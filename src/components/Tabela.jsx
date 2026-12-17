import { Trash2 } from 'lucide-react'
import { SENSORES, formatarValor, formatarDataHora } from '../services/api'

// Tabela de leituras do Histórico.
// leituras: lista a exibir | aoExcluir: função chamada ao clicar na lixeira
// idExcluindo: id da leitura que está sendo excluída no momento
function Tabela({ leituras, aoExcluir, idExcluindo }) {
  if (leituras.length === 0) {
    return <p className="tabela-vazia">Nenhuma leitura encontrada com os filtros atuais.</p>
  }

  return (
    <div className="tabela-container">
      <table className="tabela">
        <thead>
          <tr>
            <th>ID</th>
            <th>Data e hora</th>
            {SENSORES.map((sensor) => (
              <th key={sensor.campo}>
                {sensor.nome} ({sensor.unidade})
              </th>
            ))}
            <th className="coluna-acoes">Ações</th>
          </tr>
        </thead>
        <tbody>
          {leituras.map((leitura, indice) => (
            <tr key={leitura.id || indice}>
              <td className="coluna-id">#{leitura.id}</td>
              <td className="coluna-data">{formatarDataHora(leitura.data_hora)}</td>
              {SENSORES.map((sensor) => (
                <td key={sensor.campo}>{formatarValor(leitura[sensor.campo], sensor.casas)}</td>
              ))}
              <td className="coluna-acoes">
                <button
                  className="botao-icone botao-perigo"
                  title="Excluir leitura"
                  onClick={() => aoExcluir(leitura)}
                  disabled={!leitura.id || idExcluindo === leitura.id}
                >
                  <Trash2 size={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Tabela;