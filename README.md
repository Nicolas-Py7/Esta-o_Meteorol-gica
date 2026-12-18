# Terra View Pro 🌦️

Sistema de monitoramento meteorológico desenvolvido como Projeto Integrador, utilizando sensores conectados a um ESP32, uma API para processamento e armazenamento dos dados e uma aplicação web para visualização das informações.

---

## Sobre o projeto

O **Terra View Pro** é uma estação meteorológica capaz de coletar, armazenar e apresentar informações ambientais por meio de uma plataforma web.

O projeto integra hardware e software para permitir o acompanhamento de variáveis ambientais, oferecendo um dashboard com indicadores, gráficos e histórico de leituras.

A solução foi desenvolvida com foco no aprendizado e na aplicação prática de conceitos de Internet das Coisas (IoT), desenvolvimento web, integração de sistemas e banco de dados.

## Funcionalidades

- Monitoramento da temperatura ambiente.
- Monitoramento da umidade do ar.
- Monitoramento da umidade do solo.
- Medição da pressão atmosférica.
- Monitoramento da luminosidade.
- Armazenamento das leituras em banco de dados.
- Visualização dos dados em dashboard.
- Gráficos para acompanhamento das variáveis ambientais.
- Consulta ao histórico de medições.
- Atualização automática das informações.
- Configurações de atualização e visualização.

**Observação:** a página de previsões está presente na interface, mas sua funcionalidade ainda está em desenvolvimento.

## Arquitetura do sistema

O sistema é organizado em quatro partes principais:

```text
ESP32 + Sensores
       |
       v
     FastAPI
       |
       v
   PostgreSQL
       |
       v
  React + Vite
       |
       v
 Dashboard Web
```

1. **Coleta:** o ESP32 realiza a leitura dos sensores.
2. **Comunicação:** os dados são enviados por requisições HTTP para a API.
3. **Armazenamento:** o backend processa as informações e as registra no PostgreSQL.
4. **Visualização:** o frontend consulta a API e apresenta os dados ao usuário.

## Sensores e componentes

| Componente | Função |
|---|---|
| ESP32 | Microcontrolador responsável pela coleta e comunicação |
| DHT22 | Temperatura e umidade do ar |
| BMP180 | Pressão atmosférica |
| Potenciômetro | Simulação da umidade do solo |
| Fotoresistor (LDR) | Medição da luminosidade |

O circuito pode ser executado em ambiente de simulação utilizando o Wokwi.

## Tecnologias utilizadas

### Frontend
- React
- JavaScript (JSX)
- Vite
- CSS
- React Router
- Lucide React

### Backend
- Python
- FastAPI
- SQLAlchemy
- Alembic
- Pydantic
- Uvicorn
- python-dotenv

### Banco de dados
- PostgreSQL
- asyncpg

### Hardware e simulação
- ESP32
- Arduino Framework
- PlatformIO
- Wokwi
- Bibliotecas Adafruit para os sensores

## Estrutura do projeto

```text
Esta-o_Meteorol-gica/
│
├── backend/
│   └── API/
│       ├── main.py
│       ├── pyproject.toml
│       ├── uv.lock
│       └── ...
│
├── esp32/
│   ├── src/
│   ├── platformio.ini
│   ├── diagram.json
│   └── wokwi.toml
│
├── src/
│   ├── components/
│   ├── features/
│   ├── hooks/
│   └── ...
│
├── public/
├── package.json
├── package-lock.json
├── vite.config.ts
└── README.md
```

## Como executar o projeto

### 1. Pré-requisitos

- Python 3.13 ou compatível com as dependências do backend.
- Node.js e npm.
- PostgreSQL.
- PlatformIO e Wokwi, caso queira executar a simulação do ESP32.

### 2. Configurar o banco de dados

Crie um banco de dados PostgreSQL chamado:

```text
Estacao-meteorologica
```

O backend está configurado para utilizar o usuário `postgres` e o banco na máquina local, pela porta padrão `5432`.

### 3. Configurar o backend

Acesse a pasta:

```powershell
cd backend/API
```

Crie um arquivo `.env` nessa pasta com a seguinte variável:

```env
DB_PASSWORD=sua_senha_do_postgresql
```

Substitua o valor pela senha do seu PostgreSQL. Não compartilhe esse arquivo nem o envie ao GitHub.

Instale as dependências:

```powershell
uv sync
```

Inicie a API:

```powershell
python -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

A API estará disponível em:

```text
http://localhost:8000
```

A documentação interativa pode ser acessada em:

```text
http://localhost:8000/docs
```

### 4. Configurar o frontend

Em outro terminal, acesse a pasta principal do projeto:

```powershell
cd C:\Users\nicol\Esta-o_Meteorol-gica
```

Instale as dependências:

```powershell
npm install
```

Inicie a aplicação:

```powershell
npm run dev
```

O Vite informará o endereço local para acessar o dashboard, normalmente:

```text
http://localhost:5173
```

### 5. Executar a simulação do ESP32

Abra o projeto da pasta `esp32` no ambiente configurado com PlatformIO e Wokwi.

A simulação utiliza a rede `Wokwi-GUEST` e envia as leituras para a API por meio do endereço `host.wokwi.internal`, na porta `8000`.

**Importante:** esse endereço é específico do ambiente Wokwi. Para utilizar um ESP32 físico, será necessário configurar o endereço IP da máquina que executa a API na rede local.

## Demonstração

O projeto permite acompanhar a coleta e a visualização das informações ambientais em uma interface web integrada ao backend e ao banco de dados.

## Projeto Integrador

Desenvolvido com o objetivo de aplicar conhecimentos de programação, eletrônica, integração de sistemas e Internet das Coisas (IoT) em uma solução de monitoramento ambiental.