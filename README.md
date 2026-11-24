# Christmas Particle World · 圣诞粒子奇境

把真实照片采样成数万颗粒子，在 WebGL2 里聚合、扩散、重组，用双手手势操控的圣诞节粒子世界。
**照片与摄像头画面始终留在本机**（IndexedDB + 内存），不上传任何服务器。

- 版本：V0.1（网页版首发，面向桌面浏览器）
- 技术栈：React 19 + TypeScript + Vite 7 + Three.js（WebGL2 / GLSL）+ MediaPipe Hand Landmarker + IndexedDB + Web Audio

| 圣诞树场景 | 聚焦单张 |
| --- | --- |
| ![圣诞树](docs/screens/scene-tree.png) | ![聚焦](docs/screens/focus.png) |
| ![照片星球](docs/screens/scene-planet.png) | ![星空回忆](docs/screens/scene-galaxy.png) |

![礼物盒](docs/screens/scene-gift.png)

## 运行

```bash
npm install
npm run dev      # http://127.0.0.1:5175
npm run build    # 产物在 dist/
npm run preview  # 预览生产构建 http://127.0.0.1:5176
```

> Windows 上如果 `npm run build` 报 `[vite:esbuild-transpile] remove ...: Access is denied`，
> 先把临时目录指到项目内：`$env:TEMP="$PWD\.tmp"; $env:TMP=$env:TEMP`。

### 部署

`dist/` 是纯静态产物，可以丢到任何静态托管（Nginx / 对象存储 / GitHub Pages）。

- **必须部署在域名根目录**：`public/wasm`（约 30 MB 的 MediaPipe wasm）与 `public/models/hand_landmarker.task`（7.8 MB）
  通过 `/wasm`、`/models` 绝对路径加载，子路径部署会 404。
- 摄像头只在 **HTTPS 或 localhost** 下可用；纯 HTTP 域名下手势按钮会提示"摄像头权限被拒绝"，
  其余功能（上传照片、粒子场景）不受影响。
- 这两个目录体积较大，建议开启 gzip/brotli 与长缓存（`Cache-Control: max-age=31536000, immutable`）。

> 手势识别需要摄像头权限：`localhost` / `127.0.0.1` 或 HTTPS 才能调用 `getUserMedia`。

## 交互

| 操作 | 效果 |
| --- | --- |
| 上传照片 / 拖拽图片到窗口 | 采样成粒子，聚合到当前场景 |
| 点击画面里的照片 | 聚焦该照片（其余溶解淡出）；再点一次退出 |
| 点击缩略图 | 同上 |
| `Esc` | 退出聚焦 |
| `空格` | 聚合 / 扩散切换 |
| `R` | 复位视角 |
| 鼠标拖拽 / 滚轮、触屏双指 | 旋转、缩放 |
| 底部场景条 | 圣诞树 / 照片星球 / 星空回忆 / 礼物盒 / 自由空间 |
| 导出画面 | 把当前画面存成 PNG（含粒子与光晕，不含界面） |
| 快捷键 `?` | 打开 / 关闭使用说明 |
| 声景 | 程序化合成的风声 + 铃铛 + 气流声（无音频文件） |

### 手势（MediaPipe，双手）

| 手势 | 效果 |
| --- | --- |
| 食指移动 | 金色光标选照片 |
| 拇指与食指捏合 | 确认聚焦该照片 |
| 另一只手五指张开 | 粒子扩散 |
| 另一只手握拳 | 粒子聚合 |
| 双手手掌远离 / 靠近 | 镜头拉远 / 推近 |

角色按**屏幕左右**分配（不依赖模型给的左右手标签，摄像头镜像是反的）：
屏幕右侧的手是指针手，左侧是法术手；两手在画面上几乎重合时才退回标签判断。
习惯左手操作可以加 `?pointer=left` 交换。

