# AI 智能体研发局 · 网站

《智能体研发》的官网：浏览器直接开玩 + Windows 版下载。已发布在 GitHub Pages：

**https://richardzhou77-byte.github.io/ai-agent-lab/**

仓库：https://github.com/richardzhou77-byte/ai-agent-lab（公开）

## 目录

```
index.html              页面结构
play/                   浏览器版游戏（Godot Web 导出，由 tools/build-web.ps1 生成）
assets/css|js|img       样式、渲染脚本、截图与立绘
data/site.json          ★ 内容源：版本、日期、下载项、智能体、FAQ、更新日志
data/site.data.js       ↑ 由 tools/build.ps1 生成，勿手改
downloads/              玩家下载的 Windows 包
tools/build.ps1         扫描 downloads 并生成 site.data.js（大小 + SHA256）
tools/build-web.ps1     从 Godot 工程重新导出 play/
tools/subset_font.py    下载字体子集化（16.9 MB → 0.5 MB）
tools/serve.ps1         本地预览
启动网站.bat            双击启动本地服务并打开浏览器
```

## 日常改东西

| 想改什么 | 怎么做 | 多久生效 |
|---|---|---|
| 文案、FAQ、版本号、下载链接 | 改 `data/site.json` → 跑 `tools\build.ps1` → GitHub Desktop 提交推送 | 推送后约 1 分钟 |
| 换 Windows 安装包 | 新 zip 放进 `downloads/`，改 `site.json` 里的 `file` → `build.ps1` → 推送 | 同上 |
| 游戏本身更新 | 在 Godot 里改好 → 跑 `tools\build-web.ps1 -Publish`（会重新导出 play/ 并推送） | 同上 |
| 换立绘/截图 | 替换 `assets/img/` 下同名文件 → 推送 | 同上 |

推送可以用 GitHub Desktop：`File → Add local repository` 选本目录，之后每次改完在左下角填一句说明点 **Commit to main**，再点 **Push origin**。

如果 `github.com` 连不上（这台网络时常 DNS 被投毒），用自带脚本：

```powershell
powershell -ExecutionPolicy Bypass -File tools\push.ps1 -Message "更新说明"
```

脚本会先直连，失败后自动改用可用 IP 绕过 DNS。token 存在 `%USERPROFILE%\.ai-agent-lab\token`（或环境变量 `GH_TOKEN`）。

## 重新导出浏览器版

```powershell
powershell -ExecutionPolicy Bypass -File tools\build-web.ps1
# 加 -Publish 可自动提交并推送
```

脚本做的事：复制 `C:\Users\13366\Documents\卡牌` 到临时目录 → 子集化中文字体 → 写入 Web 导出预设 → 用 Godot 4.7.2 导出 → 覆盖本站 `play/`。

依赖：Godot 4.7.2 控制台版（路径写死在脚本参数里，可用 `-Godot` 覆盖）、`pip install fonttools`。

> 为什么 Web 包从 20 MB 降到 7 MB：`agent_game.tscn` 的主题引用了 16.9 MB 的 NotoSansSC 完整中文字体，但游戏实际只用到约 900 个字。子集化后字体 0.46 MB，中文显示不变。

## 本地预览

双击 `启动网站.bat`（默认端口 8848），或：

```powershell
powershell -ExecutionPolicy Bypass -File tools\serve.ps1
```

也可以直接双击 `index.html`——纯静态，`file://` 也能正常显示和下载。

## GitHub Pages 设置

- 仓库 Settings → Pages：Source 选 `Deploy from a branch`，Branch `main` / 根目录
- 仓库根目录的 `.nojekyll` 让 Pages 跳过 Jekyll 处理
- 推送后自动构建，约 1 分钟

## 局域网联机（v2.3.0 起）

游戏内置局域网联机，不需要额外服务器：

- 房主：主菜单 →「联机 · 创建房间」→ 选 2–4 人 → 屏幕显示邀请码与本机局域网地址
- 其他人：主菜单 →「联机 · 加入房间」→ 填地址与 6 位邀请码
- 人齐后房主点「开始对局」。连接走 ENet/UDP 7777，连不上时在防火墙放行该端口
- 房主进程即权威服务端：客户端只发操作意图，手牌只下发给本人（其他人只收到张数），掉线时本局中止并提示
- 网页版不提供联机（浏览器无法使用 UDP），入口自动隐藏

联机相关代码：`scripts/net.gd`（房间/协议/过滤）、`agent_game.gd`（大厅界面）、`research_view.gd`（`online` 分支）。

自测命令（headless 机器人，会跑完整局）：

```powershell
# 房主（2 人局）
godot --headless --path <工程> -- --lan-test-host=2
# 客户端
godot --headless --path <工程> -- --lan-test-client=乙
```

## 游戏本体

- 来源工程：`C:\Users\13366\Documents\卡牌`（Godot 4.7.2，GL Compatibility）
- 入口场景：`res://agent_game.tscn` → `scripts/agent_game.gd`
- 玩法脚本：`research_view.gd`（界面）、`research_model.gd`（规则）、`research_catalog.gd`（牌库与牌文）、`agent_effects.gd`（牌效）
- 牌库数据：`assets/decks/company_agents.json`（12 名智能体、12 张研发牌）
