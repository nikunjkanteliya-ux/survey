import { useState } from 'react';
import { IconButton, Menu, MenuItem, ListItemIcon, ListItemText, Divider } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';

/**
 * ActionMenu — kebab-menu for table rows
 * Props: actions (array: [{label, icon, onClick, divider, disabled, color}])
 */
export default function ActionMenu({ actions = [] }) {
  const [anchor, setAnchor] = useState(null);

  return (
    <>
      <IconButton size="small" onClick={(e) => { e.stopPropagation(); setAnchor(e.currentTarget); }}
        sx={{ color: '#64748b', '&:hover': { bgcolor: '#f1f5f9' } }}>
        <MoreVertIcon sx={{ fontSize: 18 }} />
      </IconButton>
      <Menu
        anchorEl={anchor}
        open={Boolean(anchor)}
        onClose={() => setAnchor(null)}
        onClick={() => setAnchor(null)}
        PaperProps={{
          elevation: 3,
          sx: { borderRadius: '10px', minWidth: 180, border: '1px solid #e2e8f0', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }
        }}
      >
        {actions.map((a, i) =>
          a.divider ? <Divider key={i} /> : (
            <MenuItem
              key={i}
              disabled={a.disabled}
              onClick={(e) => { e.stopPropagation(); a.onClick?.(); }}
              sx={{ fontSize: 13, fontFamily: '"Poppins",sans-serif', fontWeight: 500, color: a.color || '#1e293b', py: 1, px: 2 }}
            >
              {a.icon && <ListItemIcon sx={{ color: a.color || '#64748b', minWidth: 32 }}>{a.icon}</ListItemIcon>}
              <ListItemText primary={a.label} primaryTypographyProps={{ fontSize: 13, fontFamily: '"Poppins",sans-serif', fontWeight: 600 }} />
            </MenuItem>
          )
        )}
      </Menu>
    </>
  );
}
