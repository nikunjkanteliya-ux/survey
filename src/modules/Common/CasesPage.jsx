import { Container, Typography, Box } from '@mui/material';

export default function CasesPage() {
  return (
    <Container maxWidth="xl">
      <Box sx={{ py: 4 }}>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          My Assigned Cases
        </Typography>
        <Typography variant="body1" color="textSecondary">
          List of cases currently assigned to you across all modules.
        </Typography>
      </Box>
    </Container>
  );
}
