import {
  Box, Typography, IconButton, Button,
  TextField, MenuItem, CircularProgress
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useState, useEffect } from 'react';

export default function MasterFormDrawer({ open, onClose, mode, config, initialData, onSave }) {
  const [formData, setFormData] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    if (mode === 'edit' && initialData) {
      setFormData({ ...initialData });
    } else {
      const blank = {};
      config.fields.forEach(f => { blank[f.name] = f.defaultValue ?? ''; });
      setFormData(blank);
    }
  }, [open, mode, initialData]);

  const handleChange = (name, value) => setFormData(p => ({ ...p, [name]: value }));

  const handleSubmit = async () => {
    setSaving(true);
    await new Promise(r => setTimeout(r, 400)); // simulate async
    onSave(formData, mode);
    setSaving(false);
    onClose();
  };

  const title = mode === 'add' ? `Add New ${config.entityName}` : `Edit ${config.entityName}`;

  if (!open) return null;

  return (
    <Box sx={{ p: 4, bgcolor: '#fff', borderRadius: 2 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, pb: 2, borderBottom: '1px solid #e2e8f0' }}>
        <Box>
          <Typography fontWeight={800} fontSize="1.25rem" color="#1e293b" sx={{ fontFamily: '"Poppins",sans-serif' }}>{title}</Typography>
          <Typography variant="caption" color="#64748b" sx={{ fontFamily: '"Poppins",sans-serif', fontWeight: 500 }}>Fill in the details below and click Save</Typography>
        </Box>
        <IconButton onClick={onClose} size="small" sx={{ bgcolor: '#f1f5f9', '&:hover': { bgcolor: '#e2e8f0' } }}>
          <CloseIcon fontSize="small" />
        </IconButton>
      </Box>

      {/* Form Body using CSS Grid */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 3, mb: 4 }}>
        {config.fields.map(field => {
          if (field.type === 'select') {
            return (
              <TextField
                key={field.name}
                select
                fullWidth
                size="small"
                label={field.label}
                required={field.required}
                value={formData[field.name] || ''}
                onChange={e => handleChange(field.name, e.target.value)}
                disabled={mode === 'edit' && field.disabledOnEdit}
                sx={{ 
                  '& .MuiOutlinedInput-root': { borderRadius: 2 }, 
                  '& label': { fontSize: '0.85rem', fontFamily: '"Poppins",sans-serif' },
                  gridColumn: field.fullWidth ? '1 / -1' : 'auto'
                }}
              >
                {field.options.map(o => <MenuItem key={o} value={o} sx={{ fontFamily: '"Poppins",sans-serif', fontSize: '0.9rem' }}>{o}</MenuItem>)}
              </TextField>
            );
          }
          return (
            <TextField
              key={field.name}
              fullWidth
              size="small"
              label={field.label}
              required={field.required}
              type={field.type === 'number' ? 'number' : 'text'}
              multiline={field.type === 'textarea'}
              rows={field.type === 'textarea' ? 3 : 1}
              value={formData[field.name] || ''}
              onChange={e => handleChange(field.name, e.target.value)}
              disabled={mode === 'edit' && field.disabledOnEdit}
              sx={{ 
                '& .MuiOutlinedInput-root': { borderRadius: 2 }, 
                '& label': { fontSize: '0.85rem', fontFamily: '"Poppins",sans-serif' },
                gridColumn: field.type === 'textarea' || field.fullWidth ? '1 / -1' : 'auto'
              }}
            />
          );
        })}
      </Box>

      {/* Footer */}
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, pt: 3, borderTop: '1px solid #e2e8f0' }}>
        <Button onClick={onClose} variant="outlined"
          sx={{ textTransform: 'none', fontWeight: 600, fontFamily: '"Poppins",sans-serif', borderColor: '#cbd5e1', color: '#64748b', borderRadius: 2, minWidth: 100 }}>
          Cancel
        </Button>
        <Button onClick={handleSubmit} variant="contained" disabled={saving}
          sx={{ textTransform: 'none', fontWeight: 700, fontFamily: '"Poppins",sans-serif', bgcolor: '#0d4689', '&:hover': { bgcolor: '#093a6e' }, borderRadius: 2, minWidth: 140, boxShadow: 'none' }}
          startIcon={saving ? <CircularProgress size={16} color="inherit" /> : null}
        >
          {saving ? 'Saving...' : mode === 'add' ? 'Create Record' : 'Save Changes'}
        </Button>
      </Box>
    </Box>
  );
}