判定全部在 `src/gestures/gestureLogic.ts`（纯函数）里：
捏合比 < 0.38 且保持 90ms 才算捏住、> 0.48 才松开，确认后 260ms 冷却；
张开度 > 0.80 / < 0.16 且保持 200ms 才算一次扩散 / 聚合，退回阈值 0.58 / 0.30。

调手势时打开调试浮层，直接读实时数值：

```
http://127.0.0.1:5175/?debug=1
```

浮层会记录你这一轮观测到的**捏合比区间 / 张开度区间**。如果默认阈值在你的手上不跟手
（比如总是捏不出来），在这个浮层里先捏合几次、再张开握拳几次，点「应用校准」——
它会按你机器上的真实区间重新算阈值并存进 `localStorage`，重新开启手势即生效；
「恢复默认」随时退回。

状态机的离线回归（合成手势序列，7 个场景）：

```
node --experimental-strip-types scripts/gesture-sim.ts
```

没有摄像头时可以用演示模式验证整条链路（用一张静态手势照片驱动真实推理）：

```
http://127.0.0.1:5175/?hands=demo
```

## 目录结构

```
src/
  engine/
    sampling.ts      图片像素采样 → 粒子坐标/颜色（按坐标抖动，避免网格感）
    shaders.ts       照片粒子、星空、飘雪、场景装饰四套 GLSL
    ParticlePhoto.ts 单张照片的粒子云（聚合/扩散缓动、透明度、湍流）
    World.ts         场景图、Bloom 后处理、环形/场景布局、聚焦、拾取、性能分级
    scenes.ts        五种场景的照片摆放 + 装饰粒子生成
    demoArt.ts       示例照片（程序化画的发光圣诞树）
    audio.ts         程序化声景（Web Audio 合成）
  gestures/
    hands.ts         MediaPipe HandLandmarker 封装（pinch / openness 计算）
    useHandControl.ts 摄像头循环、手势状态机、演示模式
  storage/photoStore.ts  IndexedDB 照片持久化
  App.tsx / main.tsx / styles.css
public/
  wasm/              MediaPipe wasm（本地加载，不依赖 CDN）
  models/hand_landmarker.task
```

## 性能

- 粒子预算：按设备自动选 30000 / 36000 / 16000
- 连续掉帧（< 38 FPS）时自动降像素比与 Bloom 强度，交互优先
- 目标 60 FPS；移动端预留 30 FPS 档位

## 已知限制

- 手势识别在软件渲染（无 GPU 的自动化浏览器）下推理约 3–4 秒/帧，真实 GPU 约 20–30ms；
  因此仓库内的自动化验证使用 `?hands=demo`（单手段）与 `?hands=demo2`（合成双手，验证张开/握拳）
  驱动同一套推理与手势逻辑。
- `?hands=demo2` 是开发自检用的合成双手：它把静态照片里识别到的手按几何规则改成"张开 / 握拳"，
  用来在无摄像头环境跑通双手链路；软件渲染下负载很高，可能掉帧。
- 暗背景照片的暗部会被亮度门限压暗（这是"粒子世界"的视觉取舍），亮部与主体保留最好。
- 尚未做移动端手势调优、Android 打包与多人协同。

## 阶段进度

1. 粒子引擎 —— 完成（采样 / 聚合 / 扩散 / 重组 / Bloom）
2. 多照片系统 —— 完成（多图、缩略图、IndexedDB 恢复、聚焦、总量预算分摊）
3. 双手识别 —— 完成（识别、光标、捏合、张开/握拳、双手缩放；已在有摄像头的真实设备上按实测数值校准阈值）
4. 照片交互 —— 完成（点画面或缩略图选片 / 聚焦 / 退出 / 边缘溶解）
5. 圣诞场景 —— 完成（五种场景 + 装饰粒子）
6. 优化交付 —— 进行中（性能分级、声景、导出 PNG、使用说明、MediaPipe 按需加载、部署文档已完成；移动端手势调优与 Android 打包待做）
