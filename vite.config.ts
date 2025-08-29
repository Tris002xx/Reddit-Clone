import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: true,       // Accept connections from LAN/external sources
    port: 5173,       // Default port (can be changed if needed)
    strictPort: true,  // Ensures it uses 5173 instead of a fallback
    // allowedHosts: ['tristanspc.tailda327a.ts.net']
  }
})
