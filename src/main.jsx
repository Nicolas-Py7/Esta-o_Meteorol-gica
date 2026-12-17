import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

// Ponto de entrada: o React desenha o componente App dentro da div#root do index.html
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)