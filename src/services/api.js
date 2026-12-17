import { Thermometer, Droplets, Sprout, Gauge, Sun } from 'lucide-react'

// Todas as requisições passam pelo proxy do Vite (veja vite.config.js)
const URL_BASE = '/api'

// ------------------------------------------------------------------
// REQUISIÇÕES HTTP
// ------------------------------------------------------------------

// Função central: faz a requisição, verifica erros e converte a resposta em JSON
async function fazerRequisicao(caminho, metodo = 'GET', dados = null) {
  const opcoes = {
    method: metodo,
    headers: { 'Content-Type': 'application/json' },
  }
  if (dados !== null) {
    opcoes.body = JSON.stringify(dados)
  }

  const resposta = await fetch(URL_BASE + caminho, opcoes)

  if (!resposta.ok) {
    throw new Error(`Erro ${resposta.status} ao acessar ${caminho}`)
  }

  // Algumas respostas (como DELETE) podem vir sem conteúdo
  const texto = await resposta.text()
  if (!texto) {
    return null
  }
  return JSON.parse(texto)
}

// GET /list_leituras — retorna a lista de todas as leituras
export async function listarLeituras() {
  const dados = await fazerRequisicao('/list_leituras')

  // Aceita tanto uma lista direta quanto um objeto { leituras: [...] }
  if (Array.isArray(dados)) {
    return dados
  }
  if (dados && Array.isArray(dados.leituras)) {
    return dados.leituras
  }
  return []
}

// GET /leituras/{id} — retorna uma leitura específica
export function buscarLeitura(id) {
  return fazerRequisicao(`/leituras/${id}`)
}

// POST /leituras — cria uma nova leitura
export function criarLeitura(leitura) {
  return fazerRequisicao('/leituras', 'POST', leitura)
}

// PUT /leituras/{id} — atualiza uma leitura existente
export function atualizarLeitura(id, leitura) {
  return fazerRequisicao(`/leituras/${id}`, 'PUT', leitura)
}

// DELETE /leituras/{id} — exclui uma leitura
export function excluirLeitura(id) {
  return fazerRequisicao(`/leituras/${id}`, 'DELETE')
}

// ------------------------------------------------------------------
// INFORMAÇÕES DOS SENSORES
// ------------------------------------------------------------------
// Cada sensor tem: o campo da API, nome, unidade, ícone, cor,
// faixa da barra (minimo/maximo) e faixa considerada normal (idealMin/idealMax).
// Ajuste unidades e faixas se o seu ESP32 enviar valores em outra escala
// (por exemplo, pressão em Pa em vez de hPa).
export const SENSORES = [
  {
    campo: 'temperatura',
    nome: 'Temperatura',
    titulo: 'Sensor de Temperatura',
    funcao: 'Mede a temperatura do ar ao redor da estação.',
    unidade: '°C',
    icone: Thermometer,
    cor: '#fb923c',
    minimo: -10,
    maximo: 50,
    idealMin: 18,
    idealMax: 32,
    casas: 1,
  },
  {
    campo: 'umidade_atm',
    nome: 'Umidade do ar',
    titulo: 'Sensor de Umidade do Ar',
    funcao: 'Mede a quantidade de vapor de água presente no ar.',
    unidade: '%',
    icone: Droplets,
    cor: '#38bdf8',
    minimo: 0,
    maximo: 100,
    idealMin: 40,
    idealMax: 70,
    casas: 0,
  },
  {
    campo: 'umidade_solo',
    nome: 'Umidade do solo',
    titulo: 'Sensor de Umidade do Solo',
    funcao: 'Indica o nível de água presente no solo.',
    unidade: '%',
    icone: Sprout,
    cor: '#a3e635',
    minimo: 0,
    maximo: 100,
    idealMin: 30,
    idealMax: 70,
    casas: 0,
  },
  {
    campo: 'pressao_atm',
    nome: 'Pressão atmosférica',
    titulo: 'Sensor de Pressão Atmosférica',
    funcao: 'Mede a força que o ar exerce sobre a superfície.',
    unidade: 'hPa',
    icone: Gauge,
    cor: '#c084fc',
    minimo: 950,
    maximo: 1050,
    idealMin: 1000,
    idealMax: 1025,
    casas: 1,
  },
  {
    campo: 'luminosidade',
    nome: 'Luminosidade',
    titulo: 'Sensor de Luminosidade',
    funcao: 'Mede a intensidade da luz no ambiente.',
    unidade: 'lx',
    icone: Sun,
    cor: '#facc15',
    minimo: 0,
    maximo: 1000,
    idealMin: null, // sem faixa "ideal": luz varia com o horário
    idealMax: null,
    casas: 0,
  },
]

// Configurações padrão do sistema
export const CONFIGURACOES_PADRAO = {
  intervalo: 10, // segundos entre cada atualização automática
  atualizacaoAutomatica: true,
  pontosGrafico: 30, // quantidade de leituras mostradas no gráfico
}

// ------------------------------------------------------------------
// FUNÇÕES AUXILIARES DE FORMATAÇÃO
// ------------------------------------------------------------------

// Converte um valor para número. Retorna null se não for um número válido.
export function lerNumero(valor) {
  if (valor === null || valor === undefined || valor === '') {
    return null
  }
  const numero = Number(valor)
  if (isNaN(numero)) {
    return null
  }
  return numero
}

// Formata um número no padrão brasileiro (vírgula decimal)
export function formatarValor(valor, casas = 1) {
  const numero = lerNumero(valor)
  if (numero === null) {
    return '--'
  }
  return numero.toLocaleString('pt-BR', {
    minimumFractionDigits: casas,
    maximumFractionDigits: casas,
  })
}

// Converte o texto de data_hora em um objeto Date
export function converterData(texto) {
  if (!texto) {
    return null
  }
  const data = new Date(texto)
  if (isNaN(data.getTime())) {
    return null
  }
  return data
}

// Exemplo de saída: 17/12/2026, 15:28:00
export function formatarDataHora(texto) {
  const data = converterData(texto)
  if (!data) {
    return '--'
  }
  return data.toLocaleString('pt-BR')
}

// Exemplo de saída: 15:28
export function formatarHora(texto) {
  const data = converterData(texto)
  if (!data) {
    return '--'
  }
  return data.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
}

// Ordena as leituras por data. ordem = 'desc' (mais recentes primeiro) ou 'asc'
export function ordenarPorData(leituras, ordem = 'desc') {
  const copia = [...leituras]
  copia.sort((a, b) => {
    const dataA = converterData(a.data_hora)
    const dataB = converterData(b.data_hora)
    const tempoA = dataA ? dataA.getTime() : 0
    const tempoB = dataB ? dataB.getTime() : 0
    if (ordem === 'asc') {
      return tempoA - tempoB
    }
    return tempoB - tempoA
  })
  return copia
}

// Diz se o valor do sensor está baixo, normal ou alto
export function avaliarSensor(sensor, valor) {
  const numero = lerNumero(valor)
  if (numero === null) {
    return { texto: 'Sem dado', classe: 'neutro' }
  }
  if (sensor.idealMin === null || sensor.idealMax === null) {
    return { texto: 'Registrado', classe: 'normal' }
  }
  if (numero < sensor.idealMin) {
    return { texto: 'Baixo', classe: 'alerta' }
  }
  if (numero > sensor.idealMax) {
    return { texto: 'Alto', classe: 'alerta' }
  }
  return { texto: 'Normal', classe: 'normal' }
}