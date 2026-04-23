import React, { useState, useEffect } from 'react';
import {
    Container,
    AppBar,
    Toolbar,
    Typography,
    Button,
    Box,
    Grid,
    Card,
    CardContent,
    Chip,
    IconButton,
    Avatar,
    Menu,
    MenuItem,
    ListItemIcon,
    ListItemText
} from '@mui/material';
import {
    Add as AddIcon,
    Logout as LogoutIcon,
    AccountCircle,
    People as PeopleIcon,
    Task as TaskIcon
} from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';
export default function AdminDashboard() {
    const theme = useTheme();
    const [tasks, setTasks] = useState([]);
    const [anchorEl, setAnchorEl] = useState(null);
    const userData = JSON.parse(localStorage.getItem('user') || '{}');

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const response = await window.axios.get('/api/tasks');
            setTasks(response.data);
        } catch (error) {
            console.error('Error fetching tasks:', error);
        }
    };

    const handleLogout = async () => {
        try {
            await window.axios.post('/api/logout');
        } catch (error) {
            console.error('API logout error:', error);
        }

        // Clear all auth data regardless of API response
        localStorage.removeItem('token');
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user');
        delete window.axios.defaults.headers.common['Authorization'];

        window.location.href = '/login';
    };

    const getStatusColor = (status) => {
        switch(status) {
            case 'pending': return 'warning';
            case 'in_progress': return 'info';
            case 'completed': return 'success';
            default: return 'default';
        }
    };

    return (
        <>
            <AppBar position="static" sx={{ bgcolor: theme.palette.primary.main }}>
                <Toolbar>
                    <Typography variant="h6" sx={{ flexGrow: 1 }}>
                        Admin Dashboard
                    </Typography>
                    <Button color="inherit" href="/admin/users" startIcon={<PeopleIcon />}>
                        Users
                    </Button>
                    <Button color="inherit" href="/profile">
                        Profile
                    </Button>
                    <IconButton color="inherit" onClick={(e) => setAnchorEl(e.currentTarget)}>
                        <Avatar src={userData.avatar} />
                    </IconButton>
                    <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
                        <MenuItem onClick={() => { window.location.href = '/profile'; setAnchorEl(null); }}>
                            <ListItemIcon><AccountCircle fontSize="small" /></ListItemIcon>
                            <ListItemText>Profile</ListItemText>
                        </MenuItem>
                        <MenuItem onClick={handleLogout}>
                            <ListItemIcon><LogoutIcon fontSize="small" /></ListItemIcon>
                            <ListItemText>Logout</ListItemText>
                        </MenuItem>
                    </Menu>
                </Toolbar>
            </AppBar>

            <Container maxWidth="lg" sx={{ mt: 4 }}>
                <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="h4" sx={{ color: theme.palette.primary.main }}>
                        Tasks Management
                    </Typography>
                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        href="/admin/tasks/create"
                        sx={{ bgcolor: theme.palette.primary.main }}
                    >
                        Create Task
                    </Button>
                </Box>

                <Grid container spacing={3}>
                    {tasks.map((task) => (
                        <Grid item xs={12} md={6} key={task.id}>
                            <Card sx={{ bgcolor: theme.palette.background.default }}>
                                <CardContent>
                                    <Typography variant="h6" gutterBottom>
                                        {task.title}
                                    </Typography>
                                    <Typography color="textSecondary" gutterBottom>
                                        {task.description}
                                    </Typography>
                                    <Chip 
                                        label={task.status} 
                                        color={getStatusColor(task.status)}
                                        size="small"
                                        sx={{ mt: 1 }}
                                    />
                                    <Box sx={{ mt: 2 }}>
                                        <Typography variant="subtitle2" gutterBottom>
                                            Assigned to:
                                        </Typography>
                                        {task.users && task.users.map((user) => (
                                            <Chip
                                                key={user.id}
                                                label={user.name}
                                                size="small"
                                                icon={<AccountCircle />}
                                                sx={{ mr: 1, mb: 1 }}
                                            />
                                        ))}
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>

                {tasks.length === 0 && (
                    <Box sx={{ textAlign: 'center', mt: 4 }}>
                        <Typography variant="h6" color="textSecondary">
                            No tasks created yet
                        </Typography>
                    </Box>
                )}
            </Container>
        </>
    );
}