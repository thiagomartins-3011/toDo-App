# 📝 ToDo API - Lista de Afazeres

Uma aplicação completa de lista de tarefas com backend em Go (GORM + Fiber) e frontend em React.

## 🚀 Tecnologias Utilizadas

### Backend
- **Go** - Linguagem principal
- **Gofiber/Fiber** - Framework web
- **GORM** - ORM para banco de dados
- **PostgreSQL** - Banco de dados relacional

### Frontend
- **React** - Biblioteca para interface
- **Axios** - Cliente HTTP
- **CSS** - Estilização

## 📋 Pré-requisitos

Antes de começar, você precisa ter instalado:

- [Go](https://go.dev/dl/) (versão 1.21 ou superior)
- [PostgreSQL](https://www.postgresql.org/download/) (versão 15 ou superior)
- [Node.js](https://nodejs.org/) (versão 18 ou superior)
- [Git](https://git-scm.com/)

## 🔧 Configuração do Banco de Dados

1. Abra o pgAdmin ou terminal do PostgreSQL
2. Crie o banco de dados:

```sql
CREATE DATABASE toDoApiDB;

    As configurações de conexão padrão são:

        Host: localhost

        Porta: 5432

        Usuário: postgres

        Senha: admin

        Banco: toDoApiDB

    ⚠️ Importante: Se suas configurações forem diferentes, ajuste a string de conexão no arquivo database/database.go

🚀 Como Executar o Projeto
Passo 1: Clone o repositório
bash

git clone https://github.com/seu-usuario/todo-api.git
cd todo-api

Passo 2: Execute o Backend (Go)

Abra o primeiro terminal (Terminal 1):
bash

# Entre na pasta do projeto
cd todo-api

# Instale as dependências (apenas na primeira vez)
go mod tidy

# Execute o servidor
go run main.go

O que esperar:

    O backend iniciará em http://localhost:3000

    Você verá a mensagem: Conectado ao banco de dados com sucesso!

    O terminal ficará rodando o servidor

    ⚠️ Importante: Mantenha este terminal aberto e rodando!

Passo 3: Execute o Frontend (React)

Abra um segundo terminal (Terminal 2):
bash

# Entre na pasta do frontend
cd todo-api/frontend

# Instale as dependências (apenas na primeira vez)
npm install

# Execute o React
npm start

O que esperar:

    O frontend iniciará em http://localhost:3001

    O navegador abrirá automaticamente com a interface da aplicação

    ⚠️ Importante: Mantenha este terminal aberto e rodando também!

Passo 4: Use a aplicação

Com os dois terminais rodando simultaneamente:

    Backend: http://localhost:3000 (API)

    Frontend: http://localhost:3001 (interface)

Agora você pode adicionar, concluir e deletar tarefas diretamente pela interface web.
📌 Endpoints da API
Método	Endpoint	Descrição
GET	/api/tarefas	Lista todas as tarefas
GET	/api/tarefas/:id	Busca uma tarefa específica
POST	/api/tarefas	Cria uma nova tarefa
PUT	/api/tarefas/:id/concluir	Marca uma tarefa como concluída
DELETE	/api/tarefas/:id	Remove uma tarefa
Exemplo de requisição para criar uma tarefa:
bash

curl -X POST http://localhost:3000/api/tarefas \
  -H "Content-Type: application/json" \
  -d '{"titulo":"Estudar Go"}'

🎨 Funcionalidades
Backend

    ✅ CRUD completo de tarefas

    ✅ Persistência em PostgreSQL

    ✅ Validação básica de dados

    ✅ Tratamento de erros

Frontend

    ✅ Listar todas as tarefas

    ✅ Adicionar nova tarefa

    ✅ Marcar tarefa como concluída

    ✅ Deletar tarefa

    ✅ Interface responsiva

    ✅ Feedback visual de ações

📁 Estrutura do Projeto
text

todo-api/
├── database/
│   └── database.go          # Configuração do banco de dados
├── handlers/
│   └── tarefa.go            # Controladores da API
├── models/
│   └── tarefa.go            # Modelo de dados
├── frontend/
│   ├── src/
│   │   ├── App.js           # Componente principal React
│   │   └── App.css          # Estilos da aplicação
│   └── package.json         # Dependências do frontend
├── main.go                   # Ponto de entrada da API
├── go.mod                    # Dependências Go
└── README.md                 # Este arquivo

🧪 Testando a API
PowerShell (Windows):
powershell

# Listar tarefas
Invoke-RestMethod -Uri "http://localhost:3000/api/tarefas"

# Criar tarefa
$body = @{titulo="Minha tarefa"} | ConvertTo-Json
Invoke-RestMethod -Uri "http://localhost:3000/api/tarefas" -Method POST -Body $body -ContentType "application/json"

Linux/Mac:
bash

# Listar tarefas
curl http://localhost:3000/api/tarefas

# Criar tarefa
curl -X POST http://localhost:3000/api/tarefas \
  -H "Content-Type: application/json" \
  -d '{"titulo":"Minha tarefa"}'

🔄 Possíveis Problemas e Soluções
1. Erro de conexão com o banco de dados

Solução: Verifique se o PostgreSQL está rodando e se as credenciais estão corretas no database/database.go
2. Porta 3000 já está em uso

Solução: Altere a porta no main.go:
go

log.Fatal(app.Listen(":3001"))  // Mude para outra porta

3. CORS error no frontend

Solução: Certifique-se de que o middleware CORS está configurado no backend (já incluído no código)
4. React não conecta com o backend

Solução: Verifique se o backend está rodando em http://localhost:3000 e se o CORS está configurado
5. "go: command not found"

Solução: O Go não está instalado ou não está no PATH. Instale o Go e reinicie o terminal.
6. "npm: command not found"

Solução: O Node.js não está instalado. Instale o Node.js e reinicie o terminal.
📝 Comandos Úteis
Backend
bash

# Rodar o servidor
go run main.go

# Build do binário
go build -o todo-api

# Rodar o binário
./todo-api  # Linux/Mac
todo-api.exe  # Windows

Frontend
bash

# Instalar dependências
npm install

# Rodar em desenvolvimento
npm start

# Build para produção
npm run build