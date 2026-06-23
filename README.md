# API de Controle de Utilização de Veículos

Uma API REST para controle de utilização de automóveis de uma empresa. Este projeto gerencia veículos, motoristas e seus registros de utilização com regras de negócio para evitar conflitos de uso simultâneo.

## Tecnologias Utilizadas

- **Node.js** - Ambiente de execução
- **TypeScript** - JavaScript com tipagem estática
- **Express.js** - Framework web
- **Jest** - Framework de testes

## Instalação

```bash
npm install
```

## Execução do Servidor

```bash
npm run dev
```

O servidor iniciará em `http://localhost:3000`.

## Execução dos Testes

```bash
npm test
```

## Endpoints da API

### Automóveis

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | /vehicles | Listar todos os veículos |
| GET | /vehicles/:id | Buscar veículo por ID |
| POST | /vehicles | Cadastrar veículo |
| PUT | /vehicles/:id | Atualizar veículo |
| DELETE | /vehicles/:id | Excluir veículo |

**Parâmetros de Query:**
- `brand` - Filtrar por marca
- `color` - Filtrar por cor

### Motoristas

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | /drivers | Listar todos os motoristas |
| GET | /drivers/:id | Buscar motorista por ID |
| POST | /drivers | Cadastrar motorista |
| PUT | /drivers/:id | Atualizar motorista |
| DELETE | /drivers/:id | Excluir motorista |

**Parâmetros de Query:**
- `name` - Filtrar por nome (correspondência parcial)

### Utilizações

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | /usages | Listar todas as utilizações |
| GET | /usages/:id | Buscar utilização por ID |
| POST | /usages | Iniciar uma nova utilização |
| PATCH | /usages/:id/finish | Finalizar uma utilização |

## Regras de Negócio

1. Um automóvel só pode estar sendo utilizado por um motorista por vez
2. Um motorista não pode utilizar mais de um automóvel simultaneamente
3. Somente utilizações ativas (endDate === null) são consideradas nas validações
4. O histórico de utilizações deve ser preservado

## Exemplos de Requisição/Resposta

### Cadastrar Veículo

```http
POST /vehicles
Content-Type: application/json

{
  "plate": "ABC1234",
  "brand": "Toyota",
  "color": "Prata"
}
```

### Iniciar Utilização

```http
POST /usages
Content-Type: application/json

{
  "vehicleId": 1,
  "driverId": 1,
  "reason": "Visita ao cliente",
  "startDate": "2026-06-22T10:00:00Z"
}
```

### Resposta da Utilização

```json
{
  "id": 1,
  "startDate": "2026-06-22T10:00:00Z",
  "endDate": null,
  "reason": "Visita ao cliente",
  "driver": {
    "id": 1,
    "name": "João Silva"
  },
  "vehicle": {
    "id": 1,
    "plate": "ABC1234",
    "brand": "Toyota",
    "color": "Prata"
  }
}
```

## Respostas de Erro

| Status | Mensagem | Descrição |
|--------|----------|-----------|
| 400 | Invalid request | Campos inválidos ou ausentes |
| 404 | Resource not found | Entidade não encontrada |
| 409 | Vehicle already in use | Veículo possui utilização ativa |
| 409 | Driver already in use | Motorista possui utilização ativa |

## Teste Guiado da API

Para testar a API, inicie o servidor com `npm run dev` e use o `curl` ou qualquer cliente HTTP.

### 1. Cadastrar Veículos

```bash
curl -X POST http://localhost:3000/vehicles \
  -H "Content-Type: application/json" \
  -d '{"plate": "ABC1234", "brand": "Toyota", "color": "Prata"}'
```

```bash
curl -X POST http://localhost:3000/vehicles \
  -H "Content-Type: application/json" \
  -d '{"plate": "DEF5678", "brand": "Honda", "color": "Preto"}'
```

### 2. Cadastrar Motoristas

```bash
curl -X POST http://localhost:3000/drivers \
  -H "Content-Type: application/json" \
  -d '{"name": "João Silva"}'
```

```bash
curl -X POST http://localhost:3000/drivers \
  -H "Content-Type: application/json" \
  -d '{"name": "Maria Santos"}'
```

### 3. Listar Veículos e Motoristas

```bash
curl http://localhost:3000/vehicles
```

```bash
curl http://localhost:3000/drivers
```

### 4. Iniciar uma Utilização

```bash
curl -X POST http://localhost:3000/usages \
  -H "Content-Type: application/json" \
  -d '{"vehicleId": 1, "driverId": 1, "reason": "Visita ao cliente", "startDate": "2026-06-23T10:00:00Z"}'
```

### 5. Tentar Criar Utilização com Veículo Já em Uso (deve retornar 409)

```bash
curl -X POST http://localhost:3000/usages \
  -H "Content-Type: application/json" \
  -d '{"vehicleId": 1, "driverId": 2, "reason": "Reunião", "startDate": "2026-06-23T14:00:00Z"}'
```

### 6. Tentar Criar Utilização com Motorista Já em Uso (deve retornar 409)

```bash
curl -X POST http://localhost:3000/usages \
  -H "Content-Type: application/json" \
  -d '{"vehicleId": 2, "driverId": 1, "reason": "Entrega", "startDate": "2026-06-23T14:00:00Z"}'
```

### 7. Listar Utilizações

```bash
curl http://localhost:3000/usages
```

### 8. Finalizar a Utilização

```bash
curl -X PATCH http://localhost:3000/usages/1/finish
```

### 9. Criar Nova Utilização Após Finalizar (deve funcionar)

```bash
curl -X POST http://localhost:3000/usages \
  -H "Content-Type: application/json" \
  -d '{"vehicleId": 1, "driverId": 2, "reason": "Reunião", "startDate": "2026-06-23T14:00:00Z"}'
```

### 10. Listar Utilizações com Histórico

```bash
curl http://localhost:3000/usages
```

## Estrutura do Projeto

```
src/
├── controllers/     # Recebe requisições HTTP
├── services/        # Lógica de negócio
├── repositories/    # Camada de acesso aos dados
├── routes/          # Definição de rotas
├── validations/     # Validação de requisições
├── middlewares/     # Tratamento de erros
├── data/            # Tipos e armazenamento em memória
├── tests/           # Testes unitários
├── app.ts           # Configuração do Express
└── server.ts        # Ponto de entrada do servidor
```
