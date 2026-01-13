@echo off
echo ======================================
echo 启动圣诞树照片展示服务器
echo ======================================
echo.
echo 正在启动HTTP服务器...
echo 服务器地址: http://localhost:8000
echo.
echo 在浏览器中打开: http://localhost:8000/index.html
echo 按 Ctrl+C 停止服务器
echo.
echo ======================================
python -m http.server 8000
