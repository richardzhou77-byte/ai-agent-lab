# AI 智能体研发局 · 网站

《智能体研发》的下载站。纯静态页面，没有构建工具和外部依赖，双击 `index.html` 也能看（前提是 `data/site.data.js` 已生成）。

## 目录

```
index.html              页面结构（改文案优先改 data/site.json）
play/                   浏览器版游戏（Godot Web 导出：index.html + .wasm + .pck）
assets/css/site.css     样式（深蓝 + 金）
assets/js/site.js       渲染下载信息、智能体图鉴、更新日志、FAQ、在线试玩
assets/img/             截图、立绘、图标
data/site.json          ★ 内容源：版本、日期、下载项、智能体、FAQ、更新日志
data/site.data.js       ↑ 由 tools/build.ps1 生成，勿手改
downloads/              ★ 玩家下载的文件
tools/build.ps1         读取 site.json + 扫描 downloads，生成 site.data.js（含大小与 SHA256）
tools/serve.ps1         本地预览服务器
启动网站.bat            双击启动本地服务并打开浏览器
```

## 在线试玩怎么来的

`play/` 是同一个 Godot 工程的 Web 导出，不单独维护：

1. 在 Godot 打开 `C:\Users\13366\Documents\卡牌`，项目 → 导出 → 选择 **Web**（预设需勾选 `variant/thread_support=false`，用 nothreads 模板）。
2. 导出到 `build/web/index.html`。
3. 把 `build/web/` 里的全部文件复制到本站 `play/`，覆盖旧的。

站点用 iframe 嵌入 `play/index.html`，点击“开始试玩”才加载（首屏不下载 60 MB）。`?play=1` 可直接进入试玩，例如 `http://127.0.0.1:8848/?play=1`。

注意：`play/index.wasm` 约 39.5 MB、`play/index.pck` 约 20 MB，托管方需要允许较大的单文件（GitHub Pages 单文件上限 100 MB 可以；Cloudflare Pages 单文件上限 25 MB 不行，需要改用 R2 或对象存储）。

## 发新版（三步）

1. **导出游戏**：在 Godot 打开 `C:\Users\13366\Documents\卡牌`，项目 → 导出 → Windows Desktop，导出到 `build\智能体研发.exe`（资源内嵌，单文件）。
2. **打包并改名**：把 exe 重命名为 `AI-Agent-Lab.exe`，压缩成 `downloads/AI-Agent-Lab-v<版本>-win64.zip`，解压后根目录直接是 exe。
3. **改配置并重新生成**：编辑 `data/site.json`
   - `version`、`releaseDate`
   - `downloads[0].file` 指向新的 zip
   - `changelog` 数组最前面加一条新版本
   - 需要的话改 `agents` / `faq` / `requirements`

   ```powershell
   powershell -ExecutionPolicy Bypass -File tools\build.ps1
   ```

   脚本会校验文件是否存在，并把 `size`、`sha256` 写进 `data/site.data.js`。页面上的版本号、下载按钮、文件大小、校验值都来自这里。

只改文案（介绍、FAQ、图鉴）时，同样改 `data/site.json` 后跑一次 `build.ps1`，`index.html` 一般不用动。

## 本地预览

**最省事**：双击 `启动网站.bat`，它会启动本地服务并自动打开浏览器（默认端口 8848）。

命令行方式：

```powershell
powershell -ExecutionPolicy Bypass -File tools\serve.ps1
# 打开 http://127.0.0.1:8123/
```

或者直接双击 `index.html`——站点是纯静态的，用 `file://` 打开也能正常显示和下载。

## 部署

整个目录就是站点，上传到任意静态托管即可（GitHub Pages、Cloudflare Pages、Netlify、对象存储 + CDN）。没有后端、没有数据库、没有第三方请求；字体使用系统字体。

注意：`downloads/` 里的压缩包比较大（当前约 55 MB），部分静态托管限制单文件大小，必要时把 zip 放到对象存储，再把 `data/site.json` 里的 `file` 改成完整 URL。

## 游戏本体

- 来源工程：`C:\Users\13366\Documents\卡牌`（Godot 4.7.2，GL Compatibility）
- 入口场景：`res://agent_game.tscn` → `scripts/agent_game.gd`，F5 直接进入《智能体研发》主菜单
- 玩法脚本：`research_view.gd`（界面）、`research_model.gd`（规则）、`research_catalog.gd`（牌库与牌文）、`agent_effects.gd`（牌效）
- 牌库数据：`assets/decks/company_agents.json`（12 名智能体、12 张研发牌）
- 立绘：`assets/research_art/*.png`（网站用的是压缩到 480×480 的 JPEG）
