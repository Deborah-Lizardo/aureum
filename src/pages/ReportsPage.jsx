import React from 'react';

// 1. Importamos o ícone
import { Download } from 'lucide-react';

function ReportsPage() {
  return (
    <section id="reports-page" className="app-page">
      <h2>Gerar Relatórios</h2>
      <div className="card">
        <p style={{ marginBottom: '2rem' }}>Selecione o tipo de relatório e o período para gerar uma análise visual de suas finanças.</p>
        <div className="form-group">
          <label htmlFor="report-type">Tipo de Relatório</label>
          <select id="report-type" className="form-input">
            <option value="expenses-category">Despesas por Categoria</option>
            <option value="income-expenses">Receita vs. Despesa Mensal</option>
            <option value="evolution">Evolução do Patrimônio</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="report-period">Período</label>
          <select id="report-period" className="form-input">
            <option value="month">Últimos 30 dias</option>
            <option value="quarter">Últimos 3 meses</option>
            <option value="year">Último ano</option>
            <option value="all-time">Todo o período</option>
          </select>
        </div>
        <button className="btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
          {/* 2. Substituímos o <i> e convertemos o style */}
          <Download size={20} style={{ marginRight: '0.5rem' }} />
          Gerar e Baixar Relatório (PDF)
        </button>
      </div>
    </section>
  );
}

export default ReportsPage;