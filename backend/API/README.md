# Backend - Terra View Pro

## Objetivo
O backend recebe, valida e armazena os dados coletados pela estação meteorológica.

## Tecnologias
- Python
- FastAPI
- SQLAlchemy
- PostgreSQL
- Pydantic
- asyncpg
- Uvicorn
- Alembic
- python-dotenv

## Funcionamento
O ESP32 envia os dados dos sensores para a API por meio de uma requisição HTTP POST.
A API valida os dados e utiliza o SQLAlchemy para armazená-los no PostgreSQL.
O frontend consulta a API para apresentar as leituras.

## Dados armazenados
- Temperatura
- Umidade do ar
- Umidade do solo
- Pressão atmosférica
- Luminosidade
- Data e horário

## Configuração
Crie um arquivo .env nesta pasta com a variável DB_PASSWORD contendo a senha do PostgreSQL.
O banco utilizado é Estacao-meteorologica, com usuário postgres e porta 5432.

## Instalação
Execute uv sync para instalar as dependências.

## Execução
Execute: python -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload

A documentação interativa fica disponível em http://localhost:8000/docs.

## Endpoints
| Método | Rota | Descrição |
|---|---|---|
| POST | /leituras | Cadastra uma leitura |
| GET | /list_leituras | Lista as leituras |
| GET | /leituras/{id} | Busca uma leitura |
| PUT | /leituras/{id} | Atualiza uma leitura |
| DELETE | /leituras/{id} | Exclui uma leitura |

## Comunicação com o ESP32
No Wokwi, o dispositivo envia dados para http://host.wokwi.internal:8000/leituras.
Para um ESP32 físico, utilize o IP local da máquina que executa o backend.
