// 1. Importamos 'useState' e 'useEffect'
import React, { useState, useEffect } from 'react';
// 2. Importamos todos os ícones que vamos usar (para a lista e o formulário)
import { ChevronLeft, Plus, Plane, Edit2, Shield, Car, Home as HomeIcon, GraduationCap } from 'lucide-react';

// <-- 3. Importamos as NOVAS funções da API
import { fetchMetas, createMeta, updateMeta, deleteMeta } from '../services/apiService.js';

// 4. Criamos um "mapa" de ícones para a lista (assim como fizemos em Despesas)
const goalIcons = {
  airplane: <Plane />,
  car: <Car />,
  home: <HomeIcon />,
  shield: <Shield />,
  'graduation-cap': <GraduationCap />
};

function GoalsPage() {
  // Estado para controlar a visibilidade do formulário (como antes)
  const [isEditing, setIsEditing] = useState(false);
  
  // <-- 5. NOVO ESTADO: Guarda o ID da meta que estamos editando.
  // null = criando uma nova meta
  // (um número) = editando a meta com esse ID
  const [currentGoalId, setCurrentGoalId] = useState(null); 

  // Estados do formulário (como antes)
  const [goalName, setGoalName] = useState('');
  const [goalTarget, setGoalTarget] = useState('');
  const [goalCurrent, setGoalCurrent] = useState('');
  const [goalIcon, setGoalIcon] = useState('airplane');
  
  // Estados da lista (como antes)
  const [otherGoals, setOtherGoals] = useState([]); // <-- Começa vazio, já que vamos carregar do banco
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const usuarioId = 1;

  useEffect(() => {
    const loadMetas = async () => {
      try {
        setLoading(true);
        const response = await fetchMetas(usuarioId);
        if (response.success && response.data) {
          // A API JÁ RETORNA OS NOMES CERTOS (name, current, target)
          // Nós não precisamos de "mapear" (traduzir) nada.
          // Apenas calculamos a 'percentage' que faltava.
          
          const goalsFromApi = response.data.map(meta => ({
            ...meta, // Copia tudo (id, name, current, target, icon)
            percentage: meta.target > 0 ? Math.min((meta.current / meta.target) * 100, 100) : 100
          }));
          
          setOtherGoals(goalsFromApi);
        }
        setError(null);
      } catch (err) {
        console.error('Erro ao carregar metas:', err);
        setError('Erro ao carregar metas.');
      } finally {
        setLoading(false);
      }
    };
    loadMetas();
  }, [usuarioId]);

  // <-- 6. Função ATUALIZADA para "Nova Meta"
  const showForm = () => {
    // Limpa os campos
    setGoalName('');
    setGoalTarget('');
    setGoalCurrent('');
    setGoalIcon('airplane');
    setCurrentGoalId(null); // <-- Define que estamos criando (ID nulo)
    setIsEditing(true); // <-- Mostra o formulário
  };

  // <-- 7. NOVA Função para "Editar Meta"
  const handleEditClick = (goal) => {
    // Carrega os dados da meta clicada no formulário
    setGoalName(goal.name);
    setGoalTarget(goal.target);
    setGoalCurrent(goal.current);
    setGoalIcon(goal.icon);
    setCurrentGoalId(goal.id); // <-- Define o ID da meta que estamos editando
    setIsEditing(true); // <-- Mostra o formulário
  };


  const showMainList = () => setIsEditing(false);

  // <-- 8. Função de Submit ATUALIZADA (agora faz CREATE e UPDATE)
  const handleGoalSubmit = async (event) => {
    event.preventDefault();

    const newGoalData = {
      usuario_id: usuarioId,
      nome: goalName,
      descricao: '', // Você pode adicionar um campo para isso se quiser
      valor_alvo: parseFloat(goalTarget) || 0,
      valor_atual: parseFloat(goalCurrent) || 0,
      icone: goalIcon
    };

    try {
      if (currentGoalId === null) {
        // --- LÓGICA DE CRIAR (ID é nulo) ---
        const response = await createMeta(newGoalData);
        if (response.success) {
          const newGoal = {
            id: response.id,
            name: goalName,
            icon: goalIcon,
            current: parseFloat(goalCurrent) || 0,
            target: parseFloat(goalTarget),
            percentage: (parseFloat(goalCurrent) || 0) / parseFloat(goalTarget) * 100
          };
          setOtherGoals([newGoal, ...otherGoals]); // Adiciona na lista local
          showMainList();
          alert('Meta criada com sucesso!');
        }
      } else {
        // --- LÓGICA DE ATUALIZAR (ID existe) ---
        const response = await updateMeta(currentGoalId, newGoalData);
        if (response.success) {
          // Cria o objeto da meta atualizada
          const updatedGoal = {
            id: currentGoalId,
            name: goalName,
            icon: goalIcon,
            current: parseFloat(goalCurrent) || 0,
            target: parseFloat(goalTarget),
            percentage: (parseFloat(goalCurrent) || 0) / parseFloat(goalTarget) * 100
          };
          // Atualiza a lista local
          setOtherGoals(otherGoals.map(g => g.id === currentGoalId ? updatedGoal : g));
          showMainList();
          alert('Meta atualizada com sucesso!');
        }
      }
    } catch (err) {
      console.error('Erro ao salvar meta:', err);
      alert('Erro ao salvar meta. Tente novamente.');
    }
  };

  // <-- 9. NOVA Função para DELETAR
  const handleDelete = async () => {
    // Pede confirmação
    if (!window.confirm("Tem certeza que deseja excluir esta meta?")) {
      return;
    }

    try {
      const response = await deleteMeta(currentGoalId);
      if (response.success) {
        // Remove a meta da lista local
        setOtherGoals(otherGoals.filter(g => g.id !== currentGoalId));
        showMainList();
        alert('Meta excluída com sucesso!');
      }
    } catch (err) {
      console.error('Erro ao excluir meta:', err);
      alert('Erro ao excluir meta. Tente novamente.');
    }
  };


  return (
    <section id="goals-page" className="app-page">
      {/* --- FORMULÁRIO DE EDIÇÃO (Agora é controlado) --- */}
      <div id="goal-edit-page" className={`settings-subpage ${!isEditing ? 'hidden' : ''}`}>
        <div className="settings-header">
          <button className="settings-back-btn" onClick={showMainList}>
            <ChevronLeft />
          </button>
          {/* <-- Título dinâmico */}
          <h2 id="goal-form-title">{currentGoalId ? 'Editar Meta' : 'Nova Meta'}</h2>
        </div>
        
        <form onSubmit={handleGoalSubmit}>
          <div className="form-group">
            <label htmlFor="goal-name">Nome da Meta</label>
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
            <label htmlFor="goal-icon">Ícone</label>
            <select
              id="goal-icon"
              className="form-input"
              value={goalIcon}
              onChange={(e) => setGoalIcon(e.target.value)}
            >
              <option value="airplane">Viagem</option>
              <option value="car">Carro</option>
              <option value="home">Casa</option>
              <option value="shield">Emergência</option>
              <option value="graduation-cap">Estudos</option>
            </select>
          </div>
          <button type="submit" className="btn-primary" style={{ width: '100%' }}>Salvar Meta</button>
          
          {/* <-- 10. NOVO Botão de Excluir (só aparece se estiver editando) */}
          {currentGoalId && (
            <button 
              type="button" // <-- 'type="button"' impede o envio do formulário
              className="btn-secondary" 
              onClick={handleDelete}
              style={{ width: '100%', marginTop: '1rem', color: 'var(--color-negative)', borderColor: 'var(--color-negative)' }}
            >
              Excluir Meta
            </button>
          )}
        </form>
      </div>

      {/* --- Lista principal - lista de metas --- */}
      <div id="goals-main" className={isEditing ? 'hidden' : ''}>
        <div className="header" style={{ justifyContent: 'space-between', display: 'flex', alignItems: 'center' }}>
          <h2>Minhas Metas</h2>
          {/* <-- Botão de Nova Meta agora chama showForm */}
          <button className="btn-primary" id="goto-new-goal" onClick={showForm}>
            <Plus size={20} style={{ marginRight: '0.5rem' }} />
            Nova Meta
          </button>
        </div>

        {error && (
            <div style={{ padding: '10px', marginBottom: '20px', backgroundColor: '#ffebee', color: '#c62828', borderRadius: '4px' }}>
              {error}
            </div>
        )}

        {/* --- Card de Destaque (Removido) --- */}
        {/* <-- 11. Eu removi o card estático "Viagem para o Japão".
             Agora, TODAS as metas vêm da sua lista dinâmica "Outras Metas" abaixo.
             Se você quiser um "destaque", a lógica precisa ser mais complexa
             (ex: separar a lista em 'destaque' e 'outras').
             Por enquanto, é mais limpo mostrar tudo em um lugar só.
        */}

        <h3>Outras Metas {loading && '(Carregando...)'}</h3>

        <div className="goal-grid">
          {loading ? (
            <p>Carregando metas...</p>
          ) : otherGoals.length === 0 ? (
            <p>Nenhuma meta registrada.</p>
          ) : (
            otherGoals.map((goal) => {
              // <-- Calculamos a porcentagem (arredondada)
              const percentage = goal.target > 0 ? Math.min((goal.current / goal.target) * 100, 100) : 100;
              const isCompleted = percentage >= 100;
              
              return (
                <div className="goal-card card" key={goal.id}>
                  <div className="goal-card-header">
                    {goalIcons[goal.icon] || <Shield />}
                    <h3>{goal.name}</h3>
                    {/* <-- 12. Botão de Editar agora passa a 'meta' inteira */}
                    <button className="btn-edit-goal" data-goal-id={goal.id} onClick={() => handleEditClick(goal)}>
                      <Edit2 />
                    </button>
                  </div>
                  <div className="goal-card-progress">
                    <div className="progress-text">
                      {/* <-- Corrigido para mostrar BRL corretamente */}
                      <span className="amount">R$ {Number(goal.current).toFixed(2)}</span>
                      <span>{isCompleted ? '100%' : `${percentage.toFixed(0)}%`}</span>
                    </div>
                    <div className="progress-bar">
                      <div
                        className="progress-bar-fill"
                        style={{
                          width: `${percentage}%`, // <-- Usamos o valor arredondado
                          backgroundColor: isCompleted ? 'var(--color-positive)' : 'var(--color-gold)'
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}

export default GoalsPage;
