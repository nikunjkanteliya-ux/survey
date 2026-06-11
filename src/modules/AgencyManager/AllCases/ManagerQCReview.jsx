import { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Paper,
  Typography,
  Button,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Alert,
  Chip,
  Divider,
} from '@mui/material';
import {
  CheckCircle,
  AssignmentReturn,
  ArrowBack,
  Send,
  QuestionAnswer,
} from '@mui/icons-material';
import FormReport from '../../../components/FormReport';
import { mockCases } from '../../../los/mockCases';
import DecisionThread from '../../../components/DecisionThread';

export default function ManagerQCReview() {
  const { caseId } = useParams();
  const navigate = useNavigate();
  const [reworkDialogOpen, setReworkDialogOpen] = useState(false);
  const [reworkComments, setReworkComments] = useState('');
  const [statusMessage, setStatusMessage] = useState(null);
  const [threadOpen, setThreadOpen] = useState(false);

  // Find the case
  const caseData = useMemo(() => {
    return mockCases.find((c) => c.id === caseId);
  }, [caseId]);

  const handleApprove = () => {
    console.log(`Approving case ${caseId}`);
    setStatusMessage({ type: 'success', text: `Case ${caseId} has been approved successfully.` });
    setTimeout(() => {
      navigate('/fi/manager/cases');
    }, 2000);
  };

  const handleReworkConfirm = () => {
    if (!reworkComments.trim()) {
      return;
    }
    console.log(`Sending case ${caseId} back for rework with comments: ${reworkComments}`);
    setStatusMessage({ type: 'warning', text: `Case ${caseId} has been sent back for rework. Agent will be notified.` });
    setReworkDialogOpen(false);
    setTimeout(() => {
      navigate('/fi/manager/cases');
    }, 2000);
  };

  if (!caseData) {
    return (
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Alert severity="error">Case not found</Alert>
      </Container>
    );
  }

  return (
    <Box sx={{ bgcolor: '#F8FAFC', minHeight: '100vh' }}>
      {/* Sticky QC Control Panel */}
      <Paper
        sx={{
          position: 'sticky',
          top: 0,
          zIndex: 1000,
          bgcolor: 'white',
          borderBottom: '2px solid #E2E8F0',
          py: 2,
        }}
      >
        <Container maxWidth="xl">
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Box>
              <Stack direction="row" spacing={2} alignItems="center">
                <Button
                  startIcon={<ArrowBack />}
                  onClick={() => navigate('/fi/manager/cases')}
                  sx={{ fontWeight: 700, color: '#64748b' }}
                >
                  Back to Cases
                </Button>
                <Divider orientation="vertical" flexItem />
                <Box>
                  <Typography variant="h6" fontWeight={900} sx={{ color: '#1e293b' }}>
                    Quality Check Review
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700 }}>
                    Case ID: {caseId}
                  </Typography>
                </Box>
              </Stack>
            </Box>
            <Stack direction="row" spacing={2}>
              <Button
                variant="outlined"
                startIcon={<QuestionAnswer />}
                onClick={() => setThreadOpen(true)}
                sx={{
                  borderColor: '#0d4689',
                  color: '#0d4689',
                  fontWeight: 800,
                  borderRadius: '12px',
                  '&:hover': {
                    borderColor: '#0d4689',
                    bgcolor: '#EBF4FF',
                  },
                }}
              >
                Thread
              </Button>
              <Button
                variant="outlined"
                startIcon={<AssignmentReturn />}
                onClick={() => setReworkDialogOpen(true)}
                sx={{
                  borderColor: '#DC2626',
                  color: '#DC2626',
                  fontWeight: 800,
                  borderRadius: '12px',
                  '&:hover': {
                    borderColor: '#B91C1C',
                    bgcolor: '#FEE2E2',
                  },
                }}
              >
                Send Back for Rework
              </Button>
              <Button
                variant="contained"
                startIcon={<CheckCircle />}
                onClick={handleApprove}
                sx={{
                  bgcolor: '#059669',
                  fontWeight: 800,
                  borderRadius: '12px',
                  '&:hover': {
                    bgcolor: '#047857',
                  },
                }}
              >
                Approve File
              </Button>
            </Stack>
          </Stack>

          {/* Status Message */}
          {statusMessage && (
            <Alert
              severity={statusMessage.type}
              sx={{ mt: 2, borderRadius: '12px', fontWeight: 700 }}
              onClose={() => setStatusMessage(null)}
            >
              {statusMessage.text}
            </Alert>
          )}
        </Container>
      </Paper>

      {/* Report Content */}
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <FormReport />
      </Container>

      {/* Rework Dialog */}
      <Dialog
        open={reworkDialogOpen}
        onClose={() => setReworkDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle sx={{ fontWeight: 900, color: '#1e293b' }}>
          <Stack direction="row" spacing={1} alignItems="center">
            <AssignmentReturn sx={{ color: '#DC2626' }} />
            <Typography variant="h6" fontWeight={900}>
              Send Back for Rework
            </Typography>
          </Stack>
        </DialogTitle>
        <DialogContent>
          <Alert severity="warning" sx={{ borderRadius: '12px', mb: 3 }}>
            <Typography variant="body2" fontWeight={700}>
              This case will be sent back to the agent. Please provide specific deficiency remarks.
            </Typography>
          </Alert>
          <TextField
            fullWidth
            multiline
            rows={6}
            label="Supervisor Deficiency Remarks"
            placeholder="E.g., Residence nameplate photo is blurred. Please retake with better lighting. GPS coordinates show deviation of 800m from registered address."
            value={reworkComments}
            onChange={(e) => setReworkComments(e.target.value)}
            required
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '12px',
              },
            }}
          />
          <Typography variant="caption" sx={{ color: '#64748b', mt: 1, display: 'block' }}>
            These comments will be visible to the agent in their form sidebar.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button
            onClick={() => setReworkDialogOpen(false)}
            sx={{ fontWeight: 700 }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleReworkConfirm}
            disabled={!reworkComments.trim()}
            startIcon={<Send />}
            sx={{ bgcolor: '#DC2626', fontWeight: 700 }}
          >
            Send to Agent
          </Button>
        </DialogActions>
      </Dialog>
      
      {/* Thread Drawer */}
      <DecisionThread open={threadOpen} onClose={() => setThreadOpen(false)} caseId={caseId} />
    </Box>
  );
}
