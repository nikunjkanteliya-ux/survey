import { Stack, Typography } from '@mui/material';

const DARK = '#1e293b';
const MUTED = '#64748b';

/**
 * InfoRow — label/value row used inside DetailSection
 */
export function InfoRow({ label, value, accent, bold }) {
  return (
    <Stack direction="row" justifyContent="space-between" alignItems="center"
      sx={{ py: 1.2, borderBottom: '1px solid #f1f5f9' }}>
      <Typography sx={{ fontSize: 13, color: MUTED, fontFamily: '"Poppins",sans-serif', fontWeight: 500 }}>
        {label}
      </Typography>
      <Typography sx={{ fontSize: bold ? 14 : 13, fontWeight: bold ? 800 : 600, color: accent || DARK, fontFamily: '"Poppins",sans-serif' }}>
        {value ?? '—'}
      </Typography>
    </Stack>
  );
}

/**
 * KVCell — compact key/value box inside a grid
 */
export function KVCell({ label, value, accent }) {
  return (
    <Stack sx={{ p: 1.5, borderRadius: '8px', bgcolor: '#f8fafc', border: '1px solid #e2e8f0' }}>
      <Typography sx={{ fontSize: 10, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', mb: 0.4, fontFamily: '"Poppins",sans-serif' }}>
        {label}
      </Typography>
      <Typography sx={{ fontSize: 13, fontWeight: 700, color: accent || DARK, fontFamily: '"Poppins",sans-serif' }}>
        {value ?? '—'}
      </Typography>
    </Stack>
  );
}
