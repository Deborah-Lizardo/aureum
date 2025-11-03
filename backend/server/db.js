import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

// Carrega as variáveis de ambiente do arquivo .env
dotenv.config();

// Cria um pool de conexões com o MySQL
const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'v6rdpSVkdQBFi8Q5764',
    database: process.env.DB_NAME || 'aureum_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Função para testar a conexão
export async function testConnection() {
    try {
        const connection = await pool.getConnection();
        console.log('Conexão com MySQL estabelecida com sucesso!');
        connection.release();
    } catch (error) {
        console.error(' Ero ao conectar ao MySQL:', error.message);
        process.exit(1);
    }
}
export default pool;
