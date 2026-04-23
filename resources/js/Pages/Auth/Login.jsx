import { useEffect } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { Typography, Box, Checkbox, FormControlLabel, Alert } from '@mui/material';
import GuestLayout from '@/Layouts/GuestLayout';
import TextInput from '@/Components/TextInput';
import PrimaryButton from '@/Components/PrimaryButton';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    useEffect(() => {
        return () => {
            reset('password');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('login'));
    };

    return (
        <GuestLayout>
            <Head title="Log in" />

            {status && (
                <Alert severity="success" sx={{ mb: 2 }}>
                    {status}
                </Alert>
            )}

            <Typography variant="h5" component="h1" gutterBottom fontWeight={600}>
                Log in to your account
            </Typography>

            <Box component="form" onSubmit={submit} sx={{ mt: 2 }}>
                <TextInput
                    label="Email"
                    type="email"
                    name="email"
                    value={data.email}
                    autoComplete="username"
                    autoFocus
                    onChange={(e) => setData('email', e.target.value)}
                    error={errors.email}
                    required
                />

                <TextInput
                    label="Password"
                    type="password"
                    name="password"
                    value={data.password}
                    autoComplete="current-password"
                    onChange={(e) => setData('password', e.target.value)}
                    error={errors.password}
                    required
                />

                <FormControlLabel
                    control={
                        <Checkbox
                            checked={data.remember}
                            onChange={(e) => setData('remember', e.target.checked)}
                            color="primary"
                        />
                    }
                    label="Remember me"
                    sx={{ mt: 1 }}
                />

                <PrimaryButton type="submit" disabled={processing}>
                    Log in
                </PrimaryButton>

                <Box sx={{ mt: 3, textAlign: 'center' }}>
                    <Typography variant="body2">
                        Don't have an account?{' '}
                        <Link
                            href={route('register')}
                            style={{ color: '#1976d2', textDecoration: 'none', fontWeight: 500 }}
                        >
                            Register
                        </Link>
                    </Typography>
                </Box>
            </Box>
        </GuestLayout>
    );
}