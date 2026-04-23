import { useEffect } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { Typography, Box } from '@mui/material';
import GuestLayout from '@/Layouts/GuestLayout';
import TextInput from '@/Components/TextInput';
import PrimaryButton from '@/Components/PrimaryButton';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    useEffect(() => {
        return () => {
            reset('password', 'password_confirmation');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('register'));
    };

    return (
        <GuestLayout>
            <Head title="Register" />

            <Typography variant="h5" component="h1" gutterBottom fontWeight={600}>
                Create your account
            </Typography>

            <Box component="form" onSubmit={submit} sx={{ mt: 2 }}>
                <TextInput
                    label="Name"
                    name="name"
                    value={data.name}
                    autoComplete="name"
                    autoFocus
                    onChange={(e) => setData('name', e.target.value)}
                    error={errors.name}
                    required
                />

                <TextInput
                    label="Email"
                    type="email"
                    name="email"
                    value={data.email}
                    autoComplete="username"
                    onChange={(e) => setData('email', e.target.value)}
                    error={errors.email}
                    required
                />

                <TextInput
                    label="Password"
                    type="password"
                    name="password"
                    value={data.password}
                    autoComplete="new-password"
                    onChange={(e) => setData('password', e.target.value)}
                    error={errors.password}
                    required
                />

                <TextInput
                    label="Confirm Password"
                    type="password"
                    name="password_confirmation"
                    value={data.password_confirmation}
                    autoComplete="new-password"
                    onChange={(e) => setData('password_confirmation', e.target.value)}
                    error={errors.password_confirmation}
                    required
                />

                <PrimaryButton type="submit" disabled={processing}>
                    Register
                </PrimaryButton>

                <Box sx={{ mt: 3, textAlign: 'center' }}>
                    <Typography variant="body2">
                        Already have an account?{' '}
                        <Link
                            href={route('login')}
                            style={{ color: '#1976d2', textDecoration: 'none', fontWeight: 500 }}
                        >
                            Log in
                        </Link>
                    </Typography>
                </Box>
            </Box>
        </GuestLayout>
    );
}