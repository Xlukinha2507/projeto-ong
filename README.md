# Projeto Mãos que Ajudam

Projeto desenvolvido para a atividade de extensão PIE II do curso de Análise e Desenvolvimento de Sistemas da Unimar.

## Sobre o projeto

O Projeto Mãos que Ajudam é uma ONG fictícia que tem como objetivo promover a inclusão social e melhorar a qualidade de vida de famílias em situação de vulnerabilidade.

## Objetivo

Promover ações solidárias, arrecadação de alimentos, doação de roupas e apoio à comunidade.

## Tecnologias utilizadas

- Vite+
- JavaScript
- Node.js
- Express
- MySQL
- HTML
- CSS
- Git e GitHub

## Funcionalidades

- Cadastro, edição, listagem e exclusão de doadores.
- Listagem de itens disponíveis.
- Registro de doações com vários itens.
- Listagem das doações registradas.
- Integração entre frontend, API e banco de dados.

## Como executar o projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/Xlukinha2507/projeto-ong.git

cd projeto-ong
```

### 2. Instalar as dependências

```bash
pnpm install
```

### 3. Configurar o banco de dados

No MySQL Workbench, abra e execute os arquivos SQL na seguinte ordem:

1. `database/schema.sql`
2. `database/seed.sql`

O primeiro arquivo cria o banco de dados e suas tabelas. O segundo cadastra categorias e itens iniciais para demonstração.

**Atenção:** o arquivo `schema.sql` recria o banco de dados e apaga os dados anteriores.

### 4. Configurar as variáveis de ambiente

Copie o arquivo `.env.example` para `.env` e configure os dados de acesso ao MySQL.

Exemplo:

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=maos_que_ajudam
```

Substitua `sua_senha` pela senha configurada no MySQL.

### 5. Iniciar a API

No primeiro terminal:

```bash
pnpm run api
```

A API ficará disponível em:

`http://localhost:3000`

### 6. Iniciar o frontend

Abra um segundo terminal na pasta do projeto e execute:

```bash
pnpm dev
```

Acesse no navegador:

`http://localhost:5173`

## Rotas da API

- `GET /api/health` — verifica o funcionamento da API e do banco de dados.
- `GET /api/doadores` — lista os doadores.
- `POST /api/doadores` — cadastra um doador.
- `PUT /api/doadores/:id` — atualiza um doador.
- `DELETE /api/doadores/:id` — exclui um doador.
- `GET /api/itens` — lista os itens disponíveis.
- `GET /api/doacoes` — lista as doações registradas.
- `POST /api/doacoes` — registra uma nova doação.

## Observações

O sistema não possui autenticação de usuários nesta versão.

## Autor

Lucas Henrique Florêncio Silva

Projeto acadêmico desenvolvido para a Unimar.