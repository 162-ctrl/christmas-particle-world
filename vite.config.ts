import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // 相对路径：既能部署在域名根目录，也能部署在 GitHub Pages 的 /<repo>/ 子路径下
  base: './',
  server: {
    // 绑 0.0.0.0：同一 Wi-Fi 下的手机就能用"电脑局域网 IP:5175"打开
    host: '0.0.0.0',
    port: 5175,
    strictPort: true,
    proxy: {
      // 电脑摄像头推流（scripts/serve_remote.py 的 8092 端口）
      '/cam': { target: 'http://127.0.0.1:8092', changeOrigin: false },
    },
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
  preview: {
    host: '0.0.0.0',
    port: 5176,
    strictPort: true,
    proxy: {
      '/cam': { target: 'http://127.0.0.1:8092', changeOrigin: false },
    },
  },
});
