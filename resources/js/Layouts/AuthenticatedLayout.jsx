import { useState } from 'react';
import { Link, router } from '@inertiajs/react';
import {
    AppBar,
    Box,
    Toolbar,
    IconButton,
    Typography,
    Menu,
    Container,
    Avatar,
    Button,
    Tooltip,
    MenuItem,
    Divider,
} from '@mui/material';
import {
    Menu as MenuIcon,
    AccountCircle,
    Dashboard,
    Work,
    People,
    Settings,
    Logout,
} from '@mui/icons-material';

export default function AuthenticatedLayout({ user, header, children }) {
    const [anchorElUser, setAnchorElUser] = useState(null);

    const handleOpenUserMenu = (event) => {
        setAnchorElUser(event.currentTarget);
    };

    const handleCloseUserMenu = () => {
        setAnchorElUser(null);
    };

    const handleLogout = async () => {
        // Check if we have an API token
        const token = localStorage.getItem('token') || localStorage.getItem('auth_token');
        
        if (token) {
            try {
                // Try API logout first
                await window.axios.post('/api/logout');
            } catch (error) {
                console.error('API logout error (may already be logged out):', error);
                // Continue with web logout even if API logout fails
            }
            
            // Clear token from localStorage
            localStorage.removeItem('token');
            localStorage.removeItem('auth_token');
            localStorage.removeItem('user');
            
            // Clear axios authorization header
            delete window.axios.defaults.headers.common['Authorization'];
        }
        
        // Always do web logout for session cleanup
        router.post(route('logout'));
    };

    const isAdmin = user?.roles?.includes('admin');

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <AppBar position="static" elevation={1}>
                <Container maxWidth="xl">
                    <Toolbar disableGutters>
                        <Typography
                            variant="h6"
                            noWrap
                            component={Link}
                            href={route('dashboard')}
                            sx={{
                                mr: 2,
                                fontWeight: 700,
                                color: 'inherit',
                                textDecoration: 'none',
                            }}
                        >
                            HRMS
                        </Typography>

                        <Box sx={{ flexGrow: 1, display: 'flex', gap: 2, ml: 4 }}>
                            <Button
                                component={Link}
                                href={route('dashboard')}
                                startIcon={<Dashboard />}
                                sx={{ color: 'white' }}
                            >
                                Dashboard
                            </Button>
                            
                            {isAdmin && (
                                <>
                                    <Button
                                        component={Link}
                                        href={route('tasks.index')}
                                        startIcon={<Work />}
                                        sx={{ color: 'white' }}
                                    >
                                        Tasks
                                    </Button>
                                    <Button
                                        component={Link}
                                        href={route('users.index')}
                                        startIcon={<People />}
                                        sx={{ color: 'white' }}
                                    >
                                        Users
                                    </Button>
                                </>
                            )}
                            
                            {!isAdmin && (
                                <Button
                                    component={Link}
                                    href={route('my-work')}
                                    startIcon={<Work />}
                                    sx={{ color: 'white' }}
                                >
                                    My Work
                                </Button>
                            )}
                        </Box>

                        <Box sx={{ flexGrow: 0 }}>
                            <Tooltip title="Open settings">
                                <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                                    <Avatar 
                                        alt={user?.name}
                                        src={user?.avatar}
                                        sx={{ bgcolor: 'secondary.main' }}
                                    >
                                        {user?.name?.charAt(0).toUpperCase()}
                                    </Avatar>
                                </IconButton>
                            </Tooltip>
                            <Menu
                                sx={{ mt: '45px' }}
                                anchorEl={anchorElUser}
                                anchorOrigin={{
                                    vertical: 'top',
                                    horizontal: 'right',
                                }}
                                keepMounted
                                transformOrigin={{
                                    vertical: 'top',
                                    horizontal: 'right',
                                }}
                                open={Boolean(anchorElUser)}
                                onClose={handleCloseUserMenu}
                            >
                                <Box sx={{ px: 2, py: 1 }}>
                                    <Typography variant="subtitle1" fontWeight={600}>
                                        {user?.name}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {user?.email}
                                    </Typography>
                                </Box>
                                <Divider />
                                <MenuItem 
                                    component={Link}
                                    href={route('profile.edit')}
                                    onClick={handleCloseUserMenu}
                                >
                                    <Settings sx={{ mr: 1 }} fontSize="small" />
                                    Profile
                                </MenuItem>
                                <MenuItem onClick={handleLogout}>
                                    <Logout sx={{ mr: 1 }} fontSize="small" />
                                    Logout
                                </MenuItem>
                            </Menu>
                        </Box>
                    </Toolbar>
                </Container>
            </AppBar>

            {header && (
                <Box sx={{ bgcolor: 'background.paper', borderBottom: 1, borderColor: 'divider', py: 3 }}>
                    <Container maxWidth="xl">
                        <Typography variant="h5" component="h1" fontWeight={600}>
                            {header}
                        </Typography>
                    </Container>
                </Box>
            )}

            <Box component="main" sx={{ flexGrow: 1, py: 4, bgcolor: 'background.default' }}>
                <Container maxWidth="xl">
                    {children}
                </Container>
            </Box>
        </Box>
    );
}

