import React, { useState, useEffect } from 'react';
import {
    Container,
import React, { useState, useEffect } from 'react';
import {
    Container,
    Paper,
    Typography,
    TextField,
    Button,
    Box,
    AppBar,
    Toolbar,
    IconButton,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Chip,
    Alert
} from '@mui/material';
import { ArrowBack, Save } from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';

export default function CreateTask() {
    const theme = useTheme();
    const [users, setUsers] = useState([]);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        user_ids: []
    });
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const response = await window.axios.get('/api/users');
            setUsers(response.data);
        } catch (error) {
            console.error('Error fetching users:', error);
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await window.axios.post('/api/tasks', formData);
            setMessage('Task created successfully!');
            setFormData({ title: '', description: '', user_ids: [] });
            setTimeout(() => setMessage(''), 3000);
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to create task');
            setTimeout(() => setError(''), 3000);
        }
    };

    return (
        <>
            <AppBar position="static" sx={{ bgcolor: theme.palette.primary.main }}>
                <Toolbar>
                    <IconButton edge="start" color="inherit" href="/admin/dashboard">
                        <ArrowBack />
                    </IconButton>
                    <Typography variant="h6" sx={{ flexGrow: 1 }}>
                        Create New Task
                    </Typography>
                </Toolbar>
            </AppBar>

            <Container maxWidth="md" sx={{ mt: 4 }}>
                <Paper elevation={3} sx={{ p: 4, bgcolor: theme.palette.background.default }}>
                    {message && <Alert severity="success" sx={{ mb: 2 }}>{message}</Alert>}
                    {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

                    <form onSubmit={handleSubmit}>
                        <TextField
                            fullWidth
                            label="Task Title"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            margin="normal"
                            required
                        />
                        <TextField
                            fullWidth
                            label="Description"
                            name="description"
                            multiline
                            rows={4}
                            value={formData.description}
                            onChange={handleChange}
                            margin="normal"
                            required
                        />
                        <FormControl fullWidth margin="normal">
                            <InputLabel>Assign to Employees</InputLabel>
                            <Select
                                multiple
                                name="user_ids"
                                value={formData.user_ids}
                                onChange={handleChange}
                                renderValue={(selected) => (
                                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                                        {selected.map((value) => (
                                            <Chip
                                                key={value}
                                                label={users.find(u => u.id === value)?.name}
                                                size="small"
                                            />
                                        ))}
                                    </Box>
                                )}
                            >
                                {users.map((user) => (
                                    <MenuItem key={user.id} value={user.id}>
                                        {user.name}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            startIcon={<Save />}
                            sx={{ mt: 3, bgcolor: theme.palette.primary.main }}
                        >
                            Create Task
                        </Button>
                    </form>
                </Paper>
            </Container>
        </>
    );
}
    Typography,
    TextField,
    Button,
    Box,
    AppBar,
    Toolbar,
    IconButton,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Chip,
    Alert
} from '@mui/material';
import { ArrowBack, Save } from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';
import axios from 'axios';

export default function CreateTask() {
    const theme = useTheme();
    const [users, setUsers] = useState([]);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        user_ids: []
    });
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const response = await axios.get('/api/users');
            setUsers(response.data);
        } catch (error) {
            console.error('Error fetching users:', error);
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('/api/tasks', formData);
            setMessage('Task created successfully!');
            setFormData({ title: '', description: '', user_ids: [] });
            setTimeout(() => setMessage(''), 3000);
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to create task');
            setTimeout(() => setError(''), 3000);
        }
    };

    return (
        <>
            <AppBar position="static" sx={{ bgcolor: theme.palette.primary.main }}>
                <Toolbar>
                    <IconButton edge="start" color="inherit" href="/admin/dashboard">
                        <ArrowBack />
                    </IconButton>
                    <Typography variant="h6" sx={{ flexGrow: 1 }}>
                        Create New Task
                    </Typography>
                </Toolbar>
            </AppBar>

            <Container maxWidth="md" sx={{ mt: 4 }}>
                <Paper elevation={3} sx={{ p: 4, bgcolor: theme.palette.background.default }}>
                    {message && <Alert severity="success" sx={{ mb: 2 }}>{message}</Alert>}
                    {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
                    
                    <form onSubmit={handleSubmit}>
                        <TextField
                            fullWidth
                            label="Task Title"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            margin="normal"
                            required
                        />
                        <TextField
                            fullWidth
                            label="Description"
                            name="description"
                            multiline
                            rows={4}
                            value={formData.description}
                            onChange={handleChange}
                            margin="normal"
                            required
                        />
                        <FormControl fullWidth margin="normal">
                            <InputLabel>Assign to Employees</InputLabel>
                            <Select
                                multiple
                                name="user_ids"
                                value={formData.user_ids}
                                onChange={handleChange}
                                renderValue={(selected) => (
                                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                                        {selected.map((value) => (
                                            <Chip 
                                                key={value} 
                                                label={users.find(u => u.id === value)?.name} 
                                                size="small"
                                            />
                                        ))}
                                    </Box>
                                )}
                            >
                                {users.map((user) => (
                                    <MenuItem key={user.id} value={user.id}>
                                        {user.name}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            startIcon={<Save />}
                            sx={{ mt: 3, bgcolor: theme.palette.primary.main }}
                        >
                            Create Task
                        </Button>
                    </form>
                </Paper>
            </Container>
        </>
    );
}