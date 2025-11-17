import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { testConnection } from './db.js';
import aiRoutes from '../routes/routes_ai.js';

// Importa as rotas
import despesasRoutes from '../routes/routes_despesas.js';
import metasRoutes from '../routes/routes_metas.js';

// Corrige caminho do .env (porque o server.js está dentro da pasta /server)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '../.env') });

console.log('✅ FRONTEND_URL carregado do .env:', process.env.FRONTEND_URL);

// Cria a aplicação Express
const app = express();
const PORT = process.env.PORT || 5000;

// ====================
// MIDDLEWARES
// ====================

// CORS - Permite requisições do frontend
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true
}));

// Body Parser - Para processar JSON
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// ====================
// ROTAS
// ====================

// Rota de teste (GET /)
app.get('/', (req, res) => {
    res.json({
        message: 'Servidor Aureum está rodando!',
        version: '1.0.0',
        endpoints: {
            despesas: 'GET /api/despesas',
            metas: 'GET /api/metas',
            health: 'GET /health'
        }
    });
});

// Rota de health check
app.get('/health', (req, res) => {
    res.json({
        status: 'ok',
        timestamp: new Date().toISOString()
    });
});

// Rotas de Despesas
app.use('/api/despesas', despesasRoutes);

// Rotas de Metas
app.use('/api/metas', metasRoutes);

app.use('/api/ai', aiRoutes);
// ====================
// TRATAMENTO DE ERROS 404
// ====================
app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: 'Rota não encontrada',
        path: req.path,
        method: req.method
    });
});

// ====================
// INICIAR SERVIDOR
// ====================
async function startServer() {
    try {
        // Testa a conexão com o banco de dados
        await testConnection();

        // Inicia o servidor
        app.listen(PORT, () => {
            console.log(`
========================================
Servidor Aureum iniciado!
Porta: ${PORT}
Ambiente: ${process.env.NODE_ENV || 'development'}
Frontend: ${process.env.FRONTEND_URL || 'http://localhost:5173'}
Endpoints disponíveis:
- GET /api/despesas
- GET /api/metas
- POST /api/despesas
- POST /api/metas
- PUT /api/despesas/:id
- PUT /api/metas/:id
========================================
            `);
        });
    } catch (error) {
        console.error('Erro ao iniciar servidor:', error);
        process.exit(1);
    }
}

startServer();

export default app;
