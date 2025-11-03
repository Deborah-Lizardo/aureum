// 1. Importamos o 'useState'
import React, { useState } from 'react';

import { ChevronRight, LogOut, ChevronLeft } from 'lucide-react';
import useAppStore from '../stores/appStore.js'; 

function SettingsPage() {
  const theme = useAppStore((state) => state.theme);
  const toggleTheme = useAppStore((state) => state.toggleTheme);

  const mainChartType = useAppStore((state) => state.mainChartType);
  const setMainChartType = useAppStore((state) => state.setMainChartType);

  const [currentPage, setCurrentPage] = useState('main');

  return (
    <section id="settings-page" className="app-page">

      {/* 3. Lógica de renderização condicional */}
      <div id="settings-main" className={currentPage !== 'main' ? 'hidden' : ''}>
        <h2>Ajustes</h2>

        <div className="setting-group">
          <h3>Preferências</h3>
          <div className="setting-item">
            <span>Tema de Aparência</span>
            <label className="switch">
              <input 
                type="checkbox" 
                id="theme-toggle-settings" 
                checked={theme === 'dark'} 
                onChange={toggleTheme}      
              />
              <span className="slider"></span>
            </label>
          </div>
          <div className="setting-item">
            <span>Gráfico Principal</span>
            <div className="chart-selector-settings">
              <button 
                className={`btn-secondary chart-pref-btn ${mainChartType === 'line' ? 'active' : ''}`} 
                onClick={() => setMainChartType('line')}
              >
                Linha
              </button>
              
              <button 
                className={`btn-secondary chart-pref-btn ${mainChartType === 'bar' ? 'active' : ''}`}
                onClick={() => setMainChartType('bar')}
              >
                Barra
              </button>
              
              <button 
                className={`btn-secondary chart-pref-btn ${mainChartType === 'doughnut' ? 'active' : ''}`}
                onClick={() => setMainChartType('doughnut')}
              >
                Rosca
              </button>
            </div>
          </div>
        </div>

        <div className="setting-group">
          <h3>Segurança</h3>
          {/* 4. Conectamos os 'onClick' para mudar o estado */}
          <div className="setting-item clickable" id="goto-change-password" onClick={() => setCurrentPage('password')}>
            <span>Alterar Senha</span>
            <ChevronRight />
          </div>
          <div className="setting-item clickable" id="goto-spending-alerts" onClick={() => setCurrentPage('alerts')}>
            <span>Alertas de Gastos</span>
            <ChevronRight />
          </div>
        </div>

        <div className="setting-group">
          <h3>Conta</h3>
          <div className="setting-item logout" id="logout-button">
            <span>Sair (Logout)</span>
            <LogOut />
          </div>
        </div>
      </div>

      {/* Página "Alterar Senha" */}
      <div id="settings-change-password" className={`settings-subpage ${currentPage !== 'password' ? 'hidden' : ''}`}>
        <div className="settings-header">
          {/* 5. Botão 'Voltar' que reseta o estado para 'main' */}
          <button className="settings-back-btn" onClick={() => setCurrentPage('main')}>
            <ChevronLeft />
          </button>
          <h2>Alterar Senha</h2>
        </div>
        <div className="form-group">
          <label htmlFor="current-password">Senha Atual</label>
          <input type="password" id="current-password" className="form-input" placeholder="Sua senha atual" />
        </div>
        <div className="form-group">
          <label htmlFor="new-password">Nova Senha</label>
          <input type="password" id="new-password" className="form-input" placeholder="Mínimo 8 caracteres" />
        </div>
        <div className="form-group">
          <label htmlFor="confirm-password">Confirmar Nova Senha</label>
          <input type="password" id="confirm-password" className="form-input" placeholder="Repita a nova senha" />
        </div>
        <button className="btn-primary" style={{ width: '100%' }}>Salvar Alterações</button>
      </div>

      {/* Página "Alertas de Gastos" */}
      <div id="settings-spending-alerts" className={`settings-subpage ${currentPage !== 'alerts' ? 'hidden' : ''}`}>
        <div className="settings-header">
          <button className="settings-back-btn" onClick={() => setCurrentPage('main')}>
            <ChevronLeft />
          </button>
          <h2>Alertas de Gastos</h2>
        </div>
        <div className="setting-group">
          <h3>Notificações</h3>
          <div className="setting-item">
            <span>Alertas por Email</span>
            <label className="switch">
              <input type="checkbox" id="alert-email-toggle" defaultChecked />
              <span className="slider"></span>
            </label>
          </div>
          <div className="setting-item">
            <span>Alertas por Push</span>
            <label className="switch">
              <input type="checkbox" id="alert-push-toggle" defaultChecked />
              <span className="slider"></span>
            </label>
          </div>
        </div>
        <div className="setting-group">
          <h3>Limites</h3>
          <div className="form-group">
            <label htmlFor="monthly-limit">Limite de Gasto Mensal (R$)</label>
            <input type="number" id="monthly-limit" className="form-input" defaultValue="3000" />
          </div>
          <div className="setting-item">
            <span>Alertar ao atingir 90%</span>
            <label className="switch">
              <input type="checkbox" id="alert-limit-toggle" defaultChecked />
              <span className="slider"></span>
            </label>
          </div>
        </div>
        <button className="btn-primary" style={{ width: '100%' }}>Salvar Alertas</button>
      </div>
    </section>
  );
}

export default SettingsPage;