import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from "@tailwindcss/vite";
import fs from 'fs';
import path from 'path';

const portFile = path.resolve(__dirname, '../blog-api/.port');
const apiPort = fs.existsSync(portFile)
  ? fs.readFileSync(portFile, 'utf-8').trim()
  : '3001';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api': {
        target: `http://localhost:${apiPort}`,
        changeOrigin: true,
      },
    },
  },
})
