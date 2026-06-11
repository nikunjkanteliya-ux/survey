import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Box, Typography, Paper, Stack, Button, Dialog, DialogTitle, DialogContent, DialogActions, Alert, Snackbar, Chip } from '@mui/material';
import HistoryIcon from '@mui/icons-material/History';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import SuperAdminPageHeader from '../components/SuperAdminPageHeader';
import StatusChip from '../components/StatusChip';
import { formList, FORM_STATUS_META } from './formBuilderData';
import { SUPER_ADMIN_ROUTES } from '../utils/superAdminRoutes';

const P = '#0d4689';
const BG = '#f8fafc';
const BORDER = '#e2e8f0';

export default function FormVersioning() {
  const { id } = useParams();
  const navigate = useNavigate();
  const form = formList.find(f => f.id === id);
  const [dialog, setDialog] = useState(null);
  const [toast, setToast] = useState('');

  if (!form) return <Box sx={{ p: 4 }}>Form not found</Box>;

  return (
    <Box sx={{ bgcolor: BG, minHeight: '100vh', pb: 8 }}>
      <SuperAdminPageHeader
        title={`Version History: ${form.name}`}
        subtitle="Track changes, view previous versions, or clone an older version"
        icon={<HistoryIcon />}
        breadcrumbs={[{ label: 'Super Admin' }, { label: 'Form Builder', href: SUPER_ADMIN_ROUTES.formBuilder }, { label: 'Versions' }]}
      />

      <Box sx={{ maxWidth: 800, mx: 'auto', mt: 4, px: 3 }}>
        <Paper elevation={0} sx={{ p: 4, borderRadius: '14px', border: `1px solid ${BORDER}`, bgcolor: '#fff' }}>
          <Stack spacing={2}>
            {form.versions.slice().reverse().map((v, i) => (
              <Stack key={i} direction="row" justifyContent="space-between" alignItems="center" sx={{ p: 2, borderRadius: '10px', border: `1px solid ${BORDER}`, bgcolor: v.status === 'Published' ? `${P}06` : '#fff', position: 'relative' }}>
                <Box>
                  <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 0.5 }}>
                    <Typography sx={{ fontSize: 16, fontWeight: 900, color: P, fontFamily: '"Poppins",sans-serif' }}>{v.version}</Typography>
                    <StatusChip status={v.status} meta={FORM_STATUS_META[v.status]} />
                    {v.status === 'Published' && <Chip label="Current Active Version" size="small" sx={{ bgcolor: '#059669', color: '#fff', fontSize: '0.65rem', fontWeight: 700, height: 20 }} />}
                  </Stack>
                  <Typography sx={{ fontSize: 12, color: '#64748b', fontFamily: '"Poppins",sans-serif' }}>Published On: {v.publishedOn || '—'}</Typography>
                </Box>
                <Stack direction="row" spacing={1}>
                  <Button size="small" variant="outlined" onClick={() => navigate(SUPER_ADMIN_ROUTES.formPreview(form.id))} sx={{ textTransform: 'none', fontFamily: '"Poppins",sans-serif', fontWeight: 700, borderRadius: 2, fontSize: 12 }}>View Layout</Button>
                  <Button size="small" variant="contained" startIcon={<ContentCopyIcon />} onClick={() => setDialog({ type: 'clone', version: v.version })} sx={{ bgcolor: P, textTransform: 'none', fontFamily: '"Poppins",sans-serif', fontWeight: 700, borderRadius: 2, boxShadow: 'none', fontSize: 12 }}>Clone as New</Button>
                </Stack>
              </Stack>
            ))}
          </Stack>
        </Paper>
      </Box>

      {dialog?.type === 'clone' && (
        <Dialog open onClose={() => setDialog(null)} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
          <DialogTitle sx={{ fontWeight: 800, fontSize: 15, color: P, fontFamily: '"Poppins",sans-serif' }}>Clone Version</DialogTitle>
          <DialogContent>
            <Alert severity="info" sx={{ borderRadius: '10px', fontSize: 13 }}>Clone <b>{dialog.version}</b> to create a new editable draft. This will not affect the currently published version until you publish the new draft.</Alert>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
            <Button onClick={() => setDialog(null)} variant="outlined" sx={{ borderRadius: '10px', textTransform: 'none', fontWeight: 600 }}>Cancel</Button>
            <Button onClick={() => { setToast(`Version ${dialog.version} cloned`); setDialog(null); }} variant="contained" sx={{ bgcolor: P, borderRadius: '10px', textTransform: 'none', fontWeight: 700 }}>Confirm Clone</Button>
          </DialogActions>
        </Dialog>
      )}

      <Snackbar open={!!toast} autoHideDuration={3000} onClose={() => setToast('')} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert severity="success" onClose={() => setToast('')} sx={{ borderRadius: '10px', fontFamily: '"Poppins",sans-serif', fontWeight: 600 }}>{toast}</Alert>
      </Snackbar>
    </Box>
  );
}
