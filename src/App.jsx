import React, { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import useAppStore from './stores/appStore.js';

// Importando o Layout
import AppLayout from './components/AppLayout.jsx';

// Importando TODAS as páginas
import HomePage from './pages/HomePage.jsx';
import ExpensesPage from './pages/ExpensesPage.jsx';
import GoalsPage from './pages/GoalsPage.jsx';
import AiPage from './pages/AiPage.jsx';
import ReportsPage from './pages/ReportsPage.jsx';
import NotificationsPage from './pages/NotificationsPage.jsx';
import SettingsPage from './pages/SettingsPage.jsx';
// import LoginPage from './pages/LoginPage.jsx';
// import LandingPage from './pages/LandingPage.jsx';

function App() {
  const theme = useAppStore((state) => state.theme);
  useEffect(() => {
   console.log('EFFECT RODOU. TEMA ATUAL É:', theme);
   if (theme === 'light') {
     document.body.classList.add('light-theme');
   } else {
     document.body.classList.remove('light-theme');
  }
  }, [theme]);
  return (
    <Routes>
      {/* Rota do App Principal */}
      <Route path="/app" element={<AppLayout />}>
        {/* Definindo todas as rotas filhas */}
        <Route index element={<HomePage />} />
        <Route path="home" element={<HomePage />} />
        <Route path="expenses" element={<ExpensesPage />} />
        <Route path="goals" element={<GoalsPage />} />
        <Route path="ai" element={<AiPage />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route path="notifications" element={<NotificationsPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>

      {/* Rotas temporárias para você navegar */}
      <Route path="/login" element={<div><h1>Página de Login</h1><a href="/app">Entrar no App</a></div>} />
      <Route path="/" element={<div><h1>Landing Page</h1><a href="/login">Ir para Login</a> | <a href="/app">Ir para App</a></div>} />
    </Routes>
  );
}

export default App;