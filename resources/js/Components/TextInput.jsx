import { TextField } from '@mui/material';
import { forwardRef } from 'react';

const TextInput = forwardRef(function TextInput(
    { error, helperText, ...props },
    ref
) {
    return (
        <TextField
            {...props}
            inputRef={ref}
            error={Boolean(error)}
            helperText={error || helperText}
            fullWidth
            margin="normal"
            variant="outlined"
        />
    );
});

export default TextInput;
