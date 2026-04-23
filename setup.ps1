# HRMS System Setup Script for Windows
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  HRMS System - Automated Setup" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if composer is installed
Write-Host "Checking for Composer..." -ForegroundColor Yellow
if (Get-Command composer -ErrorAction SilentlyContinue) {
    Write-Host "✓ Composer found" -ForegroundColor Green
} else {
    Write-Host "✗ Composer not found. Please install Composer first." -ForegroundColor Red
    exit 1
}

# Check if node is installed
Write-Host "Checking for Node.js..." -ForegroundColor Yellow
if (Get-Command node -ErrorAction SilentlyContinue) {
    Write-Host "✓ Node.js found" -ForegroundColor Green
} else {
    Write-Host "✗ Node.js not found. Please install Node.js first." -ForegroundColor Red
    exit 1
}

# Install Composer dependencies
Write-Host ""
Write-Host "Installing PHP dependencies..." -ForegroundColor Yellow
composer install
if ($LASTEXITCODE -ne 0) {
    Write-Host "✗ Composer install failed" -ForegroundColor Red
    exit 1
}
Write-Host "✓ PHP dependencies installed" -ForegroundColor Green

# Install NPM dependencies
Write-Host ""
Write-Host "Installing JavaScript dependencies..." -ForegroundColor Yellow
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "✗ NPM install failed" -ForegroundColor Red
    exit 1
}
Write-Host "✓ JavaScript dependencies installed" -ForegroundColor Green

# Copy .env file if it doesn't exist
Write-Host ""
if (!(Test-Path ".env")) {
    Write-Host "Creating .env file..." -ForegroundColor Yellow
    Copy-Item ".env.example" ".env"
    Write-Host "✓ .env file created" -ForegroundColor Green
} else {
    Write-Host "✓ .env file already exists" -ForegroundColor Green
}

# Generate application key
Write-Host ""
Write-Host "Generating application key..." -ForegroundColor Yellow
php artisan key:generate
Write-Host "✓ Application key generated" -ForegroundColor Green

# Ask if user wants to run migrations
Write-Host ""
$runMigrations = Read-Host "Do you want to run database migrations? (y/n)"
if ($runMigrations -eq "y" -or $runMigrations -eq "Y") {
    Write-Host "Running migrations..." -ForegroundColor Yellow
    php artisan migrate
    if ($LASTEXITCODE -ne 0) {
        Write-Host "⚠ Migration failed. Please check your database configuration in .env" -ForegroundColor Yellow
    } else {
        Write-Host "✓ Migrations completed" -ForegroundColor Green
        
        # Ask about seeding
        $runSeeders = Read-Host "Do you want to seed the database? (y/n)"
        if ($runSeeders -eq "y" -or $runSeeders -eq "Y") {
            Write-Host "Seeding database..." -ForegroundColor Yellow
            php artisan db:seed
            Write-Host "✓ Database seeded" -ForegroundColor Green
        }
    }
}

# Create storage link
Write-Host ""
Write-Host "Creating storage link..." -ForegroundColor Yellow
php artisan storage:link
Write-Host "✓ Storage link created" -ForegroundColor Green

# Setup complete
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Setup Complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Default Admin Credentials:" -ForegroundColor Yellow
Write-Host "  Email: admin@example.com"
Write-Host "  Password: password123"
Write-Host ""
Write-Host "To start the development servers:" -ForegroundColor Yellow
Write-Host "  Terminal 1: php artisan serve" -ForegroundColor Cyan
Write-Host "  Terminal 2: npm run dev" -ForegroundColor Cyan
Write-Host ""
Write-Host "Then open: http://localhost:8000" -ForegroundColor Green
Write-Host ""
