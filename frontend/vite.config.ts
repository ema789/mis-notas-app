// Importamos la función de configuración de Vite
import { defineConfig } from 'vite';
// Importamos el plugin oficial de React
import react from '@vitejs/plugin-react';
// Importamos el plugin oficial de Tailwind CSS v4
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath, URL } from 'url';

// Exportamos la configuración de Vite agregando Tailwind CSS
export default defineConfig({
  plugins: [
    react(), // Habilita soporte para React
    tailwindcss(), // Habilita la compilación de Tailwind CSS v4
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
});