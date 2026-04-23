import { useForm } from '@inertiajs/react';
import { useRef } from 'react';
import {
    Card,
    CardContent,
    Typography,
    Box,
    Alert,
} from '@mui/material';
import { Save } from '@mui/icons-material';
import TextInput from '@/Components/TextInput';
import PrimaryButton from '@/Components/PrimaryButton';

export default function UpdatePasswordForm() {
    const passwordInput = useRef();
    const currentPasswordInput = useRef();

    const { data, setData, errors, put, reset, processing, recentlySuccessful } = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const updatePassword = (e) => {
        e.preventDefault();

        put(route('password.update'), {
            preserveScroll: true,
            onSuccess: () => reset(),
            onError: (errors) => {
                if (errors.password) {
                    reset('password', 'password_confirmation');
                    passwordInput.current?.focus();
                }

                if (errors.current_password) {
                    reset('current_password');
                    currentPasswordInput.current?.focus();
                }
            },
        });
    };

    return (
        <Card>
            <CardContent>
                <Typography variant="h6" gutterBottom fontWeight={600}>
                    Update Password
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                    Ensure your account is using a long, random password to stay secure.
                </Typography>

                {recentlySuccessful && (
                    <Alert severity="success" sx={{ mb: 2 }}>
                        Password updated successfully!
                    </Alert>
                )}

                <Box component="form" onSubmit={updatePassword}>
                    <TextInput
                        inputRef={currentPasswordInput}
                        label="Current Password"
                        type="password"
                        value={data.current_password}
                        onChange={(e) => setData('current_password', e.target.value)}
                        error={errors.current_password}
                        autoComplete="current-password"
                        required
                    />

                    <TextInput
                        inputRef={passwordInput}
                        label="New Password"
                        type="password"
                        value={data.password}
                        onChange={(e) => setData('password', e.target.value)}
                        error={errors.password}
                        autoComplete="new-password"
                        required
                    />

                    <TextInput
                        label="Confirm Password"
                        type="password"
                        value={data.password_confirmation}
                        onChange={(e) => setData('password_confirmation', e.target.value)}
                        error={errors.password_confirmation}
                        autoComplete="new-password"
                        required
                    />

                    <Box sx={{ mt: 3 }}>
                        <PrimaryButton
                            type="submit"
                            disabled={processing}
                            startIcon={<Save />}
                            sx={{ width: 'auto' }}
                        >
                            Update Password
                        </PrimaryButton>
                    </Box>
                </Box>
            </CardContent>
        </Card>
    );
}
