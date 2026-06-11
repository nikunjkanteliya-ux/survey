import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
  Box,
  Stack,
  Alert,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar
} from '@mui/material';
import { AssignmentInd, Warning } from '@mui/icons-material';

const mockEligibleAgents = [
  { id: 'a1', name: 'Ravi Kumar', workload: 3, pending: 1, lastTat: '95%', location: 'Mumbai', skills: ['FI', 'FCU'] },
  { id: 'a2', name: 'Priya Singh', workload: 1, pending: 0, lastTat: '99%', location: 'Delhi NCR', skills: ['FI'] },
  { id: 'a3', name: 'Amit Patel', workload: 5, pending: 2, lastTat: '88%', location: 'Mumbai', skills: ['PD'] }
];

export default function AssignAgentDialog({ open, onClose, onAssign, selectedCases, moduleColors }) {
  const [selectedAgent, setSelectedAgent] = useState('');

  const handleAssign = () => {
    if (selectedAgent) {
      onAssign(selectedAgent);
      setSelectedAgent('');
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
      <DialogTitle sx={{ fontWeight: 800, color: '#1e293b', fontFamily: '"Poppins", sans-serif' }}>
        Assign Agents ({selectedCases.length} Selected)
      </DialogTitle>
      <DialogContent dividers>
        <Alert severity="info" sx={{ mb: 2, borderRadius: '8px', '& .MuiAlert-message': { fontSize: 13, fontFamily: '"Poppins",sans-serif' } }}>
          Showing eligible agents based on location matching, current workload, and module skills.
        </Alert>
        <List sx={{ pt: 0 }}>
          {mockEligibleAgents.map((agent) => {
            const isSelected = selectedAgent === agent.id;
            return (
              <ListItem
                key={agent.id}
                button
                onClick={() => setSelectedAgent(agent.id)}
                sx={{
                  mb: 1,
                  borderRadius: '12px',
                  border: `2px solid ${isSelected ? moduleColors.primary : '#e2e8f0'}`,
                  bgcolor: isSelected ? `${moduleColors.primary}08` : '#fff',
                  '&:hover': { bgcolor: isSelected ? `${moduleColors.primary}12` : '#f8fafc' }
                }}
              >
                <ListItemAvatar>
                  <Avatar sx={{ bgcolor: isSelected ? moduleColors.primary : '#94a3b8' }}>
                    <AssignmentInd />
                  </Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary={<Typography sx={{ fontWeight: 700, fontSize: 14, color: '#1e293b' }}>{agent.name}</Typography>}
                  secondary={
                    <Stack direction="row" spacing={2} sx={{ mt: 0.5 }}>
                      <Typography sx={{ fontSize: 11, color: '#64748b' }}>Workload: <b>{agent.workload}</b></Typography>
                      <Typography sx={{ fontSize: 11, color: '#64748b' }}>TAT: <b>{agent.lastTat}</b></Typography>
                      <Typography sx={{ fontSize: 11, color: '#64748b' }}>Loc: {agent.location}</Typography>
                    </Stack>
                  }
                />
              </ListItem>
            );
          })}
        </List>
      </DialogContent>
      <DialogActions sx={{ p: 2, px: 3 }}>
        <Button onClick={onClose} variant="outlined" sx={{ borderRadius: '8px', textTransform: 'none', fontWeight: 600, color: '#64748b' }}>Cancel</Button>
        <Button
          onClick={handleAssign}
          disabled={!selectedAgent}
          variant="contained"
          sx={{ bgcolor: moduleColors.primary, borderRadius: '8px', textTransform: 'none', fontWeight: 700, boxShadow: 'none' }}
        >
          Confirm Assignment
        </Button>
      </DialogActions>
    </Dialog>
  );
}
