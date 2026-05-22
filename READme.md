# 📝 ToDo API - Task List

A complete task list application with backend in Go (GORM + Fiber) and frontend in React.

## 🚀 Technologies Used

### Backend
- **Go** - Main language
- **Gofiber/Fiber** - Web framework
- **GORM** - Database ORM
- **PostgreSQL** - Relational database

### Frontend
- **React** - UI library
- **Axios** - HTTP client
- **CSS** - Styling

## 📋 Prerequisites

Before starting, you need to have installed:

- [Go](https://go.dev/dl/) (version 1.21 or higher)
- [PostgreSQL](https://www.postgresql.org/download/) (version 15 or higher)
- [Node.js](https://nodejs.org/) (version 18 or higher)
- [Git](https://git-scm.com/)

## 🔧 Database Setup

1. Open pgAdmin or PostgreSQL terminal
2. Create the database:

```sql
CREATE DATABASE toDoApiDB;

    Default connection settings:

        Host: localhost

        Port: 5432

        User: postgres

        Password: admin

        Database: toDoApiDB

    ⚠️ Important: If your settings are different, adjust the connection string in the database/database.go file

🚀 How to Run the Project
Step 1: Clone the repository
bash

git clone https://github.com/your-username/todo-api.git
cd todo-api

Step 2: Run the Backend (Go)

Open the first terminal (Terminal 1):
bash

# Enter the project folder
cd todo-api

# Install dependencies (first time only)
go mod tidy

# Run the server
go run main.go

What to expect:

    The backend will start at http://localhost:3000

    You will see the message: Connected to database successfully!

    The terminal will keep running the server

    ⚠️ Important: Keep this terminal open and running!

Step 3: Run the Frontend (React)

Open a second terminal (Terminal 2):
bash

# Enter the frontend folder
cd todo-api/frontend

# Install dependencies (first time only)
npm install

# Run React
npm start

What to expect:

    The frontend will start at http://localhost:3001

    The browser will automatically open with the application interface

    ⚠️ Important: Keep this terminal open and running as well!

Step 4: Use the application

With both terminals running simultaneously:

    Backend: http://localhost:3000 (API)

    Frontend: http://localhost:3001 (interface)

Now you can add, complete, and delete tasks directly through the web interface.
📌 API Endpoints
Method	Endpoint	Description
GET	/api/tarefas	List all tasks
GET	/api/tarefas/:id	Get a specific task
POST	/api/tarefas	Create a new task
PUT	/api/tarefas/:id/concluir	Mark a task as completed
DELETE	/api/tarefas/:id	Delete a task
Example request to create a task:
bash

curl -X POST http://localhost:3000/api/tarefas \
  -H "Content-Type: application/json" \
  -d '{"titulo":"Study Go"}'

🎨 Features
Backend

    ✅ Complete CRUD operations

    ✅ PostgreSQL persistence

    ✅ Basic data validation

    ✅ Error handling

Frontend

    ✅ List all tasks

    ✅ Add new task

    ✅ Mark task as completed

    ✅ Delete task

    ✅ Responsive interface

    ✅ Visual feedback on actions

📁 Project Structure
text

todo-api/
├── database/
│   └── database.go          # Database configuration
├── handlers/
│   └── tarefa.go            # API controllers
├── models/
│   └── tarefa.go            # Data model
├── frontend/
│   ├── src/
│   │   ├── App.js           # Main React component
│   │   └── App.css          # Application styles
│   └── package.json         # Frontend dependencies
├── main.go                   # API entry point
├── go.mod                    # Go dependencies
└── README.md                 # This file

🧪 Testing the API
PowerShell (Windows):
powershell

# List tasks
Invoke-RestMethod -Uri "http://localhost:3000/api/tarefas"

# Create task
$body = @{titulo="My task"} | ConvertTo-Json
Invoke-RestMethod -Uri "http://localhost:3000/api/tarefas" -Method POST -Body $body -ContentType "application/json"

Linux/Mac:
bash

# List tasks
curl http://localhost:3000/api/tarefas

# Create task
curl -X POST http://localhost:3000/api/tarefas \
  -H "Content-Type: application/json" \
  -d '{"titulo":"My task"}'

🔄 Possible Issues and Solutions
1. Database connection error

Solution: Check if PostgreSQL is running and if credentials are correct in database/database.go
2. Port 3000 already in use

Solution: Change the port in main.go:
go

log.Fatal(app.Listen(":3001"))  // Change to another port

3. CORS error on frontend

Solution: Make sure the CORS middleware is configured in the backend (already included in the code)
4. React doesnt connect to backend

Solution: Check if the backend is running at http://localhost:3000 and if CORS is configured
5. "go: command not found"

Solution: Go is not installed or not in PATH. Install Go and restart the terminal.
6. "npm: command not found"

Solution: Node.js is not installed. Install Node.js and restart the terminal.
📝 Useful Commands
Backend
bash

# Run the server
go run main.go

# Build the binary
go build -o todo-api

# Run the binary
./todo-api  # Linux/Mac
todo-api.exe  # Windows

Frontend
bash

# Install dependencies
npm install

# Run in development mode
npm start

# Build for production
npm run build