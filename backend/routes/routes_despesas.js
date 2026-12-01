import express from 'express';
import pool from '../server/db.js';

const router = express.Router();

// Listar todas as despesas
router.get('/', async (req, res) => {
    try {
        const { usuario_id } = req.query;

        let query = `
      SELECT 
        d.id,
        d.descricao,
        d.valor,
        d.data_despesa,
        c.nome as categoria,
        c.icone
      FROM despesas d
      LEFT JOIN categorias_despesas c ON d.categoria_id = c.id
    `;
        let params = [];

        if (usuario_id) {
            query += ' WHERE d.usuario_id = ?';
            params.push(usuario_id);
        }

        query += ' ORDER BY d.data_despesa DESC LIMIT 20';

        const connection = await pool.getConnection();
        const [rows] = await connection.execute(query, params);
        connection.release();

        const despesas = rows.map(row => ({
            id: row.id,
            name: row.descricao,
            amount: parseFloat(row.valor),
            data_despesa: new Date(row.data_despesa).toISOString().split('T')[0],
            date: new Date(row.data_despesa).toLocaleDateString('pt-BR'),
            category: row.categoria || 'Outros',
            icon: row.icone
        }));

        res.json({ success: true, data: despesas, total: despesas.length });
    } catch (error) {
        console.error('Erro ao buscar despesas:', error);
        res.status(500).json({ success: false, error: 'Erro ao buscar despesas', message: error.message });
    }
});

// Buscar despesa por id
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const query = `
      SELECT 
        d.id,
        d.descricao,
        d.valor,
        d.data_despesa,
        c.nome as categoria,
        d.usuario_id
      FROM despesas d
      LEFT JOIN categorias_despesas c ON d.categoria_id = c.id
      WHERE d.id = ?
    `;

        const connection = await pool.getConnection();
        const [rows] = await connection.execute(query, [id]);
        connection.release();

        if (!rows.length) return res.status(404).json({ success: false, error: 'Despesa não encontrada' });

        const despesa = rows[0];
        res.json({
            success: true,
            data: {
                id: despesa.id,
                descricao: despesa.descricao,
                valor: parseFloat(despesa.valor),
                data: despesa.data_despesa,
                categoria: despesa.categoria,
                usuario_id: despesa.usuario_id
            }
        });
    } catch (error) {
        console.error('Erro ao buscar despesa:', error);
        res.status(500).json({ success: false, error: 'Erro ao buscar despesa', message: error.message });
    }
});

// Criar despesa
router.post('/', async (req, res) => {
    try {
        const { usuario_id, categoria_id, descricao, valor, data_despesa } = req.body;

        if (!usuario_id || !categoria_id || !descricao || !valor) {
            return res.status(400).json({ success: false, error: 'Campos obrigatórios faltando' });
        }

        const query = `
      INSERT INTO despesas (usuario_id, categoria_id, descricao, valor, data_despesa)
      VALUES (?, ?, ?, ?, ?)
    `;

        const connection = await pool.getConnection();
        const [result] = await connection.execute(query, [
            usuario_id,
            categoria_id,
            descricao,
            valor,
            data_despesa || new Date().toISOString().split('T')[0]
        ]);
        connection.release();

        res.status(201).json({ success: true, message: 'Despesa criada', id: result.insertId });
    } catch (error) {
        console.error('Erro ao criar despesa:', error);
        res.status(500).json({ success: false, error: 'Erro ao criar despesa', message: error.message });
    }
});

// Atualizar despesa
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { descricao, valor, categoria_id, data_despesa } = req.body;

        const query = `
      UPDATE despesas
      SET descricao = ?, valor = ?, categoria_id = ?, data_despesa = ?
      WHERE id = ?
    `;

        const connection = await pool.getConnection();
        const [result] = await connection.execute(query, [descricao, valor, categoria_id, data_despesa, id]);
        connection.release();

        if (result.affectedRows === 0) return res.status(404).json({ success: false, error: 'Despesa não encontrada' });

        res.json({ success: true, message: 'Despesa atualizada' });
    } catch (error) {
        console.error('Erro ao atualizar despesa:', error);
        res.status(500).json({ success: false, error: 'Erro ao atualizar despesa', message: error.message });
    }
});

// Deletar despesa
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const query = 'DELETE FROM despesas WHERE id = ?';
        const connection = await pool.getConnection();
        const [result] = await connection.execute(query, [id]);
        connection.release();

        if (result.affectedRows === 0) return res.status(404).json({ success: false, error: 'Despesa não encontrada' });

        res.json({ success: true, message: 'Despesa deletada' });
    } catch (error) {
        console.error('Erro ao deletar despesa:', error);
        res.status(500).json({ success: false, error: 'Erro ao deletar despesa', message: error.message });
    }
});

export default router;
