@echo off
cd /d "%~dp0"
title Smart Item Recovery - Microservices Launcher
echo ========================================================
echo Starting Smart Item Recovery AI-Driven Microservices
echo ========================================================

:: Check MySQL
netstat -ano | findstr :3306 >nul
if errorlevel 1 (
    echo [WARNING] MySQL is not detected on port 3306!
    echo Please make sure your MySQL service is running.
    echo.
) else (
    echo [OK] MySQL is active on port 3306.
    echo.
)

echo [1/6] Starting Eureka Server (Port 8761)...
if exist "eureka-server\target\eureka-server-0.0.1-SNAPSHOT.jar" (
    start "Eureka Server [8761]" /D "%~dp0eureka-server" cmd /k java -jar target\eureka-server-0.0.1-SNAPSHOT.jar
) else (
    start "Eureka Server [8761]" /D "%~dp0eureka-server" cmd /k mvn spring-boot:run
)

echo Waiting 10 seconds for Eureka Server to initialize...
ping 127.0.0.1 -n 11 >nul

echo [2/6] Starting User Service (Port 8081)...
if exist "user-service\target\user-service-0.0.1-SNAPSHOT.jar" (
    start "User Service [8081]" /D "%~dp0user-service" cmd /k java -jar target\user-service-0.0.1-SNAPSHOT.jar
) else (
    start "User Service [8081]" /D "%~dp0user-service" cmd /k mvn spring-boot:run
)

echo [3/6] Starting Item Service (Port 8082)...
if exist "item-service\target\item-service-0.0.1-SNAPSHOT.jar" (
    start "Item Service [8082]" /D "%~dp0item-service" cmd /k java -jar target\item-service-0.0.1-SNAPSHOT.jar
) else (
    start "Item Service [8082]" /D "%~dp0item-service" cmd /k mvn spring-boot:run
)

echo [4/6] Starting Notification Service (Port 8083)...
if exist "notification-service\target\notification-service-0.0.1-SNAPSHOT.jar" (
    start "Notification Service [8083]" /D "%~dp0notification-service" cmd /k java -jar target\notification-service-0.0.1-SNAPSHOT.jar
) else (
    start "Notification Service [8083]" /D "%~dp0notification-service" cmd /k mvn spring-boot:run
)

echo [5/6] Starting AI Matching Service (Port 8084)...
if exist "ai-matching-service\target\ai-matching-service-0.0.1-SNAPSHOT.jar" (
    start "AI Matching Service [8084]" /D "%~dp0ai-matching-service" cmd /k java -jar target\ai-matching-service-0.0.1-SNAPSHOT.jar
) else (
    start "AI Matching Service [8084]" /D "%~dp0ai-matching-service" cmd /k mvn spring-boot:run
)

echo Waiting 12 seconds for microservices to register with Eureka...
ping 127.0.0.1 -n 13 >nul

echo [6/6] Starting API Gateway (Port 8080)...
if exist "api-gateway\target\api-gateway-0.0.1-SNAPSHOT.jar" (
    start "API Gateway [8080]" /D "%~dp0api-gateway" cmd /k java -jar target\api-gateway-0.0.1-SNAPSHOT.jar
) else (
    start "API Gateway [8080]" /D "%~dp0api-gateway" cmd /k mvn spring-boot:run
)

echo.
echo Waiting for API Gateway (Port 8080) to be ready...
set /a retry=0

:CHECK_GATEWAY
ping 127.0.0.1 -n 3 >nul
set /a retry+=1
netstat -ano | findstr /R /C:":8080 " >nul
if %errorlevel% equ 0 goto GATEWAY_READY
if %retry% geq 15 goto GATEWAY_READY
echo Connecting to services... (attempt %retry%/15)
goto CHECK_GATEWAY

:GATEWAY_READY
echo [OK] API Gateway is online!
echo.
echo ========================================================
echo All Microservices are running!
echo - Eureka Registry: http://localhost:8761
echo - API Gateway:     http://localhost:8080
echo ========================================================
echo.
echo Opening Frontend in browser...
start "" "%~dp0frontend\index.html"

pause
