import { Box, Typography, Paper, Stack } from '@mui/material';
import InfoIcon from '@mui/icons-material/Info';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import WarningIcon from '@mui/icons-material/Warning';
import ErrorIcon from '@mui/icons-material/Error';

const TYPE_CONFIG = {
  Success: { icon: <CheckCircleIcon sx={{ fontSize: 18 }} />, color: '#059669', bg: '#ecfdf5', border: '#6ee7b7' },
  Info: { icon: <InfoIcon sx={{ fontSize: 18 }} />, color: '#3b82f6', bg: '#eff6ff', border: '#bfdbfe' },
  Warning: { icon: <WarningIcon sx={{ fontSize: 18 }} />, color: '#f59e0b', bg: '#fffbeb', border: '#fde68a' },
  Critical: { icon: <ErrorIcon sx={{ fontSize: 18 }} />, color: '#ef4444', bg: '#fef2f2', border: '#fca5a5' }
};

export default function RecentActivities({ data }) {
  return (
    <Paper elevation={0} sx={{ p: 3, borderRadius: '16px', border: '1px solid #e2e8f0', bgcolor: '#fff', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Typography sx={{ fontSize: 15, fontWeight: 800, color: '#1e293b', fontFamily: '"Poppins",sans-serif', mb: 2 }}>Recent Activity & Alerts</Typography>
      
      <Box sx={{ flex: 1, overflowY: 'auto', pr: 1, '&::-webkit-scrollbar': { width: 4 }, '&::-webkit-scrollbar-thumb': { background: '#cbd5e1', borderRadius: 4 } }}>
        <Stack spacing={2}>
          {data.map((item) => {
            const conf = TYPE_CONFIG[item.type] || TYPE_CONFIG.Info;
            return (
              <Stack key={item.id} direction="row" spacing={2} alignItems="flex-start" sx={{ p: 2, borderRadius: '12px', bgcolor: conf.bg, borderLeft: `4px solid ${conf.color}` }}>
                <Box sx={{ color: conf.color, mt: 0.25 }}>{conf.icon}</Box>
                <Box>
                  <Typography sx={{ fontSize: 13, fontWeight: 600, color: '#1e293b', fontFamily: '"Poppins",sans-serif', lineHeight: 1.4 }}>{item.message}</Typography>
                  <Typography sx={{ fontSize: 11, color: '#64748b', fontFamily: '"Poppins",sans-serif', mt: 0.5 }}>{item.time}</Typography>
                </Box>
              </Stack>
            );
          })}
        </Stack>
      </Box>
    </Paper>
  );
}
