$OutputEncoding = [System.Text.Encoding]::UTF8
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

Write-Host "=== 推送 MiniApp-Spring-Breeze 到 GitHub ===" -ForegroundColor Cyan

# 使用你的 GitHub 仓库地址
$GITHUB_REPO_URL = "https://github.com/lixlong1028/MiniApp-Spring-Breeze.git"

# 检查是否已配置远程仓库
$remote = git remote -v
if ($remote -match "origin") {
    Write-Host "⚠️  已存在远程仓库 origin，将更新为新的 URL" -ForegroundColor Yellow
    git remote set-url origin $GITHUB_REPO_URL
} else {
    Write-Host "添加远程仓库 origin..." -ForegroundColor Green
    git remote add origin $GITHUB_REPO_URL
}

Write-Host "推送代码到 GitHub (master 分支)..." -ForegroundColor Green
git push -u origin master

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ 推送成功！" -ForegroundColor Green
    Write-Host "仓库地址: $GITHUB_REPO_URL" -ForegroundColor Cyan
} else {
    Write-Host "❌ 推送失败，请检查网络、权限或仓库 URL 是否正确。" -ForegroundColor Red
    Write-Host "可能的错误原因：" -ForegroundColor Yellow
    Write-Host "1. 仓库 URL 错误（请确保已创建仓库）"
    Write-Host "2. 没有权限（请检查 GitHub Token 或 SSH 配置）"
    Write-Host "3. 网络问题"
}