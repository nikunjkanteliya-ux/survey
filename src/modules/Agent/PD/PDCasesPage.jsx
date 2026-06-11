import { Container, Typography, Box } from '@mui/material';

export default function PDCasesPage() {
  return (
    <Container maxWidth="xl">
      <Box sx={{ py: 4 }}>
        <Typography variant="h4" fontWeight={700} color="#0d4689">
          PD Cases
        </Typography>
        <Typography variant="body1" color="textSecondary">
          List of personal discussion cases.
        </Typography>
      </Box>
    </Container>
  );
}
