import React, { useState } from 'react';
import { Send } from 'lucide-react';

// 1. Mensagem inicial da IA
const initialMessages = [
  {
    id: 1,
    sender: 'ai',
    text: 'Olá! Analisando seus gastos, notei que R$ 460,50 foram em restaurantes e supermercados nos últimos 2 dias. Posso te dar dicas para economizar em alimentação?'
  }
];

function AiPage() {
  // 2. Estado para a lista de mensagens
  const [messages, setMessages] = useState(initialMessages);
  // 3. Estado para o input controlado
  const [newMessage, setNewMessage] = useState('');

  // 4. Função para enviar a mensagem
  const handleSendMessage = (event) => {
    event.preventDefault(); // Impede o <form> de recarregar a página
    if (newMessage.trim() === '') return; // Não envia mensagem vazia

    // 5. Adiciona a mensagem do usuário à lista
    const userMessage = {
      id: Date.now(),
      sender: 'user',
      text: newMessage
    };

    // Adiciona a nova mensagem + as antigas
    setMessages(prevMessages => [...prevMessages, userMessage]);
    
    // Limpa o input
    setNewMessage('');

    // 6. Simula uma resposta da IA
    setTimeout(() => {
      let aiResponseText = "Desculpe, não entendi. Pode perguntar sobre seus gastos ou como economizar?";
      
      if (newMessage.toLowerCase().includes("economizar")) {
        aiResponseText = "Claro! Notei que seus gastos com 'Lazer' aumentaram 15% este mês. Que tal definir um orçamento semanal para essa categoria?";
      } else if (newMessage.toLowerCase().includes("gastos")) {
        aiResponseText = "Seu maior gasto este mês foi com 'Moradia' (R$ 1.800,00), seguido por 'Alimentação' (R$ 450,00).";
      }

      const aiMessage = {
        id: Date.now() + 1,
        sender: 'ai',
        text: aiResponseText
      };
      
      // Adiciona a resposta da IA na lista
      setMessages(prevMessages => [...prevMessages, aiMessage]);
    }, 1000); // Espera 1 segundo
  };

  return (
    <section id="ai-page" className="app-page">
      <h2>Assistente IA</h2>
      <div className="chat-container">
        
        {/* 7. Renderização dinâmica da lista de mensagens */}
        <div className="chat-messages" id="chat-messages">
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`chat-message ${msg.sender === 'ai' ? 'ai' : 'user'}`}
            >
              <span className="sender">{msg.sender === 'ai' ? 'Aureum IA' : 'Você'}</span>
              {msg.text}
            </div>
          ))}
          {/* A div de "digitando..." poderia entrar aqui */}
        </div>
        
        {/* 8. Formulário controlado */}
        <form className="chat-input-area" onSubmit={handleSendMessage}>
          <input 
            type="text" 
            id="chat-input" 
            className="form-input" 
            placeholder="Digite sua mensagem..." 
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
          />
          <button type="submit" className="btn-primary" id="chat-send-button">
            <Send />
          </button>
        </form>
      </div>
    </section>
  );
}

export default AiPage;