import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  envDir: '..',
  server: { port: 5173, fs: { allow: ['..'] } },
  build: { manifest: !isSsrBuild, assetsInlineLimit: 0, copyPublicDir: !isSsrBuild },
}));
