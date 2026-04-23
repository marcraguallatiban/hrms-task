import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import {
    Box,
    Card,
    CardContent,
    CardActions,
    Chip,
    Grid,
    Typography,
    Button,
    Alert,
    Snackbar,
} from '@mui/material';
import { PlayArrow, CheckCircle } from '@mui/icons-material';

export default function MyWork({ auth, tasks, flash }) {
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: '',
        severity: 'success',
    });

    const getStatusColor = (status) => {
        const colors = {
            pending: 'warning',
            in_progress: 'info',
            completed: 'success',
        };
        return colors[status] || 'default';
    };

    const getStatusLabel = (status) => {
        const labels = {
            pending: 'Pending',
            in_progress: 'In Progress',
            completed: 'Completed',
        };
        return labels[status] || status;
    };

    const updateStatus = (taskId, newStatus) => {
        router.patch(
            route('tasks.update-status', taskId),
            { status: newStatus },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setSnackbar({
                        open: true,
                        message: `Task status updated to ${getStatusLabel(newStatus)}`,
                        severity: 'success',
                    });
                },
                onError: () => {
                    setSnackbar({
                        open: true,
                        message: 'Failed to update task status',
                        severity: 'error',
                    });
                },
            }
        );
    };

    return (
        <AuthenticatedLayout user={auth.user} header="My Work">
            <Head title="My Work" />

            <Box sx={{ mb: 3 }}>
                <Typography variant="h5" fontWeight={600}>
                    My Assigned Tasks
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    Manage and track your assigned tasks
                </Typography>
            </Box>

            {tasks.length === 0 ? (
                <Card>
                    <CardContent>
                        <Box sx={{ textAlign: 'center', py: 4 }}>
                            <Typography variant="h6" color="text.secondary">
                                No tasks assigned yet
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Check back later for new assignments
                            </Typography>
                        </Box>
                    </CardContent>
                </Card>
            ) : (
                <Grid container spacing={3}>
                    {tasks.map((task) => (
                        <Grid item xs={12} md={6} key={task.id}>
                            <Card>
                                <CardContent>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
                                        <Typography variant="h6" fontWeight={600}>
                                            {task.title}
                                        </Typography>
                                        <Chip
                                            label={getStatusLabel(task.status)}
                                            color={getStatusColor(task.status)}
                                            size="small"
                                        />
                                    </Box>
                                    
                                    <Typography variant="body2" color="text.secondary">
                                        {task.description}
                                    </Typography>
                                </CardContent>
                                
                                <CardActions>
                                    {task.status === 'pending' && (
                                        <Button
                                            variant="contained"
                                            startIcon={<PlayArrow />}
                                            onClick={() => updateStatus(task.id, 'in_progress')}
                                            size="small"
                                        >
                                            Start Task
                                        </Button>
                                    )}
                                    {task.status === 'in_progress' && (
                                        <Button
                                            variant="contained"
                                            color="success"
                                            startIcon={<CheckCircle />}
                                            onClick={() => updateStatus(task.id, 'completed')}
                                            size="small"
                                        >
                                            Complete
                                        </Button>
                                    )}
                                    {task.status === 'completed' && (
                                        <Chip
                                            label="Completed"
                                            color="success"
                                            size="small"
                                            icon={<CheckCircle />}
                                        />
                                    )}
                                </CardActions>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            )}

            <Snackbar
                open={snackbar.open}
                autoHideDuration={6000}
                onClose={() => setSnackbar({ ...snackbar, open: false })}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            >
                <Alert
                    onClose={() => setSnackbar({ ...snackbar, open: false })}
                    severity={snackbar.severity}
                    sx={{ width: '100%' }}
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </AuthenticatedLayout>
    );
}
