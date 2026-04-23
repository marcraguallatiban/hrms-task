import { useForm } from '@inertiajs/react';
import {
    Card,
    CardContent,
    Typography,
    Box,
    Avatar,
    IconButton,
    Alert,
} from '@mui/material';
import { PhotoCamera, Save } from '@mui/icons-material';
import TextInput from '@/Components/TextInput';
import PrimaryButton from '@/Components/PrimaryButton';
import { useState } from 'react';

export default function UpdateProfileInformation({ mustVerifyEmail, status, user }) {
    const { data, setData, post, errors, processing, recentlySuccessful } = useForm({
        name: user.name,
        email: user.email,
        avatar: null,
        _method: 'PATCH',
    });

    const [previewUrl, setPreviewUrl] = useState(user.avatar);

    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setData('avatar', file);
            setPreviewUrl(URL.createObjectURL(file));
        }
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('profile.update'), {
            forceFormData: true,
        });
    };

    return (
        <Card>
            <CardContent>
                <Typography variant="h6" gutterBottom fontWeight={600}>
                    Profile Information
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                    Update your account's profile information and email address.
                </Typography>

                {recentlySuccessful && (
                    <Alert severity="success" sx={{ mb: 2 }}>
                        Profile updated successfully!
                    </Alert>
                )}

                <Box component="form" onSubmit={submit}>
                    <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
                        <Box sx={{ position: 'relative' }}>
                            <Avatar
                                src={previewUrl}
                                alt={user.name}
                                sx={{ width: 120, height: 120 }}
                            >
                                {user.name.charAt(0).toUpperCase()}
                            </Avatar>
                            <IconButton
                                component="label"
                                sx={{
                                    position: 'absolute',
                                    bottom: 0,
                                    right: 0,
                                    bgcolor: 'primary.main',
                                    color: 'white',
                                    '&:hover': {
                                        bgcolor: 'primary.dark',
                                    },
                                }}
                            >
                                <input
                                    type="file"
                                    hidden
                                    accept="image/*"
                                    onChange={handleAvatarChange}
                                />
                                <PhotoCamera />
                            </IconButton>
                        </Box>
                    </Box>

                    <TextInput
                        label="Name"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        error={errors.name}
                        required
                    />

                    <TextInput
                        label="Email"
                        type="email"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        error={errors.email}
                        required
                    />

                    <Box sx={{ mt: 3 }}>
                        <PrimaryButton
                            type="submit"
                            disabled={processing}
                            startIcon={<Save />}
                            sx={{ width: 'auto' }}
                        >
                            Save Changes
                        </PrimaryButton>
                    </Box>
                </Box>
            </CardContent>
        </Card>
    );
}
