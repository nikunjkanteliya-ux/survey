import { Chip } from '@mui/material';

/**
 * StatusChip — reusable status badge
 * Props: status, meta (object: {bg, color, border})
 */
export default function StatusChip({ status, meta }) {
  const m = meta || { bg: '#f1f5f9', color: '#475569', border: '#e2e8f0' };
  return (
    <Chip
      label={status}
      size="small"
      sx={{
        bgcolor: m.bg,
        color: m.color,
        border: `1px solid ${m.border}`,
        fontWeight: 700,
        fontSize: '0.65rem',
        height: 20,
        borderRadius: 1,
        fontFamily: '"Poppins",sans-serif',
      }}
    />
  );
}
