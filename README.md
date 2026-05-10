# Node.js Express JSON File Persistence API

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-Runtime-339933?style=for-the-badge&logo=node.js&logoColor=ffffff" />
  <img src="https://img.shields.io/badge/Express.js-HTTP%20Framework-000000?style=for-the-badge&logo=express&logoColor=ffffff" />
  <img src="https://img.shields.io/badge/JavaScript-ES6+-f7df1e?style=for-the-badge&logo=javascript&logoColor=000000" />
  <img src="https://img.shields.io/badge/API-POST%20Routes-6f42c1?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Persistence-JSON%20File-2f80ed?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Status-Completed-2ea44f?style=for-the-badge" />
</p>

## Overview

Repositório com exercícios backend desenvolvidos em Node.js e Express, organizados por branches, com foco na criação de rotas POST, leitura de dados no corpo da requisição, validação de entradas, processamento de arrays e persistência simples em arquivo JSON.

O projeto foi desenvolvido como prática de Programação Back-End, aplicando fundamentos de APIs HTTP, middleware `express.json()`, manipulação de dados enviados via `req.body`, validação de campos e escrita de dados em arquivo utilizando o módulo nativo `fs`.

## Technical Scope

| Área | Aplicação |
|---|---|
| Runtime | Node.js |
| Framework | Express.js |
| Linguagem | JavaScript |
| Tipo de API | REST-like API |
| Método HTTP principal | POST |
| Entrada de dados | JSON via request body |
| Middleware | `express.json()` |
| Persistência | Arquivo local `.json` |
| Porta padrão | `8081` |
| Organização | Exercícios separados por branches |

## Repository Structure

```text
nodejs-express-json-file-persistence-api/
├── .gitignore
├── package.json
├── server.js
├── usuarios.json
└── README.md
```

## Branch Architecture

O repositório está dividido em branches, onde cada branch representa um exercício independente de backend.

| Branch | Objetivo técnico | Endpoint principal |
|---|---|---|
| `main` | Cadastro de usuários com validação e persistência em arquivo JSON | `POST /usuarios` |
| `exercicio-01` | Recebimento de aluno, processamento de notas e cálculo de média final | `POST /alunos` |
| `exercicio-02` | Soma de valores numéricos recebidos em um array JSON | `POST /soma` |
| `exercicio-03` | Soma de array com conversão numérica e tratamento de valores inválidos | `POST /soma` |
| `exercicio-04` | Cadastro de usuários com validação e gravação em `usuarios.json` | `POST /usuarios` |

## API Flow

```mermaid
flowchart TD
    A[Cliente HTTP] --> B[Requisição POST]
    B --> C[Express Server]
    C --> D[Middleware express.json]
    D --> E[Leitura do req.body]
    E --> F[Validação dos dados]
    F -->|Dados inválidos| G[Resposta 400 Bad Request]
    F -->|Dados válidos| H[Processamento da regra]
    H --> I[Resposta JSON]
    H --> J[Persistência em arquivo JSON]
    J --> K[Resposta 201 Created]
```

## Request Processing Pipeline

```mermaid
sequenceDiagram
    participant Client as HTTP Client
    participant Express as Express API
    participant Middleware as express.json()
    participant Route as POST Route
    participant Validation as Validation Layer
    participant File as usuarios.json

    Client->>Express: POST request with JSON body
    Express->>Middleware: Parse request body
    Middleware->>Route: Forward parsed req.body
    Route->>Validation: Validate fields and values

    alt Invalid data
        Validation-->>Client: 400 Bad Request
    else Valid data
        Validation->>File: Read and write JSON data
        File-->>Route: Persistence completed
        Route-->>Client: JSON response
    end
```

## Exercise Catalog

| Exercício | Entrada esperada | Processamento | Saída esperada |
|---|---|---|---|
| Alunos e notas | Nome e array de notas | Conversão numérica, soma e média | Média final e situação do aluno |
| Soma de array | Array de números | Validação e soma com `reduce()` | Resultado da soma |
| Soma flexível | Array com valores numéricos | Conversão com `parseFloat()` | Soma dos valores válidos |
| Cadastro de usuários | Nome, email e senha | Validação e gravação em JSON | Usuário cadastrado |

## Endpoint Matrix

