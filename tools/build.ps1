# 生成 data/site.data.js：把站点数据与下载文件的大小 / SHA256 合并。
# 用法：powershell -ExecutionPolicy Bypass -File tools\build.ps1

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$jsonPath = Join-Path $root "data\site.json"

if (-not (Test-Path $jsonPath)) { throw "找不到 $jsonPath" }
$data = Get-Content $jsonPath -Raw -Encoding UTF8 | ConvertFrom-Json

foreach ($item in $data.downloads) {
    $file = Join-Path $root ($item.file -replace "/", "\")
    if (-not (Test-Path $file)) { throw "缺少下载文件：$($item.file)" }
    $info = Get-Item $file
    $item.size = "{0:N1} MB" -f ($info.Length / 1MB)
    $item.sha256 = (Get-FileHash $file -Algorithm SHA256).Hash
    Write-Host ("已登记 {0}  {1}  {2}" -f $item.file, $item.size, $item.sha256)
}

$json = $data | ConvertTo-Json -Depth 8
$stamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
$banner = "/* 由 tools/build.ps1 于 $stamp 生成，请勿手工编辑；改 data/site.json 后重新运行。 */`r`n"
$out = Join-Path $root "data\site.data.js"
[System.IO.File]::WriteAllText($out, $banner + "window.SITE = " + $json + ";`r`n", (New-Object System.Text.UTF8Encoding($false)))
Write-Host "已写入 $out"
