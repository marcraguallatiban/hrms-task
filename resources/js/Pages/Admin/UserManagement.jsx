import React, { useState, useEffect } from 'react';
import {
    Container,
    Paper,
    Typography,
    Box,
    AppBar,
    Toolbar,
    IconButton,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    Avatar,
    Chip
} from '@mui/material';
import { ArrowBack, Person } from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';
export default function UserManagement() {
    const theme = useTheme();
    const [users, setUsers] = useState([]);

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

    return (
        <>
            <AppBar position="static" sx={{ bgcolor: theme.palette.primary.main }}>
                <Toolbar>
                    <IconButton edge="start" color="inherit" href="/admin/dashboard">
                        <ArrowBack />
                    </IconButton>
                    <Typography variant="h6" sx={{ flexGrow: 1 }}>
                        User Management
                    </Typography>
                </Toolbar>
            </AppBar>

            <Container maxWidth="lg" sx={{ mt: 4 }}>
                <Paper elevation={3} sx={{ p: 4, bgcolor: theme.palette.background.default }}>
                    <Typography variant="h5" gutterBottom sx={{ color: theme.palette.primary.main }}>
                        Registered Employees
                    </Typography>
                    
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>Avatar</TableCell>
                                <TableCell>Name</TableCell>
                                <TableCell>Email</TableCell>
                                <TableCell>Role</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {users.map((user) => (
                                <TableRow key={user.id}>
                                    <TableCell>
                                        <Avatar src={user.avatar}>
                                            <Person />
                                        </Avatar>
                                    </TableCell>
                                    <TableCell>{user.name}</TableCell>
                                    <TableCell>{user.email}</TableCell>
                                    <TableCell>
                                        <Chip 
                                            label={user.role || 'employee'} 
                                            size="small"
                                            sx={{ bgcolor: theme.palette.primary.main, color: 'white' }}
                                        />
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                    
                    {users.length === 0 && (
                        <Box sx={{ textAlign: 'center', mt: 4 }}>
                            <Typography>No employees found</Typography>
                        </Box>
                    )}
                </Paper>
            </Container>
        </>
    );
}