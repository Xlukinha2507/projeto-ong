
# Projeto Mãos que Ajudam

Projeto desenvolvido para a atividade de extensão da Unimar.

## Sobre o projeto

O Projeto Mãos que Ajudam é uma ONG fictícia que tem como objetivo promover inclusão social e melhorar a qualidade de vida de famílias em situação de vulnerabilidade.

## Objetivo

Promover ações solidárias, arrecadação de alimentos, doação de roupas e apoio à comunidade.

## Tecnologias utilizadas

- Vite+
- JavaScript
- Node.js
- Express
- HTML
- CSS
- Git e GitHub

## Como executar o projeto

### 1. Instalar as dependências

```bash
pnpm install
```

### 2. Configurar o ambiente

Copie o arquivo `.env.example` para `.env`.

Configure:

```env
PORT=3000
```

### 3. Iniciar a API

```bash
pnpm run api
```

### 4. Iniciar o frontend

Em outro terminal:

```bash
pnpm dev
```

Acesse: http://localhost:5173

## Rota da API

GET `/api/health`

Retorna o status de funcionamento da API.

## Autor

Projeto acadêmico desenvolvido para a Unimar.
## Integração Frontend e API

O frontend utiliza a função fetch() para consultar
a rota GET /api/health.

O Vite utiliza um proxy para encaminhar as requisições
/api para o servidor Express na porta 3000.

O status da API é exibido automaticamente na página inicial.