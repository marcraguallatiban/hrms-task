# Migration Guide: From Old Structure to New Clean Architecture

## 🔄 What Changed?

This guide explains the migration from the old API-based structure to the new clean Breeze-style Inertia architecture.

---

## Architecture Changes

### Before (Old Structure)
```
❌ Mixed API routes + Inertia routes
❌ Axios calls from React components
❌ LocalStorage for authentication
❌ Manual token management
❌ Inconsistent component structure
❌ MUI 5.x (outdated)
```

### After (New Structure)
```
✅ Pure Inertia.js SSR
✅ Form helpers from @inertiajs/react
✅ Server-side authentication
✅ Automatic CSRF protection
✅ Breeze-style organization
✅ MUI 7 (latest)
```

---

## File Structure Changes

### Frontend Files

#### Old Location → New Location

**Auth Pages:**
```
resources/js/Pages/Auth/Login.jsx
├─ Before: Used axios.post('/api/login')
└─ After: Uses useForm() and post(route('login'))

resources/js/Pages/Auth/Register.jsx
├─ Before: Used axios.post('/api/register')
└─ After: Uses useForm() and post(route('register'))
```

**Dashboard:**
```
Before: resources/js/Pages/Admin/Dashboard.jsx
After: resources/js/Pages/Dashboard.jsx (unified, role-based)
```

**Tasks:**
```
Before: resources/js/Pages/Admin/CreateTask.jsx
After: resources/js/Pages/Tasks/Create.jsx

Before: resources/js/Pages/Employee/MyWork.jsx
After: resources/js/Pages/MyWork.jsx
```

**Profile:**
```
Before: resources/js/Pages/Profile/Profile.jsx
After: resources/js/Pages/Profile/Edit.jsx
       resources/js/Pages/Profile/Partials/...
```

**Layouts:**
```
NEW: resources/js/Layouts/AuthenticatedLayout.jsx
NEW: resources/js/Layouts/GuestLayout.jsx
```

**Components:**
```
NEW: resources/js/Components/TextInput.jsx
NEW: resources/js/Components/PrimaryButton.jsx
NEW: resources/js/Components/InputError.jsx
```

### Backend Files

#### Controllers

**Old Structure:**
```
app/Http/Controllers/API/
├── AuthController.php
├── TaskController.php
├── UserController.php
└── ProfileController.php
```

**New Structure:**
```
app/Http/Controllers/
├── Auth/
│   ├── AuthenticatedSessionController.php
│   ├── RegisteredUserController.php
│   └── PasswordController.php
├── DashboardController.php
├── TaskController.php
├── UserController.php
└── ProfileController.php
```

#### Routes

**Old:**
```php
// web.php - Mixed closures and Inertia
Route::get('/admin/dashboard', function () {
    return Inertia::render('Admin/Dashboard');
});

// api.php - API endpoints
Route::post('/api/login', [AuthController::class, 'login']);
```

**New:**
```php
// web.php - Clean controller routes
Route::middleware('auth')->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])
        ->name('dashboard');
});

// auth.php - Separate auth routes
Route::post('login', [AuthenticatedSessionController::class, 'store']);
```

---

## Code Pattern Changes

### 1. Authentication

#### Before (Axios + LocalStorage):
```jsx
const handleLogin = async (e) => {
    e.preventDefault();
    const response = await axios.post('/api/login', formData);
    const { user, token } = response.data;
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    window.location.href = '/admin/dashboard';
};
```

#### After (Inertia Form):
```jsx
const { data, setData, post, processing, errors } = useForm({
    email: '',
    password: '',
});

const submit = (e) => {
    e.preventDefault();
    post(route('login'));
};
```

### 2. Form Handling

#### Before:
```jsx
const [formData, setFormData] = useState({ name: '', email: '' });
const [error, setError] = useState('');

const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
};
```

#### After:
```jsx
const { data, setData, errors } = useForm({
    name: '',
    email: '',
});

<TextInput
    value={data.name}
    onChange={(e) => setData('name', e.target.value)}
    error={errors.name}
/>
```

### 3. Navigation

#### Before:
```jsx
window.location.href = '/admin/dashboard';
```

#### After:
```jsx
import { Link, router } from '@inertiajs/react';

// For links
<Link href={route('dashboard')}>Dashboard</Link>

// For programmatic navigation
router.visit(route('dashboard'));
```

### 4. Data Fetching

