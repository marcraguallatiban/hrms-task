import { Typography } from '@mui/material';

export default function InputError({ message, ...props }) {
    return message ? (
        <Typography
            {...props}
            variant="caption"
            color="error"
            sx={{ display: 'block', mt: 0.5 }}
        >
            {message}
        </Typography>
    ) : null;
}
