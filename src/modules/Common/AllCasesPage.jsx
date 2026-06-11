import { Container, Typography, Box } from '@mui/material';

export default function AllCasesPage() {
  return (
    <Container maxWidth="xl">
      <Box sx={{ py: 4 }}>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          All Cases Repository
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Central repository for all cases in the system.
        </Typography>
      </Box>
    </Container>
  );
}
