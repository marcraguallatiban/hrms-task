import { Head } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Box, Grid } from '@mui/material';
import UpdateProfileInformation from './Partials/UpdateProfileInformationForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';

export default function Edit({ auth, mustVerifyEmail, status }) {
    return (
        <AuthenticatedLayout user={auth.user} header="Profile">
            <Head title="Profile" />

            <Grid container spacing={3}>
                <Grid item xs={12}>
                    <UpdateProfileInformation
                        mustVerifyEmail={mustVerifyEmail}
                        status={status}
                        user={auth.user}
                    />
                </Grid>

                <Grid item xs={12}>
                    <UpdatePasswordForm />
                </Grid>
            </Grid>
        </AuthenticatedLayout>
    );
}
