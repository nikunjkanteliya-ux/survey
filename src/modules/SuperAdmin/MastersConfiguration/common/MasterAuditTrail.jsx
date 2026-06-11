import { Box, Typography, Stack, Divider, Chip } from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PersonIcon from '@mui/icons-material/Person';

export default function MasterAuditTrail({ createdBy, createdDate, updatedBy, updatedDate }) {
  return (
    <Box>
      <Typography variant="caption" fontWeight={700} color="#64748b" sx={{ textTransform: 'uppercase', letterSpacing: '0.5px' }}>
        Audit Trail
      </Typography>
      <Stack spacing={2} mt={1.5}>
        <Stack direction="row" spacing={1.5} alignItems="flex-start">
          <Box sx={{ mt: '2px', p: 0.8, bgcolor: '#EEF2FF', borderRadius: '50%', display: 'flex' }}>
            <PersonIcon sx={{ fontSize: 14, color: '#0d4689' }} />
          </Box>
          <Box>
            <Typography variant="body2" fontWeight={600} color="#1e293b">Created</Typography>
            <Typography variant="caption" color="text.secondary">{createdBy || 'System'} &bull; {createdDate || '—'}</Typography>
          </Box>
        </Stack>
        {updatedBy && (
          <Stack direction="row" spacing={1.5} alignItems="flex-start">
            <Box sx={{ mt: '2px', p: 0.8, bgcolor: '#F0FDF4', borderRadius: '50%', display: 'flex' }}>
              <AccessTimeIcon sx={{ fontSize: 14, color: '#16a34a' }} />
            </Box>
            <Box>
              <Typography variant="body2" fontWeight={600} color="#1e293b">Last Updated</Typography>
              <Typography variant="caption" color="text.secondary">{updatedBy} &bull; {updatedDate}</Typography>
            </Box>
          </Stack>
        )}
      </Stack>
    </Box>
  );
}
