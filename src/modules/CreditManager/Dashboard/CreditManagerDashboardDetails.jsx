import { Container, Typography, Box } from '@mui/material';

export default function CreditManagerDashboardDetails() {
  return (
    <Container maxWidth="xl">
      <Box sx={{ py: 4 }}>
        <Typography variant="h4" fontWeight={700} color="#0d4689">
          Dashboard Details
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Deep dive into dashboard metrics.
        </Typography>
      </Box>
    </Container>
  );
}
