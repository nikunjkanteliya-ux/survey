import { Container, Typography, Box } from '@mui/material';

export default function PDDetailsPage() {
  return (
    <Container maxWidth="xl">
      <Box sx={{ py: 4 }}>
        <Typography variant="h4" fontWeight={700} color="#0d4689">
          PD Case Details
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Detailed view of the personal discussion case.
        </Typography>
      </Box>
    </Container>
  );
}
