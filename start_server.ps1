Write-Host "========================================" -ForegroundColor Cyan
Write-Host "    AI产业链分析平台" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "正在启动本地服务器..." -ForegroundColor Yellow
Write-Host ""
Write-Host "服务器启动后，请在浏览器中访问：" -ForegroundColor Green
Write-Host "http://localhost:8000" -ForegroundColor Green
Write-Host ""
Write-Host "按 Ctrl+C 停止服务器" -ForegroundColor Red
Write-Host ""

try {
    python -m http.server 8000
} catch {
    Write-Host "启动失败。请确保已安装Python。" -ForegroundColor Red
    Write-Host "或者直接双击 index.html 文件在浏览器中打开。" -ForegroundColor Yellow
    Read-Host "按回车键退出"
}