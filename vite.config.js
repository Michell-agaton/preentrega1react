import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/ wi wi wi!
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Configura el alias '@' para que apunte a la carpeta 'src'
      '@pages': '/src/pages',
      '@components': '/src/components',
      '@assets': '/src/assets',
      '@styles': '/src/styles',  
      '@ui': '/src/components/ui',
      '@data': '/src/data', 
    }
  },
  server: {
    host: '0.0.0.0',
    port: 3000, // <--- CAMBIA A UN PUERTO DIFERENTE, como 3000 o 8080
  }

})
