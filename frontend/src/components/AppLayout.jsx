import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { DEMO_MODE } from '../services/apiService.js';

// 1. Importamos os ícones que precisamos
import {
  LayoutDashboard,
  ArrowDownCircle,
  Target,
  Sparkles,
  FileCheck,
  Bell,
  Settings
} from 'lucide-react';

function AppLayout() {
  return (
    <div id="main-app">
      <nav className="app-nav">
        
        {/* 2. Substituímos o <i> pelo componente React */}
        <NavLink to="/app/home" className="nav-button">
          <LayoutDashboard />
          <span>Início</span>
        </NavLink>

        <NavLink to="/app/expenses" className="nav-button">
          <ArrowDownCircle />
          <span>Despesas</span>
        </NavLink>
        
        <NavLink to="/app/goals" className="nav-button">
          <Target />
          <span>Metas</span>
        </NavLink>
        
        <NavLink to="/app/ai" className="nav-button">
          <Sparkles />
          <span>Assistente IA</span>
        </NavLink>
        
        <NavLink to="/app/reports" className="nav-button">
          <FileCheck />
          <span>Relatórios</span>
        </NavLink>

        <NavLink to="/app/notifications" className="nav-button">
          <Bell />
          <span>Notificações</span>
        </NavLink>

        <NavLink to="/app/settings" className="nav-button">
          <Settings />
          <span>Ajustes</span>
        </NavLink>
      </nav>

      <main id="app-content">
        {DEMO_MODE && (
          <p className="demo-banner" role="status">
            Versão de demonstração: os dados ficam salvos apenas neste navegador e o assistente usa respostas prontas.
          </p>
        )}
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;