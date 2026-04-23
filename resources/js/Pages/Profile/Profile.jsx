import React, { useState, useEffect } from 'react';
import {
    Container,
    Paper,
    Typography,
    TextField,
    Button,
    Box,
    Avatar,
    IconButton,
    Alert,
    AppBar,
    Toolbar
} from '@mui/material';
import { PhotoCamera, ArrowBack, Save } from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';
export default function Profile() {
    const theme = useTheme();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        password_confirmation: ''
    });
    const [avatar, setAvatar] = useState(null);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const userData = JSON.parse(localStorage.getItem('user') || '{}');

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const response = await window.axios.get(`/api/profile/${userData.id}`);
            setFormData({
                name: response.data.user.name || '',
                email: response.data.user.email || '',
                password: '',
                password_confirmation: ''
            });
            setAvatar(response.data.avatar);
        } catch (error) {
            console.error('Error fetching profile:', error);
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleFileChange = (e) => {
        setAvatar(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const formDataToSend = new FormData();
        formDataToSend.append('name', formData.name);
        formDataToSend.append('email', formData.email);
        formDataToSend.append('_method', 'PATCH');
        
        if (formData.password) {
            if (formData.password !== formData.password_confirmation) {
                setError('Passwords do not match');
                return;
            }
            formDataToSend.append('password', formData.password);
        }
        
        if (avatar && typeof avatar !== 'string') {
            formDataToSend.append('profile_photo', avatar);
        }

        try {
            const response = await window.axios.post(`/api/profile/${userData.id}`, formDataToSend, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            
            const updatedUser = {
                ...userData,
                ...response.data.user,
                avatar: response.data.avatar
            };
            localStorage.setItem('user', JSON.stringify(updatedUser));

            setMessage('Profile updated successfully');
            setTimeout(() => setMessage(''), 3000);
            fetchProfile();
        } catch (error) {
            setError(error.response?.data?.message || 'Update failed');
            setTimeout(() => setError(''), 3000);
        }
    };

    const getAvatarUrl = () => {
        if (avatar && typeof avatar === 'string') return avatar;
        if (userData.avatar) return userData.avatar;
        return `https://ui-avatars.com/api/?name=${userData.name}&background=FFB399&color=fff`;
    };

    return (
        <>
            <AppBar position="static" sx={{ bgcolor: theme.palette.primary.main }}>
                <Toolbar>
                    <IconButton edge="start" color="inherit" onClick={() => window.history.back()}>
                        <ArrowBack />
                    </IconButton>
                    <Typography variant="h6" sx={{ flexGrow: 1 }}>
                        My Profile
                    </Typography>
                </Toolbar>
            </AppBar>

            <Container maxWidth="md" sx={{ mt: 4 }}>
                <Paper elevation={3} sx={{ p: 4, bgcolor: theme.palette.background.default }}>
                    {message && <Alert severity="success" sx={{ mb: 2 }}>{message}</Alert>}
                    {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
                    
                    <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
                        <Box sx={{ position: 'relative' }}>
                            <Avatar
                                src={getAvatarUrl()}
                                sx={{ width: 120, height: 120 }}
                            />
                            <IconButton
                                component="label"
                                sx={{
                                    position: 'absolute',
                                    bottom: 0,
                                    right: 0,
                                    backgroundColor: theme.palette.primary.main,
                                    color: 'white',
                                    '&:hover': { backgroundColor: theme.palette.primary.dark }
                                }}
                            >
                                <input
                                    type="file"
                                    hidden
                                    accept="image/*"
                                    onChange={handleFileChange}
                                />
                                <PhotoCamera />
                            </IconButton>
                        </Box>
                    </Box>

                    <form onSubmit={handleSubmit}>
                        <TextField
                            fullWidth
                            label="Name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            margin="normal"
                            required
                        />
                        <TextField
                            fullWidth
                            label="Email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            margin="normal"
                            required
                        />
                        <TextField
                            fullWidth
                            label="New Password"
                            name="password"
                            type="password"
                            value={formData.password}
                            onChange={handleChange}
                            margin="normal"
                        />
                        <TextField
                            fullWidth
                            label="Confirm New Password"
                            name="password_confirmation"
                            type="password"
                            value={formData.password_confirmation}
                            onChange={handleChange}
                            margin="normal"
                        />
                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            startIcon={<Save />}
                            sx={{ mt: 3, bgcolor: theme.palette.primary.main }}
                        >
                            Update Profile
                        </Button>
                    </form>
                </Paper>
            </Container>
        </>
    );
}