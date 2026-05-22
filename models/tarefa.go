package models

import "fmt"

type Tarefa struct {
	ID        uint64 `gorm:"primary_key;auto_increment" json:"id"`
	Titulo    string `gorm:"size:255" json:"titulo"`
	Concluida bool   `gorm:"default:false" json:"concluida"`
}
