import { Container, Typography, Box } from '@mui/material';

export default function FIAllCasesPage() {
  return (
    <Container maxWidth="xl">
      <Box sx={{ py: 4 }}>
        <Typography variant="h4" fontWeight={700} color="#0d4689">
          FI All Cases
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Central repository for all Field Investigation cases.
        </Typography>
      </Box>
    </Container>
  );
}
