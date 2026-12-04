import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
    strictPort: true,
    // Con el repo en una carpeta de Windows los cambios no llegan al contenedor
    // como eventos; WATCH_POLLING=true hace que Vite revise los archivos cada cierto tiempo
    watch: { usePolling: process.env.WATCH_POLLING === 'true' },
    proxy: {
      '/api': {
        // "backend" es el nombre del servicio en compose.yaml
        target: 'http://backend:8000',
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
})