| Método | Rota | Branch | Descrição |
|---|---|---|---|
| POST | `/alunos` | `exercicio-01` | Recebe nome e notas de um aluno, calcula a média e retorna a situação final |
| POST | `/soma` | `exercicio-02` | Recebe um array numérico e retorna a soma dos valores |
| POST | `/soma` | `exercicio-03` | Recebe valores em array, converte para número e soma os valores válidos |
| POST | `/usuarios` | `main` / `exercicio-04` | Recebe dados de usuário, valida campos e salva em `usuarios.json` |

## Data Validation Flow

```mermaid
flowchart LR
    A[Request Body] --> B{Campos existem?}
    B -->|Não| C[400 Bad Request]
    B -->|Sim| D{Formato válido?}
    D -->|Não| C
    D -->|Sim| E{Regra de negócio válida?}
    E -->|Não| C
    E -->|Sim| F[Processar dados]
    F --> G[Retornar JSON]
```

## Persistence Flow

```mermaid
flowchart TD
    A[Receber dados do usuário] --> B[Validar nome, email e senha]
    B --> C[Ler arquivo usuarios.json]
    C --> D[Converter conteúdo para array]
    D --> E[Adicionar novo usuário]
    E --> F[Converter array para JSON formatado]
    F --> G[Salvar arquivo atualizado]
    G --> H[Retornar status 201]
```

## Main Dependencies

| Dependência | Função no projeto |
|---|---|
| `express` | Criação do servidor HTTP e definição das rotas |
| `nodemon` | Reinicialização automática do servidor em ambiente de desenvolvimento |
| `fs` | Leitura e escrita de arquivos locais |
| `path` | Construção segura do caminho do arquivo JSON |

## Installation

Clone o repositório:

```bash
git clone https://github.com/iannxz/s1_r4_at3_pbe1.git
```

Acesse o diretório:

```bash
cd s1_r4_at3_pbe1
```

Instale as dependências:

```bash
npm install
```

Execute o servidor:

```bash
npm start
```

O servidor será iniciado em:

```text
http://localhost:8081
```

## Branch Usage

Para acessar um exercício específico, utilize `git checkout`:

```bash
git checkout exercicio-01
```

Exemplo para voltar à branch principal:

```bash
git checkout main
```

## Request Examples

### `POST /alunos`

Endpoint presente na branch `exercicio-01`.

```http
POST /alunos
Content-Type: application/json
```

Body:

```json
{
  "nome": "Iann",
  "notas": [8, 7, 9, 6]
}
```

Resposta esperada:

```json
{
  "mensagem": "notas recebidas!",
  "nome": "Iann",
  "notasRecebidas": [8, 7, 9, 6],
  "mediaFinal": 7.5,
  "situacao": "aprovado"
}
```

### `POST /soma`

Endpoint presente nas branches `exercicio-02` e `exercicio-03`.

```http
POST /soma
Content-Type: application/json
```

Body:

```json
{
  "numeros": [10, 20, 30]
}
```

Resposta esperada:

```json
{
  "mensagem": "soma realizada",
  "numerosRecebidos": [10, 20, 30],
  "resultado": 60
}
```

### `POST /usuarios`

Endpoint presente na branch `main` e na branch `exercicio-04`.

```http
POST /usuarios
Content-Type: application/json
```

Body:

```json
{
  "nome": "Iann",
  "email": "iann@email.com",
  "senha": "1234"
}
```

Resposta esperada:

```json
{
  "message": "Usuário criado com sucesso!",
  "usuario": {
    "nome": "Iann",
    "email": "iann@email.com",
    "senha": "1234"
  }
}
```

## Testing with cURL

### Create user

```bash
curl -X POST http://localhost:8081/usuarios \
  -H "Content-Type: application/json" \
  -d '{"nome":"Iann","email":"iann@email.com","senha":"1234"}'
```

### Calculate sum

```bash
curl -X POST http://localhost:8081/soma \
  -H "Content-Type: application/json" \
  -d '{"numeros":[10,20,30]}'
```

### Calculate student average

```bash
curl -X POST http://localhost:8081/alunos \
  -H "Content-Type: application/json" \
  -d '{"nome":"Iann","notas":[8,7,9,6]}'
```

## Testing with Insomnia or Postman

| Campo | Valor |
|---|---|
| Method | `POST` |
| URL | `http://localhost:8081/usuarios` |
| Body type | `JSON` |
| Header | `Content-Type: application/json` |

## HTTP Status Codes

| Status | Situação |
|---|---|
| `200 OK` | Requisição processada com sucesso |
| `201 Created` | Recurso criado com sucesso |
| `400 Bad Request` | Dados inválidos enviados pelo cliente |
| `500 Internal Server Error` | Erro interno durante o processamento |

## Core Concepts

