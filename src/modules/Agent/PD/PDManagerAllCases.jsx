import { Container, Typography, Box } from '@mui/material';

export default function PDManagerAllCases() {
  return (
    <Container maxWidth="xl">
      <Box sx={{ py: 4 }}>
        <Typography variant="h4" fontWeight={700} color="#0d4689">
          PD Manager Case List
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Complete repository of personal discussion cases for management.
        </Typography>
      </Box>
    </Container>
  );
}
