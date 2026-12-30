import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' hace que la página funcione en GitHub Pages
// con cualquier nombre de repositorio.
export default defineConfig({
  plugins: [react()],
  base: './',
});
