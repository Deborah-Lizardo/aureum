import React from 'react';
import { Wallet, ArrowDownCircle, TrendingUp, CheckCircle, Sparkles, Target } from 'lucide-react';
import { useNavigate } from "react-router-dom";

// Import do store global
import useAppStore from '../stores/appStore.js';

// Gráficos
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

// --- DADOS E OPÇÕES DOS GRÁFICOS ---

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

const barChartData = {
  labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
  datasets: [
    { label: 'Receitas', data: [5000, 5200, 5500, 5100, 5800, 6000], backgroundColor: '#D4AF37' },
    { label: 'Despesas', data: [3000, 3100, 3400, 3000, 3500, 3200], backgroundColor: '#B6841D' },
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

const doughnutChartData = {
  labels: ['Investimentos', 'Saldo em Conta', 'Reserva'],
  datasets: [{
    data: [45800, 12450, 12000],
    backgroundColor: ['#D4AF37', '#B6841D', '#DAA520'],
    borderColor: '#1E1E1E',
    borderWidth: 4,
  }]
};
const doughnutChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { position: 'bottom', labels: { color: '#bdbdbd' } } }
};

function HomePage() {
  const mainChartType = useAppStore((state) => state.mainChartType);
  const navigate = useNavigate(); // <--- ADICIONADO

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
          <div className="summary-card card">
            <div className="summary-card-header">
              <Wallet size={20} />
              <span>Saldo Atual</span>
            </div>
            <h3 className="amount">R$ 12.450,80</h3>
            <span className="change positive">+5.2%</span>
          </div>

          <div className="summary-card card">
            <div className="summary-card-header">
              <ArrowDownCircle size={20} />
              <span>Despesas (Mês)</span>
            </div>
            <h3 className="amount">R$ 3.120,40</h3>
            <span className="change negative">-1.8%</span>
          </div>

          <div className="summary-card card">
            <div className="summary-card-header">
              <TrendingUp size={20} />
              <span>Investimentos</span>
            </div>
            <h3 className="amount">R$ 45.800,00</h3>
            <span className="change positive">+12.1%</span>
          </div>

          <div className="summary-card card">
            <div className="summary-card-header">
              <CheckCircle size={20} />
              <span>Metas</span>
            </div>
            <h3 className="amount">R$ 8.500 / 15.000</h3>
            <span className="change positive">56%</span>
          </div>
        </div>

        <div className="main-chart-card card">
          <h3 id="main-chart-title">{getChartTitle()}</h3>
          <div className="chart-container">
            {renderMainChart()}
          </div>
        </div>

        <div className="shortcuts-grid">
          <div
              className="shortcut-card card"
              onClick={() => navigate("/app/ai")}
              style={{ cursor: "pointer" }}
          >
            <Sparkles size={24} />
            <h4>Assistente IA</h4>
            <p>Peça dicas de economia</p>
          </div>

          <div
              className="shortcut-card card"
              onClick={() => navigate("/app/goals")}
              style={{ cursor: "pointer" }}
          >
            <Target size={24} />
            <h4>Minhas Metas</h4>
            <p>Ver progresso da viagem</p>
          </div>

        </div>
      </section>
  );
}

export default HomePage;
