import React, { useState, useEffect } from 'react';
import {
    Container,
    Typography,
    Box,
    AppBar,
    Toolbar,
    Grid,
    Card,
    CardContent,
    CardActions,
    Button,
    Chip,
    Alert,
    Avatar,
    IconButton,
    Menu,
    MenuItem
} from '@mui/material';
import { PlayArrow, CheckCircle, Logout, AccountCircle } from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';
import axios from 'axios';

export default function MyWork() {
    const theme = useTheme();
    const [tasks, setTasks] = useState([]);
    const [message, setMessage] = useState('');
    const [anchorEl, setAnchorEl] = useState(null);
    const userData = JSON.parse(localStorage.getItem('user') || '{}');

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const response = await axios.get(`/api/my-tasks/${userData.id}`);
            setTasks(response.data);
        } catch (error) {
            console.error('Error fetching tasks:', error);
        }
    };

    const updateTaskStatus = async (taskId, status) => {
        try {
            await axios.patch(`/api/tasks/${taskId}/status`, { status });
            fetchTasks();
            setMessage(`Task status updated to ${status}`);
            setTimeout(() => setMessage(''), 3000);
        } catch (error) {
            console.error('Error updating task:', error);
        }
    };

    const handleLogout = async () => {
        try {
import React, { useState, useEffect } from 'react';
import {
    Container,
    Typography,
    Box,
    AppBar,
    Toolbar,
    Grid,
    Card,
    CardContent,
    CardActions,
    Button,
    Chip,
    Alert,
    Avatar,
    IconButton,
    Menu,
    MenuItem
} from '@mui/material';
import { PlayArrow, CheckCircle, Logout, AccountCircle } from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';

export default function MyWork() {
    const theme = useTheme();
    const [tasks, setTasks] = useState([]);
    const [message, setMessage] = useState('');
    const [anchorEl, setAnchorEl] = useState(null);
    const userData = JSON.parse(localStorage.getItem('user') || '{}');

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const response = await window.axios.get(`/api/my-tasks/${userData.id}`);
            setTasks(response.data);
        } catch (error) {
            console.error('Error fetching tasks:', error);
        }
    };

    const updateTaskStatus = async (taskId, status) => {
        try {
            await window.axios.patch(`/api/tasks/${taskId}/status`, { status });
            fetchTasks();
            setMessage(`Task status updated to ${status}`);
            setTimeout(() => setMessage(''), 3000);
        } catch (error) {
            console.error('Error updating task:', error);
        }
    };

    const handleLogout = async () => {
        try {
            await window.axios.post('/api/logout');
        } catch (error) {
            console.error('API logout error:', error);
        }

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
                        My Work
                    </Typography>
                    <Button color="inherit" href="/profile">
                        Profile
                    </Button>
                    <IconButton color="inherit" onClick={(e) => setAnchorEl(e.currentTarget)}>
                        <Avatar src={userData.avatar} />
                    </IconButton>
                    <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
                        <MenuItem onClick={() => { window.location.href = '/profile'; setAnchorEl(null); }}>
                            <AccountCircle sx={{ mr: 1 }} /> Profile
                        </MenuItem>
                        <MenuItem onClick={handleLogout}>
                            <Logout sx={{ mr: 1 }} /> Logout
                        </MenuItem>
                    </Menu>
                </Toolbar>
            </AppBar>

            <Container maxWidth="lg" sx={{ mt: 4 }}>
                {message && <Alert severity="success" sx={{ mb: 2 }}>{message}</Alert>}

                <Typography variant="h4" gutterBottom sx={{ color: theme.palette.primary.main }}>
                    My Assigned Tasks
                </Typography>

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
                                </CardContent>
                                <CardActions>
                                    {task.status === 'pending' && (
                                        <Button
                                            size="small"
                                            startIcon={<PlayArrow />}
                                            onClick={() => updateTaskStatus(task.id, 'in_progress')}
                                            variant="contained"
                                            sx={{ bgcolor: theme.palette.primary.main }}
                                        >
                                            Start
                                        </Button>
                                    )}
                                    {task.status === 'in_progress' && (
                                        <Button
                                            size="small"
                                            startIcon={<CheckCircle />}
                                            onClick={() => updateTaskStatus(task.id, 'completed')}
                                            variant="contained"
                                            color="success"
                                        >
                                            Complete
                                        </Button>
                                    )}
                                    {task.status === 'completed' && (
                                        <Chip label="Completed" color="success" size="small" />
                                    )}
                                </CardActions>
                            </Card>
                        </Grid>
                    ))}
                </Grid>

                {tasks.length === 0 && (
                    <Box sx={{ textAlign: 'center', mt: 4 }}>
                        <Typography variant="h6" color="textSecondary">
                            No tasks assigned yet
                        </Typography>
                    </Box>
                )}
            </Container>
        </>
    );
}
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            delete axios.defaults.headers.common['Authorization'];
            window.location.href = '/login';
        } catch (error) {
            console.error('Logout error:', error);
        }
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
                        My Work
                    </Typography>
                    <Button color="inherit" href="/profile">
                        Profile
                    </Button>
                    <IconButton color="inherit" onClick={(e) => setAnchorEl(e.currentTarget)}>
                        <Avatar src={userData.avatar} />
                    </IconButton>
                    <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
                        <MenuItem href="/profile">
                            <AccountCircle sx={{ mr: 1 }} /> Profile
                        </MenuItem>
                        <MenuItem onClick={handleLogout}>
                            <Logout sx={{ mr: 1 }} /> Logout
                        </MenuItem>
                    </Menu>
                </Toolbar>
            </AppBar>

            <Container maxWidth="lg" sx={{ mt: 4 }}>
                {message && <Alert severity="success" sx={{ mb: 2 }}>{message}</Alert>}
                
                <Typography variant="h4" gutterBottom sx={{ color: theme.palette.primary.main }}>
                    My Assigned Tasks
                </Typography>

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
                                </CardContent>
                                <CardActions>
                                    {task.status === 'pending' && (
                                        <Button
                                            size="small"
                                            startIcon={<PlayArrow />}
                                            onClick={() => updateTaskStatus(task.id, 'in_progress')}
                                            variant="contained"
                                            sx={{ bgcolor: theme.palette.primary.main }}
                                        >
                                            Start
                                        </Button>
                                    )}
                                    {task.status === 'in_progress' && (
                                        <Button
                                            size="small"
                                            startIcon={<CheckCircle />}
                                            onClick={() => updateTaskStatus(task.id, 'completed')}
                                            variant="contained"
                                            color="success"
                                        >
                                            Complete
                                        </Button>
                                    )}
                                    {task.status === 'completed' && (
                                        <Chip label="Completed" color="success" size="small" />
                                    )}
                                </CardActions>
                            </Card>
                        </Grid>
                    ))}
                </Grid>

                {tasks.length === 0 && (
                    <Box sx={{ textAlign: 'center', mt: 4 }}>
                        <Typography variant="h6" color="textSecondary">
                            No tasks assigned yet
                        </Typography>
                    </Box>
                )}
            </Container>
        </>
    );
}