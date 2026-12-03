# 重新生成 play/（Godot Web 版）并可选提交发布。
# 用法：
#   powershell -ExecutionPolicy Bypass -File tools\build-web.ps1
#   powershell -ExecutionPolicy Bypass -File tools\build-web.ps1 -Publish
#
# 依赖：Godot 4.7.2 控制台版、Python + fonttools（pip install fonttools）

param(
    [string]$Godot = "C:\Users\13366\Downloads\Godot_v4.7.2-stable_win64.exe\Godot_v4.7.2-stable_win64_console.exe",
    [string]$Project = "C:\Users\13366\Documents\卡牌",
    [switch]$Publish
)

$ErrorActionPreference = "Stop"
$site = Split-Path -Parent $PSScriptRoot
$work = Join-Path $env:TEMP "ai-agent-lab-web"
$webOut = Join-Path $work "build\web"

Write-Host "1/5 复制工程到临时目录…"
if (Test-Path $work) { Remove-Item $work -Recurse -Force }
New-Item -ItemType Directory -Force -Path $work | Out-Null
$exclude = @("build", ".git", "test-output")
robocopy $Project $work /E /XD @exclude /NFL /NDL /NJH /NJS /NP | Out-Null

Write-Host "2/5 子集化中文字体（16.9 MB → ~0.5 MB）…"
$subset = Join-Path $work "assets\fonts\NotoSansSC.ttf"
python (Join-Path $PSScriptRoot "subset_font.py") $Project $subset
if ($LASTEXITCODE -ne 0) { throw "字体子集化失败" }

Write-Host "3/5 写入 Web 导出预设…"
$presetPath = Join-Path $work "export_presets.cfg"
$preset = Get-Content $presetPath -Raw
if ($preset -notmatch '\[preset\.1\]') {
    $preset += @"

[preset.1]
name="Web"
platform="Web"
runnable=true
advanced_options=false
dedicated_server=false
custom_features=""
export_filter="all_resources"
include_filter="assets/decks/*.json"
exclude_filter="tests/*,tools/*,test-output/*,build/*,*.md,*.cmd,*.py"
export_path="build/web/index.html"
encryption_include_filters=""
encryption_exclude_filters=""
encrypt_pck=false
encrypt_directory=false
script_export_mode=2

[preset.1.options]
custom_template/debug=""
custom_template/release=""
variant/extensions_support=false
variant/thread_support=false
vram_texture_compression/for_desktop=true
vram_texture_compression/for_mobile=false
html/export_icon=true
html/custom_html_shell=""
html/head_include=""
html/canvas_resize_policy=2
html/focus_canvas_on_start=true
html/experimental_virtual_keyboard=false
progressive_web_app/enabled=false
progressive_web_app/ensure_cross_origin_isolation_headers=true
progressive_web_app/offline_page=""
progressive_web_app/display=1
progressive_web_app/orientation=0
progressive_web_app/icon_144x144=""
progressive_web_app/icon_180x180=""
progressive_web_app/icon_512x512=""
progressive_web_app/background_color=Color(0, 0, 0, 1)
"@
    [System.IO.File]::WriteAllText($presetPath, $preset, (New-Object System.Text.UTF8Encoding($false)))
}

Write-Host "4/5 导出 Web 版…"
New-Item -ItemType Directory -Force -Path $webOut | Out-Null
& $Godot --headless --path $work --import 2>&1 | Out-Null
& $Godot --headless --path $work --export-release "Web" (Join-Path $webOut "index.html") 2>&1 | Out-Null
if (-not (Test-Path (Join-Path $webOut "index.wasm"))) { throw "导出失败：找不到 index.wasm" }

Write-Host "5/5 覆盖站点 play/…"
$play = Join-Path $site "play"
if (Test-Path $play) { Remove-Item $play -Recurse -Force }
New-Item -ItemType Directory -Force -Path $play | Out-Null
Copy-Item (Join-Path $webOut "*") $play
Get-ChildItem $play | ForEach-Object { "  {0}  {1:N2} MB" -f $_.Name, ($_.Length / 1MB) }

if ($Publish) {
    Write-Host "提交并推送…"
    $git = "C:\Users\13366\AppData\Local\GitHubDesktop\app-3.6.6\resources\app\git\cmd\git.exe"
    & $git -C $site add -A
    & $git -C $site commit -m "play: rebuild web build"
    & $git -C $site push origin main
}

Write-Host "完成。"
