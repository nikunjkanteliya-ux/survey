import { useParams } from 'react-router-dom';
import { Container, Typography, Box, Paper, Divider, Grid } from '@mui/material';

export default function CaseDetailsPage() {
  const { caseId } = useParams();

  return (
    <Container maxWidth="xl">
      <Box sx={{ py: 4 }}>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Case Details: {caseId || 'N/A'}
        </Typography>
        <Paper sx={{ p: 3, mt: 3 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <Typography variant="subtitle2" color="textSecondary">Borrower Name</Typography>
              <Typography variant="body1">John Doe</Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="subtitle2" color="textSecondary">Loan Type</Typography>
              <Typography variant="body1">Home Loan</Typography>
            </Grid>
            <Grid item xs={12}>
              <Divider sx={{ my: 2 }} />
              <Typography variant="h6">Case History</Typography>
              <Typography variant="body2" color="textSecondary">No history available for this case yet.</Typography>
            </Grid>
          </Grid>
        </Paper>
      </Box>
    </Container>
  );
}
