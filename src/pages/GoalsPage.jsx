// 1. Importamos 'useState'
import React, { useState } from 'react';

// 2. Importamos todos os ícones que vamos usar (para a lista e o formulário)
import { ChevronLeft, Plus, Plane, Edit2, Shield, Car, Home as HomeIcon, GraduationCap } from 'lucide-react';

// 3. Criamos um "mapa" de ícones para a lista (assim como fizemos em Despesas)
const goalIcons = {
  airplane: <Plane />,
  car: <Car />,
  home: <HomeIcon />,
  shield: <Shield />,
  'graduation-cap': <GraduationCap />
};

// 4. Nossos dados iniciais para a lista de "Outras Metas"
const initialOtherGoals = [
  { 
    id: 2, 
    name: 'Reserva de Emergência', 
    icon: 'shield', 
    current: 12000, 
    target: 12000 
  },
  { 
    id: 3, 
    name: 'Carro Novo', 
    icon: 'car', 
    current: 5000, 
    target: 50000 
  },
];

function GoalsPage() {
  // Estado para controlar a visibilidade do formulário (como antes)
  const [isEditing, setIsEditing] = useState(false);

  // 5. Estados para controlar os inputs do formulário
  const [goalName, setGoalName] = useState('');
  const [goalTarget, setGoalTarget] = useState('');
  const [goalCurrent, setGoalCurrent] = useState('');
  const [goalIcon, setGoalIcon] = useState('airplane'); // Valor inicial do <select>

  // 6. Estado para controlar a lista de "Outras Metas"
  const [otherGoals, setOtherGoals] = useState(initialOtherGoals);


  // 7. Funções para mostrar/esconder o formulário
  const showForm = () => {
    // Limpa o formulário antes de mostrar (para o caso de "Nova Meta")
    setGoalName('');
    setGoalTarget('');
    setGoalCurrent('');
    setGoalIcon('airplane');
    setIsEditing(true);
  };
  
  // (Esta função é para os botões "Editar", não vamos implementar agora, mas ela funcionaria aqui)
  // const showEditForm = (goal) => {
  //   setGoalName(goal.name);
  //   setGoalTarget(goal.target);
  //   setGoalCurrent(goal.current);
  //   setGoalIcon(goal.icon);
  //   setIsEditing(true);
  // };

  const showMainList = () => setIsEditing(false);

  // 8. Função para lidar com o envio do formulário
  const handleGoalSubmit = (event) => {
    event.preventDefault(); // Impede o recarregamento

    const newGoal = {
      id: Date.now(),
      name: goalName,
      icon: goalIcon,
      current: parseFloat(goalCurrent) || 0, // Garante que é um número
      target: parseFloat(goalTarget) || 0   // Garante que é um número
    };

    // Adiciona a nova meta na lista de "Outras Metas"
    setOtherGoals([newGoal, ...otherGoals]);

    // Esconde o formulário e volta para a lista
    showMainList();
  };


  return (
    <section id="goals-page" className="app-page">
      
      {/* --- FORMULÁRIO DE EDIÇÃO (Agora é controlado) --- */}
      <div id="goal-edit-page" className={`settings-subpage ${!isEditing ? 'hidden' : ''}`}>
        <div className="settings-header">
          <button className="settings-back-btn" onClick={showMainList}>
            <ChevronLeft />
          </button>
          <h2 id="goal-form-title">Nova Meta</h2>
        </div>
        
        {/* 9. Conectamos o <form> ao onSubmit */}
        <form onSubmit={handleGoalSubmit}>
          <div className="form-group">
            <label htmlFor="goal-name">Nome da Meta</label>
            {/* 10. Conectamos os inputs ao estado */}
            <input 
              type="text" 
              id="goal-name" 
              className="form-input" 
              placeholder="Ex: Viagem para o Japão" 
              value={goalName}
              onChange={(e) => setGoalName(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="goal-target-amount">Valor Total (R$)</label>
            <input 
              type="number" 
              id="goal-target-amount" 
              className="form-input" 
              placeholder="15000" 
              value={goalTarget}
              onChange={(e) => setGoalTarget(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="goal-current-amount">Valor Atual (R$)</label>
            <input 
              type="number" 
              id="goal-current-amount" 
              className="form-input" 
              placeholder="0" 
              value={goalCurrent}
              onChange={(e) => setGoalCurrent(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="goal-icon">Ícone (Lucide)</label>
            <select 
              id="goal-icon" 
              className="form-input"
              value={goalIcon}
              onChange={(e) => setGoalIcon(e.target.value)}
            >
              <option value="airplane">Viagem (airplane)</option>
              <option value="car">Carro (car)</option>
              <option value="home">Casa (home)</option>
              <option value="shield">Emergência (shield)</option>
              <option value="graduation-cap">Estudos (graduation-cap)</option>
            </select>
          </div>
          <button type="submit" className="btn-primary" style={{ width: '100%' }}>Salvar Meta</button>
        </form>
        {/* O botão "Excluir" pode ser adicionado depois, por enquanto o formulário é só de 'submit' */}
      </div>

      {/* --- PÁGINA PRINCIPAL (Lista de Metas) --- */}
      <div id="goals-main" className={isEditing ? 'hidden' : ''}>
        <div className="header" style={{ justifyContent: 'space-between', display: 'flex', alignItems: 'center' }}>
          <h2>Minhas Metas</h2>
          {/* Conectamos o botão "Nova Meta" */}
          <button className="btn-primary" id="goto-new-goal" onClick={showForm}>
            <Plus size={20} style={{ marginRight: '0.5rem' }} />
            Nova Meta
          </button>
        </div>

        {/* Card de Destaque (ainda estático, mas o botão editar funciona) */}
        <div className="featured-goal-card card">
          <div className="goal-card-header">
            <Plane />
            <h3>Viagem para o Japão</h3>
            {/* O botão de editar agora chama o showForm (que limpa o formulário) */}
            {/* No futuro, ele chamaria showEditForm(goal) */}
            <button className="btn-edit-goal" data-goal-id="1" onClick={showForm}>
              <Edit2 />
            </button>
          </div>
          <div className="goal-card-progress">
            <div className="progress-text">
              <span className="amount">R$ 8.500,00</span>
              <span>Meta: R$ 15.000,00</span>
            </div>
            <div className="progress-bar">
              <div className="progress-bar-fill" style={{ width: '56%' }}></div>
            </div>
          </div>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>Faltam R$ 6.500,00. No seu ritmo atual, você atingirá esta meta em 8 meses.</p>
        </div>

        <h3>Outras Metas</h3>
        
        {/* 11. LISTA DINÂMICA DE "OUTRAS METAS" */}
        <div className="goal-grid">
          {otherGoals.map((goal) => {
            // Calculamos a porcentagem
            const percentage = goal.target > 0 ? (goal.current / goal.target) * 100 : 100;
            const isCompleted = percentage >= 100;

            return (
              <div className="goal-card card" key={goal.id}>
                <div className="goal-card-header">
                  {/* Usamos o mapa de ícones */}
                  {goalIcons[goal.icon] || <Shield />}
                  <h3>{goal.name}</h3>
                  <button className="btn-edit-goal" data-goal-id={goal.id} onClick={showForm}>
                    <Edit2 />
                  </button>
                </div>
                <div className="goal-card-progress">
                  <div className="progress-text">
                    <span className="amount">R$ {goal.current.toFixed(2)}</span>
                    <span>{isCompleted ? '100%' : `${percentage.toFixed(0)}%`}</span>
                  </div>
                  <div className="progress-bar">
                    <div 
                      className="progress-bar-fill" 
                      style={{ 
                        width: `${isCompleted ? 100 : percentage}%`,
                        backgroundColor: isCompleted ? 'var(--color-positive)' : 'var(--color-gold)'
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default GoalsPage;