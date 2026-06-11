import { Box, Typography, Paper, Stack } from '@mui/material';

export default function KpiCard({ title, value, trend, trendLabel, icon, onClick, helperText, colorPrimary = '#0d4689' }) {
  return (
    <Paper 
      elevation={0} 
      onClick={onClick} 
      sx={{ 
        height: '100%', 
        display: 'flex', 
        flexDirection: 'column', 
        p: 3, 
        borderRadius: '16px', 
        border: '1px solid #e2e8f0', 
        bgcolor: '#fff', 
        cursor: onClick ? 'pointer' : 'default', 
        transition: 'all 0.2s', 
        '&:hover': onClick ? { 
          borderColor: colorPrimary, 
          boxShadow: `0 8px 24px ${colorPrimary}15`, 
          transform: 'translateY(-2px)' 
        } : {} 
      }}
    >
      <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
        <Box>
          <Typography sx={{ fontSize: 13, fontWeight: 700, color: '#64748b', fontFamily: '"Poppins",sans-serif', mb: 0.5, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{title}</Typography>
          <Typography sx={{ fontSize: '1.8rem', fontWeight: 900, color: '#1e293b', fontFamily: '"Poppins",sans-serif', lineHeight: 1.1 }}>{value}</Typography>
        </Box>
        <Box sx={{ width: 44, height: 44, borderRadius: '12px', bgcolor: `${colorPrimary}12`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: colorPrimary }}>
          {icon}
        </Box>
      </Stack>
      <Box sx={{ mt: 'auto' }}>
        <Stack direction="row" spacing={1} alignItems="center">
          {trend && <Typography sx={{ fontSize: 12, fontWeight: 800, color: trend.startsWith('+') ? '#059669' : '#ef4444', fontFamily: '"Poppins",sans-serif', bgcolor: trend.startsWith('+') ? '#ecfdf5' : '#fef2f2', px: 1, py: 0.25, borderRadius: 1 }}>{trend}</Typography>}
          {trendLabel && <Typography sx={{ fontSize: 11, color: '#94a3b8', fontFamily: '"Poppins",sans-serif' }}>{trendLabel}</Typography>}
        </Stack>
        {helperText && <Typography sx={{ fontSize: 12, color: '#64748b', fontFamily: '"Poppins",sans-serif', mt: 2, pt: 2, borderTop: '1px solid #f1f5f9' }}>{helperText}</Typography>}
      </Box>
    </Paper>
  );
}
