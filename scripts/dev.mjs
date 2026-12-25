// 一条命令同时启动：Vite 开发服务器（5175）+ 电脑摄像头推流服务（8092 / 8443）
// 这样刷新页面后不会再出现 /cam/status 500（摄像头服务没起）
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const viteBin = fileURLToPath(new URL('../node_modules/vite/bin/vite.js', import.meta.url));
const children = [];

run('cam', 'python', ['scripts/serve_remote.py']);
run('vite', process.execPath, [viteBin, '--port', '5175']);

function run(name, cmd, args) {
  const child = spawn(cmd, args, { stdio: 'inherit' });
  child.on('exit', (code) => {
    if (code !== 0 && code !== null) console.warn(`[${name}] 退出，代码 ${code}`);
  });
  children.push(child);
  return child;
}

const stop = () => {
  for (const c of children) {
    try { c.kill(); } catch {}
  }
  process.exit(0);
};
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
