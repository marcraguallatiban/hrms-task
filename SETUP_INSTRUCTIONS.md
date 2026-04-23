# HRMS System - Setup Instructions

## System Overview
This is a modern HRMS (Human Resource Management System) built with:
- **Backend**: Laravel 10 with Inertia.js
- **Frontend**: React 18 with Material-UI 7
- **Architecture**: Breeze-style structure with clean code practices
- **Authentication**: Laravel Sanctum
- **Authorization**: Spatie Laravel Permission (Role-based)

## Prerequisites
- PHP 8.1 or higher
- Composer
- Node.js 18+ and npm
- MySQL/PostgreSQL database
- Git

## Installation Steps

### 1. Install PHP Dependencies
```bash
cd hrms-system
composer install
```

### 2. Install JavaScript Dependencies
```bash
npm install
```

### 3. Environment Setup
```bash
# Copy the example environment file
copy .env.example .env

# Generate application key
php artisan key:generate
```

### 4. Configure Database
Edit `.env` file and set your database credentials:
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=hrms_db
DB_USERNAME=root
DB_PASSWORD=your_password
```

### 5. Run Migrations and Seeders
```bash
# Run migrations
php artisan migrate

# Seed roles, permissions, and admin user
php artisan db:seed
```

**Default Admin Credentials:**
- Email: `admin@example.com`
- Password: `password123`

### 6. Storage Link
```bash
php artisan storage:link
```

### 7. Start Development Servers

**Terminal 1 - Laravel Server:**
```bash
php artisan serve
```

**Terminal 2 - Vite Dev Server:**
```bash
npm run dev
```

### 8. Access the Application
Open your browser and navigate to:
```
http://localhost:8000
```

## Application Features

### Admin Role Features
- ✅ Dashboard with statistics
- ✅ Create and manage tasks
- ✅ Assign tasks to employees
- ✅ View all users/employees
- ✅ View task status across the team
- ✅ Profile management with avatar upload

### Employee Role Features
- ✅ Dashboard with personal statistics
- ✅ View assigned tasks
- ✅ Update task status (Pending → In Progress → Completed)
- ✅ Profile management with avatar upload

## Project Structure

```
hrms-system/
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   ├── Auth/
│   │   │   │   ├── AuthenticatedSessionController.php
│   │   │   │   ├── RegisteredUserController.php
│   │   │   │   └── PasswordController.php
│   │   │   ├── DashboardController.php
│   │   │   ├── TaskController.php
│   │   │   ├── UserController.php
│   │   │   └── ProfileController.php
│   │   ├── Middleware/
│   │   │   └── HandleInertiaRequests.php
│   │   └── Requests/
│   │       ├── Auth/
│   │       │   └── LoginRequest.php
│   │       └── ProfileUpdateRequest.php
│   └── Models/
│       ├── User.php
│       └── Task.php
├── resources/
│   ├── js/
│   │   ├── Components/
│   │   │   ├── TextInput.jsx
│   │   │   ├── PrimaryButton.jsx
│   │   │   └── InputError.jsx
│   │   ├── Layouts/
│   │   │   ├── AuthenticatedLayout.jsx
│   │   │   └── GuestLayout.jsx
│   │   ├── Pages/
│   │   │   ├── Auth/
│   │   │   │   ├── Login.jsx
│   │   │   │   └── Register.jsx
│   │   │   ├── Profile/
│   │   │   │   ├── Edit.jsx
│   │   │   │   └── Partials/
│   │   │   │       ├── UpdateProfileInformationForm.jsx
│   │   │   │       └── UpdatePasswordForm.jsx
│   │   │   ├── Tasks/
│   │   │   │   ├── Index.jsx
│   │   │   │   └── Create.jsx
│   │   │   ├── Users/
│   │   │   │   └── Index.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   └── MyWork.jsx
│   │   ├── app.jsx
│   │   └── bootstrap.js
│   └── views/
│       └── app.blade.php
├── routes/
│   ├── web.php
│   └── auth.php
└── database/
    ├── migrations/
    └── seeders/

```

## Routing

### Public Routes
- `GET /` - Home (redirects to login or dashboard)
- `GET /login` - Login page
- `POST /login` - Handle login
- `GET /register` - Registration page
- `POST /register` - Handle registration

### Authenticated Routes
- `GET /dashboard` - Dashboard (role-based stats)
- `GET /profile` - Profile edit page
- `POST /profile` - Update profile
- `PUT /password` - Update password
- `POST /logout` - Logout
- `GET /my-work` - Employee's assigned tasks
- `PATCH /tasks/{task}/status` - Update task status

### Admin Only Routes
- `GET /tasks` - All tasks list
- `GET /tasks/create` - Create task form
- `POST /tasks` - Store new task
- `GET /users` - Users management

## Clean Code Practices Implemented

### 1. **Controller Organization**
- Separate controllers for each resource
- RESTful naming conventions
- Single Responsibility Principle

### 2. **Form Requests**
- Validation logic extracted to Form Request classes
- `ProfileUpdateRequest.php`
- `LoginRequest.php`

### 3. **Component Reusability**
- Reusable form components (TextInput, PrimaryButton)
- Shared layouts (AuthenticatedLayout, GuestLayout)
- Consistent UI patterns

### 4. **Code Structure**
- Proper separation of concerns
- Services layer for business logic
- Middleware for authentication and authorization

### 5. **Best Practices**
- Type hinting
- Return type declarations
- Proper error handling
- CSRF protection
- XSS protection
- SQL injection protection via Eloquent

## Building for Production

### 1. Optimize Laravel
```bash
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

### 2. Build Frontend Assets
```bash
npm run build
```

### 3. Set Production Environment
Update `.env`:
```env
APP_ENV=production
APP_DEBUG=false
```

## Troubleshooting

### Issue: Vite not connecting
**Solution:** Make sure both Laravel and Vite servers are running

### Issue: Database connection error
**Solution:** Check `.env` database credentials and ensure MySQL/PostgreSQL is running

### Issue: Permission errors
**Solution:** 
```bash
php artisan cache:clear
php artisan config:clear
php artisan permission:cache-reset
```

### Issue: Avatar upload not working
**Solution:**
```bash
php artisan storage:link
```

## API Routes (Legacy - for reference)
The API routes are still available at `/api/*` for backward compatibility but the main application uses Inertia.js SSR.

## Security Features
- ✅ CSRF Protection
- ✅ XSS Protection
- ✅ SQL Injection Protection
- ✅ Password Hashing (bcrypt)
- ✅ Rate Limiting on Login
- ✅ Role-based Access Control
- ✅ Session Management

## Support
For issues or questions, please refer to:
- Laravel Documentation: https://laravel.com/docs/10.x
- Inertia.js Documentation: https://inertiajs.com
- Material-UI Documentation: https://mui.com

## License
MIT License