### Express Server

O servidor é criado com Express e configurado para escutar requisições HTTP na porta `8081`.

```javascript
const express = require("express");

const app = express();
const PORT = 8081;

app.listen(PORT, () => {
  console.log(`Servidor respondendo em: http://localhost:${PORT}`);
});
```

### JSON Middleware

O middleware `express.json()` permite que a aplicação leia dados enviados no corpo da requisição em formato JSON.

```javascript
app.use(express.json());
```

### Request Body

Os dados enviados pelo cliente são acessados através de `req.body`.

```javascript
const nome = req.body.nome;
const email = req.body.email;
const senha = req.body.senha;
```

### Array Processing

Os exercícios utilizam estruturas de repetição e `reduce()` para processar arrays numéricos.

```javascript
const soma = numeros.reduce(
  (acumulador, valorAtual) => acumulador + valorAtual,
  0
);
```

### File Persistence

O cadastro de usuários utiliza leitura e escrita de arquivo JSON para simular uma persistência simples.

```javascript
await fs.writeFile(
  usuariosFilePath,
  JSON.stringify(usuarios, null, 2)
);
```

## Learning Objectives

| Competência | Descrição |
|---|---|
| Rotas POST | Criar endpoints que recebem dados pelo corpo da requisição |
| JSON Body | Manipular dados enviados em formato JSON |
| Validação | Verificar campos obrigatórios e formatos esperados |
| Arrays | Processar listas de valores usando loops e `reduce()` |
| Status HTTP | Retornar respostas adequadas com códigos de status |
| Persistência local | Salvar dados em arquivo `.json` |
| Organização por branches | Separar exercícios independentes dentro do mesmo repositório |

## Suggested Improvements

| Melhoria | Motivo |
|---|---|
| Adicionar `return` após respostas de erro | Evitar tentativa de múltiplas respostas na mesma requisição |
| Usar `await` ao ler arquivos com `fs.promises.readFile()` | Garantir leitura assíncrona correta antes do `JSON.parse()` |
| Declarar variáveis com `const` ou `let` | Evitar criação de variáveis globais implícitas |
| Validar existência de `nome`, `email` e `senha` antes de acessar `.length` | Evitar erro quando algum campo não for enviado |
| Remover armazenamento de senha em texto puro | Melhorar segurança da aplicação |
| Separar rotas, controllers e services | Melhorar organização e escalabilidade |
| Criar um arquivo `.env` para configurar porta e caminhos | Evitar valores fixos no código |
| Adicionar testes automatizados | Validar comportamento dos endpoints |
| Criar tratamento global de erros | Padronizar respostas de falha |
| Substituir arquivo JSON por banco de dados | Evoluir persistência para ambiente real |

## Security Notes

Este projeto utiliza persistência simples em arquivo JSON e armazena os dados recebidos diretamente. Para um ambiente real, seria necessário implementar práticas adicionais de segurança.

| Ponto | Recomendação |
|---|---|
| Senhas | Utilizar hash com `bcrypt` antes de salvar |
| Validação | Utilizar bibliotecas como `zod`, `joi` ou `express-validator` |
| Dados sensíveis | Nunca versionar informações reais no repositório |
| Persistência | Utilizar banco de dados adequado |
| Erros | Evitar expor detalhes internos ao cliente |

## Recommended Refactor Structure

```text
nodejs-express-json-file-persistence-api/
├── src/
│   ├── controllers/
│   │   └── userController.js
│   ├── routes/
│   │   └── userRoutes.js
│   ├── services/
│   │   └── userService.js
│   ├── database/
│   │   └── usuarios.json
│   └── server.js
├── package.json
└── README.md
```

## Refactored Architecture Proposal

```mermaid
flowchart TD
    A[HTTP Client] --> B[Routes]
    B --> C[Controller]
    C --> D[Validation]
    D --> E[Service Layer]
    E --> F[JSON File Repository]
    F --> G[usuarios.json]
    E --> H[Response Formatter]
    H --> A
```

## Project Classification

| Categoria | Informação |
|---|---|
| Tipo de projeto | Exercícios práticos de backend |
| Área | Programação Back-End |
| Linguagem principal | JavaScript |
| Runtime | Node.js |
| Framework | Express.js |
| Nível | Fundamentos |
| Foco técnico | Rotas POST, JSON body, validação e persistência local |

## Status

Projeto finalizado para fins educacionais, com foco na prática de APIs backend utilizando Node.js, Express, requisições POST, validação de dados JSON e persistência simples em arquivo local.
