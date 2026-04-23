import { Button } from '@mui/material';

export default function PrimaryButton({ children, disabled, loading, ...props }) {
    return (
        <Button
            {...props}
            disabled={disabled || loading}
            variant="contained"
            color="primary"
            fullWidth
            sx={{ mt: 2, py: 1.5, ...props.sx }}
        >
            {loading ? 'Processing...' : children}
        </Button>
    );
}
