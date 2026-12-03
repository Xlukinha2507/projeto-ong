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
- JSON Web Token (JWT)
- bcryptjs
- Git e GitHub

## Funcionalidades

- Login de usuários com autenticação JWT.
- Proteção das rotas da API por token.
- Logout do sistema.
- Cadastro, edição, listagem e exclusão de doadores.
- Listagem de itens disponíveis.
- Registro de doações com vários itens.
- Listagem e consulta de doações registradas.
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
JWT_SECRET=uma_chave_secreta_segura
JWT_EXPIRES_IN=8h
```

Substitua os valores de acordo com a configuração do seu ambiente.

**Importante:** não compartilhe o arquivo `.env`, pois ele contém informações de acesso e segurança.

### 5. Iniciar a API

No primeiro terminal, execute:

```bash
node --env-file=.env server/index.js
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

## Usuário para demonstração

Utilize as seguintes credenciais para acessar o sistema:

- **E-mail:** voluntario@exemplo.com
- **Senha:** conectadoa123

## Rotas da API

### Autenticação

- `POST /api/auth/login` — realiza o login e retorna um token JWT.

### Doadores

- `GET /api/doadores` — lista os doadores.
- `POST /api/doadores` — cadastra um doador.
- `PUT /api/doadores/:id` — atualiza um doador.
- `DELETE /api/doadores/:id` — exclui um doador.

### Itens

- `GET /api/itens` — lista os itens disponíveis.

### Doações

- `GET /api/doacoes` — lista as doações registradas.
- `GET /api/doacoes/:id` — consulta uma doação específica.
- `POST /api/doacoes` — registra uma nova doação.

### Saúde da API

- `GET /api/health` — verifica o funcionamento da API e da conexão com o banco de dados.

**Observação:** as rotas protegidas exigem autenticação por meio do cabeçalho `Authorization: Bearer TOKEN`.

## Compilação para produção

Para verificar a compilação do frontend, execute:

```bash
pnpm build
```

Os arquivos de produção serão gerados na pasta `dist`.

## Autor

Lucas Henrique Florêncio Silva

Projeto acadêmico desenvolvido para a Unimar.