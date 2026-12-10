import React, { useState } from 'react';
import '../../public/static/css/base.css';
import '../../public/static/css/index.css';
import { Link } from 'react-router-dom';
import { Scale, BarChart, DollarSign, TrendingUp } from 'lucide-react';
import { Line, Pie } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    LineElement,
    PointElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    LineElement,
    PointElement,
    Title,
    Tooltip,
    Legend,
    ArcElement
);

const patrimonioData = {
    labels: ['Jan', 'Fev', 'Mar', 'Abr'],
    datasets: [
        {
            label: 'Patrimônio',
            data: [1000, 1200, 1500, 1800],
            borderColor: 'gold',
            backgroundColor: 'rgba(255, 215, 0, 0.2)',
        },
    ],
};

const alocacaoData = {
    labels: ['Ações', 'Renda Fixa', 'Imóveis'],
    datasets: [
        {
            label: 'Alocação',
            data: [50, 30, 20],
            backgroundColor: ['#FFD700', '#C0C0C0', '#CD7F32'],
        },
    ],
};

const chartOptions = {
    maintainAspectRatio: false,
    plugins: {
        legend: {
            position: 'bottom',
        },
    },
};

function LandingPage() {
    const [entradas, setEntradas] = useState([]);
    const [saidas, setSaidas] = useState([]);
    const [descricao, setDescricao] = useState('');
    const [data, setData] = useState('');
    const [tipo, setTipo] = useState('entrada');

    const handleAddItem = (e) => {
        e.preventDefault();
        const novoItem = { descricao, data };
        if (tipo === 'entrada') setEntradas([...entradas, novoItem]);
        else setSaidas([...saidas, novoItem]);
        setDescricao('');
        setData('');
    };

    return (
        <>
            <header>
                <div className="container">
                    <div className="logo-container">
                        <img src={`${import.meta.env.BASE_URL}img/logo.png`} alt="Logo Aureum" />
                    </div>
                    <nav>
                        <a href="#hero">Início</a>
                        <a href="#about">Filosofia</a>
                        <a href="#dashboard">Painel</a>
                        <a href="#objectives">Objetivos</a>
                        <Link to="/login" className="cta-button nav-cta">Login</Link>
                    </nav>
                </div>
            </header>

            <main>
                {/* Hero */}
                <section id="hero">
                    <div className="container">
                        <img
                            src={`${import.meta.env.BASE_URL}img/auri.svg`}
                            alt="Auri, o mascote do Aureum: uma moedinha dourada acenando"
                            className="hero-mascot"
                        />
                        <h2>Aureum: seu futuro vale ouro.</h2>
                        <p>
                            Veja como seus hábitos financeiros impactam seu dia a dia, identifique oportunidades de economia e transforme seu futuro com decisões inteligentes.
                        </p>
                        <div className="hero-button">
                            <a href="#dashboard" className="cta-button">Conheça seu Painel</a>
                        </div>
                    </div>
                </section>

                {/* About */}
                <section id="about" className="container">
                    <h3><Scale /> A filosofia Aureum</h3>
                    <div className="about-content">
                        <div className="about-text">
                            <p>O nome <strong>Aureum</strong>, derivado do latim <i>aurum</i> (ouro), simboliza aquilo que é mais precioso: <strong>o seu futuro</strong>.</p>
                            <p>Nosso objetivo é que cada usuário entenda exatamente para onde seu dinheiro vai, como ele pode render mais e como cada escolha influencia seu futuro.</p>
                            <ul>
                                <li><strong>Valor</strong> – enxergamos o essencial e ajudamos você a identificar o que realmente importa.</li>
                                <li><strong>Equilíbrio</strong> – promovemos estabilidade e evitamos extremos.</li>
                                <li><strong>Crescimento</strong> – apoiamos sua evolução contínua com disciplina e conhecimento.</li>
                            </ul>
                            <div className="about-slogan">
                                <h2 className="highlight-slogan"><strong>Aureum, seu futuro vale ouro.</strong></h2>
                            </div>
                        </div>
                        <div className="about-image">
                            <div className="gold-icon">Au</div>
                        </div>
                    </div>
                </section>

                {/* Dashboard */}
                <section id="dashboard">
                    <h3><BarChart /> Seu Painel de Controle Financeiro</h3>
                    <div className="dashboard-grid">
                        <div className="dashboard-card chart-container">
                            <h4>Evolução do Patrimônio</h4>
                            <Line data={patrimonioData} options={chartOptions} />
                        </div>
                        <div className="dashboard-card chart-container">
                            <h4>Alocação de Ativos</h4>
                            <Pie data={alocacaoData} options={chartOptions} />
                        </div>
                    </div>
                </section>

                {/* Planner */}
                <section id="planner">
                    <h3><DollarSign /> Planejador Financeiro</h3>
                    <p>Adicione suas próximas entradas e saídas para ter uma visão clara dos seus compromissos.</p>

                    <form id="planner-form" className="planner-card" onSubmit={handleAddItem}>
                        <h4>Novo Lançamento</h4>
                        <div className="form-grid">
                            <input
                                type="text"
                                value={descricao}
                                onChange={(e) => setDescricao(e.target.value)}
                                placeholder="Descrição (Ex: Salário, Aluguel)"
                                required
                            />
                            <input
                                type="date"
                                value={data}
                                onChange={(e) => setData(e.target.value)}
                                required
                            />
                            <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
                                <option value="entrada">Entrada (Receber)</option>
                                <option value="saida">Saída (Pagar)</option>
                            </select>
                            <button type="submit" className="cta-button">Adicionar</button>
                        </div>
                    </form>

                    <div className="planner-lists">
                        <div className="planner-card">
                            <h4>Próximas Entradas</h4>
                            <ul>
                                {entradas.length > 0 ? entradas.map((item, i) => (
                                    <li key={i}>{item.descricao} - {item.data}</li>
                                )) : <li><em>Nenhuma entrada adicionada.</em></li>}
                            </ul>
                        </div>
                        <div className="planner-card">
                            <h4>Próximas Saídas</h4>
                            <ul>
                                {saidas.length > 0 ? saidas.map((item, i) => (
                                    <li key={i}>{item.descricao} - {item.data}</li>
                                )) : <li><em>Nenhuma saída adicionada.</em></li>}
                            </ul>
                        </div>
                    </div>
                </section>

                {/* Objectives */}
                <section id="objectives" className="container">
                    <h3>Nossos Objetivos</h3>
                    <div className="features-grid">
                        <div className="feature-card">
                            <h4>Planejamento e Disciplina</h4>
                            <p>Incentivar o planejamento e a disciplina financeira como base para o sucesso.</p>
                        </div>
                        <div className="feature-card">
                            <h4>Decisões Informadas</h4>
                            <p>Apoiar a tomada de decisões mais informadas com dados claros e confiáveis.</p>
                        </div>
                        <div className="feature-card">
                            <h4>Presente e Futuro</h4>
                            <p>Servir como ponte entre as necessidades do presente e as metas do futuro.</p>
                        </div>
                        <div className="feature-card">
                            <h4>Visão de Longo Prazo</h4>
                            <p>Estimular a construção de uma visão de longo prazo para um crescimento sólido.</p>
                        </div>
                    </div>
                </section>

                {/* Vision */}
                <section id="vision">
                    <h3><TrendingUp /> Nossa Visão</h3>
                    <blockquote>
                        "O Aureum busca se consolidar como uma solução que vai além da tecnologia: um guia confiável, que conecta pessoas às suas metas financeiras, promovendo a inteligência financeira e mostrando que <strong>organização hoje significa prosperidade amanhã</strong>."
                    </blockquote>
                </section>
            </main>

            <footer>
                <div className="container">
                    <p>&copy; 2025 Aureum - Todos os direitos reservados</p>
                </div>
            </footer>
        </>
    );
}

export default LandingPage;
