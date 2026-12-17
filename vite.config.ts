import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Configuração do Vite.
// O proxy faz com que toda requisição para "/api/..." seja enviada
// ao backend FastAPI em http://127.0.0.1:8000, retirando o prefixo "/api".
// Exemplo: /api/list_leituras  ->  http://127.0.0.1:8000/list_leituras
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
        rewrite: (caminho) => caminho.replace(/^\/api/, ''),
      },
    },
  },
})