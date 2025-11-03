import React from 'react';

// 1. Importamos os ícones
import { AlertTriangle, CheckCircle, Calendar } from 'lucide-react';

function NotificationsPage() {
  return (
    <section id="notifications-page" className="app-page">
      <h2>Notificações</h2>
      <div className="notification-list">
        <div className="notification-item card unread">
          {/* 2. Substituímos os <i> */}
          <div className="notification-icon"><AlertTriangle /></div>
          <div className="notification-content">
            <h4>Alerta de Orçamento</h4>
            <p>Você atingiu 90% do seu limite de gastos para "Lazer" este mês.</p>
            <span className="notification-time">Hoje, 09:15</span>
          </div>
        </div>
        <div className="notification-item card">
          <div className="notification-icon"><CheckCircle /></div>
          <div className="notification-content">
            <h4>Meta Atingida!</h4>
            <p>Parabéns! Você completou sua meta "Reserva de Emergência".</p>
            <span className="notification-time">Ontem, 17:30</span>
          </div>
        </div>
        <div className="notification-item card">
          <div className="notification-icon"><Calendar /></div>
          <div className="notification-content">
            <h4>Lembrete de Pagamento</h4>
            <p>Sua conta de "Aluguel" vence em 3 dias.</p>
            <span className="notification-time">2 dias atrás</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default NotificationsPage;