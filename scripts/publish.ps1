param(
  [string]$Message = "",
  [string]$RepoUrl = "",
  [switch]$NoPush
)

$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $PSScriptRoot
Set-Location -LiteralPath $Root

Write-Host "=== [1/4] 执行数据源脱敏编译与台账同步 ===" -ForegroundColor Cyan
node .\scripts\sync_site.mjs
if ($LASTEXITCODE -ne 0) {
  throw "sync_site.mjs 执行失败，已中止发布！"
}

if ($RepoUrl -ne "") {
  $existing = git remote
  if ($existing -contains "origin") {
    git remote set-url origin $RepoUrl
  } else {
    git remote add origin $RepoUrl
  }
  Write-Host "已绑定远端 GitHub 仓库: $RepoUrl" -ForegroundColor Green
}

Write-Host "=== [2/4] 执行隐私防泄露二次扫描 ===" -ForegroundColor Cyan
$statusLines = git status --porcelain
foreach ($line in $statusLines) {
  if ($line -match "02_原始检查报告归档" -or $line -match "\.jpg$" -or $line -match "\.png$") {
    throw "检测到原始检查图片进入 Git 待提交区，已被隐私守卫拦截！请检查 .gitignore"
  }
}

Write-Host "=== [3/4] 提交最新网页与同步结构 ===" -ForegroundColor Cyan
git add -A
$pending = git status --porcelain
if (-not $pending) {
  Write-Host "当前工作区无新增变更需要提交。" -ForegroundColor Yellow
} else {
  if ($Message -eq "") {
    $ts = Get-Date -Format "yyyy-MM-dd HH:mm"
    $Message = "chore(health-cockpit): sync medical dashboard & data ($ts)"
  }
  git commit -m $Message
  if ($LASTEXITCODE -ne 0) { throw "git commit 失败" }
}

if (-not $NoPush) {
  $remotes = git remote
  if ($remotes -contains "origin") {
    Write-Host "=== [4/4] 推送至 GitHub (触发 GitHub Pages 自动部署) ===" -ForegroundColor Cyan
    git push -u origin main
    if ($LASTEXITCODE -ne 0) { throw "git push 失败，请检查网络或仓库权限" }
    Write-Host "✅ 已成功推送到 GitHub！约 30-60 秒后手机与电脑线上链接将自动生效。" -ForegroundColor Green
  } else {
    Write-Host "⚠️ 本地已完成 Git 提交，但尚未绑定 origin 远端仓库。" -ForegroundColor Yellow
    Write-Host "新建仓库后运行: .\scripts\publish.ps1 -RepoUrl https://github.com/tangzhou3824-sketch/health-cockpit.git" -ForegroundColor Yellow
  }
}
