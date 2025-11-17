import express from 'express';
import Groq from 'groq-sdk';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import pool from '../server/db.js'; // <--- 1. Importamos a conexão com o banco

// --- Configuração do .env ---
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../.env') });
// ----------------------------

const router = express.Router();

if (!process.env.GROQ_API_KEY) {
    console.error("ERRO CRÍTICO: A chave GROQ_API_KEY não foi encontrada no .env!");
}

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

router.post('/chat', async (req, res) => {
    try {
        const { message } = req.body;
        const usuarioId = 1; // <--- 2. Hardcoded para o usuário 1 (como nas outras páginas)

        if (!message) {
            return res.status(400).json({ success: false, error: 'Mensagem vazia' });
        }

        console.log("1. Buscando dados do usuário no banco...");

        // 3. Buscamos as Despesas
        const [despesas] = await pool.execute(`
            SELECT descricao, valor, data_despesa 
            FROM despesas 
            WHERE usuario_id = ? 
            ORDER BY data_despesa DESC 
            LIMIT 20`, 
            [usuarioId]
        );

        // 4. Buscamos as Metas
        const [metas] = await pool.execute(`
            SELECT nome, valor_alvo, valor_atual 
            FROM metas 
            WHERE usuario_id = ?`, 
            [usuarioId]
        );

        // 5. Formatamos os dados para a IA ler
        const dadosFinanceiros = JSON.stringify({
            despesas_recentes: despesas,
            metas_atuais: metas
        }, null, 2);

        console.log("2. Enviando dados para o Groq...");

        // 6. Criamos o "Prompt de Sistema" ensinando a IA a usar os dados
        const systemPrompt = `
            Você é o assistente financeiro do Aureum.
            Seu objetivo é analisar os dados do usuário e responder dúvidas financeiras.
            
            Abaixo estão os dados REAIS do banco de dados do usuário (em formato JSON):
            ${dadosFinanceiros}

            Instruções:
            - Use esses dados para responder perguntas como "Quanto gastei?", "Quais minhas metas?", "Estou gastando muito?".
            - Se o usuário perguntar algo que não está nos dados, dê uma resposta genérica ou peça mais detalhes.
            - Responda de forma resumida, profissional e em Português do Brasil.
            - Valores monetários devem ser formatados em R$.
        `;

        const chatCompletion = await groq.chat.completions.create({
            "messages": [
                {
                    "role": "system",
                    "content": systemPrompt
                },
                {
                    "role": "user",
                    "content": message
                }
            ],
            "model": "llama-3.3-70b-versatile",
            "temperature": 0.5,
            "max_tokens": 1024
        });

        const replyText = chatCompletion.choices[0]?.message?.content || "";

        res.json({ success: true, reply: replyText });

    } catch (error) {
        console.error('Erro na API do Groq:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

export default router;