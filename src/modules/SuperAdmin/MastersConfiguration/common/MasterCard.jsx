import { Box, Typography, Stack, Chip } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function MasterCard({ title, description, icon: Icon, href, totalRecords, activeRecords, lastUpdated }) {
  const navigate = useNavigate();
  return (
    <Box
      onClick={() => navigate(href)}
      sx={{
        bgcolor: 'white',
        border: '1px solid #e2e8f0',
        borderRadius: 2,
        p: 2.5,
        cursor: 'pointer',
        transition: 'all 0.25s ease',
        '&:hover': {
          borderColor: '#0d4689',
          boxShadow: '0 4px 20px rgba(13,70,137,0.10)',
          transform: 'translateY(-3px)',
        },
      }}
    >
      <Stack direction="row" spacing={2} alignItems="flex-start">
        <Box sx={{ p: 1.5, bgcolor: '#EEF2FF', borderRadius: '10px', color: '#0d4689', flexShrink: 0 }}>
          <Icon sx={{ fontSize: 26 }} />
        </Box>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography fontWeight={700} fontSize="0.95rem" color="#1e293b" noWrap>{title}</Typography>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.3, mb: 1.5 }}>
            {description}
          </Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap" gap={0.8}>
            <Chip label={`${totalRecords} Records`} size="small"
              sx={{ bgcolor: '#f1f5f9', color: '#475569', fontWeight: 700, fontSize: '0.7rem', height: 20 }} />
            <Chip label={`${activeRecords} Active`} size="small"
              sx={{ bgcolor: '#D1FAE5', color: '#065F46', fontWeight: 700, fontSize: '0.7rem', height: 20 }} />
          </Stack>
          <Typography variant="caption" color="#94a3b8" sx={{ display: 'block', mt: 1 }}>
            Last updated: {lastUpdated}
          </Typography>
        </Box>
      </Stack>
    </Box>
  );
}
