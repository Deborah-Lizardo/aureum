import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx'; // Vamos criar este arquivo agora

// Pega a <div id="root"> do seu index.html
const root = ReactDOM.createRoot(document.getElementById('root'));

// Renderiza o seu app dentro do "BrowserRouter"
root.render(
  <React.StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);