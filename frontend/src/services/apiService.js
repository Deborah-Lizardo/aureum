import * as demo from './demoStore.js';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Modo demonstração: sem backend, os dados ficam no localStorage do navegador.
// Ligado com VITE_DEMO=true (é o que o deploy no GitHub Pages usa).
export const DEMO_MODE = import.meta.env.VITE_DEMO === 'true';

// ========================================
// FUNÇÕES DE DESPESAS

export async function fetchDespesas(usuarioId = 1) {
    if (DEMO_MODE) return demo.listDespesas();
    try {
        const response = await fetch(`${API_BASE_URL}/despesas?usuario_id=${usuarioId}`);
        if (!response.ok) throw new Error('Erro ao buscar despesas');
        return await response.json();
    } catch (error) {
        console.error('Erro ao buscar despesas:', error);
        throw error;
    }
}

export async function fetchDespesaById(id) {
    if (DEMO_MODE) return demo.getDespesa(id);
    try {
        const response = await fetch(`${API_BASE_URL}/despesas/${id}`);
        if (!response.ok) throw new Error('Despesa não encontrada');
        return await response.json();
    } catch (error) {
        console.error('Erro ao buscar despesa:', error);
        throw error;
    }
}

export async function createDespesa(despesa) {
    if (DEMO_MODE) return demo.addDespesa(despesa);
    try {
        const response = await fetch(`${API_BASE_URL}/despesas`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(despesa)
        });
        if (!response.ok) throw new Error('Erro ao criar despesa');
        return await response.json();
    } catch (error) {
        console.error('Erro ao criar despesa:', error);
        throw error;
    }
}

export async function updateDespesa(id, despesa) {
    if (DEMO_MODE) return demo.editDespesa(id, despesa);
    try {
        const response = await fetch(`${API_BASE_URL}/despesas/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(despesa)
        });
        if (!response.ok) throw new Error('Erro ao atualizar despesa');
        return await response.json();
    } catch (error) {
        console.error('Erro ao atualizar despesa:', error);
        throw error;
    }
}

export async function deleteDespesa(id) {
    if (DEMO_MODE) return demo.removeDespesa(id);
    try {
        const response = await fetch(`${API_BASE_URL}/despesas/${id}`, {
            method: 'DELETE'
        });
        if (!response.ok) throw new Error('Erro ao deletar despesa');
        return await response.json();
    } catch (error) {
        console.error('Erro ao deletar despesa:', error);
        throw error;
    }
}

// ========================================
// FUNÇÕES DE METAS
// ========================================

export async function fetchMetas(usuarioId = 1) {
    if (DEMO_MODE) return demo.listMetas();
    try {
        const response = await fetch(`${API_BASE_URL}/metas?usuario_id=${usuarioId}`);
        if (!response.ok) throw new Error('Erro ao buscar metas');
        return await response.json();
    } catch (error) {
        console.error('Erro ao buscar metas:', error);
        throw error;
    }
}

export async function fetchMetaById(id) {
    if (DEMO_MODE) return demo.getMeta(id);
    try {
        const response = await fetch(`${API_BASE_URL}/metas/${id}`);
        if (!response.ok) throw new Error('Meta não encontrada');
        return await response.json();
    } catch (error) {
        console.error('Erro ao buscar meta:', error);
        throw error;
    }
}

export async function createMeta(meta) {
    if (DEMO_MODE) return demo.addMeta(meta);
    try {
        const response = await fetch(`${API_BASE_URL}/metas`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(meta)
        });
        if (!response.ok) throw new Error('Erro ao criar meta');
        return await response.json();
    } catch (error) {
        console.error('Erro ao criar meta:', error);
        throw error;
    }
}

export async function updateMeta(id, meta) {
    if (DEMO_MODE) return demo.editMeta(id, meta);
    try {
        const response = await fetch(`${API_BASE_URL}/metas/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(meta)
        });
        if (!response.ok) throw new Error('Erro ao atualizar meta');
        return await response.json();
    } catch (error) {
        console.error('Erro ao atualizar meta:', error);
        throw error;
    }
}

export async function deleteMeta(id) {
    if (DEMO_MODE) return demo.removeMeta(id);
    try {
        const response = await fetch(`${API_BASE_URL}/metas/${id}`, {
            method: 'DELETE'
        });
        if (!response.ok) throw new Error('Erro ao deletar meta');
        return await response.json();
    } catch (error) {
        console.error('Erro ao deletar meta:', error);
        throw error;
    }
}

export async function sendMessageToAI(message) {
    if (DEMO_MODE) return demo.demoReply(message);
    try {
        const response = await fetch(`${API_BASE_URL}/ai/chat`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ message })
        });
        
        if (!response.ok) throw new Error('Erro ao falar com a IA');
        return await response.json();
    } catch (error) {
        console.error('Erro na IA:', error);
        throw error;
    }
}