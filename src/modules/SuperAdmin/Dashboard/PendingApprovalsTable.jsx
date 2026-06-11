import { Box, Typography, Paper, Stack, Button, IconButton, Chip } from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';

const P = '#0d4689';

export default function PendingApprovalsTable({ data }) {
  return (
    <Paper elevation={0} sx={{ p: 3, borderRadius: '16px', border: '1px solid #e2e8f0', bgcolor: '#fff', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
        <Typography sx={{ fontSize: 15, fontWeight: 800, color: '#1e293b', fontFamily: '"Poppins",sans-serif' }}>Pending Approvals</Typography>
        <Button size="small" sx={{ textTransform: 'none', fontFamily: '"Poppins",sans-serif', fontWeight: 700, fontSize: 12, color: P }}>View All</Button>
      </Stack>
      
      <Box sx={{ overflowX: 'auto', flex: 1 }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: '"Poppins",sans-serif' }}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={{ padding: '12px 16px', fontSize: 11, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', textAlign: 'left', borderBottom: '2px solid #e2e8f0', whiteSpace: 'nowrap' }}>Request ID</th>
              <th style={{ padding: '12px 16px', fontSize: 11, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', textAlign: 'left', borderBottom: '2px solid #e2e8f0', whiteSpace: 'nowrap' }}>Type</th>
              <th style={{ padding: '12px 16px', fontSize: 11, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', textAlign: 'left', borderBottom: '2px solid #e2e8f0', whiteSpace: 'nowrap' }}>Name</th>
              <th style={{ padding: '12px 16px', fontSize: 11, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', textAlign: 'left', borderBottom: '2px solid #e2e8f0', whiteSpace: 'nowrap' }}>Bank/Agency</th>
              <th style={{ padding: '12px 16px', fontSize: 11, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', textAlign: 'left', borderBottom: '2px solid #e2e8f0', whiteSpace: 'nowrap' }}>Stage</th>
              <th style={{ padding: '12px 16px', fontSize: 11, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', textAlign: 'left', borderBottom: '2px solid #e2e8f0', whiteSpace: 'nowrap' }}>Aging</th>
              <th style={{ padding: '12px 16px', fontSize: 11, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', textAlign: 'left', borderBottom: '2px solid #e2e8f0', whiteSpace: 'nowrap' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr key={i} style={{ borderBottom: '1px solid #f1f5f9', cursor: 'pointer' }}>
                <td style={{ padding: '12px 16px', fontSize: 12, fontWeight: 700, color: P }}>{row.id}</td>
                <td style={{ padding: '12px 16px', fontSize: 12, fontWeight: 600 }}>{row.type}</td>
                <td style={{ padding: '12px 16px', fontSize: 12, color: '#1e293b', fontWeight: 600 }}>{row.name}</td>
                <td style={{ padding: '12px 16px', fontSize: 12 }}>{row.entity}</td>
                <td style={{ padding: '12px 16px', fontSize: 12 }}>
                  <Chip label={row.stage} size="small" sx={{ bgcolor: '#f1f5f9', color: '#475569', fontSize: '0.65rem', fontWeight: 700, height: 20, borderRadius: 1 }} />
                </td>
                <td style={{ padding: '12px 16px', fontSize: 12, color: row.aging.includes('4 Days') || row.aging.includes('3 Days') ? '#ef4444' : '#f59e0b', fontWeight: 700 }}>{row.aging}</td>
                <td style={{ padding: '8px 16px' }}>
                  <Stack direction="row" spacing={0.5}>
                    <IconButton size="small" sx={{ color: P }}><VisibilityIcon sx={{ fontSize: 16 }} /></IconButton>
                    <IconButton size="small" sx={{ color: '#059669' }}><CheckCircleIcon sx={{ fontSize: 16 }} /></IconButton>
                    <IconButton size="small" sx={{ color: '#ef4444' }}><CancelIcon sx={{ fontSize: 16 }} /></IconButton>
                  </Stack>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Box>
    </Paper>
  );
}
