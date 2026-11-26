@echo off
title From Canvas To Classroom - Local Server
echo =========================================================
echo  Starting Local Web Server at http://localhost:8080/
echo  Press Ctrl+C to stop the server anytime.
echo =========================================================
start http://localhost:8080/animations.html
python -m http.server 8080
pause

