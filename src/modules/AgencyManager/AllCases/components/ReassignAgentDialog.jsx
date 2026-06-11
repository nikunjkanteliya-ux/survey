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
  Avatar,
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from '@mui/material';
import { AssignmentInd, SyncAlt } from '@mui/icons-material';

const mockEligibleAgents = [
  { id: 'a1', name: 'Ravi Kumar', workload: 3, pending: 1, lastTat: '95%', location: 'Mumbai' },
  { id: 'a2', name: 'Priya Singh', workload: 1, pending: 0, lastTat: '99%', location: 'Delhi NCR' },
];

export default function ReassignAgentDialog({ open, onClose, onReassign, selectedCases, moduleColors }) {
  const [selectedAgent, setSelectedAgent] = useState('');
  const [reason, setReason] = useState('');
  const [notes, setNotes] = useState('');

  const handleReassign = () => {
    if (selectedAgent && reason) {
      onReassign({ agent: selectedAgent, reason, notes });
      setSelectedAgent('');
      setReason('');
      setNotes('');
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
      <DialogTitle sx={{ fontWeight: 800, color: '#1e293b', fontFamily: '"Poppins", sans-serif' }}>
        Reassign Agents ({selectedCases.length} Selected)
      </DialogTitle>
      <DialogContent dividers>
        <Alert severity="warning" sx={{ mb: 3, borderRadius: '8px', '& .MuiAlert-message': { fontSize: 13, fontFamily: '"Poppins",sans-serif' } }}>
          Reassignment will notify both agents and update the audit trail. Please provide a reason.
        </Alert>
        
        <Stack spacing={3}>
          <FormControl fullWidth size="small">
            <InputLabel sx={{ fontSize: 13 }}>Reason for Reassignment</InputLabel>
            <Select value={reason} label="Reason for Reassignment" onChange={(e) => setReason(e.target.value)} sx={{ fontSize: 13, fontWeight: 600 }}>
              <MenuItem value="agent_unavailable">Agent Unavailable</MenuItem>
              <MenuItem value="workload_balancing">Workload Balancing</MenuItem>
              <MenuItem value="location_mismatch">Location Mismatch</MenuItem>
              <MenuItem value="skill_mismatch">Skill Mismatch</MenuItem>
              <MenuItem value="sla_risk">Delay / SLA Risk</MenuItem>
              <MenuItem value="manager_override">Manager Override</MenuItem>
            </Select>
          </FormControl>

          <TextField
            fullWidth
            size="small"
            label="Additional Notes (Optional)"
            multiline
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            InputProps={{ sx: { fontSize: 13, fontFamily: '"Poppins", sans-serif' } }}
          />

          <Box>
            <Typography sx={{ fontSize: 13, fontWeight: 700, color: '#64748b', mb: 1, textTransform: 'uppercase' }}>Select New Agent</Typography>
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
                          <Typography sx={{ fontSize: 11, color: '#64748b' }}>Loc: {agent.location}</Typography>
                        </Stack>
                      }
                    />
                  </ListItem>
                );
              })}
            </List>
          </Box>
        </Stack>
      </DialogContent>
      <DialogActions sx={{ p: 2, px: 3 }}>
        <Button onClick={onClose} variant="outlined" sx={{ borderRadius: '8px', textTransform: 'none', fontWeight: 600, color: '#64748b' }}>Cancel</Button>
        <Button
          onClick={handleReassign}
          disabled={!selectedAgent || !reason}
          variant="contained"
          startIcon={<SyncAlt />}
          sx={{ bgcolor: moduleColors.primary, borderRadius: '8px', textTransform: 'none', fontWeight: 700, boxShadow: 'none' }}
        >
          Reassign Cases
        </Button>
      </DialogActions>
    </Dialog>
  );
}
