# 本地预览：在站点根目录启动一个静态服务器。
# 用法：powershell -ExecutionPolicy Bypass -File tools\serve.ps1 [-Port 8123]

param([int]$Port = 8123)

$root = Split-Path -Parent $PSScriptRoot
Set-Location $root
Write-Host "站点目录：$root"
Write-Host "访问地址：http://127.0.0.1:$Port/"
python -m http.server $Port --bind 127.0.0.1
