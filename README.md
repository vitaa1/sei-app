# SEI — Sistema Eletrônico de Informações

Aplicação de gestão de processos baseada no SEI, desenvolvida com Next.js + PostgreSQL, rodando via Docker no WSL.

---

## 🛠 Stack

| Tecnologia       | Versão         |
|-----------------|----------------|
| Node.js          | 18.20.8        |
| Next.js          | 13.1.6         |
| React            | 18.2.0         |
| PostgreSQL       | 16.0-alpine    |
| node-pg-migrate  | 6.2.2          |
| dotenv           | 16.4.4         |
| Jest             | 29.6.2         |
| Prettier         | 3.8.1          |

---

## 🚀 Subindo o ambiente

### 1. Pré-requisitos
- WSL2 com Ubuntu
- Docker Desktop com integração WSL habilitada

### 2. Configurar variáveis de ambiente

```bash
cp .env.example .env.development
# Edite o arquivo .env.development com suas credenciais
```

### 3. Subir os containers

```bash
docker-compose up -d
```

### 4. Rodar as migrations

```bash
# Dentro do container web:
docker-compose exec web npm run migrations:up

# Ou localmente (com banco exposto na porta 5432):
npm run migrations:up
```

### 5. Acessar a aplicação

- App: http://localhost:3000
- API Status: http://localhost:3000/api/v1/status

---

## 🧪 Testes

```bash
# Todos os testes
npm test

# Watch mode
npm run test:watch
```

---

## 📂 Estrutura de pastas

```
root/
├── pages/             # Rotas Next.js (UI + API)
│   ├── index.js       # Página inicial
│   └── api/v1/        # Endpoints REST
├── models/            # Lógica de negócio e acesso a dados
│   ├── users.js
│   ├── content.js
│   └── password.js
├── infra/             # Infraestrutura
│   ├── database.js    # Cliente PostgreSQL
│   ├── migrations/    # Scripts de migration
│   └── provisioning/  # Configurações por ambiente
│       ├── staging/
│       └── production/
└── tests/             # Testes automatizados
```

---

## 📋 Comandos úteis

```bash
# Criar nova migration
npm run migrations:create -- nome-da-migration

# Reverter última migration
npm run migrations:down

# Formatar código
npm run format

# Ver logs do banco
docker-compose logs -f database
```
