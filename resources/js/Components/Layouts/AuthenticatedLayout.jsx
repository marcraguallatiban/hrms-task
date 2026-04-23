import React, { useState } from 'react';
import { Link, router } from '@inertiajs/react';
import {
    AppBar, Box, Toolbar, Typography, IconButton, Drawer,
    List, ListItem, ListItemButton, ListItemIcon, ListItemText,
    Avatar, Menu, MenuItem
} from '@mui/material';
import { Menu as MenuIcon, Dashboard, Assignment, People, Work, Logout, Person } from '@mui/icons-material';

export default function AuthenticatedLayout({ children, auth }) {
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [anchorEl, setAnchorEl] = useState(null);

    const handleLogout = async () => {
        // Clear API token if it exists
        const token = localStorage.getItem('token') || localStorage.getItem('auth_token');
        if (token) {
            try {
                await window.axios.post('/api/logout');
            } catch (error) {
                console.error('API logout error:', error);
            }
            localStorage.removeItem('token');
            localStorage.removeItem('auth_token');
            localStorage.removeItem('user');
            delete window.axios.defaults.headers.common['Authorization'];
        }
        router.post(route('logout'));
    };

    const isAdmin = auth?.user?.role === 'admin';

    const menuItems = isAdmin ? [
        { text: 'Dashboard', icon: <Dashboard />, href: '/admin/dashboard' },
        { text: 'Create Task', icon: <Assignment />, href: '/admin/tasks/create' },
        { text: 'User Management', icon: <People />, href: '/admin/users' },
    ] : [
        { text: 'My Work', icon: <Work />, href: '/employee/work' },
    ];

    return (
        <Box sx={{ display: 'flex', minHeight: '100vh' }}>
            <AppBar position="fixed" sx={{ backgroundColor: '#FF9A86' }}>
                <Toolbar>
                    <IconButton color="inherit" edge="start" onClick={() => setDrawerOpen(true)} sx={{ mr: 2 }}>
                        <MenuIcon />
                    </IconButton>
                    <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                        HRMS Task Manager
                    </Typography>
                    <IconButton onClick={(e) => setAnchorEl(e.currentTarget)}>
                        <Avatar src={auth?.user?.avatar} sx={{ width: 32, height: 32 }} />
                    </IconButton>
                    <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
                        <MenuItem component={Link} href="/profile">
                            <ListItemIcon><Person fontSize="small" /></ListItemIcon>
                            Profile
                        </MenuItem>
                        <MenuItem onClick={handleLogout}>
                            <ListItemIcon><Logout fontSize="small" /></ListItemIcon>
                            Logout
                        </MenuItem>
                    </Menu>
                </Toolbar>
            </AppBar>
            <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)}>
                <Box sx={{ width: 250, mt: 8 }}>
                    <List>
                        {menuItems.map((item) => (
                            <ListItem key={item.text} disablePadding>
                                <ListItemButton component={Link} href={item.href} onClick={() => setDrawerOpen(false)}>
                                    <ListItemIcon>{item.icon}</ListItemIcon>
                                    <ListItemText primary={item.text} />
                                </ListItemButton>
                            </ListItem>
                        ))}
                    </List>
                </Box>
            </Drawer>
            <Box component="main" sx={{ flexGrow: 1, p: 3, mt: 8 }}>
                {children}
            </Box>
        </Box>
    );
}