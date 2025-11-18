import express from 'express';
import pool from '../server/db.js';

const router = express.Router();

// Listar todas as metas
router.get('/', async (req, res) => {
    try {
        const { usuario_id } = req.query;
        let query = `
      SELECT 
        id, nome, descricao, valor_alvo, valor_atual, icone, data_criacao
      FROM metas
    `;
        let params = [];
        if (usuario_id) {
            query += ' WHERE usuario_id = ?';
            params.push(usuario_id);
        }
        query += ' ORDER BY data_criacao DESC';

        const connection = await pool.getConnection();
        const [rows] = await connection.execute(query, params);
        connection.release();

        const metas = rows.map(row => {
            const percentage = row.valor_alvo > 0 ? (row.valor_atual / row.valor_alvo) * 100 : 0;
            return {
                id: row.id,
                name: row.nome,
                description: row.descricao,
                current: parseFloat(row.valor_atual),
                target: parseFloat(row.valor_alvo),
                icon: row.icone,
                percentage: Math.min(percentage, 100)
            };
        });

        res.json({ success: true, data: metas, total: metas.length });
    } catch (error) {
        console.error('Erro ao buscar metas:', error);
        res.status(500).json({ success: false, error: 'Erro ao buscar metas', message: error.message });
    }
});

// Buscar meta por id
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const query = `
      SELECT id, nome, descricao, valor_alvo, valor_atual, icone, usuario_id
      FROM metas
      WHERE id = ?
    `;

        const connection = await pool.getConnection();
        const [rows] = await connection.execute(query, [id]);
        connection.release();

        if (!rows.length) return res.status(404).json({ success: false, error: 'Meta não encontrada' });

        const meta = rows[0];
        const percentage = meta.valor_alvo > 0 ? (meta.valor_atual / meta.valor_alvo) * 100 : 0;

        res.json({
            success: true,
            data: {
                id: meta.id,
                name: meta.nome,
                description: meta.descricao,
                current: parseFloat(meta.valor_atual),
                target: parseFloat(meta.valor_alvo),
                icon: meta.icone,
                percentage: Math.min(percentage, 100),
                usuario_id: meta.usuario_id
            }
        });
    } catch (error) {
        console.error('Erro ao buscar meta:', error);
        res.status(500).json({ success: false, error: 'Erro ao buscar meta', message: error.message });
    }
});

// Criar meta
router.post('/', async (req, res) => {
    try {
        const { usuario_id, nome, descricao, valor_alvo, valor_atual, icone } = req.body;
        if (!usuario_id || !nome || !valor_alvo) {
            return res.status(400).json({ success: false, error: 'Campos obrigatórios faltando' });
        }

        const query = `
      INSERT INTO metas (usuario_id, nome, descricao, valor_alvo, valor_atual, icone)
      VALUES (?, ?, ?, ?, ?, ?)
    `;

        const connection = await pool.getConnection();
        const [result] = await connection.execute(query, [
            usuario_id, nome, descricao || null, valor_alvo, valor_atual || 0, icone || null
        ]);
        connection.release();

        res.status(201).json({ success: true, message: 'Meta criada', id: result.insertId });
    } catch (error) {
        console.error('Erro ao criar meta:', error);
        res.status(500).json({ success: false, error: 'Erro ao criar meta', message: error.message });
    }
});

// Atualizar meta
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { nome, descricao, valor_alvo, valor_atual, icone } = req.body;

        const query = `
      UPDATE metas
      SET nome = ?, descricao = ?, valor_alvo = ?, valor_atual = ?, icone = ?
      WHERE id = ?
    `;

        const connection = await pool.getConnection();
        const [result] = await connection.execute(query, [nome, descricao, valor_alvo, valor_atual, icone, id]);
        connection.release();

        if (result.affectedRows === 0) return res.status(404).json({ success: false, error: 'Meta não encontrada' });

        res.json({ success: true, message: 'Meta atualizada' });
    } catch (error) {
        console.error('Erro ao atualizar meta:', error);
        res.status(500).json({ success: false, error: 'Erro ao atualizar meta', message: error.message });
    }
});

// Deletar meta
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const query = 'DELETE FROM metas WHERE id = ?';

        const connection = await pool.getConnection();
        const [result] = await connection.execute(query, [id]);
        connection.release();

        if (result.affectedRows === 0) return res.status(404).json({ success: false, error: 'Meta não encontrada' });

        res.json({ success: true, message: 'Meta deletada' });
    } catch (error) {
        console.error('Erro ao deletar meta:', error);
        res.status(500).json({ success: false, error: 'Erro ao deletar meta', message: error.message });
    }
});

export default router;
