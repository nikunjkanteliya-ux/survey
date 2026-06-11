import { Box, Paper, Typography } from '@mui/material';

const P = '#0d4689';

/**
 * DetailSection — titled card section for detail pages
 * Props: title, children, action (ReactNode)
 */
export default function DetailSection({ title, children, action }) {
  return (
    <Box sx={{ position: 'relative', mb: 3 }}>
      <Paper elevation={0} sx={{
        borderRadius: '12px', border: '1px solid #e2e8f0',
        bgcolor: '#fff', p: 3, pt: 4.5,
        boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
      }}>
        <Box sx={{
          position: 'absolute', top: -13, left: 16,
          px: 2.5, py: 0.6, borderRadius: '999px',
          bgcolor: P, color: '#fff',
          fontFamily: '"Poppins",sans-serif', fontSize: 12, fontWeight: 700,
          boxShadow: '0 2px 8px rgba(13,70,137,0.22)',
          display: 'flex', alignItems: 'center', gap: 1,
        }}>
          {title}
        </Box>
        {action && <Box sx={{ position: 'absolute', top: -13, right: 16 }}>{action}</Box>}
        {children}
      </Paper>
    </Box>
  );
}
