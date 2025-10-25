# Jamia Dinia Database Setup Script (PowerShell)
# Run this script to automatically setup the database

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Jamia Dinia Database Setup Script" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Step 1: Check MySQL
Write-Host "[Step 1/4] Checking MySQL connection..." -ForegroundColor Yellow
try {
    $null = & mysql -u root -e "SELECT 1" 2>&1
    if ($LASTEXITCODE -eq 0) {
        Write-Host "SUCCESS: MySQL is running" -ForegroundColor Green
    } else {
        throw "MySQL not responding"
    }
} catch {
    Write-Host "ERROR: MySQL is not running!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please start MySQL using one of these methods:" -ForegroundColor Yellow
    Write-Host "1. XAMPP Control Panel - Click 'Start' for MySQL"
    Write-Host "2. Command: net start MySQL"
    Write-Host ""
    Read-Host "Press Enter to exit"
    exit 1
}
Write-Host ""

# Step 2: Create Database
Write-Host "[Step 2/4] Creating database..." -ForegroundColor Yellow
try {
    & mysql -u root -e "CREATE DATABASE IF NOT EXISTS jamiadinia_db CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;"
    if ($LASTEXITCODE -eq 0) {
        Write-Host "SUCCESS: Database created" -ForegroundColor Green
    } else {
        throw "Failed to create database"
    }
} catch {
    Write-Host "ERROR: Failed to create database" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}
Write-Host ""

# Step 3: Import Schema
Write-Host "[Step 3/4] Importing database schema..." -ForegroundColor Yellow
if (-Not (Test-Path "database-schema.sql")) {
    Write-Host "ERROR: database-schema.sql not found!" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}
try {
    Get-Content "database-schema.sql" | & mysql -u root jamiadinia_db
    if ($LASTEXITCODE -eq 0) {
        Write-Host "SUCCESS: Schema imported" -ForegroundColor Green
    } else {
        throw "Failed to import schema"
    }
} catch {
    Write-Host "ERROR: Failed to import schema" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}
Write-Host ""

# Step 4: Create Admin User
Write-Host "[Step 4/4] Creating admin user..." -ForegroundColor Yellow
if (-Not (Test-Path "create-admin-user.sql")) {
    Write-Host "ERROR: create-admin-user.sql not found!" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}
try {
    Get-Content "create-admin-user.sql" | & mysql -u root
    if ($LASTEXITCODE -eq 0) {
        Write-Host "SUCCESS: Admin user created" -ForegroundColor Green
    } else {
        throw "Failed to create admin user"
    }
} catch {
    Write-Host "ERROR: Failed to create admin user" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}
Write-Host ""

# Success Summary
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "DATABASE SETUP COMPLETE!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Database: jamiadinia_db" -ForegroundColor White
Write-Host "Tables: 10 tables created" -ForegroundColor White
Write-Host "Admin Email: admin@jamiadinia.com" -ForegroundColor Yellow
Write-Host "Admin Password: admin123" -ForegroundColor Yellow
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "1. Run: npm run dev"
Write-Host "2. Visit: http://localhost:3000"
Write-Host "3. Login: http://localhost:3000/admin"
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Read-Host "Press Enter to exit"
