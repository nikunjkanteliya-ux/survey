import { Box, Typography } from '@mui/material';

export default function SettingsPage() {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" fontWeight={600} color="#0d4689">
        Settings
      </Typography>
      <Typography variant="body2" color="text.secondary">
        System configuration and settings
      </Typography>
    </Box>
  );
}
