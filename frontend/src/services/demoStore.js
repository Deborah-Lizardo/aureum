// Modo demonstração: simula a API do backend usando o localStorage do navegador.
// É usado quando o site roda sem servidor (por exemplo, no GitHub Pages).
// Os dados ficam salvos apenas no navegador de quem está usando.

const STORAGE_KEY = 'aureum-demo-v1';

const CATEGORIES = {
    1: 'Alimentação',
    2: 'Moradia',
    3: 'Transporte',
    4: 'Lazer',
    5: 'Outros',
};

// Gera uma data no formato YYYY-MM-DD, "dias" antes de hoje
function daysAgo(days) {
    const date = new Date();
    date.setDate(date.getDate() - days);
    return date.toISOString().split('T')[0];
}

function seedData() {
    return {
        nextId: 100,
        despesas: [
            { id: 1, descricao: 'Supermercado', valor: 320.5, categoria_id: 1, data_despesa: daysAgo(1) },
            { id: 2, descricao: 'Aluguel', valor: 1800, categoria_id: 2, data_despesa: daysAgo(3) },
            { id: 3, descricao: 'Ônibus e metrô', valor: 120, categoria_id: 3, data_despesa: daysAgo(5) },
            { id: 4, descricao: 'Cinema', valor: 64, categoria_id: 4, data_despesa: daysAgo(8) },
            { id: 5, descricao: 'Padaria', valor: 38.9, categoria_id: 1, data_despesa: daysAgo(10) },
            { id: 6, descricao: 'Internet', valor: 99.9, categoria_id: 2, data_despesa: daysAgo(15) },
        ],
        metas: [
            { id: 1, nome: 'Reserva de emergência', descricao: '', valor_alvo: 10000, valor_atual: 4200, icone: 'shield' },
            { id: 2, nome: 'Viagem de férias', descricao: '', valor_alvo: 6000, valor_atual: 1500, icone: 'plane' },
            { id: 3, nome: 'Notebook novo', descricao: '', valor_alvo: 5000, valor_atual: 3900, icone: 'laptop' },
        ],
    };
}

function load() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            return JSON.parse(saved);
        }
    } catch (error) {
        console.warn('Não foi possível ler os dados da demonstração:', error);
    }
    const data = seedData();
    save(data);
    return data;
}

function save(data) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
        console.warn('Não foi possível salvar os dados da demonstração:', error);
    }
}

function newId(data) {
    data.nextId += 1;
    return data.nextId;
}

// ---------- Despesas (mesmo formato de resposta do backend) ----------

function formatDespesa(despesa) {
    return {
        id: despesa.id,
        name: despesa.descricao,
        amount: Number(despesa.valor),
        data_despesa: despesa.data_despesa,
        date: new Date(despesa.data_despesa + 'T00:00:00').toLocaleDateString('pt-BR'),
        category: CATEGORIES[despesa.categoria_id] || 'Outros',
    };
}

export function listDespesas() {
    const data = load();
    const sorted = [...data.despesas].sort((a, b) => b.data_despesa.localeCompare(a.data_despesa));
    const list = sorted.map(formatDespesa);
    return { success: true, data: list, total: list.length };
}

export function getDespesa(id) {
    const despesa = load().despesas.find((item) => item.id === Number(id));
    if (!despesa) {
        return { success: false, error: 'Despesa não encontrada' };
    }
    return { success: true, data: despesa };
}

export function addDespesa(body) {
    const data = load();
    const despesa = {
        id: newId(data),
        descricao: body.descricao,
        valor: Number(body.valor),
        categoria_id: Number(body.categoria_id) || 5,
        data_despesa: body.data_despesa || daysAgo(0),
    };
    data.despesas.push(despesa);
    save(data);
    return { success: true, id: despesa.id };
}

export function editDespesa(id, body) {
    const data = load();
    const despesa = data.despesas.find((item) => item.id === Number(id));
    if (!despesa) {
        return { success: false, error: 'Despesa não encontrada' };
    }
    despesa.descricao = body.descricao;
    despesa.valor = Number(body.valor);
    despesa.categoria_id = Number(body.categoria_id) || despesa.categoria_id;
    despesa.data_despesa = body.data_despesa || despesa.data_despesa;
    save(data);
    return { success: true };
}

export function removeDespesa(id) {
    const data = load();
    data.despesas = data.despesas.filter((item) => item.id !== Number(id));
    save(data);
    return { success: true };
}

