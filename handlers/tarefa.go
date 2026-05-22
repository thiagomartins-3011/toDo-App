package handlers

import (
	"toDoApi/database"
	"toDoApi/models"

	"github.com/gofiber/fiber/v2"
)

func ListarTarefa(c *fiber.Ctx) error {
	tarefas := []models.Tarefa{}
	database.DB.Find(&tarefas)
	return c.JSON(tarefas)
}

func BuscarTarefa(c *fiber.Ctx) error {
	id := c.Params("id")
	tarefa := models.Tarefa{}
	result := database.DB.First(&tarefa, id)
	if result.Error != nil {
		return c.Status(404).JSON(fiber.Map{
			"erro": "tarefa não encontrada",
		})
	}
	return c.JSON(tarefa)
}

func CriarTarefa(c *fiber.Ctx) error {
	tarefa := models.Tarefa{}
	err := c.BodyParser(&tarefa)
	if err != nil {
		return c.Status(400).JSON(fiber.Map{
			"erro": "dados inválidos",
		})
	}
	database.DB.Create(&tarefa)
	return c.Status(201).JSON(tarefa)
}

func ConcluirTarefa(c *fiber.Ctx) error {
	id := c.Params("id")
	tarefa := models.Tarefa{}
	result := database.DB.First(&tarefa, id)
	if result.Error != nil {
		return c.Status(404).JSON(fiber.Map{
			"erro": "dados invalidos",
		})
	}
	database.DB.Model(&tarefa).Update("Concluida", true)

	return c.Status(200).JSON(tarefa)
}

func DeletarTarefa(c *fiber.Ctx) error {
	id := c.Params("id")
	tarefa := models.Tarefa{}
	result := database.DB.First(&tarefa, id)
	if result.Error != nil {
		return c.Status(404).JSON(fiber.Map{
			"erro": "tarefa não encontrada",
		})
	}
	database.DB.Delete(&tarefa)
	return c.Status(200).JSON(fiber.Map{
		"sucesso": "tarefa apagada",
	})
}
