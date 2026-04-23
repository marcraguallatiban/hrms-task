import { Head } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import {
    Grid,
    Card,
    CardContent,
    Typography,
    Box,
    Paper,
} from '@mui/material';
import {
    Assignment,
    People,
    CheckCircle,
    PendingActions,
} from '@mui/icons-material';

export default function Dashboard({ auth, stats }) {
    const isAdmin = auth.user?.roles?.includes('admin');

    const StatCard = ({ title, value, icon: Icon, color }) => (
        <Card>
            <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Box>
                        <Typography color="text.secondary" gutterBottom variant="body2">
                            {title}
                        </Typography>
                        <Typography variant="h4" fontWeight={600}>
                            {value}
                        </Typography>
                    </Box>
                    <Box
                        sx={{
                            bgcolor: `${color}.light`,
                            borderRadius: 2,
                            p: 1.5,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        <Icon sx={{ fontSize: 32, color: `${color}.main` }} />
                    </Box>
                </Box>
            </CardContent>
        </Card>
    );

    return (
        <AuthenticatedLayout user={auth.user} header="Dashboard">
            <Head title="Dashboard" />

            <Box sx={{ mb: 4 }}>
                <Typography variant="h4" gutterBottom fontWeight={600}>
                    Welcome back, {auth.user.name}!
                </Typography>
                <Typography variant="body1" color="text.secondary">
                    Here's what's happening with your {isAdmin ? 'team' : 'tasks'} today.
                </Typography>
            </Box>

            <Grid container spacing={3}>
                {isAdmin ? (
                    <>
                        <Grid item xs={12} sm={6} md={3}>
                            <StatCard
                                title="Total Tasks"
                                value={stats?.totalTasks || 0}
                                icon={Assignment}
                                color="primary"
                            />
                        </Grid>
                        <Grid item xs={12} sm={6} md={3}>
                            <StatCard
                                title="Total Users"
                                value={stats?.totalUsers || 0}
                                icon={People}
                                color="secondary"
                            />
                        </Grid>
                        <Grid item xs={12} sm={6} md={3}>
                            <StatCard
                                title="Completed"
                                value={stats?.completedTasks || 0}
                                icon={CheckCircle}
                                color="success"
                            />
                        </Grid>
                        <Grid item xs={12} sm={6} md={3}>
                            <StatCard
                                title="Pending"
                                value={stats?.pendingTasks || 0}
                                icon={PendingActions}
                                color="warning"
                            />
                        </Grid>
                    </>
                ) : (
                    <>
                        <Grid item xs={12} sm={6} md={4}>
                            <StatCard
                                title="My Tasks"
                                value={stats?.myTasks || 0}
                                icon={Assignment}
                                color="primary"
                            />
                        </Grid>
                        <Grid item xs={12} sm={6} md={4}>
                            <StatCard
                                title="Completed"
                                value={stats?.myCompleted || 0}
                                icon={CheckCircle}
                                color="success"
                            />
                        </Grid>
                        <Grid item xs={12} sm={6} md={4}>
                            <StatCard
                                title="In Progress"
                                value={stats?.myInProgress || 0}
                                icon={PendingActions}
                                color="info"
                            />
                        </Grid>
                    </>
                )}
            </Grid>
        </AuthenticatedLayout>
    );
}
