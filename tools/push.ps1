# 推送站点更新到 GitHub。
# 这台网络环境里 github.com 的 DNS 常被投毒，脚本会自动改用可用 IP 重试。
# 用法：powershell -ExecutionPolicy Bypass -File tools\push.ps1 -Message "更新说明"

param([string]$Message = "site update")

$ErrorActionPreference = "Stop"
$site = Split-Path -Parent $PSScriptRoot
$git = "C:\Users\13366\AppData\Local\GitHubDesktop\app-3.6.6\resources\app\git\cmd\git.exe"
if (-not (Test-Path $git)) { $git = "git" }

$tokenFile = Join-Path $env:USERPROFILE ".ai-agent-lab\token"
$token = $env:GH_TOKEN
if (-not $token -and (Test-Path $tokenFile)) { $token = (Get-Content $tokenFile -Raw).Trim() }
if (-not $token) { throw "缺少 GitHub token：设置环境变量 GH_TOKEN，或写入 $tokenFile" }

$remote = "https://x-access-token:$token@github.com/richardzhou77-byte/ai-agent-lab.git"

& $git -C $site add -A
$previous = $ErrorActionPreference
$ErrorActionPreference = "Continue"
& $git -C $site commit -m $Message 2>&1 | Out-Null
if ($LASTEXITCODE -ne 0) { Write-Host "没有需要提交的改动，继续推送。" }

function Try-Push {
    param([string[]]$Extra)
    $gitArgs = @("-C", $site) + $Extra + @("push", $remote, "main")
    & $git @gitArgs 2>&1 | Out-Null
    return $LASTEXITCODE -eq 0
}

if (Try-Push @()) { Write-Host "已推送。"; exit 0 }

Write-Host "直连失败，改用 IP 绕过 DNS…"
foreach ($ip in @("20.205.243.166", "140.82.112.3", "140.82.113.3", "140.82.121.3")) {
    Write-Host "  尝试 $ip"
    if (Try-Push @("-c", "http.curloptResolve=github.com:443:$ip")) {
        Write-Host "已通过 $ip 推送。"
        exit 0
    }
}
$ErrorActionPreference = $previous
throw "推送失败：检查网络或 token。"
