#!/bin/bash
echo "=== Laravel Version ==="
php artisan --version

echo -e "\n=== PHP Version ==="
php --version

echo -e "\n=== .env Configuration ==="
grep -E "APP_DEBUG|APP_ENV|APP_KEY" .env

echo -e "\n=== Storage Logs ==="
ls -la storage/logs/

echo -e "\n=== Last 20 lines of error log ==="
tail -20 storage/logs/laravel.log 2>/dev/null || echo "No log file found"

echo -e "\n=== Installed Composer Packages ==="
composer show | grep -E "laravel|spatie|inertia"

echo -e "\n=== Node Modules Status ==="
ls node_modules/ 2>/dev/null | head -5 || echo "Node modules not installed"

echo -e "\n=== Database Connection ==="
php artisan db:show 2>&1 | head -5
