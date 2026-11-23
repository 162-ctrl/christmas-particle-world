import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    port: 5175,
    strictPort: true,
    watch: {
      // Windows 上 fs.watch 会对"正在写入的文件"抛 EBUSY 并直接杀掉 dev server，
      // 改为轮询 + 忽略临时目录与模型文件，稳定性优先。
      usePolling: true,
      interval: 260,
      ignored: [
        '**/.*.tmpdir/**',
        '**/*.tmp',
        '**/node_modules/**',
        '**/dist/**',
        '**/public/models/**',
        '**/prototype/**',
      ],
    },
  },
});
