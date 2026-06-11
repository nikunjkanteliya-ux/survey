import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography, Box } from '@mui/material';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';

export default function MasterDeleteDialog({ open, onClose, onConfirm, entityName, recordName }) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
      <DialogTitle sx={{ pb: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box sx={{ p: 1, bgcolor: '#FFF1F2', borderRadius: 2 }}>
            <WarningAmberIcon sx={{ color: '#DC2626', fontSize: 22 }} />
          </Box>
          <Typography fontWeight={700} fontSize="1rem" color="#1e293b">
            Deactivate {entityName}?
          </Typography>
        </Box>
      </DialogTitle>
      <DialogContent>
        <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
          Are you sure you want to deactivate <strong>{recordName}</strong>?<br />
          The record will be marked <strong>Inactive</strong> and will not appear in active forms,
          but historical data will be preserved.
        </Typography>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <Button onClick={onClose} variant="outlined"
          sx={{ fontWeight: 700, borderColor: '#e2e8f0', color: '#64748b', borderRadius: 2, textTransform: 'none' }}>
          Cancel
        </Button>
        <Button onClick={onConfirm} variant="contained"
          sx={{ fontWeight: 700, bgcolor: '#DC2626', '&:hover': { bgcolor: '#B91C1C' }, borderRadius: 2, textTransform: 'none' }}>
          Yes, Deactivate
        </Button>
      </DialogActions>
    </Dialog>
  );
}
