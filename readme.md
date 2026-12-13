# 🚀 Portfolio API

API REST desenvolvida em **Node.js + Fastify + Prisma + PostgreSQL** para gerir todo o conteúdo do portfólio pessoal, incluindo autenticação JWT, perfil público e currículo em PDF, projetos (com rascunhos, destaques e ordenação manual), secção **Stack Tecnológico** e caixa de mensagens de contacto.

Frontend associado: [portfolio-frontend](https://github.com/tiago3milio/portfolio-frontend).

---

## ✨ Funcionalidades

### 🔐 Autenticação (`/auth`)
- Login de administrador com JWT (`Bearer` token) e hashing assíncrono com `bcrypt`
- Rate limiting nas rotas sensíveis
- Recuperação e redefinição de palavra-passe com token temporário enviado via **Resend**

### 👤 Utilizadores, Perfil Público & Currículo (`/users`)
- Perfil público (`GET /users/public`) com nome, avatar, headline, biografia (*bio* e *about*), disponibilidade, links sociais, contactos, currículo e *Stack Principal*
- Gestão da conta autenticada (`GET /users/me`, `PATCH /users/me`)
- Upload e remoção de foto de perfil no **Cloudinary** (`JPEG`, `PNG`, `WebP`)
- Upload e remoção de **Currículo (PDF)** no Cloudinary (`resource_type: "raw"`) com entrega via proxy assinado (`GET /users/public/cv`)

### 📁 Projetos (`/projects`)
- Separação entre listagem pública (`GET /projects` — apenas `PUBLISHED`) e administrativa (`GET /projects/admin` — `PUBLISHED` e `DRAFT`)
- Reordenação manual atómica (`PATCH /projects/reorder`)
- Toggle de destaque (`featured`) e estado de publicação (`status`)
- Upload e remoção de thumbnails no Cloudinary com limpeza automática ao atualizar ou eliminar

### 🧱 Stack Tecnológico (`/skills`)
- Leitura pública da secção (`GET /skills`): subtítulo, frase final e categorias ordenadas com respetivas tecnologias
- Edição de textos da secção (`PATCH /skills/section`)
- Criação, edição, remoção e reordenação de categorias e tecnologias (protegidas por JWT e validadas com Zod)
- Migração Prisma inicializada automaticamente com as 6 categorias base

### 📩 Contacto e Caixa de Mensagens (`/contact`)
- Submissão pública de mensagens (`POST /contact`) com rate limiting, persistência garantida em PostgreSQL e notificação best-effort por e-mail via **Resend**
- Caixa de entrada administrativa para listar mensagens, marcar como lida/não lida e eliminar

### 📚 Documentação Interativa
- **Swagger UI** gerado automaticamente a partir dos schemas Zod em `/docs`

---

## 🛠 Tecnologias

- **Runtime & Linguagem:** Node.js, TypeScript
- **Framework HTTP:** Fastify 5 (`@fastify/cors`, `@fastify/jwt`, `@fastify/multipart`, `@fastify/rate-limit`, `@fastify/swagger`, `@fastify/swagger-ui`)
- **Validação & Tipagem:** Zod 4, `fastify-type-provider-zod`
- **Base de Dados & ORM:** PostgreSQL, Prisma 7 (`@prisma/adapter-pg`)
- **Armazenamento de Ficheiros:** Cloudinary (imagens e PDFs)
- **E-mail:** Resend
- **Segurança:** `bcrypt`, JWT, Rate Limiting, CORS

---

## 📂 Estrutura do Projeto

```text
portfolio-backend/
├── lib/
│   └── prisma.ts                # Instância PrismaClient com adapter PostgreSQL
├── prisma/
│   ├── schema.prisma            # Modelos: User, Project, ContactMessage, SkillSection, SkillCategory
│   └── migrations/              # Histórico de migrações SQL (incluindo seed inicial de Skills)
├── src/
│   ├── errors/                  # AppError
│   ├── middlewares/             # authenticate (JWT)
│   ├── modules/
│   │   ├── auth/                # Login, forgot-password e reset-password
│   │   ├── contact/             # Formulário público e inbox admin
│   │   ├── projects/            # CRUD, status, reorder e thumbnails
│   │   ├── skills/              # Textos e categorias de Stack Tecnológico
│   │   └── users/               # Perfil público, /me, avatar e CV PDF
│   ├── plugins/                 # bcrypt, cloudinary, cors, error.handler, jwt, multipart, rate-limit, swagger
│   ├── services/                # mail.service (Resend) e upload.service (Cloudinary)
│   ├── types/                   # Tipagens auxiliares do Fastify
│   └── server.ts                # Ponto de entrada da aplicação
├── .env.example
├── prisma.config.ts
└── package.json
```

---

## ⚙️ Instalação e Arranque

```bash
git clone https://github.com/tiago3milio/portfolio-backend.git
cd portfolio-backend
npm install
```

Copie o ficheiro de exemplo e preencha as variáveis de ambiente:

```bash
cp .env.example .env
```

### 🔑 Variáveis de Ambiente

| Variável | Obrigatória | Descrição |
| --- | :---: | --- |
| `DATABASE_URL` | Sim | String de ligação PostgreSQL |
| `JWT_SECRET` | Sim | Chave secreta para assinatura dos tokens JWT |
| `PORT` | Não | Porta do servidor (default: `3000`) |
| `FRONTEND_URL` | Sim | URL do frontend (links de recuperação de password e CORS) |
| `RESEND_API_KEY` | Sim* | Chave da API Resend para envio de e-mails (*obrigatória para envio de e-mails) |
| `CONTACT_EMAIL` | Sim* | E-mail destinatário das notificações de contacto |
| `CLOUDINARY_CLOUD_NAME` | Sim* | Nome da cloud Cloudinary (*obrigatório para uploads) |
| `CLOUDINARY_API_KEY` | Sim* | API Key do Cloudinary |
| `CLOUDINARY_API_SECRET` | Sim* | API Secret do Cloudinary |

### 🗄 Base de Dados (Prisma)

```bash
# Gerar o Prisma Client
npx prisma generate

# Aplicar as migrações em desenvolvimento
npx prisma migrate dev

# Ou aplicar migrações já existentes (produção / CI)
npx prisma migrate deploy
```

### ▶️ Executar

```bash
# Desenvolvimento (com hot-reload via tsx)
npm run dev

# Build de produção (prisma generate + migrate deploy + tsc)
npm run build
npm start
```

Depois de arrancar, a documentação Swagger fica disponível em:

```text
http://localhost:3000/docs
```

---

## 🔐 Autenticação

As rotas marcadas com 🔒 exigem o cabeçalho:

```http
Authorization: Bearer <token_jwt>
```

---

## 📌 Endpoints

### Auth (`/auth`)

| Método | Endpoint | Acesso | Descrição |
| --- | --- | :---: | --- |
| `POST` | `/auth/login` | Público | Autentica administrador e devolve JWT |
| `POST` | `/auth/forgot-password` | Público | Envia e-mail com link de recuperação |
| `PATCH` | `/auth/reset-password` | Público | Redefine a palavra-passe com token válido |

### Users (`/users`)

| Método | Endpoint | Acesso | Descrição |
| --- | --- | :---: | --- |
| `POST` | `/users` | Público | Cria utilizador (rate-limited) |
| `GET` | `/users/public` | Público | Obtém perfil público para o portfólio |
| `GET` | `/users/public/cv` | Público | Abre (`inline`) ou descarrega (`?download=1`) o CV em PDF |
| `GET` | `/users/me` | 🔒 Admin | Obtém dados completos da conta autenticada |
| `PATCH` | `/users/me` | 🔒 Admin | Atualiza perfil, bio, disponibilidade, links, CV URL e stack principal |
| `PATCH` | `/users/upload/avatar` | 🔒 Admin | Faz upload da foto de perfil (`JPG`, `PNG`, `WebP`) |
| `DELETE` | `/users/delete/avatar` | 🔒 Admin | Remove a foto de perfil |
| `PATCH` | `/users/upload/cv` | 🔒 Admin | Faz upload do currículo em `PDF` (até 10 MB) |
| `DELETE` | `/users/delete/cv` | 🔒 Admin | Remove o currículo |
| `DELETE` | `/users/:id?` | 🔒 Admin | Elimina a conta autenticada |

### Projects (`/projects`)

| Método | Endpoint | Acesso | Descrição |
| --- | --- | :---: | --- |
| `GET` | `/projects` | Público | Lista projetos publicados (`PUBLISHED`) ordenados por `order` |
| `GET` | `/projects/admin` | 🔒 Admin | Lista todos os projetos (publicados e rascunhos) ordenados |
| `GET` | `/projects/:id` | Público | Obtém detalhes de um projeto por ID |
| `POST` | `/projects` | 🔒 Admin | Cria novo projeto (`DRAFT` ou `PUBLISHED`) |
| `PATCH` | `/projects/update/:id` | 🔒 Admin | Atualiza campos, estado ou destaque de um projeto |
| `PATCH` | `/projects/reorder` | 🔒 Admin | Reordena projetos (`{ orderedIds: string[] }`) |
| `PATCH` | `/projects/upload/:id` | 🔒 Admin | Faz upload da thumbnail do projeto |
| `DELETE` | `/projects/remove/:id` | 🔒 Admin | Remove a thumbnail do projeto |
| `DELETE` | `/projects/delete/:id` | 🔒 Admin | Elimina projeto e limpa a thumbnail associada |

### Skills (`/skills`)

| Método | Endpoint | Acesso | Descrição |
| --- | --- | :---: | --- |
| `GET` | `/skills` | Público | Obtém subtítulo, frase final e categorias de competências ordenadas |
| `PATCH` | `/skills/section` | 🔒 Admin | Atualiza subtítulo e frase final da secção |
| `POST` | `/skills/categories` | 🔒 Admin | Cria nova categoria de competências |
| `PATCH` | `/skills/categories/reorder` | 🔒 Admin | Reordena categorias (`{ orderedIds: string[] }`) |
| `PATCH` | `/skills/categories/:id` | 🔒 Admin | Atualiza título e/ou lista/ordem de tecnologias de uma categoria |
| `DELETE` | `/skills/categories/:id` | 🔒 Admin | Remove uma categoria |

### Contact (`/contact`)

| Método | Endpoint | Acesso | Descrição |
| --- | --- | :---: | --- |
| `POST` | `/contact` | Público | Envia e guarda mensagem de contacto na base de dados (rate-limited) |
| `GET` | `/contact` | 🔒 Admin | Lista mensagens recebidas (mais recentes primeiro) |
| `PATCH` | `/contact/:id/read` | 🔒 Admin | Marca mensagem como lida ou não lida (`{ read: boolean }`) |
| `DELETE` | `/contact/:id` | 🔒 Admin | Elimina uma mensagem |

---

## 👨‍💻 Autor

**Tiago Santos**
- LinkedIn: https://linkedin.com/in/tiago-santos-lk
- GitHub: https://github.com/tiago3milio
