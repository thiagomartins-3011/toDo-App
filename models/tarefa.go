package models

import "fmt"

type Tarefa struct {
	ID        uint64 `gorm:"primary_key;auto_increment" json:"id"`
	Titulo    string `gorm:"size:255" json:"titulo"`
	Concluida bool   `gorm:"default:false" json:"concluida"`
}

func (t *Tarefa) Resumo() string {
	aux := "Incompleta"
	if t.Concluida == true {
		aux = "Concluida"
	}
	return fmt.Sprintf("Tarefa: %s \nStatus: %s \n", t.Titulo, aux)
}
