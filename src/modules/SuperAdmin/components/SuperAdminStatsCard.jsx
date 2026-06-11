import { Paper, Box, Typography, Stack } from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';

const P = '#0d4689';

/**
 * SuperAdminStatsCard
 * Props: title, value, icon, trend (string like '+12%'), trendDir ('up'|'down'|null), trendLabel, accent (color override)
 */
export default function SuperAdminStatsCard({ title, value, icon, trend, trendDir, trendLabel, accent }) {
  const color = accent || P;
  return (
    <Paper elevation={0} sx={{
      p: 3, borderRadius: '14px', border: '1px solid #e2e8f0',
      bgcolor: '#fff', transition: 'transform 0.2s, box-shadow 0.2s',
      '&:hover': { transform: 'translateY(-3px)', boxShadow: `0 8px 24px ${color}18` }
    }}>
      <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
        <Box>
          <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.6px', fontFamily: '"Poppins",sans-serif', mb: 0.75 }}>
            {title}
          </Typography>
          <Typography sx={{ fontSize: '1.8rem', fontWeight: 900, color, lineHeight: 1, fontFamily: '"Poppins",sans-serif' }}>
            {value}
          </Typography>
        </Box>
        <Box sx={{ p: 1.25, borderRadius: '10px', bgcolor: `${color}12`, color, display: 'flex' }}>
          {icon}
        </Box>
      </Stack>
      {(trend || trendLabel) && (
        <Stack direction="row" spacing={0.75} alignItems="center" sx={{ mt: 2 }}>
          {trend && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.25 }}>
              {trendDir === 'down' ? (
                <TrendingDownIcon sx={{ fontSize: 14, color: '#ef4444' }} />
              ) : (
                <TrendingUpIcon sx={{ fontSize: 14, color: '#059669' }} />
              )}
              <Typography sx={{ fontSize: '0.78rem', fontWeight: 700, color: trendDir === 'down' ? '#ef4444' : '#059669', fontFamily: '"Poppins",sans-serif' }}>
                {trend}
              </Typography>
            </Box>
          )}
          {trendLabel && (
            <Typography sx={{ fontSize: '0.75rem', color: '#94a3b8', fontFamily: '"Poppins",sans-serif' }}>
              {trendLabel}
            </Typography>
          )}
        </Stack>
      )}
    </Paper>
  );
}
