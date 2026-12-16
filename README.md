# Educa Flow API

API REST desenvolvida como laboratório de backend para explorar, de forma incremental, a construção de serviços para uma plataforma educacional. O projeto reúne autenticação, autorização por papéis, persistência relacional e organização em camadas com TypeScript, Express, Prisma e PostgreSQL.

## Objetivos do laboratório

- Implementar autenticação com email e senha e emissão de JWTs.
- Trabalhar com access tokens e refresh tokens, incluindo renovação e revogação de sessões.
- Aplicar autorização baseada em papéis (RBAC) e distinguir autenticação de autorização.
- Validar dados de entrada e tratar erros HTTP de forma consistente.
- Organizar a aplicação em controllers, services e repositories, com interfaces para acesso a dados.
- Modelar usuários, cursos, matrículas e sessões no PostgreSQL usando Prisma.

## Tecnologias

- Node.js, TypeScript e Express
- PostgreSQL e Prisma ORM
- JSON Web Tokens (`jsonwebtoken`)
- Zod para validação dos dados recebidos
- bcrypt para hashing e comparação de senhas
- Docker Compose para executar o PostgreSQL localmente

## Requisitos

- Node.js e Yarn
- Docker com Docker Compose
- Um arquivo `.env` na raiz do projeto com as variáveis abaixo:

```env
DATABASE_URL="postgresql://postgres:zxc123@localhost:5436/educa-flow-node?schema=public"
JWT_SECRET="substitua-por-um-segredo-local-forte"
```

O endereço do banco corresponde ao serviço PostgreSQL definido em `docker-compose.yml`. Use um segredo próprio em cada ambiente e não o versione.

## Executar localmente

```bash
docker compose up -d
yarn install
yarn prisma generate
yarn prisma migrate deploy
yarn dev
```

A API inicia em `http://localhost:3000`. A rota `GET /` retorna uma resposta simples para indicar que o servidor está ativo.

Para gerar e aplicar uma nova migração durante o desenvolvimento, use `yarn prisma migrate dev --name nome_da_migracao`.

## Autenticação e autorização

O login emite um access token com validade de 15 minutos e um refresh token com validade de 7 dias. Os refresh tokens são registrados no banco para permitir verificar o estado da sessão, rotacionar o token durante a renovação e revogá-lo no logout.

Rotas protegidas recebem o access token no cabeçalho:

```http
Authorization: Bearer <access-token>
```

O middleware de autenticação valida o JWT e disponibiliza o identificador e o papel do usuário para a requisição. O middleware de autorização verifica se esse papel está permitido na rota. Assim, autenticação responde “quem está fazendo a requisição?” e autorização responde “o que esse usuário pode fazer?”.

Os papéis definidos são `STUDENT`, `TEACHER` e `ADMIN`. Atualmente, as rotas de criação de usuários, cursos e matrículas exigem `ADMIN`. A emissão dos papéis de acesso é um tema de estudo deste laboratório; em uma implantação real, a atribuição de privilégios precisa ser protegida por regras de provisionamento confiáveis.

## Documentação da API

A referência completa das rotas, parâmetros, modelos de requisição e resposta e códigos HTTP está disponível na interface Swagger em [`/api-docs`](http://localhost:3000/api-docs). Use essa documentação interativa para explorar e executar as operações da API.

## Organização do código

```text
src/
  modules/
    auth/          autenticação, refresh tokens e logout
    users/         operações de usuários
    courses/       operações de cursos
    enrollments/   operações de matrículas
    shared/        middlewares e tipos compartilhados
  routes/          composição das rotas da API
prisma/
  schema.prisma    modelos e relações do banco
  migrations/      histórico de migrações
```

Cada módulo separa, em geral, a camada HTTP (controllers), as regras de negócio (services) e o acesso a dados (repositories). As interfaces de repositório ajudam a manter as regras de negócio independentes da implementação Prisma.

## Scripts

- `yarn dev`: inicia o servidor em modo de desenvolvimento com recarga automática.
- `yarn build`: compila o TypeScript para `dist/`.
- `yarn start`: inicia a aplicação compilada.

## Escopo atual

Este projeto é um laboratório em evolução. O conjunto atual de rotas cobre criação de usuários, cursos e matrículas, mas ainda não inclui operações de consulta, atualização ou exclusão desses recursos. As regras de autorização também estão em desenvolvimento: embora os papéis `STUDENT` e `TEACHER` estejam definidos, as operações existentes que exigem autenticação estão restritas a `ADMIN`.
