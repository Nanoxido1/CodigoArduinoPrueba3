import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// host: true permite abrir el frontend desde otro equipo usando la IP de tu PC
export default defineConfig({
  plugins: [react()],
  server: { host: true, port: 5173 },
});
