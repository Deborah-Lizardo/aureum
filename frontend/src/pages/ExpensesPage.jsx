import React, { useState, useEffect } from 'react';
import { PlusCircle, ShoppingCart, Utensils, Home, Car, Shield, Pencil, Trash2 } from 'lucide-react';

import { Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';

// Importa o serviço de API
import { fetchDespesas, createDespesa, updateDespesa, deleteDespesa } from '../services/apiService.js';

ChartJS.register(ArcElement, Tooltip, Legend);

// Dados e Opções do Gráfico
const expensesChartData = {
  labels: ['Alimentação', 'Moradia', 'Transporte', 'Lazer', 'Outros'],
  datasets: [{
    label: 'Gastos por Categoria',
    data: [450, 1800, 300, 250, 320],
    backgroundColor: [
      '#D4AF37', '#B6841D', '#DAA520', '#F0E68C', '#6c757d'
    ],
    borderColor: '#1E1E1E',
    borderWidth: 4,
  }]
};

const expensesChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'bottom',
      labels: { color: '#bdbdbd' }
    }
  }
};

// Mapa de ícones para as categorias
const categoryIcons = {
  alimentacao: <ShoppingCart />,
  moradia: <Home />,
  transporte: <Car />,
  lazer: <Utensils />,
  outros: <Shield />
};

// Dados iniciais (será substituído pelos dados do backend)
const initialTransactions = []; // Alterado para array vazio para forçar o carregamento do backend

