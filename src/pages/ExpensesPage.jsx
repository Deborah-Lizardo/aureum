import React, { useState } from 'react';
// 1. Importei MAIS ícones para as categorias
import { PlusCircle, ShoppingCart, Utensils, Home, Car, Shield } from 'lucide-react'; 

import { Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

// ... (Dados e Opções do Gráfico - Sem mudança)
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
// Fim dos dados do Gráfico

// 2. Criei um "mapa" de ícones para usarmos na lista
const categoryIcons = {
  alimentacao: <ShoppingCart />,
  moradia: <Home />,
  transporte: <Car />,
  lazer: <Utensils />,
  outros: <Shield />
};

// 3. Nossos dados iniciais da lista
const initialTransactions = [
  { id: 1, name: 'Supermercado', date: 'Hoje, 14:30', amount: 340.50, category: 'alimentacao' },
  { id: 2, name: 'Restaurante', date: 'Ontem, 20:15', amount: 120.00, category: 'lazer' },
  { id: 3, name: 'Aluguel', date: 'Dia 05/10', amount: 1800.00, category: 'moradia' },
];

function ExpensesPage() {
  // Estados do formulário (como antes)
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('alimentacao');

  // 4. Criamos o estado para a LISTA de transações
  const [transactions, setTransactions] = useState(initialTransactions);

  const handleSubmit = (event) => {
    event.preventDefault(); 
    
    // 5. Criamos a nova transação
    const newTransaction = {
      id: Date.now(), // ID único simples
      name: description,
      date: 'Agora',
      amount: parseFloat(amount),
      category: category
    };

    // 6. ATUALIZAMOS O ESTADO DA LISTA!
    // Isso cria uma *nova* lista, com a nova transação no topo,
    // seguida por todas as transações antigas (...transactions)
    setTransactions([newTransaction, ...transactions]);

    // Limpa o formulário (como antes)
    setDescription('');
    setAmount('');
    setCategory('alimentacao');
  };


  return (
    <section id="expenses-page" className="app-page">
      <h2>Despesas Detalhadas</h2>

      <div className="expense-filters card">
        {/* ... (Filtros - sem mudança) ... */}
      </div>

      <div id="add-expense-card" className="card">
        <h3>
          <PlusCircle /> Adicionar Despesa Manual
        </h3>
        
        {/* Formulário controlado (como antes) */}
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
        {/* ... (Gráfico Doughnut - sem mudança) ... */}
      </div>

      {/* 7. A MÁGICA DO REACT: RENDERIZANDO A LISTA */}
      <div className="expense-list">
        <h3>Últimas Transações</h3>
        
        {/* Usamos .map() para "desenhar" a lista
            Para cada 'tx' (transação) dentro do estado 'transactions',
            o React vai criar este bloco de JSX.
        */}
        {transactions.map((tx) => (
          <div className="expense-item" key={tx.id}> {/* 'key' é obrigatório no React para listas */}
            <div className="expense-item-info">
              
              {/* Usamos nosso 'mapa' de ícones */}
              <div className="expense-item-icon">
                {categoryIcons[tx.category] || <Shield />} {/* Mostra o ícone da categoria, ou 'Outros' (Shield) */}
              </div>

              <div>
                <h4>{tx.name}</h4>
                <span>{tx.date}</span>
              </div>
            </div>
            {/* Usamos toFixed(2) para formatar o dinheiro (ex: 120.00) */}
            <span className="expense-item-amount">- R$ {tx.amount.toFixed(2)}</span>
          </div>
        ))}

      </div>
    </section>
  );
}

export default ExpensesPage;