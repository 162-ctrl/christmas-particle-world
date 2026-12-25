# Christmas Particle World · 圣诞粒子奇境

一个可以上传照片、用手势和鼠标互动的 3D 粒子圣诞树网页：极光夜空、雪山、烟花、星尘圣诞树、漂浮相框照片、祝福盲盒和弹幕。

- **在线体验**：https://162-ctrl.github.io/christmas-particle-world/
- **源码仓库**：https://github.com/162-ctrl/christmas-particle-world
- **技术栈**：React 19 + TypeScript + Vite 7 + Three.js（WebGL2 / GLSL）+ MediaPipe Hand Landmarker + IndexedDB + Web Audio
- **隐私**：照片与摄像头画面始终留在本机（IndexedDB + 内存），不上传任何服务器

![圣诞树场景](docs/screens/scene-tree.png)

## 开场动画

打开页面先是「Merry Christmas」封面，点击 **点击进入圣诞夜** 后开始开场：

1. 极光雪山夜景中出现大雪花与飘雪
2. 雪花爆散成星尘、湖面荡开光环
3. 螺旋光带自下而上绕成圣诞树
4. 树身从底部向上逐层生长，最后点亮树顶星
5. 烟花在两侧绽放，祝福文字带着尾巴划过夜空
6. 进入可交互的圣诞夜场景

（可用 `?intro=0` 跳过开场动画）

## 功能

- **3D 粒子圣诞树**：7 层松枝轮廓的冰蓝星尘树，带暖金灯串、彩色挂球、螺旋光带和树顶星
- **照片挂上树**：上传/拖入照片，或点「示例照片」；照片变成带白边的漂浮相框，贴在圣诞树周围，比例与树身协调
- **点击 / 握拳聚焦**：点击照片或缩略图可原地放大聚焦；再点一次或按 `Esc` 退出
- **祝福盲盒**：树上挂着小礼盒，点开后随机出现一条圣诞祝福
- **弹幕祝福**：底部输入框发送祝福，文字从右向左飘过画面，支持回车发送
- **手势识别**（可选）：本机摄像头，MediaPipe 双手识别
  - 右手移动：金色光标选照片（带磁吸）
  - 右手左右拨动：转动整个画面
  - 右手握拳：选取照片/切换聚焦
  - 左手张开/并拢：画面放大/缩小
  - 挥手 / 张开握拳：散开 / 归位（部分手势为可选项）
- **其他**：点击「进入圣诞夜」后自动播放程序化合成的《Jingle Bells》圣诞音乐（风声/铃声/气流声），可随时静音；导出当前画面 PNG、使用说明面板（`?help=1` 直达）、调试浮层（`?debug=1`，可手部数值校准）

## 运行

```bash
npm install
npm run dev      # http://127.0.0.1:5175
npm run build    # 产物在 dist/
npm run preview  # 预览生产构建 http://127.0.0.1:5176
```

Windows 上如果 `npm run build` 报：

```text
[vite:esbuild-transpile] remove ...: Access is denied
```

先把临时目录指到项目内再构建：

```powershell
$env:TEMP="$PWD\.tmp"; $env:TMP=$env:TEMP
npm run build
```

## 摄像头说明

- **电脑浏览器（本机摄像头）**：直接点「手势识别」即可，默认使用「摄像头：本机」；浏览器只允许在 **HTTPS 或 localhost** 下调用摄像头，GitHub Pages 是 HTTPS，所以在线版可以直接用。
- **手机用电脑摄像头（局域网推流）**：在电脑上运行 `npm run remote`（需要 Python + `opencv-python`），它会在电脑上启动 `scripts/serve_remote.py`，提供 `/cam/stream` 推流与 `/cam/status` 状态；手机和电脑在同一 Wi-Fi 时，手机打开电脑的局域网地址并选择「摄像头：电脑」。
- 注意：**用手机/别人电脑访问 GitHub Pages 在线版时，无法连接你电脑上的摄像头**，会使用访问者自己的本机摄像头（需要允许浏览器摄像头权限）。`npm run remote` 只在你自己电脑本地运行时可用。

## 交互

| 操作 | 效果 |
| --- | --- |
| 上传照片 / 拖入照片 | 照片挂到圣诞树周围 |
| 点击照片或缩略图 | 原地放大聚焦，再点一次退出 |
| `Esc` | 退出聚焦 |
| 空格 | 散开 / 归位切换 |
| `R` | 复位视角 |
| 鼠标拖拽 / 滚轮、触屏双指 | 旋转 / 缩放 |
| 融合滑杆 | 调整照片贴合/融进场景的程度 |
| 导出画面 | 保存当前画面为 PNG |
| `?` | 打开 / 关闭使用说明 |
| 音乐 / 静音 | 点击进入后自动播放程序化《Jingle Bells》圣诞音乐（铃声 + 和弦 + 风声 + 气流声） |

