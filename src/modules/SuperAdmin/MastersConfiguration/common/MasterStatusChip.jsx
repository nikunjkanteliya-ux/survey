import { Chip } from '@mui/material';

const STATUS_MAP = {
  Active:   { color: '#059669', bg: '#D1FAE5' },
  Inactive: { color: '#64748b', bg: '#F3F4F6' },
  Pending:  { color: '#D97706', bg: '#FEF3C7' },
};

export default function MasterStatusChip({ status }) {
  const s = STATUS_MAP[status] || STATUS_MAP.Inactive;
  return (
    <Chip
      label={status}
      size="small"
      sx={{ bgcolor: s.bg, color: s.color, fontWeight: 700, fontSize: '0.72rem', height: 22, borderRadius: '6px' }}
    />
  );
}
