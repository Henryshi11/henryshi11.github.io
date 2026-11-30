# 荷塘 · Lotus Pond — 交互式动态桌面壁纸

俯视的清透池塘。整张桌面就是水面：实时波动方程水面、水下焦散与阴影、锦鲤、荷叶/荷花/花苞、水草，晴天与雨天自动循环。
纯 WebGL2，完全离线，无任何外部资源。

## 导入

**Lively Wallpaper**
1. 解压或直接使用 `lotus-pond-wallpaper.zip`。
2. Lively → 右上角 `+` → 把 zip 拖进窗口（或选择 `index.html`）。
3. 在壁纸的「自定义」里可调天气、雨量、鱼数、画质、帧率。鼠标交互需在 Lively 设置中开启"壁纸交互/输入"。

**Wallpaper Engine**
1. 打开 Wallpaper Engine 编辑器 → 打开 → 选择解压后目录里的 `project.json`；
   或把整个文件夹复制到 `Wallpaper Engine/projects/myprojects/lotus-pond/`，在"已安装"里刷新。
2. 属性面板与 Lively 相同。鼠标交互需在 WE 中启用该壁纸的鼠标输入。

## 交互
- 鼠标划过：很轻的尾迹波。
- 点击：清晰的同心波向外扩散并衰减，附近的鱼迅速逃开，几秒后恢复游动。
- 雨天：大量细小雨滴波纹，荷叶上挂水珠。
- 键盘 `W`（调试用）：循环切换 自动 / 常晴 / 常雨。

## 性能
- 默认 60 FPS 上限、100% 渲染分辨率（内部像素上限约 320 万，4K 也只渲染约 1080p 的 1.5 倍）。
- 核显或想省电：质量选"中/低"，帧率选 30。
- 内置保护：持续低于约 18 FPS 数秒时自动降一档渲染分辨率（不会因宿主限制的 30 FPS 误触发）。
- 启动时水底纹理分帧烘焙（约一两秒淡入），不会卡住桌面。

## 从源码构建
```
npm install        # 仅需 esbuild 与 typescript
npm run build      # 产物在 dist/（index.html + app.js，单文件脚本，file:// 可直接打开）
npm run typecheck
```
源码结构：`src/sim.ts`（GPU 波动方程）、`src/shaders/water.ts`（水面/折射/焦散/阴影合成）、`src/shaders/bed.ts`（程序化水底）、
`src/fish.ts`（蒙皮锦鲤 + 游动 AI）、`src/plants.ts`（荷叶、花瓣、水草）、`src/env.ts`（天气与光色）。

## 验证状态（如实）
已在无头 Chromium（SwiftShader 软件 WebGL2）里实际渲染并检查：晴天、雨天、横屏 16:9、超宽、竖屏、鼠标划动与点击（真实鼠标事件）、
点击后鱼群逃离、相隔数秒的帧中水底光斑/焦散确实变化、48 帧短片中同心波扩散与鱼身形变连续；
鱼群行为用 600 秒模拟统计过（最低速度、屏外时间、贴边比例、最近邻距离、覆盖格数）。

**未验证**：
- 没有在真实的 Lively / Wallpaper Engine 里导入运行过；`LivelyProperties.json` / `project.json` 的属性面板为按官方格式编写，未实机确认。
- 没有在真实 GPU 上测过帧率与功耗（软件渲染无法代表）。
- 没有收到参考附图，青绿水色/斜贯浅沙/苔石是按文字描述做的。
- 多显示器、不同 DPI 缩放下的表现未测。