function ExpensesPage() {
  // Estados para Filtros
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterPeriod, setFilterPeriod] = useState('all'); // Alterado para 'all' para mostrar todas as despesas por padrão
  // Estados do formulário e Edição
  const [editingId, setEditingId] = useState(null); // ID da despesa em edição
  const [editingDate, setEditingDate] = useState(''); // Data da despesa em edição (para o PUT)
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('alimentacao');
  const [categories, setCategories] = useState([
    { id: 1, name: 'alimentacao', label: 'Alimentação' },
    { id: 2, name: 'moradia', label: 'Moradia' },
    { id: 3, name: 'transporte', label: 'Transporte' },
    { id: 4, name: 'lazer', label: 'Lazer' },
    { id: 5, name: 'outros', label: 'Outros' },
  ]);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [showNewCategoryInput, setShowNewCategoryInput] = useState(false);

  // Estado para a lista de transações
  const [transactions, setTransactions] = useState(initialTransactions);
  const [filteredTransactions, setFilteredTransactions] = useState(initialTransactions);

  // Estados para carregamento e erros
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ID do usuário (você pode mudar isso conforme necessário)
  const usuarioId = 1;

  // useEffect para buscar despesas do backend
  useEffect(() => {
    const loadDespesas = async () => {
      try {
        setLoading(true);
        const response = await fetchDespesas(usuarioId);

        if (response.success && response.data) {
          // Formata os dados do backend para o formato esperado pelo componente
          const formattedTransactions = response.data.map(despesa => ({
            id: despesa.id,
            name: despesa.descricao, // Usar 'descricao' do BD como 'name'
            date: despesa.data_despesa, // Usar 'data_despesa' do BD como 'date' (deve ser YYYY-MM-DD)
            amount: despesa.valor,
            // Assumindo que o backend retorna o nome da categoria ou você tem um mapa
            category: despesa.categoria_nome ? despesa.categoria_nome.toLowerCase().replace(/\s+/g, '') : 'outros'
          }));

          setTransactions(formattedTransactions);
        }
        setError(null);
      } catch (err) {
        console.error('Erro ao carregar despesas:', err);
        setError('Erro ao carregar despesas. Usando dados locais.');
        // Mantém os dados iniciais em caso de erro
      } finally {
        setLoading(false);
      }
    };

    loadDespesas();
  }, [usuarioId]);

  // useEffect para aplicar filtros
  useEffect(() => {
    let tempTransactions = transactions;
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    // 1. Filtrar por Categoria
    if (filterCategory !== 'all') {
      tempTransactions = tempTransactions.filter(tx => tx.category === filterCategory);
    }

    // 2. Filtrar por Período
    if (filterPeriod !== 'all') {
      tempTransactions = tempTransactions.filter(tx => {
        // Assumindo que tx.date é uma string ISO válida ou pode ser convertida para Date
        // Nota: O formato da data no seu BD é DATE, então o backend deve retornar 'YYYY-MM-DD'
        const txDate = new Date(tx.date);
        let startDate = new Date(0); // Começo do tempo

        if (filterPeriod === 'month') {
          // Início do mês atual
          startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        } else if (filterPeriod === 'week') {
          // Calcula o início da semana (Domingo)
          const dayOfWeek = now.getDay(); // 0 = Domingo, 6 = Sábado
          startDate = new Date(today);
          startDate.setDate(today.getDate() - dayOfWeek);
        } else if (filterPeriod === 'year') {
          // Início do ano atual
          startDate = new Date(now.getFullYear(), 0, 1);
        }

        // A transação deve ser maior ou igual à data de início do período
        // Para comparação de datas, é melhor usar o timestamp (getTime())
        return txDate.getTime() >= startDate.getTime();
      });
    }

    setFilteredTransactions(tempTransactions);
  }, [transactions, filterCategory, filterPeriod]);

  // Função para enviar nova despesa ou atualizar
  const handleSubmit = async (event) => {
    event.preventDefault();

    const despesaData = {
      usuario_id: usuarioId,
      categoria_id: getCategoryId(category),
      descricao: description,
      valor: parseFloat(amount),
      // Se estiver editando, usa a data original, senão usa a data atual
      // Garante que a data está no formato YYYY-MM-DD, que é o esperado pelo MySQL DATE
      data_despesa: editingId ? editingDate : new Date().toISOString().split('T')[0]
    };

    try {
      let response;
      let transactionToUpdate;

      if (editingId) {
        // Lógica de EDIÇÃO
        response = await updateDespesa(editingId, despesaData);

        if (response.success) {
          transactionToUpdate = {
            id: editingId,
            name: description,
            date: despesaData.data_despesa, // Mantém a data
            amount: parseFloat(amount),
            category: category,
            // Garante que o ID da categoria está disponível para a próxima edição/uso
            categoria_id: despesaData.categoria_id
          };

          // Atualiza a lista de transações
          setTransactions(transactions.map(tx =>
              tx.id === editingId ? transactionToUpdate : tx
          ));

          alert('Despesa atualizada com sucesso!');
        }
      } else {
        // Lógica de CRIAÇÃO
        response = await createDespesa(despesaData);

        if (response.success) {
          transactionToUpdate = {
            id: response.id,
            name: description,
            date: despesaData.data_despesa, // Usa a data real enviada
            amount: parseFloat(amount),
            category: category,
            // Garante que o ID da categoria está disponível para a próxima edição/uso
            categoria_id: despesaData.categoria_id
          };

          // Adiciona a transação à lista local
          setTransactions([transactionToUpdate, ...transactions]);

          alert('Despesa adicionada com sucesso!');
        }
      }

      if (response.success) {
        // Limpa o formulário e o estado de edição
        setDescription('');
        setAmount('');
        setCategory('alimentacao');
        setEditingId(null);
        setEditingDate('');
      }

    } catch (err) {
      console.error(`Erro ao ${editingId ? 'atualizar' : 'adicionar'} despesa:`, err);
      alert(`Erro ao ${editingId ? 'atualizar' : 'adicionar'} despesa. Tente novamente.`);
    }
  };

  // Funções de CRUD (Edit e Delete)
  const handleEdit = (id) => {
    const despesaToEdit = transactions.find(tx => tx.id === id);

    if (despesaToEdit) {
      // Carrega os dados da despesa no formulário
      setEditingId(id);
      setDescription(despesaToEdit.name);
      setAmount(despesaToEdit.amount.toString());
      setCategory(despesaToEdit.category);

      // Armazena a data original para o PUT. Assumimos que o tx.date está no formato YYYY-MM-DD.
      setEditingDate(despesaToEdit.date);

      // Opcional: rolar para o formulário
      document.getElementById('add-expense-card').scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm(`Tem certeza que deseja excluir a despesa com ID ${id}?`)) {
      try {
        // Chamada à API para excluir a despesa
        const response = await deleteDespesa(id);

        if (response.success) {
          // Atualiza a lista de transações localmente
          setTransactions(transactions.filter(tx => tx.id !== id));
          alert('Despesa excluída com sucesso!');
        } else {
          alert('Erro ao excluir despesa. Tente novamente.');
        }
      } catch (err) {
        console.error('Erro ao deletar despesa:', err);
        alert('Erro ao deletar despesa. Verifique a conexão com a API.');
      }
    }
  };

  // Função auxiliar para obter ID da categoria
  const getCategoryId = (categoryName) => {
    const foundCategory = categories.find(cat => cat.name === categoryName);
    // Retorna o ID da categoria encontrada ou um ID padrão (ex: 5 para 'outros')
    return foundCategory ? foundCategory.id : 5;
  };

  // Função placeholder para criar nova categoria
  const handleCreateCategory = async () => {
    if (!newCategoryName.trim()) {
      alert('O nome da nova categoria não pode ser vazio.');
      return;
    }

    const newCategorySlug = newCategoryName.trim().toLowerCase().replace(/\s+/g, '-');

    // Verifica se a categoria já existe localmente
    if (categories.some(cat => cat.name === newCategorySlug)) {
      alert('Esta categoria já existe.');
      return;
    }

    try {
      // **CHAMADA DE API REAL DEVE SER IMPLEMENTADA AQUI**
      // const response = await createCategoria({ nome: newCategoryName });
      // if (response.success) {
      //   const newCat = { id: response.id, name: newCategorySlug, label: newCategoryName };
      //   setCategories([...categories, newCat]);
      //   setCategory(newCategorySlug);
      //   setNewCategoryName('');
      //   setShowNewCategoryInput(false);
      //   alert('Categoria criada com sucesso!');
      // } else {
      //   alert('Erro ao criar categoria.');
      // }

      // SIMULAÇÃO:
      const newId = Math.max(...categories.map(c => c.id)) + 1;
      const newCat = { id: newId, name: newCategorySlug, label: newCategoryName };
      setCategories([...categories, newCat]);
      setCategory(newCategorySlug);
      setNewCategoryName('');
      setShowNewCategoryInput(false);
      alert(`Categoria '${newCategoryName}' criada com sucesso (Simulação)!`);

    } catch (err) {
      console.error('Erro ao criar categoria:', err);
      alert('Erro ao criar categoria. Verifique a conexão com a API.');
    }
  };

  return (
      <section id="expenses-page" className="app-page">
        <h2>Despesas Detalhadas</h2>

        {/* Mensagem de erro, se houver */}
        {error && (
            <div style={{
              padding: '10px',
              marginBottom: '20px',
              backgroundColor: '#ffebee',
              color: '#c62828',
              borderRadius: '4px'
            }}>
              ⚠ {error}
            </div>
        )}

        <div className="detailed-chart-card card">
          <h3>Gastos por Categoria</h3>
          <div className="chart-container" style={{ height: '300px' }}>
            <Doughnut data={expensesChartData} options={expensesChartOptions} />
          </div>
        </div>

        <div id="add-expense-card" className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3>
              <PlusCircle /> {editingId ? 'Editar Despesa' : 'Adicionar Despesa Manual'}
            </h3>
            <button className="btn-secondary" style={{ padding: '8px 15px', whiteSpace: 'nowrap' }}>
              Escanear Nota Fiscal (Em Breve)
            </button>
          </div>

          <form className="add-expense-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="expense-desc">Descrição</label>
              <input
                  type="text"
                  id="expense-desc"
                  className="form-input"
                  placeholder="Ex: Café da tarde"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
              />
            </div>
            <div className="form-group">
              <label htmlFor="expense-amount">Valor (R$)</label>
              <input
                  type="number"
                  id="expense-amount"
                  className="form-input"
                  placeholder="25,50"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  required
              />
            </div>
            <div className="form-group">
              <label htmlFor="expense-category">Categoria</label>
              <select
                  id="expense-category"
                  className="form-input"
                  value={category}
                  onChange={(e) => {
                    if (e.target.value === 'new-category') {
                      setShowNewCategoryInput(true);
                    } else {
                      setCategory(e.target.value);
                      setShowNewCategoryInput(false);
                    }
                  }}
              >
                {categories.map(cat => (
                    <option key={cat.id} value={cat.name}>{cat.label}</option>
                ))}
                <option value="new-category">-- Criar Nova Categoria --</option>
              </select>
            </div>
            {showNewCategoryInput ? (
                <div className="form-group" style={{ display: 'flex', gap: '10px', alignItems: 'flex-end' }}>
                  <div style={{ flexGrow: 1 }}>
                    <label htmlFor="new-category-name">Nome da Nova Categoria</label>
                    <input
                        type="text"
                        id="new-category-name"
                        className="form-input"
                        value={newCategoryName}
                        onChange={(e) => setNewCategoryName(e.target.value)}
                        placeholder="Ex: Assinaturas"
                    />
                  </div>
                  <button type="button" className="btn-primary" onClick={handleCreateCategory}>
                    Criar
                  </button>
                </div>
            ) : null}
            <button type="submit" className="btn-primary" style={{ width: '100%' }}>
              {editingId ? 'Atualizar Despesa' : 'Salvar Despesa'}
            </button>
            {editingId && (
                <button
                    type="button"
                    className="btn-secondary"
                    style={{ width: '100%', marginTop: '10px' }}
                    onClick={() => {
                      setEditingId(null);
                      setDescription('');
                      setAmount('');
                      setCategory('alimentacao');
                      setEditingDate('');
                    }}
                >
                  Cancelar Edição
                </button>
            )}
          </form>
        </div>

        <div className="expense-filters card">
          <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-end' }}>
            <div className="form-group">
              <label htmlFor="filter-category">Categoria</label>
              <select
                  id="filter-category"
                  className="form-input"
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
              >
                <option value="all">Todas</option>
                {categories.map(cat => (
                    <option key={`filter-${cat.id}`} value={cat.name}>{cat.label}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="filter-period">Período</label>
              <select
                  id="filter-period"
                  className="form-input"
                  value={filterPeriod}
                  onChange={(e) => setFilterPeriod(e.target.value)}
              >
                <option value="month">Este Mês</option>
                <option value="week">Esta Semana</option>
                <option value="year">Este Ano</option>
                <option value="all">Todo Período</option>
              </select>
            </div>
            {/* O botão FILTRAR agora apenas dispara a mudança de estado, que o useEffect captura */}
            <button className="btn-primary filter-button" onClick={() => { /* O filtro é automático ao mudar o select */ }}>FILTRAR</button>
            <button
                className="btn-secondary"
                onClick={() => {
                  setFilterCategory('all');
                  setFilterPeriod('all');
                }}
                style={{ marginLeft: '10px' }}
            >
              Limpar Filtros
            </button>
          </div>
        </div>

        {/* Lista de Transações */}
        <div className="expense-list">
          <h3>Últimas Transações {loading && '(Carregando...)'}</h3>

          {loading ? (
              <p>Carregando despesas...</p>
          ) : filteredTransactions.length === 0 ? (
              <p>Nenhuma despesa registrada para os filtros selecionados.</p>
          ) : (
              filteredTransactions.map((tx) => (
                  <div className="expense-item" key={tx.id}>
                    <div className="expense-item-info">
                      <div className="expense-item-icon">
                        {categoryIcons[tx.category] || <Shield />}
                      </div>
                      <div>
                        <h4>{tx.name}</h4>
                        <span>{tx.date}</span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span className="expense-item-amount">- R$ {tx.amount ? parseFloat(tx.amount).toFixed(2) : '0.00'}</span>
                      <button
                          className="btn-icon"
                          onClick={() => handleEdit(tx.id)}
                          title="Editar Despesa"
                          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#D4AF37' }}
                      >
                        <Pencil size={18} />
                      </button>
                      <button
                          className="btn-icon"
                          onClick={() => handleDelete(tx.id)}
                          title="Excluir Despesa"
                          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#c62828' }}
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
              ))
          )}
        </div>
      </section>
  );
}

export default ExpensesPage;