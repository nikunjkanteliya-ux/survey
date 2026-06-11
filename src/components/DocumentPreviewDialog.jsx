import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Typography,
  Box,
  Stack,
  Button
} from '@mui/material';
import { Close as CloseIcon, Download as DownloadIcon, InsertDriveFile as FileIcon } from '@mui/icons-material';

export default function DocumentPreviewDialog({ open, onClose, document, moduleColor = '#3B82F6' }) {
  if (!document) return null;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2, bgcolor: '#F8FAFC', borderBottom: '1px solid #E2E8F0' }}>
        <Stack direction="row" spacing={1} alignItems="center">
          <FileIcon sx={{ color: moduleColor }} />
          <Typography variant="h6" fontWeight={700} sx={{ fontFamily: '"Poppins", sans-serif' }}>
            {document.name}
          </Typography>
        </Stack>
        <IconButton onClick={onClose} size="small">
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent sx={{ p: 0, bgcolor: '#e2e8f0', minHeight: 400, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
        {/* Placeholder for actual document viewer (e.g., PDF viewer or image tag) */}
        <Box sx={{ textAlign: 'center', p: 4, bgcolor: '#fff', borderRadius: 2, boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
          <FileIcon sx={{ fontSize: 64, color: '#94a3b8', mb: 2 }} />
          <Typography variant="h6" fontWeight={700} sx={{ fontFamily: '"Poppins", sans-serif', color: '#1e293b', mb: 1 }}>
            Preview Not Available
          </Typography>
          <Typography variant="body2" sx={{ fontFamily: '"Poppins", sans-serif', color: '#64748b', mb: 3 }}>
            This is a mockup. In production, this would render the actual {document.type} file ({document.size}).
          </Typography>
          <Button variant="contained" startIcon={<DownloadIcon />} sx={{ bgcolor: moduleColor, textTransform: 'none', fontWeight: 700, fontFamily: '"Poppins", sans-serif' }}>
            Download File
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
}
