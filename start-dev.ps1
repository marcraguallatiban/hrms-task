# Start Development Servers
Write-Host "Starting HRMS Development Servers..." -ForegroundColor Cyan
Write-Host ""

# Start Laravel server in a new terminal
Write-Host "Starting Laravel server..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD'; Write-Host 'Laravel Server Running...' -ForegroundColor Green; php artisan serve"

# Wait a bit
Start-Sleep -Seconds 2

# Start Vite server in a new terminal
Write-Host "Starting Vite dev server..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD'; Write-Host 'Vite Dev Server Running...' -ForegroundColor Green; npm run dev"

Write-Host ""
Write-Host "✓ Development servers started!" -ForegroundColor Green
Write-Host ""
Write-Host "Laravel: http://localhost:8000" -ForegroundColor Cyan
Write-Host "Vite: http://localhost:5173" -ForegroundColor Cyan
Write-Host ""
Write-Host "Press any key to exit this window..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