## 手势（MediaPipe 双手）

| 手势 | 效果 |
| --- | --- |
| 右手移动 | 移动金色光标，靠近照片时磁吸并高亮 |
| 右手左右拨动 | 转动整个画面 |
| 右手握拳 | 选取 / 聚焦光标下的照片，再握拳退出 |
| 左手张开 / 并拢 | 放大 / 缩小整体画面 |
| 快速挥手 | 散开 / 归位 |

手势逻辑在 `src/gestures/gestureLogic.ts`（纯函数状态机，可离线单测）；调试参数可用 `?debug=1` 查看实时数值并一键校准到本机，保存在 `localStorage`。

离线回归测试：

```bash
node --experimental-strip-types scripts/gesture-sim.ts
```

没有摄像头时可用演示模式验证整条链路（静帧照片驱动真实推理）：

```text
http://127.0.0.1:5175/?hands=demo
```

## 目录结构

```text
src/
  engine/
    PhotoCard.ts       漂浮的照片相框卡片（纹理、边缘淡出、聚焦动画）
    PhotoPoints.ts     照片像素采样粒子（指针靠近时显形）
    props.ts           礼物盒/彩球/铃铛等贴图小物
    worldscape.ts      极光光帘 + 雪山剪影
    ribbon.ts          开场螺旋光带 + 树顶星
    introFx.ts         开场雪花、光环、祝福爆散
    fireworks.ts       烟花粒子
    scenes.ts          圣诞树场景布局与装饰粒子生成
    shaders.ts         星空 / 飘雪 / 装饰粒子 GLSL
    audio.ts           程序化声景（Web Audio）
    demoArt.ts         示例照片（程序化绘制的发光圣诞树）
    World.ts           场景图、Bloom 后处理、交互与动画调度
  gestures/
    gestureLogic.ts    手势状态机（平滑/迟滞/冷却，可离线单测）
    hands.ts           MediaPipe Hand Landmarker 封装
    useHandControl.ts  摄像头循环、手势状态机接入、演示模式
    connections.ts     手部骨架连接常量
  storage/photoStore.ts IndexedDB 照片持久化
  App.tsx / main.tsx / styles.css
public/
  wasm/                MediaPipe wasm（本地加载，不依赖 CDN）
  models/hand_landmarker.task
scripts/
  gesture-sim.ts       手势状态机离线回归（多个场景）
  serve_remote.py      电脑摄像头 MJPEG 推流（可选）
docs/screens/          场景截图
```

## 性能

- 装饰粒子按设备自动选择上限（桌面 30000 / 36000 / 移动端 16000），照片本身不再占粒子预算
- 连续掉帧（<38 FPS）时自动降像素比与 Bloom 强度，交互优先
- 目标 60 FPS；移动端预留 30 FPS 档位

## 部署（GitHub Pages）

- `vite.config.ts` 已配置 `base: './'`，资源相对路径加载，支持部署在 `/<repo>/` 子路径
- 当前线上版本由 `gh-pages` 分支发布：https://162-ctrl.github.io/christmas-particle-world/
- 每次更新：重新 `npm run build`，把 `dist/` 内容更新到 `gh-pages` 分支并推送，同时把源码改动提交到 `master`
- `public/wasm`（约 30 MB）与 `public/models/hand_landmarker.task`（约 7.8 MB）体积较大，建议开启 gzip/brotli 与长缓存

## 已知限制

- 手势识别在软件渲染（无 GPU 的自动化浏览器）下推理约 3–4 秒/帧，真实 GPU 约 20–30 ms/帧
- 手机端手势调优、Android 打包与多人协同尚未实现
- 在线版无法连接你电脑上的摄像头；需要手机用电脑摄像头时请使用本地 `npm run remote`

## 阶段进度

1. 粒子引擎 —— 完成
2. 多照片系统 —— 完成
3. 双手识别 —— 完成（可在真实设备上用 `?debug=1` 校准阈值）
4. 照片交互 —— 完成
5. 圣诞场景 —— 完成（3D 粒子圣诞树 + 开场动画 + 氛围层）
6. 优化交付 —— 进行中（性能分级、声景、导出 PNG、使用说明、按需加载、在线部署已完成）

## 许可

仅供学习与展示使用。
