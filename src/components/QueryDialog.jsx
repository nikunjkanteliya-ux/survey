import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  Box,
  Typography,
  IconButton
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import QuestionAnswerIcon from '@mui/icons-material/QuestionAnswer';
import { createQuery } from '../los/queries';
import { notifyQueryRaised } from '../los/notifications';

/**
 * QueryDialog Component
 * 
 * Dialog for raising queries on a case
 * 
 * Props:
 * - open: boolean - Dialog open state
 * - onClose: function - Close handler
 * - caseId: string - Current case ID
 * - onQueryCreated: function - Callback after successful query creation
 */
export default function QueryDialog({ open, onClose, caseId, onQueryCreated }) {
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [recipient, setRecipient] = useState('COE');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    // Validation
    if (!subject.trim()) {
      setError('Subject is required');
      return;
    }

    if (!message.trim()) {
      setError('Message is required');
      return;
    }

    if (message.trim().length < 10) {
      setError('Message must be at least 10 characters');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Create query
      const query = createQuery({
        caseId,
        to: recipient,
        subject: subject.trim(),
        message: message.trim()
      });

      // Create notification
      notifyQueryRaised({
        id: query.id,
        caseId,
        subject: query.subject
      });

      // Reset form
      setSubject('');
      setMessage('');
      setRecipient('COE');

      // Callback
      if (onQueryCreated) {
        onQueryCreated(query);
      }

      // Close dialog
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to create query');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    if (!loading) {
      setSubject('');
      setMessage('');
      setRecipient('COE');
      setError('');
      onClose();
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: { borderRadius: 3 }
      }}
    >
      <DialogTitle sx={{ pr: 6, bgcolor: '#0d4689', color: 'white' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <QuestionAnswerIcon />
          <Typography variant="h6" fontWeight={700}>
            Raise Query
          </Typography>
        </Box>
        <IconButton
          onClick={handleClose}
          disabled={loading}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: 'white'
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ mt: 3 }}>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Case ID: <strong>{caseId}</strong>
        </Typography>

        <FormControl fullWidth sx={{ mb: 2 }}>
          <InputLabel id="recipient-label">Send To</InputLabel>
          <Select
            labelId="recipient-label"
            value={recipient}
            label="Send To"
            onChange={(e) => setRecipient(e.target.value)}
            disabled={loading}
          >
            <MenuItem value="COE">COE (Central Operations)</MenuItem>
            <MenuItem value="MANAGER">Manager</MenuItem>
            <MenuItem value="CREDIT_MANAGER">Credit Manager</MenuItem>
          </Select>
        </FormControl>

        <TextField
          fullWidth
          label="Subject"
          placeholder="Brief description of the query"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          disabled={loading}
          required
          sx={{ mb: 2 }}
          inputProps={{ maxLength: 100 }}
          helperText={`${subject.length}/100 characters`}
        />

        <TextField
          fullWidth
          label="Message"
          placeholder="Provide detailed information about your query..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          disabled={loading}
          required
          multiline
          rows={4}
          inputProps={{ maxLength: 500 }}
          helperText={`${message.length}/500 characters. Minimum 10 characters required.`}
        />
      </DialogContent>

      <DialogActions sx={{ p: 2, gap: 1 }}>
        <Button
          onClick={handleClose}
          disabled={loading}
          variant="outlined"
        >
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          disabled={loading}
          variant="contained"
          sx={{
            bgcolor: '#0d4689',
            '&:hover': { bgcolor: '#0a3a6f' }
          }}
        >
          {loading ? 'Submitting...' : 'Submit Query'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
