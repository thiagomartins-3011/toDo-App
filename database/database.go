package database

import (
	"toDoApi/models"

	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

var DB *gorm.DB

func Conectar() error {
	dsn := "host=localhost user=postgres password=admin dbname=toDoApiDB port=5432"
	var err error
	DB, err = gorm.Open(postgres.Open(dsn), &gorm.Config{})
	if err != nil {
		return err
	}
	DB.AutoMigrate(&models.Tarefa{})
	return nil
}
