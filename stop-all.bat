@echo off
cd /d "%~dp0"
title Stop All Microservices
echo Stopping all Smart Item Recovery Microservices...

for %%P in (8761 8080 8081 8082 8083 8084) do (
    for /f "tokens=5" %%a in ('netstat -aon ^| findstr /r /c:":%%P "') do (
        echo Stopping service on port %%P (PID %%a)...
        taskkill /F /PID %%a 2>nul
    )
)

echo.
echo All microservices have been stopped.
pause
