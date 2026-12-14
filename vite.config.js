import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Orijinal büyük JPG'ler sadece kaynak olarak duruyor; yayına optimize WebP'ler (public/img) gider.
  build: { copyPublicDir: true },
});
