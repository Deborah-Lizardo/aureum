import React from 'react';

import { 
  Wallet, ArrowDownCircle, TrendingUp, CheckCircle, Sparkles, Target 
} from 'lucide-react';

// 1. Importe o nosso store global
import useAppStore from '../stores/appStore.js';

// 2. Importe os NOVOS tipos de gráfico
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,   // <-- NOVO para Gráfico de Barra
  ArcElement,   // <-- NOVO para Gráfico de Rosca
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';

// 3. Registre os NOVOS módulos
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement, // <-- Registra Barra
  ArcElement, // <-- Registra Rosca
  Title,
  Tooltip,
  Legend,
  Filler
);

// --- DADOS E OPÇÕES (Todos os 3 gráficos) ---

// GRÁFICO 1: LINHA (Evolução)
const lineChartData = {
  labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
  datasets: [{
    label: 'Patrimônio',
    data: [10000, 10500, 11200, 11000, 12000, 12800],
    borderColor: '#D4AF37',
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    fill: true,
    tension: 0.3
  }]
};
const lineChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: {
    x: { ticks: { color: '#bdbdbd' }, grid: { color: '#333333' } },
    y: { ticks: { color: '#bdbdbd' }, grid: { color: '#333333' } }
  }
};

// GRÁFICO 2: BARRA (Receita x Despesa)
const barChartData = {
  labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
  datasets: [
    { 
      label: 'Receitas', 
      data: [5000, 5200, 5500, 5100, 5800, 6000], 
      backgroundColor: '#D4AF37' // <-- MUDANÇA AQUI (Dourado principal)
    },
    { 
      label: 'Despesas', 
      data: [3000, 3100, 3400, 3000, 3500, 3200], 
      backgroundColor: '#B6841D' // <-- MUDANÇA AQUI (Dourado escuro)
    },
  ],
};
const barChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { labels: { color: '#bdbdbd' } } },
  scales: {
    x: { ticks: { color: '#bdbdbd' }, grid: { color: '#333333' } },
    y: { ticks: { color: '#bdbdbd' }, grid: { color: '#333333' } }
  }
};

// GRÁFICO 3: ROSCA (Alocação)
const doughnutChartData = {
  labels: ['Investimentos', 'Saldo em Conta', 'Reserva'],
  datasets: [{
    data: [45800, 12450, 12000], // Puxado dos seus cards de resumo
    backgroundColor: ['#D4AF37', '#B6841D', '#DAA520'],
    borderColor: '#1E1E1E',
    borderWidth: 4,
  }]
};
const doughnutChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { 
    legend: { position: 'bottom', labels: { color: '#bdbdbd' } } 
  }
};


function HomePage() {
  
  // 4. LEIA o estado global do gráfico
  const mainChartType = useAppStore((state) => state.mainChartType);

  // 5. Função 'helper' para decidir qual gráfico renderizar
  const renderMainChart = () => {
    switch (mainChartType) {
      case 'bar':
        return <Bar options={barChartOptions} data={barChartData} />;
      case 'doughnut':
        return <Doughnut options={doughnutChartOptions} data={doughnutChartData} />;
      case 'line':
      default:
        return <Line options={lineChartOptions} data={lineChartData} />;
    }
  };

  // 6. Função 'helper' para mudar o título
  const getChartTitle = () => {
    switch (mainChartType) {
      case 'bar':
        return 'Receita x Despesa (6 Meses)';
      case 'doughnut':
        return 'Alocação do Patrimônio';
      case 'line':
      default:
        return 'Evolução do Patrimônio';
    }
  };


  return (
    <section id="home-page" className="app-page">
      <div className="header">
        <h2>Olá, Usuário!</h2>
        <div className="avatar">U</div>
      </div>

      <div className="summary-grid">
        {/* ... (Seus summary-cards - Sem mudança) ... */}
      </div>

      <div className="main-chart-card card">
        {/* 7. Usamos as funções 'helper' aqui */}
        <h3 id="main-chart-title">{getChartTitle()}</h3>
        <div className="chart-container">
          {/* E aqui! */}
          {renderMainChart()}
        </div>
      </div>

      <div className="shortcuts-grid">
        {/* ... (Seus shortcut-cards - Sem mudança) ... */}
      </div>
    </section>
  );
}

export default HomePage;