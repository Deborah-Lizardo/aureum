<h1 align="center"> Aureum </h1>

<p align="center">
  <em>Valor • Equilíbrio • Crescimento</em>
</p>

<p align="center">
  <em>Integrantes:</em>
  <em>Carlos Jeronimo</em>
  <em>Deborah Lizardo</em>
  <em>Guilherme Santos</em>
  <em>Marcelo Lins</em>
  <em>Miguel Wihby</em>

## 📌 Sobre o Projeto

O **Aureum** é um projeto pensado para a área de **finanças e investimentos**, com o propósito de oferecer uma experiência acessível, clara e confiável.  
Mais do que trabalhar com números, o foco está em apoiar a construção de uma **mentalidade financeira consciente e estratégica**.  

Acreditamos que o modo como lidamos com o dinheiro impacta diretamente a qualidade de vida, as oportunidades e o futuro.  
Por isso, o Aureum nasce como um **aliado no planejamento e na tomada de decisões**, incentivando escolhas seguras e equilibradas.  

---

## 🎯 Objetivo

O **Aureum** busca:

- Incentivar **planejamento e disciplina financeira**  
- Apoiar a **tomada de decisões mais informadas**  
- Servir como ponte entre as **necessidades do presente** e as **metas do futuro**  
- Estimular a construção de uma **visão de longo prazo**  

---

## 🌟 Inspiração

O nome **Aureum(De _aurum_, que é ouro em latim)** foi escolhido por carregar o simbolismo de:

- **Valor** – representar o que é essencial e importante  
- **Equilíbrio** – o ponto central para estabilidade financeira  
- **Crescimento** – a evolução que o conhecimento e a disciplina proporcionam  

Mais do que uma ferramenta, o Aureum reflete uma **filosofia de vida**, pautada em clareza e visão de futuro.  

---

## 🚀 Visão

O **Aureum** busca se consolidar como uma solução que vai além da tecnologia:  
um **guia confiável**, que conecta pessoas às suas metas financeiras, incentivando o aprendizado contínuo e mostrando que **organização hoje significa prosperidade amanhã**.  

---

# 🚀 Projeto Aureum - Controle Financeiro com IA

Este repositório contém o projeto Full-Stack (Frontend React e Backend Node.js/Express) do aplicativo Aureum.

## ⚙️ Tecnologias Utilizadas

| Componente | Tecnologia | Versão |
| :--- | :--- | :--- |
| **Frontend** | React (Vite) | ^4.x |
| **Backend** | Node.js / Express | ^18.x |
| **Banco de Dados** | MySQL | ^8.x |
| **Conexão DB** | `mysql2` | ^3.x |

## 🛠️ Setup e Instalação (Para Avaliação)

Siga os passos abaixo para configurar e rodar o projeto localmente.

### 1. Banco de Dados (MySQL)

O projeto utiliza o MySQL. Você precisará ter o MySQL Server instalado e rodando.

1.  **Crie o Banco de Dados:** Abra o MySQL Workbench ou seu cliente SQL preferido.
2.  **Execute o Script:** Execute o script SQL completo fornecido no arquivo `server/aureum_database.sql`. Este script cria todas as tabelas (`usuarios`, `despesas`, `metas`, etc.) e insere dados de exemplo para teste.

### 2. Backend (Node.js/Express)

O backend está localizado na pasta `server/`.

1.  **Instale as Dependências:**
    ```bash
    cd server
    npm install
    ```

2.  **Configure as Variáveis de Ambiente:**
    Crie um arquivo `.env` na pasta `server/` e configure as credenciais do seu banco de dados.
    
    **Exemplo de `.env`:**
    ```env
    # Credenciais do seu MySQL
    DB_HOST=localhost
    DB_PORT=3306
    DB_USER=root
    DB_PASSWORD=sua_senha_mysql
    DB_NAME=aureum_db

    # Configurações do Servidor
    PORT=5000
    FRONTEND_URL=http://localhost:5173
    ```

3.  **Inicie o Servidor:**
    ```bash
    npm run dev
    ```
    O servidor estará rodando em `http://localhost:5000`.

### 3. Frontend (React )

O frontend está na pasta raiz do projeto.

1.  **Instale as Dependências:**
    ```bash
    # Volte para a raiz do projeto
    cd .. 
    npm install
    ```

2.  **Configure a URL da API:**
    Crie um arquivo `.env.local` na **raiz** do projeto para apontar para o backend.
    
    **Conteúdo de `.env.local`:**
    ```env
    VITE_API_URL=http://localhost:5000/api
    ```

3.  **Inicie o Frontend:**
    ```bash
    npm run dev
    ```
    O frontend estará acessível em `http://localhost:5173`.

## 🧪 Teste Funcional

Após seguir os passos acima, o projeto estará rodando e conectado ao banco de dados.

1.  Acesse `http://localhost:5173` no seu navegador.
2.  Navegue para a página **Despesas** (`/expenses` ).
    *   **Resultado Esperado:** A lista de transações deve ser carregada do banco de dados (tabela `despesas`).
    *   **Teste:** Tente adicionar uma nova despesa usando o formulário.
3.  Navegue para a página **Metas** (`/goals`).
    *   **Resultado Esperado:** A lista de metas deve ser carregada do banco de dados (tabela `metas`).
    *   **Teste:** Tente criar uma nova meta.
