package main

import (
	"log"
	"toDoApi/database"
	"toDoApi/handlers"

	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/cors"
)

func main() {
	err := database.Conectar()
	if err != nil {
		log.Fatal("Erro ao conectar.", err)
	}

	log.Println("Banco conectado!.")

	app := fiber.New()

	app.Use(cors.New(cors.Config{
		AllowOrigins: "http://localhost:3001", // React roda aqui
		AllowMethods: "GET,POST,PUT,DELETE",
		AllowHeaders: "Content-Type",
	}))

	app.Get("/api/tarefas", handlers.ListarTarefa)
	app.Get("/api/tarefas/:id", handlers.BuscarTarefa)
	app.Post("/api/tarefas", handlers.CriarTarefa)
	app.Put("/api/tarefas/:id/concluir", handlers.ConcluirTarefa)
	app.Delete("/api/tarefas/:id", handlers.DeletarTarefa)

	log.Fatal(app.Listen(":3000"))
}
