// Espera o DOM carregar completamente antes de executar o script
document.addEventListener('DOMContentLoaded', () => {

    // --- Configuração Geral dos Gráficos ---
    // Define a cor padrão da fonte para os gráficos, para que fiquem legíveis no fundo escuro
    Chart.defaults.color = '#EAEAEA';
    Chart.defaults.borderColor = '#444';

    // --- Gráfico 1: Evolução do Patrimônio (Gráfico de Linha) ---
    const ctxPatrimonio = document.getElementById('patrimonioChart');
    if (ctxPatrimonio) {
        new Chart(ctxPatrimonio, {
            type: 'line',
            data: {
                labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out'],
                datasets: [{
                    label: 'Patrimônio Total (R$)',
                    data: [10000, 10500, 11200, 11000, 12000, 12800, 13500, 14000, 15200, 16000],
                    borderColor: '#D4AF37', // Cor da linha (Dourado)
                    backgroundColor: 'rgba(212, 175, 55, 0.1)', // Cor do preenchimento
                    fill: true,
                    tension: 0.3, // Deixa a linha suave
                    pointBackgroundColor: '#D4AF37',
                    pointBorderColor: '#FFF'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: false,
                        ticks: {
                            // Formata o eixo Y como moeda
                            callback: function(value, index, values) {
                                return 'R$ ' + value.toLocaleString('pt-BR');
                            }
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: true,
                        position: 'top',
                    },
                    tooltip: {
                        backgroundColor: '#000',
                        titleColor: '#D4AF37',
                        bodyColor: '#FFF',
                        callbacks: {
                            label: function(context) {
                                let label = context.dataset.label || '';
                                if (label) {
                                    label += ': ';
                                }
                                if (context.parsed.y !== null) {
                                    label += new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(context.parsed.y);
                                }
                                return label;
                            }
                        }
                    }
                }
            }
        });
    }

    // --- Gráfico 2: Alocação de Ativos (Gráfico de Rosca/Doughnut) ---
    const ctxAlocacao = document.getElementById('alocacaoChart');
    if (ctxAlocacao) {
        new Chart(ctxAlocacao, {
            type: 'doughnut',
            data: {
                labels: ['Renda Fixa', 'Ações (BR)', 'Ações (EUA)', 'Fundos Imobiliários', 'Criptomoedas'],
                datasets: [{
                    label: 'Alocação',
                    data: [40, 25, 15, 10, 10], // Valores em %
                    backgroundColor: [
                        '#B8860B', // Dourado Escuro
                        '#D4AF37', // Dourado
                        '#FFD700', // Dourado Claro
                        '#F0E68C', // Khaki (Dourado pálido)
                        '#DAA520'  // Goldenrod
                    ],
                    borderColor: '#1E1E1E', // Cor de fundo do card para dar espaçamento
                    borderWidth: 3
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                let label = context.label || '';
                                if (label) {
                                    label += ': ';
                                }
                                if (context.parsed !== null) {
                                    label += context.parsed + '%';
                                }
                                return label;
                            }
                        }
                    }
                }
            }
        });
    }
    // --- Seção Planejador Financeiro ---
    const plannerForm = document.getElementById('planner-form');
    const descricaoInput = document.getElementById('planner-descricao');
    const dataInput = document.getElementById('planner-data');
    const tipoInput = document.getElementById('planner-tipo');
    const listaEntradas = document.getElementById('lista-entradas');
    const listaSaidas = document.getElementById('lista-saidas');

    // Placeholder original
    const placeholderEntrada = listaEntradas.innerHTML;
    const placeholderSaida = listaSaidas.innerHTML;

    if (plannerForm) {
        plannerForm.addEventListener('submit', function(event) {
            event.preventDefault();

            const descricao = descricaoInput.value;
            const data = dataInput.value; // Formato YYYY-MM-DD
            const tipo = tipoInput.value;

            if (!descricao || !data) return; // Não adiciona se estiver vazio

            // Formata data para DD/MM/YYYY
            // Adiciona {timeZone: 'UTC'} para evitar problemas de fuso horário
            const dataObj = new Date(data + 'T00:00:00');
            const dataFormatada = dataObj.toLocaleDateString('pt-BR');

            // Cria o novo item da lista
            const li = document.createElement('li');
            li.classList.add(tipo);
            li.innerHTML = `
                <div>
                    <span>${descricao}</span>
                    <div class="data">${dataFormatada}</div>
                </div>
                <button class="delete-btn">&times;</button>
            `;

            // Adiciona na lista correta
            if (tipo === 'entrada') {
                // Remove placeholder se for o primeiro item
                if (listaEntradas.querySelector('em')) {
                    listaEntradas.innerHTML = '';
                }
                listaEntradas.appendChild(li);
            } else {
                // Remove placeholder se for o primeiro item
                if (listaSaidas.querySelector('em')) {
                    listaSaidas.innerHTML = '';
                }
                listaSaidas.appendChild(li);
            }

            // Limpa o formulário
            plannerForm.reset();
        });
    }

    // Função para lidar com deleção (usando delegação de evento)
    function handleListClick(event) {
        if (event.target.classList.contains('delete-btn')) {
            const item = event.target.parentElement;
            const list = item.parentElement;

            item.remove(); // Remove o item

            // Verifica se a lista está vazia para adicionar o placeholder de volta
            if (list.children.length === 0) {
                if (list.id === 'lista-entradas') {
                    list.innerHTML = placeholderEntrada;
                } else {
                    list.innerHTML = placeholderSaida;
                }
            }
        }
    }

    if (listaEntradas) {
        listaEntradas.addEventListener('click', handleListClick);
    }
    if (listaSaidas) {
        listaSaidas.addEventListener('click', handleListClick);
    }

});
//codigo marcelo
document.addEventListener('DOMContentLoaded', () => {
            
    // Ativa os ícones Lucide
    lucide.createIcons();

    // --- Variáveis Globais de Estado ---
    const state = {
        userName: "Usuário",
        preferredChart: "line", // 'line' ou 'bar'
        theme: "dark" // 'dark' ou 'light'
    };
    
    const charts = {
        main: null,
        expenses: null
    };

    // --- Seletores de DOM ---
    const body = document.body;
    const loginPage = document.getElementById('login-page');
    const preferencesPage = document.getElementById('preferences-page');
    const mainApp = document.getElementById('main-app');
    
    const loginButton = document.getElementById('login-button');
    const savePrefsButton = document.getElementById('save-prefs-button');
    
    const themeTogglePref = document.getElementById('theme-toggle-pref');
    const themeToggleSettings = document.getElementById('theme-toggle-settings');
    const chartOptions = document.querySelectorAll('.chart-option');
    
    const navButtons = document.querySelectorAll('.nav-button');
    const appPages = document.querySelectorAll('#app-content .app-page');
    
    const chatMessages = document.getElementById('chat-messages');
    const chatInput = document.getElementById('chat-input');
    const chatSendButton = document.getElementById('chat-send-button');

    const logoutButton = document.getElementById('logout-button');
    
    const shortcutLinks = document.querySelectorAll('[data-page-link]');
    
    // --- Novos Seletores de Ajustes ---
    const settingsPage = document.getElementById('settings-page');
    const settingsMain = document.getElementById('settings-main');
    const settingsSubpages = document.querySelectorAll('.settings-subpage');
    const settingsBackButtons = document.querySelectorAll('.settings-back-btn');
    const gotoChangePassword = document.getElementById('goto-change-password');
    const gotoSpendingAlerts = document.getElementById('goto-spending-alerts');
    const chartPrefButtonsSettings = document.querySelectorAll('.chart-pref-btn');

    // --- Funções de Navegação ---

    /**
     * Mostra uma página principal e esconde as outras.
     * @param {string} pageId - O ID da página (ex: 'login-page')
     */
    function showMainPage(pageId) {
        [loginPage, preferencesPage, mainApp].forEach(page => {
            page.classList.add('hidden');
        });
        const pageToShow = document.getElementById(pageId);
        if (pageToShow) {
            pageToShow.classList.remove('hidden');
        }
    }

    /**
     * Mostra uma sub-página dentro do app principal (Home, Despesas, etc.)
     * @param {string} pageId - O ID da sub-página (ex: 'home-page')
     */
    function showAppPage(pageId) {
        // Esconde todas as páginas de conteúdo
        appPages.forEach(page => page.classList.add('hidden'));
        
        // Mostra a página alvo
        const pageToShow = document.getElementById(pageId);
        if (pageToShow) {
            pageToShow.classList.remove('hidden');
        }
        
        // Atualiza o estado ativo da navegação
        navButtons.forEach(button => {
            button.classList.toggle('active', button.dataset.page === pageId);
        });
        
        // Renderiza gráficos específicos se a página for Despesas
        if (pageId === 'expenses-page') {
            renderExpensesChart();
        }
        
        // Se for a página de Ajustes, reseta para o menu principal
        if (pageId === 'settings-page') {
            showSettingsMain();
        }
    }
    
    // --- Funções de Navegação Interna (Ajustes) (NOVO) ---
    
    /**
     * Mostra uma sub-página dentro de Ajustes (ex: 'settings-change-password')
     * @param {string} subpageId - O ID da sub-página
     */
    function showSettingsSubpage(subpageId) {
        settingsMain.classList.add('hidden');
        settingsSubpages.forEach(sp => sp.classList.add('hidden'));
        
        const subpageToShow = document.getElementById(subpageId);
        if (subpageToShow) {
            subpageToShow.classList.remove('hidden');
        }
    }

    /**
     * Mostra o menu principal de Ajustes e esconde as sub-páginas
     */
    function showSettingsMain() {
        settingsSubpages.forEach(sp => sp.classList.add('hidden'));
        settingsMain.classList.remove('hidden');
    }

    
    // --- Funções de Tema ---
    
    /**
     * Aplica o tema (claro ou escuro) ao body.
     * @param {string} theme - 'light' ou 'dark'
     */
    function applyTheme(theme) {
        state.theme = theme;
        if (theme === 'light') {
            body.classList.add('light-theme');
            themeTogglePref.checked = false;
            themeToggleSettings.checked = false;
        } else {
            body.classList.remove('light-theme');
            themeTogglePref.checked = true;
            themeToggleSettings.checked = true;
        }
        // Atualiza os gráficos para o novo tema
        updateChartColors();
    }

    function handleThemeToggle(event) {
        applyTheme(event.target.checked ? 'dark' : 'light');
    }

    // --- Funções de Gráficos ---

    /**
     * Sincroniza a seleção de gráfico entre a tela de Preferências e Ajustes.
     */
    function syncChartPreference(chartType) {
        state.preferredChart = chartType;
        
        // Sincroniza botões em Preferências
        chartOptions.forEach(opt => {
            opt.classList.toggle('selected', opt.dataset.chartType === chartType);
        });
        
        // Sincroniza botões em Ajustes
        chartPrefButtonsSettings.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.chartType === chartType);
        });
        
        // Renderiza o gráfico principal novamente
        renderMainChart();
    }

    /**
     * Obtém as cores corretas para os gráficos com base no tema.
     */
    function getChartColors() {
        const isLight = state.theme === 'light';
        return {
            text: isLight ? varToHex('--color-text-light-secondary') : varToHex('--color-text-secondary'),
            grid: isLight ? varToHex('--color-border-light') : varToHex('--color-border')
        };
    }
    
    /**
     * Converte uma variável CSS para seu valor Hex.
     */
    function varToHex(varName) {
        return getComputedStyle(body).getPropertyValue(varName).trim();
    }

    /**
     * Atualiza as cores de todos os gráficos ativos.
     */
    function updateChartColors() {
        const colors = getChartColors();
        
        [charts.main, charts.expenses].forEach(chartInstance => {
            if (chartInstance) {
                if (chartInstance.options.scales.x) { // Proteção para doughnut
                    chartInstance.options.scales.x.ticks.color = colors.text;
                    chartInstance.options.scales.x.grid.color = colors.grid;
                    chartInstance.options.scales.y.ticks.color = colors.text;
                    chartInstance.options.scales.y.grid.color = colors.grid;
                }
                if (chartInstance.options.plugins.legend) {
                    chartInstance.options.plugins.legend.labels.color = colors.text;
                }
                chartInstance.update();
            }
        });
    }

    /**
     * Renderiza o gráfico principal na tela Home.
     */
    function renderMainChart() {
        if (!document.getElementById('mainChart')) return; // Não renderiza se a tela não estiver carregada
        
        const ctx = document.getElementById('mainChart').getContext('2d');
        const chartTitle = document.getElementById('main-chart-title');
        const colors = getChartColors();
        
        const lineData = {
            labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
            datasets: [{
                label: 'Patrimônio',
                data: [10000, 10500, 11200, 11000, 12000, 12800],
                borderColor: varToHex('--color-gold'),
                backgroundColor: 'rgba(212, 175, 55, 0.1)',
                fill: true,
                tension: 0.3
            }]
        };

        const barData = {
            labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
            datasets: [
                {
                    label: 'Receitas',
                    data: [5000, 5200, 5500, 5100, 5800, 6000],
                    backgroundColor: varToHex('--color-positive'),
                },
                {
                    label: 'Despesas',
                    data: [3000, 3100, 3400, 3000, 3500, 3200],
                    backgroundColor: varToHex('--color-negative'),
                }
            ]
        };

        let data, type;
        if (state.preferredChart === 'line') {
            data = lineData;
            type = 'line';
            chartTitle.textContent = "Evolução do Patrimônio";
        } else {
            data = barData;
            type = 'bar';
            chartTitle.textContent = "Receita x Despesa (6 Meses)";
        }

        if (charts.main) {
            charts.main.destroy();
        }

        charts.main = new Chart(ctx, {
            type: type,
            data: data,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: false,
                        ticks: { color: colors.text },
                        grid: { color: colors.grid }
                    },
                    x: {
                        ticks: { color: colors.text },
                        grid: { color: colors.grid }
                    }
                },
                plugins: {
                    legend: {
                        labels: { color: colors.text }
                    }
                }
            }
        });
    }
    
    /**
     * Renderiza o gráfico de despesas (Doughnut).
     */
    function renderExpensesChart() {
        if (!document.getElementById('expensesChart')) return; // Não renderiza se a tela não estiver carregada
        if (charts.expenses) return; // Só renderiza se não existir
        
        const ctx = document.getElementById('expensesChart').getContext('2d');
        const colors = getChartColors();
        
        const data = {
            labels: ['Alimentação', 'Moradia', 'Transporte', 'Lazer', 'Outros'],
            datasets: [{
                label: 'Gastos por Categoria',
                data: [450, 1800, 300, 250, 320],
                backgroundColor: [
                    varToHex('--color-gold'),
                    varToHex('--color-gold-dark'),
                    '#DAA520',
                    '#F0E68C',
                    varToHex('--color-neutral')
                ],
                borderColor: state.theme === 'dark' ? varToHex('--color-card-dark') : varToHex('--color-card-light'),
                borderWidth: 4
            }]
        };

        charts.expenses = new Chart(ctx, {
            type: 'doughnut',
            data: data,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { color: colors.text }
                    }
                }
            }
        });
    }
    
    // --- Funções da IA (Simulação) ---

    function addChatMessage(message, sender) {
        const msgDiv = document.createElement('div');
        msgDiv.classList.add('chat-message', sender);
        
        const senderSpan = document.createElement('span');
        senderSpan.classList.add('sender');
        senderSpan.textContent = (sender === 'user') ? state.userName : 'Aureum IA';
        
        msgDiv.appendChild(senderSpan);
        msgDiv.appendChild(document.createTextNode(message));
        
        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight; // Auto-scroll
    }

    function handleChatSend() {
        const message = chatInput.value.trim();
        if (message === '') return;
        
        addChatMessage(message, 'user');
        chatInput.value = '';
        
        // Simula resposta da IA
        setTimeout(() => {
            let aiResponse = "Desculpe, não entendi. Pode perguntar sobre seus gastos ou como economizar?";
            if (message.toLowerCase().includes("economizar")) {
                aiResponse = "Claro! Notei que seus gastos com 'Lazer' aumentaram 15% este mês. Que tal definir um orçamento semanal para essa categoria?";
            } else if (message.toLowerCase().includes("gastos")) {
                aiResponse = "Seu maior gasto este mês foi com 'Moradia' (R$ 1.800,00), seguido por 'Alimentação' (R$ 450,00).";
            }
            addChatMessage(aiResponse, 'ai');
        }, 1000);
    }

    // --- Event Listeners ---

    // 1. Login
    loginButton.addEventListener('click', (e) => {
        e.preventDefault(); // Impede envio do formulário
        showMainPage('preferences-page');
    });

    // 2. Preferências
    themeTogglePref.addEventListener('change', handleThemeToggle);
    
    chartOptions.forEach(option => {
        option.addEventListener('click', () => {
            // Apenas atualiza o estado, o gráfico é renderizado ao salvar
            state.preferredChart = option.dataset.chartType; 
            chartOptions.forEach(opt => opt.classList.remove('selected'));
            option.classList.add('selected');
        });
    });

    savePrefsButton.addEventListener('click', () => {
        // Sincroniza o estado final antes de ir para o app
        syncChartPreference(state.preferredChart);
        showMainPage('main-app');
        showAppPage('home-page'); // Mostra a Home ao entrar
        // renderMainChart() é chamado dentro de syncChartPreference
    });
    
    // 3. Navegação Principal
    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            showAppPage(button.dataset.page);
        });
    });
    
    // 4. Atalhos da Home
    shortcutLinks.forEach(link => {
        link.addEventListener('click', () => {
            showAppPage(link.dataset.pageLink);
        });
    });

    // 5. Chat da IA
    chatSendButton.addEventListener('click', handleChatSend);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleChatSend();
        }
    });
    
    // 6. Configurações (ATUALIZADO)
    themeToggleSettings.addEventListener('change', handleThemeToggle);

    // Navegação interna de Ajustes
    gotoChangePassword.addEventListener('click', () => showSettingsSubpage('settings-change-password'));
    gotoSpendingAlerts.addEventListener('click', () => showSettingsSubpage('settings-spending-alerts'));
    settingsBackButtons.forEach(button => {
        button.addEventListener('click', () => showSettingsMain());
    });

    // Seletor de gráfico em Ajustes
    chartPrefButtonsSettings.forEach(button => {
        button.addEventListener('click', () => {
            syncChartPreference(button.dataset.chartType);
        });
    });

    logoutButton.addEventListener('click', () => {
        // Reseta o estado e volta ao login
        state.preferredChart = 'line';
        applyTheme('dark');
        showMainPage('login-page');
        // Destrói gráficos para recriar no próximo login
        if(charts.main) charts.main.destroy();
        if(charts.expenses) charts.expenses.destroy();
        charts.main = null;
        charts.expenses = null;
    });

    // --- Inicialização ---
    applyTheme(state.theme); // Aplica o tema escuro inicial
    syncChartPreference(state.preferredChart); // Sincroniza estado inicial do gráfico
});
