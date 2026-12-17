import { useState, useEffect } from 'react'
import { Search, Download, RefreshCw, WifiOff, Database, X, CircleCheck, CircleAlert } from 'lucide-react'
import Tabela from '../components/Tabela'
import { Aviso } from '../components/Card'
import {
  SENSORES,
  excluirLeitura,
  converterData,
  formatarDataHora,
  formatarValor,
  ordenarPorData,
} from '../services/api'

const LEITURAS_POR_PAGINA = 15

function Historico({ leituras, carregando, erro, aoAtualizar }) {
  const [busca, setBusca] = useState('')
  const [dataInicio, setDataInicio] = useState('')
  const [dataFim, setDataFim] = useState('')
  const [ordem, setOrdem] = useState('desc')
  const [pagina, setPagina] = useState(1)
  const [idExcluindo, setIdExcluindo] = useState(null)
  const [mensagem, setMensagem] = useState(null) // { tipo: 'sucesso' | 'erro', texto }

  // Sempre que um filtro muda, volta para a primeira página
  useEffect(() => {
    setPagina(1)
  }, [busca, dataInicio, dataFim, ordem])

  if (carregando) {
    return <Aviso icone={RefreshCw} girar titulo="Carregando histórico..." />
  }

  if (erro && leituras.length === 0) {
    return <Aviso icone={WifiOff} tipo="erro" titulo="Sem conexão com a API" texto={erro} />
  }

  if (leituras.length === 0) {
    return (
      <Aviso
        icone={Database}
        titulo="Nenhuma leitura disponível"
        texto="Ainda não existem leituras armazenadas no banco de dados."
      />
    )
  }

  // Aplica a pesquisa e o filtro de datas, depois ordena
  function filtrarLeituras() {
    const termo = busca.trim().toLowerCase()

    const filtradas = leituras.filter((leitura) => {
      const data = converterData(leitura.data_hora)

      if (dataInicio) {
        const inicio = new Date(dataInicio + 'T00:00:00')
        if (!data || data < inicio) return false
      }

      if (dataFim) {
        const fim = new Date(dataFim + 'T23:59:59')
        if (!data || data > fim) return false
      }

      if (termo) {
        // Junta todos os valores da linha num texto só para pesquisar
        const partes = [leitura.id, formatarDataHora(leitura.data_hora)]
        SENSORES.forEach((sensor) => {
          partes.push(leitura[sensor.campo])
          partes.push(formatarValor(leitura[sensor.campo], sensor.casas))
        })
        const textoLinha = partes.join(' ').toLowerCase()
        if (!textoLinha.includes(termo)) return false
      }

      return true
    })

    return ordenarPorData(filtradas, ordem)
  }

  const leiturasFiltradas = filtrarLeituras()
  const totalPaginas = Math.max(1, Math.ceil(leiturasFiltradas.length / LEITURAS_POR_PAGINA))
  const paginaAtual = Math.min(pagina, totalPaginas)
  const inicio = (paginaAtual - 1) * LEITURAS_POR_PAGINA
  const leiturasDaPagina = leiturasFiltradas.slice(inicio, inicio + LEITURAS_POR_PAGINA)

  // Exclui uma leitura depois de pedir confirmação
  async function excluir(leitura) {
    const confirmou = window.confirm(
      `Deseja realmente excluir a leitura #${leitura.id} de ${formatarDataHora(leitura.data_hora)}?`
    )
    if (!confirmou) return

    setIdExcluindo(leitura.id)
    try {
      await excluirLeitura(leitura.id)
      setMensagem({ tipo: 'sucesso', texto: `Leitura #${leitura.id} excluída com sucesso.` })
      await aoAtualizar()
    } catch (erroExclusao) {
      setMensagem({ tipo: 'erro', texto: 'Não foi possível excluir a leitura. Tente novamente.' })
    } finally {
      setIdExcluindo(null)
    }
  }

  // Gera um arquivo CSV com as leituras filtradas e faz o download
  function exportarCSV() {
    const cabecalho = ['id', 'data_hora', ...SENSORES.map((sensor) => sensor.campo)]

    const linhas = leiturasFiltradas.map((leitura) => {
      const colunas = [leitura.id, leitura.data_hora]
      SENSORES.forEach((sensor) => {
        const valor = leitura[sensor.campo]
        if (valor === null || valor === undefined) {
          colunas.push('')
        } else {
          // Troca ponto por vírgula para o Excel em português reconhecer o número
          colunas.push(String(valor).replace('.', ','))
        }
      })
      return colunas.join(';')
    })

    // \uFEFF faz o Excel abrir os acentos corretamente
    const conteudo = '\uFEFF' + [cabecalho.join(';'), ...linhas].join('\n')
    const arquivo = new Blob([conteudo], { type: 'text/csv;charset=utf-8;' })
    const endereco = URL.createObjectURL(arquivo)

    const link = document.createElement('a')
    link.href = endereco
    link.download = `leituras-${new Date().toISOString().slice(0, 10)}.csv`
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(endereco)
  }

  function limparFiltros() {
    setBusca('')
    setDataInicio('')
    setDataFim('')
    setOrdem('desc')
  }

  const temFiltro = busca || dataInicio || dataFim || ordem !== 'desc'

  return (
    <div className="historico">
      {mensagem && (
        <div className={'mensagem mensagem-' + mensagem.tipo}>
          {mensagem.tipo === 'sucesso' ? <CircleCheck size={18} /> : <CircleAlert size={18} />}
          <span>{mensagem.texto}</span>
          <button className="botao-icone" onClick={() => setMensagem(null)} title="Fechar">
            <X size={16} />
          </button>
        </div>
      )}

      <div className="painel">
        <div className="filtros">
          <label className="campo campo-busca">
            <span>Pesquisar</span>
            <div className="entrada-com-icone">
              <Search size={16} />
              <input
                type="text"
                placeholder="ID, data ou valor..."
                value={busca}
                onChange={(evento) => setBusca(evento.target.value)}
              />
            </div>
          </label>

          <label className="campo">
            <span>De</span>
            <input type="date" value={dataInicio} onChange={(evento) => setDataInicio(evento.target.value)} />
          </label>

          <label className="campo">
            <span>Até</span>
            <input type="date" value={dataFim} onChange={(evento) => setDataFim(evento.target.value)} />
          </label>

          <label className="campo">
            <span>Ordem</span>
            <select value={ordem} onChange={(evento) => setOrdem(evento.target.value)}>
              <option value="desc">Mais recentes primeiro</option>
              <option value="asc">Mais antigas primeiro</option>
            </select>
          </label>

          <div className="filtros-botoes">
            {temFiltro && (
              <button className="botao botao-secundario" onClick={limparFiltros}>
                <X size={16} /> Limpar
              </button>
            )}
            <button className="botao" onClick={exportarCSV} disabled={leiturasFiltradas.length === 0}>
              <Download size={16} /> Exportar CSV
            </button>
          </div>
        </div>

        <p className="contador">
          Mostrando <strong>{leiturasDaPagina.length}</strong> de <strong>{leiturasFiltradas.length}</strong>{' '}
          leituras encontradas ({leituras.length} no total)
        </p>

        <Tabela leituras={leiturasDaPagina} aoExcluir={excluir} idExcluindo={idExcluindo} />

        {totalPaginas > 1 && (
          <div className="paginacao">
            <button
              className="botao botao-secundario"
              onClick={() => setPagina(paginaAtual - 1)}
              disabled={paginaAtual === 1}
            >
              Anterior
            </button>
            <span>
              Página {paginaAtual} de {totalPaginas}
            </span>
            <button
              className="botao botao-secundario"
              onClick={() => setPagina(paginaAtual + 1)}
              disabled={paginaAtual === totalPaginas}
            >
              Próxima
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Historico;