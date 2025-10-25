@echo off
echo ========================================
echo Jamia Dinia Database Setup Script
echo ========================================
echo.

REM Check if MySQL is running
echo [Step 1/4] Checking MySQL connection...
mysql -u root -e "SELECT 1" >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: MySQL is not running!
    echo.
    echo Please start MySQL using one of these methods:
    echo 1. XAMPP Control Panel - Click "Start" for MySQL
    echo 2. Command: net start MySQL
    echo.
    pause
    exit /b 1
)
echo SUCCESS: MySQL is running
echo.

REM Create database
echo [Step 2/4] Creating database...
mysql -u root -e "CREATE DATABASE IF NOT EXISTS jamiadinia_db CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;"
if %errorlevel% neq 0 (
    echo ERROR: Failed to create database
    pause
    exit /b 1
)
echo SUCCESS: Database created
echo.

REM Import schema
echo [Step 3/4] Importing database schema...
if not exist "database-schema.sql" (
    echo ERROR: database-schema.sql not found!
    pause
    exit /b 1
)
mysql -u root jamiadinia_db < database-schema.sql
if %errorlevel% neq 0 (
    echo ERROR: Failed to import schema
    pause
    exit /b 1
)
echo SUCCESS: Schema imported
echo.

REM Create admin user
echo [Step 4/4] Creating admin user...
if not exist "create-admin-user.sql" (
    echo ERROR: create-admin-user.sql not found!
    pause
    exit /b 1
)
mysql -u root < create-admin-user.sql
if %errorlevel% neq 0 (
    echo ERROR: Failed to create admin user
    pause
    exit /b 1
)
echo SUCCESS: Admin user created
echo.

echo ========================================
echo DATABASE SETUP COMPLETE!
echo ========================================
echo.
echo Database: jamiadinia_db
echo Tables: 10 tables created
echo Admin Email: admin@jamiadinia.com
echo Admin Password: admin123
echo.
echo Next steps:
echo 1. Run: npm run dev
echo 2. Visit: http://localhost:3000
echo 3. Login: http://localhost:3000/admin
echo.
echo ========================================
pause
