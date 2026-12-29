@echo off
chcp 65001 >nul
echo ========================================================
echo   乳腺癌术后全周期健康动态管理面板 · 一键同步并推送 GitHub
echo ========================================================
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\publish.ps1"
echo.
pause
