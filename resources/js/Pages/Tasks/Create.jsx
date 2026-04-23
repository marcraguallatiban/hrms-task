import { Head, useForm, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import {
    Box,
    Button,
    Card,
    CardContent,
    Typography,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Chip,
    OutlinedInput,
    Alert,
} from '@mui/material';
import { ArrowBack, Save } from '@mui/icons-material';
import TextInput from '@/Components/TextInput';
import PrimaryButton from '@/Components/PrimaryButton';

export default function CreateTask({ auth, users }) {
    const { data, setData, post, processing, errors } = useForm({
        title: '',
        description: '',
        user_ids: [],
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('tasks.store'));
    };

    return (
        <AuthenticatedLayout user={auth.user} header="Create Task">
            <Head title="Create Task" />

            <Box sx={{ mb: 3 }}>
                <Button
                    component={Link}
                    href={route('tasks.index')}
                    startIcon={<ArrowBack />}
                    variant="outlined"
                >
                    Back to Tasks
                </Button>
            </Box>

            <Card>
                <CardContent>
                    <Typography variant="h6" gutterBottom fontWeight={600}>
                        New Task
                    </Typography>

                    <Box component="form" onSubmit={submit} sx={{ mt: 3 }}>
                        <TextInput
                            label="Task Title"
                            name="title"
                            value={data.title}
                            onChange={(e) => setData('title', e.target.value)}
                            error={errors.title}
                            required
                        />

                        <TextInput
                            label="Description"
                            name="description"
                            multiline
                            rows={4}
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                            error={errors.description}
                            required
                        />

                        <FormControl fullWidth margin="normal" error={Boolean(errors.user_ids)}>
                            <InputLabel>Assign to Employees</InputLabel>
                            <Select
                                multiple
                                value={data.user_ids}
                                onChange={(e) => setData('user_ids', e.target.value)}
                                input={<OutlinedInput label="Assign to Employees" />}
                                renderValue={(selected) => (
                                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                                        {selected.map((value) => {
                                            const user = users.find((u) => u.id === value);
                                            return (
                                                <Chip
                                                    key={value}
                                                    label={user?.name}
                                                    size="small"
                                                />
                                            );
                                        })}
                                    </Box>
                                )}
                            >
                                {users.map((user) => (
                                    <MenuItem key={user.id} value={user.id}>
                                        {user.name} ({user.email})
                                    </MenuItem>
                                ))}
                            </Select>
                            {errors.user_ids && (
                                <Typography variant="caption" color="error" sx={{ mt: 0.5, ml: 2 }}>
                                    {errors.user_ids}
                                </Typography>
                            )}
                        </FormControl>

                        <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
                            <PrimaryButton
                                type="submit"
                                disabled={processing}
                                startIcon={<Save />}
                                sx={{ width: 'auto' }}
                            >
                                Create Task
                            </PrimaryButton>
                            <Button
                                component={Link}
                                href={route('tasks.index')}
                                variant="outlined"
                            >
                                Cancel
                            </Button>
                        </Box>
                    </Box>
                </CardContent>
            </Card>
        </AuthenticatedLayout>
    );
}
