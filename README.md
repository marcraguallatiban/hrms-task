# 🏢 HRMS System

<p align="center">
  <strong>Modern Human Resource Management System</strong><br>
  Built with Laravel 10, Inertia.js, React 18, and Material-UI 7
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Laravel-10-red" alt="Laravel 10">
  <img src="https://img.shields.io/badge/React-18-blue" alt="React 18">
  <img src="https://img.shields.io/badge/MUI-7-007FFF" alt="Material-UI 7">
  <img src="https://img.shields.io/badge/Inertia.js-1.0-9553E9" alt="Inertia.js">
</p>

## ✨ Features

### For Administrators
- 📊 **Dashboard** - Overview of tasks, users, and statistics
- ✅ **Task Management** - Create, assign, and track tasks
- 👥 **User Management** - View and manage employees
- 📈 **Analytics** - Track task completion and team performance
- 👤 **Profile Management** - Update profile with avatar upload

### For Employees
- 📋 **My Work** - View all assigned tasks
- 🔄 **Task Updates** - Update task status (Pending → In Progress → Completed)
- 📊 **Personal Dashboard** - View personal statistics
- 👤 **Profile Management** - Update profile with avatar upload

## 🛠️ Tech Stack

- **Backend**: Laravel 10 (PHP 8.1+)
- **Frontend**: React 18 with Material-UI 7
- **Bridge**: Inertia.js 1.0
- **Authentication**: Laravel Sanctum
- **Authorization**: Spatie Laravel Permission
- **Media**: Spatie Laravel Media Library
- **Build Tool**: Vite 5

## 🚀 Quick Start

### Prerequisites
- PHP 8.1+
- Composer
- Node.js 18+
- MySQL/PostgreSQL

### Automated Setup (Windows)
```powershell
# Run the setup script
.\setup.ps1

# Start development servers
.\start-dev.ps1
```

### Manual Setup
```bash
# Install dependencies
composer install
npm install

# Setup environment
cp .env.example .env
php artisan key:generate

# Configure database in .env, then:
php artisan migrate
php artisan db:seed
php artisan storage:link

# Start servers (in separate terminals)
php artisan serve
npm run dev
```

### Default Admin Login
- **Email**: admin@example.com
- **Password**: password123

## 📚 Documentation

For detailed setup instructions, see [SETUP_INSTRUCTIONS.md](SETUP_INSTRUCTIONS.md)

## 🏗️ Architecture

This project follows **Laravel Breeze** architecture patterns with:

- ✅ Clean, organized controller structure
- ✅ Form Request validation
- ✅ Reusable React components
- ✅ Shared Inertia layouts
- ✅ Role-based middleware
- ✅ RESTful routing
- ✅ Service layer pattern
- ✅ Repository pattern (optional)

### Directory Structure
```
app/
├── Http/
│   ├── Controllers/
│   │   ├── Auth/          # Authentication controllers
│   │   ├── DashboardController.php
│   │   ├── TaskController.php
│   │   ├── UserController.php
│   │   └── ProfileController.php
│   ├── Middleware/
│   └── Requests/
resources/js/
├── Components/            # Reusable UI components
├── Layouts/              # Page layouts
├── Pages/                # Inertia pages
│   ├── Auth/
│   ├── Tasks/
│   ├── Users/
│   ├── Profile/
│   ├── Dashboard.jsx
│   └── MyWork.jsx
└── app.jsx
```

## 🔒 Security Features

- ✅ CSRF Protection
- ✅ XSS Protection
- ✅ SQL Injection Protection
- ✅ Password Hashing (Bcrypt)
- ✅ Rate Limiting
- ✅ Role-Based Access Control
- ✅ Session Management

## 📸 Screenshots

### Admin Dashboard
View task statistics and team performance

### Task Management
Create and assign tasks to employees

### Employee Dashboard
View assigned tasks and update status

## 🧪 Testing

```bash
# Run tests
php artisan test

# Run with coverage
php artisan test --coverage
```

## 📦 Building for Production

```bash
# Optimize Laravel
php artisan config:cache
php artisan route:cache
php artisan view:cache

# Build frontend
npm run build
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).

## 👨‍💻 Author

Built with ❤️ using Laravel, React, and Material-UI

---

**Need Help?** Check out the [SETUP_INSTRUCTIONS.md](SETUP_INSTRUCTIONS.md) for detailed documentation.