#### Before:
```jsx
useEffect(() => {
    const fetchTasks = async () => {
        const response = await axios.get('/api/tasks');
        setTasks(response.data);
    };
    fetchTasks();
}, []);
```

#### After (Data passed from controller):
```jsx
export default function TasksIndex({ auth, tasks }) {
    // tasks already available from controller
    return (
        <div>
            {tasks.map(task => ...)}
        </div>
    );
}
```

### 5. Theme Configuration

#### Before (MUI 5):
```jsx
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    palette: {
        primary: { main: '#FFB399' },
        background: { default: '#FFF0BE' },
    },
});
```

#### After (MUI 7):
```jsx
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    palette: {
        mode: 'light',
        primary: {
            main: '#1976d2',
            light: '#42a5f5',
            dark: '#1565c0',
        },
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    textTransform: 'none',
                },
            },
        },
    },
});
```

---

## Breaking Changes

### 1. No More API Routes for Pages
**Before:** Mixed API + Inertia
**After:** Pure Inertia pages with controller responses

### 2. Authentication Method
**Before:** Token-based with localStorage
**After:** Session-based with Laravel Auth

### 3. Component Props
**Before:** Manual state management
**After:** Props from Inertia shared data

### 4. Form Submissions
**Before:** Manual axios calls
**After:** Inertia form helpers

---

## Migration Steps

### Step 1: Update Dependencies
```bash
composer require inertiajs/inertia-laravel:^1.0
composer require tightenco/ziggy:^2.0
npm install @inertiajs/react@^1.0.0 @mui/material@^6.1.9
```

### Step 2: Update Controllers
Move from `app/Http/Controllers/API/` to proper RESTful controllers

### Step 3: Update Routes
Split into `web.php` and `auth.php`, use named routes

### Step 4: Update Components
- Replace axios with Inertia form helpers
- Use route() helper instead of hardcoded URLs
- Use Link component for navigation

### Step 5: Update Middleware
Configure `HandleInertiaRequests` to share auth data

### Step 6: Update Views
Ensure `app.blade.php` has proper Inertia setup

---

## Benefits of New Architecture

### Performance
- ✅ Faster page loads (no separate API calls)
- ✅ Built-in code splitting
- ✅ Automatic CSRF protection
- ✅ Server-side rendering ready

### Developer Experience
- ✅ Type-safe routes with Ziggy
- ✅ Automatic validation error handling
- ✅ No manual state management
- ✅ Cleaner, more maintainable code

### Security
- ✅ Session-based auth (more secure)
- ✅ Automatic CSRF tokens
- ✅ No token exposure in localStorage
- ✅ Laravel's built-in security features

### Maintainability
- ✅ Single source of truth (controllers)
- ✅ Consistent code patterns
- ✅ Better separation of concerns
- ✅ Laravel Breeze best practices

---

## Testing the New System

### 1. Test Authentication
```bash
# Visit login page
http://localhost:8000/login

# Try logging in with admin credentials
Email: admin@example.com
Password: password123
```

### 2. Test Dashboard
```bash
# Should redirect based on role
http://localhost:8000/dashboard
```

### 3. Test Task Management (Admin)
```bash
http://localhost:8000/tasks
http://localhost:8000/tasks/create
```

### 4. Test My Work (Employee)
```bash
http://localhost:8000/my-work
```

### 5. Test Profile
```bash
http://localhost:8000/profile
```

---

## Troubleshooting

### Issue: "route is not defined"
**Solution:** Make sure `@routes` is in your blade template and Ziggy is installed

### Issue: Forms not submitting
**Solution:** Check that CSRF token is present and middleware is configured

### Issue: Auth user not available
**Solution:** Check `HandleInertiaRequests` middleware configuration

### Issue: Styles not loading
**Solution:** Run `npm run dev` and ensure Vite is running

---

## Rollback Plan

If you need to rollback:

1. Checkout previous commit
2. Run `composer install` and `npm install`
3. Clear caches: `php artisan cache:clear`

However, the new architecture is **recommended** for:
- Better maintainability
- Improved security
- Modern best practices
- Easier scaling

---

## Next Steps

1. ✅ Test all features thoroughly
2. ✅ Update any custom modifications
3. ✅ Review and update tests
4. ✅ Deploy to staging environment
5. ✅ Get team feedback
6. ✅ Deploy to production

---

**Questions?** Check the [SETUP_INSTRUCTIONS.md](SETUP_INSTRUCTIONS.md) or [CHECKLIST.md](CHECKLIST.md)
