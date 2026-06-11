import { Stack, Tooltip, IconButton } from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import EditIcon from '@mui/icons-material/Edit';
import BlockIcon from '@mui/icons-material/Block';

export default function MasterActionMenu({ row, onView, onEdit, onDeactivate }) {
  const isInactive = row.original.status === 'Inactive';
  return (
    <Stack direction="row" spacing={0.5} alignItems="center">
      <Tooltip title="View Details">
        <IconButton size="small" onClick={() => onView(row.original)}
          sx={{ bgcolor: '#EEF2FF', color: '#0d4689', '&:hover': { bgcolor: '#C7D2FE' }, borderRadius: '6px', p: '5px' }}>
          <VisibilityIcon sx={{ fontSize: 16 }} />
        </IconButton>
      </Tooltip>
      <Tooltip title="Edit">
        <IconButton size="small" onClick={() => onEdit(row.original)}
          sx={{ bgcolor: '#F0FDF4', color: '#16a34a', '&:hover': { bgcolor: '#BBF7D0' }, borderRadius: '6px', p: '5px' }}>
          <EditIcon sx={{ fontSize: 16 }} />
        </IconButton>
      </Tooltip>
      {!isInactive && (
        <Tooltip title="Deactivate">
          <IconButton size="small" onClick={() => onDeactivate(row.original)}
            sx={{ bgcolor: '#FFF1F2', color: '#DC2626', '&:hover': { bgcolor: '#FECACA' }, borderRadius: '6px', p: '5px' }}>
            <BlockIcon sx={{ fontSize: 16 }} />
          </IconButton>
        </Tooltip>
      )}
    </Stack>
  );
}
