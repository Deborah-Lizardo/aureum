import React, { useState, useEffect } from 'react';
import { PlusCircle, ShoppingCart, Utensils, Home, Car, Shield } from 'lucide-react';

import { Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';

// Importa o serviço de API
import { fetchDespesas, createDespesa } from '../services/apiService.js';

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
const initialTransactions = [
  { id: 1, name: 'Supermercado', date: 'Hoje, 14:30', amount: 340.50, category: 'alimentacao' },
  { id: 2, name: 'Restaurante', date: 'Ontem, 20:15', amount: 120.00, category: 'lazer' },
  { id: 3, name: 'Aluguel', date: 'Dia 05/10', amount: 1800.00, category: 'moradia' },
];

function ExpensesPage() {
  // Estados do formulário
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('alimentacao');

  // Estado para a lista de transações
  const [transactions, setTransactions] = useState(initialTransactions);

  // Estados para carregamento e erros
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ID do usuário (você pode mudar isso conforme necessário)
  const usuarioId = 1;

  // ========================================
  // useEffect para buscar despesas do backend
  // ========================================
  useEffect(() => {
    const loadDespesas = async () => {
      try {
        setLoading(true);
        const response = await fetchDespesas(usuarioId);

        if (response.success && response.data) {
          // Formata os dados do backend para o formato esperado pelo componente
          const formattedTransactions = response.data.map(despesa => ({
            id: despesa.id,
            name: despesa.name,
            date: despesa.date,
            amount: despesa.amount,
            category: despesa.category.toLowerCase().replace(/\s+/g, '')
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

  // ========================================
  // Função para enviar nova despesa
  // ========================================
  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      // Cria a nova transação
      const newTransaction = {
        usuario_id: usuarioId,
        categoria_id: getCategoryId(category),
        descricao: description,
        valor: parseFloat(amount),
        data_despesa: new Date().toISOString().split('T')[0]
      };

      // Envia para o backend
      const response = await createDespesa(newTransaction);

      if (response.success) {
        // Adiciona a transação à lista local
        const transactionToAdd = {
          id: response.id,
          name: description,
          date: 'Agora',
          amount: parseFloat(amount),
          category: category
        };

        setTransactions([transactionToAdd, ...transactions]);

        // Limpa o formulário
        setDescription('');
        setAmount('');
        setCategory('alimentacao');

        alert('✅ Despesa adicionada com sucesso!');
      }
    } catch (err) {
      console.error('Erro ao adicionar despesa:', err);
      alert('❌ Erro ao adicionar despesa. Tente novamente.');
    }
  };

  // ========================================
  // Função auxiliar para obter ID da categoria
  // ========================================
  const getCategoryId = (categoryName) => {
    const categoryMap = {
      alimentacao: 1,
      moradia: 2,
      transporte: 3,
      lazer: 4,
      outros: 5
    };
    return categoryMap[categoryName] || 5;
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
              ⚠️ {error}
            </div>
        )}

        <div className="expense-filters card">
          {/* Filtros - sem mudança */}
        </div>

        <div id="add-expense-card" className="card">
          <h3>
            <PlusCircle /> Adicionar Despesa Manual
          </h3>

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
                  onChange={(e) => setCategory(e.target.value)}
              >
                <option value="alimentacao">Alimentação</option>
                <option value="moradia">Moradia</option>
                <option value="transporte">Transporte</option>
                <option value="lazer">Lazer</option>
                <option value="outros">Outros</option>
              </select>
            </div>
            <button type="submit" className="btn-primary" style={{ width: '100%' }}>
              Salvar Despesa
            </button>
          </form>
        </div>

        <div className="detailed-chart-card card">
          {/* Gráfico Doughnut */}
        </div>

        {/* Lista de Transações */}
        <div className="expense-list">
          <h3>Últimas Transações {loading && '(Carregando...)'}</h3>

          {loading ? (
              <p>Carregando despesas...</p>
          ) : transactions.length === 0 ? (
              <p>Nenhuma despesa registrada.</p>
          ) : (
              transactions.map((tx) => (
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
                    <span className="expense-item-amount">- R$ {tx.amount.toFixed(2)}</span>
                  </div>
              ))
          )}
        </div>
      </section>
  );
}

export default ExpensesPage;