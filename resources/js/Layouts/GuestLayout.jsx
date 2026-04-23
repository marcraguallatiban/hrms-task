import { Link } from '@inertiajs/react';
import { Box, Container, Paper, Typography } from '@mui/material';

export default function GuestLayout({ children }) {
    return (
        <Box
            sx={{
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                bgcolor: 'background.default',
                py: 4,
            }}
        >
            <Container maxWidth="sm">
                <Box sx={{ textAlign: 'center', mb: 4 }}>
                    <Typography
                        variant="h4"
                        component={Link}
                        href="/"
                        sx={{
                            fontWeight: 700,
                            color: 'primary.main',
                            textDecoration: 'none',
                        }}
                    >
                        HRMS System
                    </Typography>
                </Box>

                <Paper elevation={3} sx={{ p: 4 }}>
                    {children}
                </Paper>
            </Container>
        </Box>
    );
}
