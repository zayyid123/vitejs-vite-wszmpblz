import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import path from 'path'; // Node helper for file paths

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      // Allows you to use '@' as a shortcut for the 'src' folder
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000, // Changes the local dev server port
  },
});
