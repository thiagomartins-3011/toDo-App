// Importações necessárias
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

// Este é o componente principal do app
function App() {
  // ESTADOS - são variáveis que quando mudam, a tela atualiza automaticamente
  
  // listaTarefas: array que guarda todas as tarefas
  // setListaTarefas: função para modificar listaTarefas
  const [listaTarefas, setListaTarefas] = useState([]);
  
  // novaTarefa: texto do input
  // setNovaTarefa: função para modificar o texto
  const [novaTarefa, setNovaTarefa] = useState('');
  
  // carregando: true quando está buscando dados
  // setCarregando: função para mudar o estado
  const [carregando, setCarregando] = useState(false);
  
  // URL da sua API Go (backend)
  const API_URL = 'http://localhost:3000/api/tarefas';

  // useEffect: executa esta função quando o componente carrega
  useEffect(() => {
    carregarTarefas();
  }, []); // O [] vazio significa "executa apenas uma vez"

  // FUNÇÃO 1: Buscar todas as tarefas do backend
  async function carregarTarefas() {
    setCarregando(true); // mostra mensagem de carregando
    try {
      // Faz uma requisição GET para sua API Go
      const resposta = await axios.get(API_URL);
      
      // Atualiza o estado com as tarefas recebidas
      setListaTarefas(resposta.data);
    } catch (erro) {
      console.error('Erro ao carregar:', erro);
      alert('Erro ao carregar tarefas');
    } finally {
      setCarregando(false); // termina carregamento
    }
  }

  // FUNÇÃO 2: Criar nova tarefa
  async function criarTarefa(evento) {
    evento.preventDefault(); // impede o formulário de recarregar a página
    
    if (!novaTarefa.trim()) {
      alert('Digite um título para a tarefa');
      return;
    }
    
    try {
      // Faz uma requisição POST para criar tarefa
      const resposta = await axios.post(API_URL, {
        titulo: novaTarefa
      });
      
      // Adiciona a nova tarefa à lista existente
      setListaTarefas([...listaTarefas, resposta.data]);
      
      // Limpa o campo de texto
      setNovaTarefa('');
    } catch (erro) {
      console.error('Erro ao criar:', erro);
      alert('Erro ao criar tarefa');
    }
  }

  // FUNÇÃO 3: Marcar tarefa como concluída
  async function concluirTarefa(id) {
    try {
      // PUT para a rota /concluir
      await axios.put(`${API_URL}/${id}/concluir`);
      
      // Atualiza a lista local (muda o status da tarefa)
      const tarefasAtualizadas = listaTarefas.map(tarefa => {
        if (tarefa.id === id) {
          return { ...tarefa, concluida: true };
        }
        return tarefa;
      });
      
      setListaTarefas(tarefasAtualizadas);
    } catch (erro) {
      console.error('Erro ao concluir:', erro);
      alert('Erro ao concluir tarefa');
    }
  }

  // FUNÇÃO 4: Deletar tarefa
  async function deletarTarefa(id) {
    if (!window.confirm('Tem certeza que quer deletar esta tarefa?')) {
      return;
    }
    
    try {
      // Requisição DELETE
      await axios.delete(`${API_URL}/${id}`);
      
      // Remove a tarefa da lista
      const tarefasFiltradas = listaTarefas.filter(tarefa => tarefa.id !== id);
      setListaTarefas(tarefasFiltradas);
    } catch (erro) {
      console.error('Erro ao deletar:', erro);
      alert('Erro ao deletar tarefa');
    }
  }

  // O que vai ser mostrado na tela (JSX)
  return (
    <div className="App">
      <div className="container">
        <h1>📋 Lista de Afazeres</h1>
        
        {/* FORMULÁRIO PARA CRIAR TAREFA */}
        <form onSubmit={criarTarefa} className="form-group">
          <input
            type="text"
            placeholder="Digite uma nova tarefa..."
            value={novaTarefa}
            onChange={(e) => setNovaTarefa(e.target.value)}
          />
          <button type="submit">Adicionar</button>
        </form>
        
        {/* LISTA DE TAREFAS */}
        {carregando ? (
          <p>Carregando...</p>
        ) : (
          <div className="lista-tarefas">
            {listaTarefas.length === 0 ? (
              <p className="vazio">Nenhuma tarefa cadastrada</p>
            ) : (
              listaTarefas.map((tarefa) => (
                <div key={tarefa.id} className="tarefa-item">
                  <div className="tarefa-info">
                    <span className={tarefa.concluida ? 'concluida' : ''}>
                      {tarefa.titulo}
                    </span>
                    {tarefa.concluida && <span className="badge">✓ Concluída</span>}
                  </div>
                  <div className="botoes">
                    {!tarefa.concluida && (
                      <button 
                        className="btn-concluir"
                        onClick={() => concluirTarefa(tarefa.id)}
                      >
                        Concluir
                      </button>
                    )}
                    <button 
                      className="btn-deletar"
                      onClick={() => deletarTarefa(tarefa.id)}
                    >
                      Deletar
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;