// ---------- Metas (mesmo formato de resposta do backend) ----------

function formatMeta(meta) {
    const percentage = meta.valor_alvo > 0 ? (meta.valor_atual / meta.valor_alvo) * 100 : 0;
    return {
        id: meta.id,
        name: meta.nome,
        description: meta.descricao,
        current: Number(meta.valor_atual),
        target: Number(meta.valor_alvo),
        icon: meta.icone,
        percentage: Math.min(percentage, 100),
    };
}

export function listMetas() {
    const list = load().metas.map(formatMeta);
    return { success: true, data: list, total: list.length };
}

export function getMeta(id) {
    const meta = load().metas.find((item) => item.id === Number(id));
    if (!meta) {
        return { success: false, error: 'Meta não encontrada' };
    }
    return { success: true, data: meta };
}

export function addMeta(body) {
    const data = load();
    const meta = {
        id: newId(data),
        nome: body.nome,
        descricao: body.descricao || '',
        valor_alvo: Number(body.valor_alvo) || 0,
        valor_atual: Number(body.valor_atual) || 0,
        icone: body.icone,
    };
    data.metas.unshift(meta);
    save(data);
    return { success: true, id: meta.id };
}

export function editMeta(id, body) {
    const data = load();
    const meta = data.metas.find((item) => item.id === Number(id));
    if (!meta) {
        return { success: false, error: 'Meta não encontrada' };
    }
    meta.nome = body.nome;
    meta.descricao = body.descricao || '';
    meta.valor_alvo = Number(body.valor_alvo) || 0;
    meta.valor_atual = Number(body.valor_atual) || 0;
    meta.icone = body.icone;
    save(data);
    return { success: true };
}

export function removeMeta(id) {
    const data = load();
    data.metas = data.metas.filter((item) => item.id !== Number(id));
    save(data);
    return { success: true };
}

// ---------- Assistente (respostas prontas, sem IA de verdade) ----------

function formatMoney(value) {
    return Number(value).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function normalize(text) {
    return text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}

export function demoReply(message) {
    const data = load();
    const question = normalize(message);

    const total = data.despesas.reduce((sum, item) => sum + Number(item.valor), 0);

    const totalsByCategory = {};
    for (const item of data.despesas) {
        const name = CATEGORIES[item.categoria_id] || 'Outros';
        totalsByCategory[name] = (totalsByCategory[name] || 0) + Number(item.valor);
    }
    const ranking = Object.entries(totalsByCategory).sort((a, b) => b[1] - a[1]);

    let reply;

    if (question.includes('meta')) {
        const lines = data.metas.map((meta) => {
            const percentage = meta.valor_alvo > 0 ? Math.round((meta.valor_atual / meta.valor_alvo) * 100) : 0;
            return `• ${meta.nome}: ${formatMoney(meta.valor_atual)} de ${formatMoney(meta.valor_alvo)} (${percentage}%)`;
        });
        reply = lines.length
            ? `Suas metas agora:\n${lines.join('\n')}`
            : 'Você ainda não tem metas. Que tal criar uma na aba Metas?';
    } else if (question.includes('categoria') || question.includes('onde') || question.includes('mais')) {
        reply = ranking.length
            ? `Onde você mais gastou: ${ranking[0][0]} (${formatMoney(ranking[0][1])}). Depois vem ${ranking[1] ? `${ranking[1][0]} (${formatMoney(ranking[1][1])})` : 'nenhuma outra categoria'}.`
            : 'Ainda não há despesas cadastradas.';
    } else if (question.includes('gast') || question.includes('total') || question.includes('quanto')) {
        reply = `Somando todas as despesas cadastradas, você gastou ${formatMoney(total)} em ${data.despesas.length} lançamentos.`;
    } else if (question.includes('economiz') || question.includes('dica')) {
        reply = ranking.length
            ? `Uma dica: a categoria ${ranking[0][0]} é a que mais pesa. Definir um limite mensal para ela e revisar os gastos toda semana costuma ajudar.`
            : 'Uma dica: comece registrando todas as despesas por um mês para entender para onde vai o seu dinheiro.';
    } else {
        reply = 'Nesta versão de demonstração eu respondo com base nos dados do site. Experimente perguntar: "Quanto gastei?", "Onde gasto mais?", "Como estão minhas metas?" ou "Me dê uma dica para economizar".';
    }

    return { success: true, reply };
}
