import React, { useState } from 'react';
import { Send, Bot, User } from 'lucide-react';
import { sendMessageToAI } from '../services/apiService.js'; // Importamos o serviço

const initialMessages = [
  {
    id: 1,
    sender: 'ai',
    text: 'Olá! Sou o assistente inteligente do Aureum. Posso te ajudar com dicas de economia, explicar termos financeiros ou analisar seus gastos. Como posso ajudar hoje?'
  }
];

function AiPage() {
  const [messages, setMessages] = useState(initialMessages);
  const [newMessage, setNewMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false); // Novo estado para loading

  const handleSendMessage = async (event) => {
    event.preventDefault();
    if (newMessage.trim() === '' || isLoading) return;

    // 1. Adiciona mensagem do usuário na tela imediatamente
    const userMsgText = newMessage;
    const userMessage = {
      id: Date.now(),
      sender: 'user',
      text: userMsgText
    };

    setMessages(prev => [...prev, userMessage]);
    setNewMessage('');
    setIsLoading(true); // Ativa o loading

    try {
      // 2. Chama o Backend (que chama a IA)
      const response = await sendMessageToAI(userMsgText);

      if (response.success) {
        const aiMessage = {
          id: Date.now() + 1,
          sender: 'ai',
          text: response.reply
        };
        setMessages(prev => [...prev, aiMessage]);
      } else {
        throw new Error('Falha na resposta');
      }

    } catch (error) {
      // Tratamento de erro
      const errorMessage = {
        id: Date.now() + 1,
        sender: 'ai',
        text: 'Desculpe, tive um problema de conexão. Tente novamente mais tarde.'
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false); // Desativa o loading
    }
  };

  return (
    <section id="ai-page" className="app-page">
      <h2>Assistente IA</h2>
      <div className="chat-container">
        
        <div className="chat-messages" id="chat-messages">
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`chat-message ${msg.sender === 'ai' ? 'ai' : 'user'}`}
            >
              <span className="sender">
                {msg.sender === 'ai' ? <><Bot size={16} style={{marginRight:5, display:'inline'}}/> Aureum IA</> : 'Você'}
              </span>
              {/* Renderiza quebras de linha da IA corretamente */}
              <div style={{ whiteSpace: 'pre-wrap' }}>{msg.text}</div>
            </div>
          ))}
          
          {/* Indicador de Digitando */}
          {isLoading && (
             <div className="chat-message ai">
               <span className="sender"><Bot size={16} style={{marginRight:5, display:'inline'}}/> Aureum IA</span>
               <span className="typing-indicator">Digitando...</span>
             </div>
          )}
        </div>
        
        <form className="chat-input-area" onSubmit={handleSendMessage}>
          <input 
            type="text" 
            id="chat-input" 
            className="form-input" 
            placeholder="Pergunte sobre finanças..." 
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            disabled={isLoading}
          />
          <button 
            type="submit" 
            className="btn-primary" 
            id="chat-send-button"
            disabled={isLoading}
            style={{ opacity: isLoading ? 0.5 : 1 }}
          >
            <Send />
          </button>
        </form>
      </div>
    </section>
  );
}

export default AiPage;