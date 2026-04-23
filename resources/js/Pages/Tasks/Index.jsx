import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import {
    Box,
    Button,
    Card,
    CardContent,
    Chip,
    Grid,
    Typography,
    Avatar,
    AvatarGroup,
    IconButton,
    Tooltip,
} from '@mui/material';
import { Add, Edit, Delete } from '@mui/icons-material';

export default function TasksIndex({ auth, tasks }) {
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

    return (
        <AuthenticatedLayout user={auth.user} header="Tasks Management">
            <Head title="Tasks" />

            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h5" fontWeight={600}>
                    All Tasks
                </Typography>
                <Button
                    component={Link}
                    href={route('tasks.create')}
                    variant="contained"
                    startIcon={<Add />}
                >
                    Create Task
                </Button>
            </Box>

            {tasks.length === 0 ? (
                <Card>
                    <CardContent>
                        <Box sx={{ textAlign: 'center', py: 4 }}>
                            <Typography variant="h6" color="text.secondary" gutterBottom>
                                No tasks yet
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                Create your first task to get started
                            </Typography>
                            <Button
                                component={Link}
                                href={route('tasks.create')}
                                variant="contained"
                                startIcon={<Add />}
                            >
                                Create Task
                            </Button>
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
                                    
                                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                        {task.description}
                                    </Typography>

                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <Box>
                                            <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 1 }}>
                                                Assigned to:
                                            </Typography>
                                            <AvatarGroup max={4}>
                                                {task.users?.map((user) => (
                                                    <Tooltip title={user.name} key={user.id}>
                                                        <Avatar
                                                            alt={user.name}
                                                            src={user.avatar}
                                                            sx={{ width: 32, height: 32 }}
                                                        >
                                                            {user.name.charAt(0)}
                                                        </Avatar>
                                                    </Tooltip>
                                                ))}
                                            </AvatarGroup>
                                        </Box>
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            )}
        </AuthenticatedLayout>
    );
}
