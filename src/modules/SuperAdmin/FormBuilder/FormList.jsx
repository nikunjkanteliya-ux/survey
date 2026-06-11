import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, Paper, Stack, Button, IconButton, Tooltip, Chip, Dialog, DialogTitle, DialogContent, DialogActions, Alert, Snackbar, Pagination, Popover, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import DynamicFormIcon from '@mui/icons-material/DynamicForm';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import VisibilityIcon from '@mui/icons-material/Visibility';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import PublishIcon from '@mui/icons-material/Publish';
import UnpublishedIcon from '@mui/icons-material/Unpublished';
import ArchiveIcon from '@mui/icons-material/Archive';
import HistoryIcon from '@mui/icons-material/History';
import AssignmentIcon from '@mui/icons-material/Assignment';
import FilterListIcon from '@mui/icons-material/FilterList';
import SuperAdminPageHeader from '../components/SuperAdminPageHeader';
import StatusChip from '../components/StatusChip';
import ActionMenu from '../components/ActionMenu';
import KpiCard from '../../../Layouts/dashboard/KpiCard';
import { formList, FORM_STATUS_META } from './formBuilderData';
import { SUPER_ADMIN_ROUTES } from '../utils/superAdminRoutes';

const P = '#0d4689';
const BG = '#f8fafc';
const BORDER = '#e2e8f0';

function FormCard({ form, onAction }) {
  const sm = FORM_STATUS_META[form.status] || {};
  return (
    <Paper elevation={0} sx={{ p: 2.5, borderRadius: '14px', border: `1px solid ${BORDER}`, bgcolor: '#fff', height: '100%', display: 'flex', flexDirection: 'column', transition: 'box-shadow 0.2s', '&:hover': { boxShadow: `0 6px 20px ${P}14` } }}>
      <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 1.5 }}>
        <Box sx={{ flex: 1 }}>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
            <StatusChip status={form.status} meta={sm} />
            <Chip label={form.version} size="small" sx={{ bgcolor: `${P}10`, color: P, fontWeight: 700, fontSize: '0.62rem', height: 18, borderRadius: 1, fontFamily: '"Poppins",sans-serif' }} />
          </Stack>
          <Typography sx={{ fontWeight: 800, fontSize: 14, color: '#1e293b', fontFamily: '"Poppins",sans-serif', mt: 0.5, lineHeight: 1.3 }}>{form.name}</Typography>
        </Box>
        <ActionMenu actions={[
          { label: 'Edit Form', icon: <EditIcon fontSize="small" />, onClick: () => onAction('edit', form), disabled: form.status === 'Published' },
          { label: 'Preview', icon: <VisibilityIcon fontSize="small" />, onClick: () => onAction('preview', form) },
          { label: 'Clone Form', icon: <ContentCopyIcon fontSize="small" />, onClick: () => onAction('clone', form) },
          { label: 'Manage Assignment', icon: <AssignmentIcon fontSize="small" />, onClick: () => onAction('assign', form) },
          { label: 'Version History', icon: <HistoryIcon fontSize="small" />, onClick: () => onAction('versions', form) },
          { divider: true },
          form.status !== 'Published'
            ? { label: 'Publish', icon: <PublishIcon fontSize="small" />, onClick: () => onAction('publish', form), color: '#059669' }
            : { label: 'Unpublish', icon: <UnpublishedIcon fontSize="small" />, onClick: () => onAction('unpublish', form), color: '#f59e0b' },
          { label: 'Archive', icon: <ArchiveIcon fontSize="small" />, onClick: () => onAction('archive', form), color: '#94a3b8' },
        ]} />
      </Stack>

      <Typography sx={{ fontSize: 12, color: '#64748b', fontFamily: '"Poppins",sans-serif', mb: 2, lineHeight: 1.5, flex: 1 }}>{form.description}</Typography>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2 }}>
        {form.assignedModules.map((m) => <Chip key={m} label={m} size="small" sx={{ fontSize: '0.6rem', height: 18, bgcolor: `${P}10`, color: P, fontWeight: 600, fontFamily: '"Poppins",sans-serif' }} />)}
        {form.assignedStakeholders.map((s) => <Chip key={s} label={s} size="small" sx={{ fontSize: '0.6rem', height: 18, bgcolor: '#f1f5f9', color: '#475569', fontWeight: 600, fontFamily: '"Poppins",sans-serif' }} />)}
      </Box>

      <Stack direction="row" justifyContent="space-between" sx={{ pt: 1.5, borderTop: '1px solid #f1f5f9' }}>
        <Stack spacing={0}>
          <Typography sx={{ fontSize: 10, color: '#94a3b8', fontFamily: '"Poppins",sans-serif', textTransform: 'uppercase' }}>Fields</Typography>
          <Typography sx={{ fontSize: 13, fontWeight: 800, color: '#1e293b', fontFamily: '"Poppins",sans-serif' }}>{form.totalFields}</Typography>
        </Stack>
        <Stack spacing={0} alignItems="center">
          <Typography sx={{ fontSize: 10, color: '#94a3b8', fontFamily: '"Poppins",sans-serif', textTransform: 'uppercase' }}>Submissions</Typography>
          <Typography sx={{ fontSize: 13, fontWeight: 800, color: P, fontFamily: '"Poppins",sans-serif' }}>{form.submissions}</Typography>
        </Stack>
        <Stack spacing={0} alignItems="flex-end">
          <Typography sx={{ fontSize: 10, color: '#94a3b8', fontFamily: '"Poppins",sans-serif', textTransform: 'uppercase' }}>Versions</Typography>
          <Typography sx={{ fontSize: 13, fontWeight: 800, color: '#1e293b', fontFamily: '"Poppins",sans-serif' }}>{form.versions.length}</Typography>
        </Stack>
      </Stack>

      <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
        <Button size="small" variant="outlined" fullWidth startIcon={<VisibilityIcon />}
          onClick={() => onAction('preview', form)}
          sx={{ textTransform: 'none', fontFamily: '"Poppins",sans-serif', fontWeight: 700, borderRadius: 2, borderColor: P, color: P, fontSize: 11 }}>
          Preview
        </Button>
        <Button size="small" variant="contained" fullWidth startIcon={<EditIcon />}
          onClick={() => onAction('edit', form)}
          disabled={form.status === 'Published'}
          sx={{ textTransform: 'none', fontFamily: '"Poppins",sans-serif', fontWeight: 700, borderRadius: 2, bgcolor: P, boxShadow: 'none', fontSize: 11 }}>
          {form.status === 'Published' ? 'Clone to Edit' : 'Edit'}
        </Button>
      </Stack>
    </Paper>
  );
}

export default function FormList() {
  const navigate = useNavigate();
  const [dialog, setDialog] = useState(null);
  const [toast, setToast] = useState('');
  const [filterAnchor, setFilterAnchor] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterModule, setFilterModule] = useState('all');
  const [page, setPage] = useState(1);
  const itemsPerPage = 12;
  const totalPages = Math.ceil(formList.length / itemsPerPage);
  const paginatedForms = formList.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  const handleAction = (type, form) => {
    if (type === 'edit') {
      if (form.status === 'Published') {
        setDialog({ type: 'clone_notice', form });
      } else {
        navigate(SUPER_ADMIN_ROUTES.formEditor(form.id));
      }
    } else if (type === 'preview') {
      navigate(SUPER_ADMIN_ROUTES.formPreview(form.id));
    } else if (type === 'clone') {
      setDialog({ type: 'clone', form });
    } else if (type === 'publish') {
      setDialog({ type: 'publish', form });
    } else if (type === 'unpublish') {
      setDialog({ type: 'unpublish', form });
    } else if (type === 'assign') {
      navigate(`/super-admin/form-builder/assign/${form.id}`);
    } else if (type === 'versions') {
      navigate(`/super-admin/form-builder/versions/${form.id}`);
    } else if (type === 'archive') {
      setDialog({ type: 'archive', form });
    }
  };

  return (
    <Box sx={{ bgcolor: BG, minHeight: '100vh', pb: 8 }}>
      <SuperAdminPageHeader
        title="Generic Form Builder"
        subtitle="Create, manage, assign, and publish forms across all modules and stakeholders"
        icon={<DynamicFormIcon />}
        breadcrumbs={[{ label: 'Super Admin' }, { label: 'Form Builder' }]}
        actions={
          <Stack direction="row" spacing={1}>
            <Tooltip title="Create New Form">
              <IconButton
                onClick={() => window.open(SUPER_ADMIN_ROUTES.formEditor('new'), '_blank')}
                sx={{ bgcolor: `${P}12`, color: P, border: `1px solid ${P}40`, borderRadius: 1, '&:hover': { bgcolor: `${P}20` } }}
              >
                <AddIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Filter">
              <IconButton 
                onClick={(e) => setFilterAnchor(e.currentTarget)} 
                sx={{ bgcolor: filterAnchor ? '#f1f5f9' : '#fff', border: `1px solid ${BORDER}`, color: '#64748b', borderRadius: 1, '&:hover': { bgcolor: '#f8fafc' } }}
              >
                <FilterListIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Stack>
        }
      />

      <Popover
        open={Boolean(filterAnchor)}
        anchorEl={filterAnchor}
        onClose={() => setFilterAnchor(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        PaperProps={{ sx: { p: 2.5, mt: 1, borderRadius: 3, width: 280, border: `1px solid ${BORDER}`, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' } }}
      >
        <Typography sx={{ fontSize: 12, fontWeight: 700, color: '#64748b', fontFamily: '"Poppins",sans-serif', mb: 2, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Filters</Typography>
        <Stack spacing={2.5}>
          <FormControl size="small" fullWidth>
            <InputLabel sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 12 }}>Status</InputLabel>
            <Select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} label="Status" sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 12 }}>
              <MenuItem value="all" sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 12 }}>All Status</MenuItem>
              <MenuItem value="Published" sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 12 }}>Published</MenuItem>
              <MenuItem value="Draft" sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 12 }}>Draft</MenuItem>
            </Select>
          </FormControl>
          <FormControl size="small" fullWidth>
            <InputLabel sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 12 }}>Module</InputLabel>
            <Select value={filterModule} onChange={e => setFilterModule(e.target.value)} label="Module" sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 12 }}>
              <MenuItem value="all" sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 12 }}>All Modules</MenuItem>
              <MenuItem value="FI" sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 12 }}>FI</MenuItem>
              <MenuItem value="FCU" sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 12 }}>FCU</MenuItem>
              <MenuItem value="PD" sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 12 }}>PD</MenuItem>
            </Select>
          </FormControl>
        </Stack>
      </Popover>

      {/* Summary Row */}
      <Box sx={{ px: 4, pt: 3, pb: 2 }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: 'repeat(4, 1fr)' }, gap: 3, mb: 4 }}>
          <KpiCard 
            title="Total Forms" 
            value={formList.length} 
            icon={<DynamicFormIcon />} 
            colorPrimary={P} 
            helperText="Across all modules" 
          />
          <KpiCard 
            title="Published" 
            value={formList.filter(f => f.status === 'Published').length} 
            icon={<PublishIcon />} 
            colorPrimary="#059669" 
            helperText="Currently active" 
          />
          <KpiCard 
            title="Draft" 
            value={formList.filter(f => f.status === 'Draft').length} 
            icon={<EditIcon />} 
            colorPrimary="#f59e0b" 
            helperText="Pending completion" 
          />
          <KpiCard 
            title="Total Submissions" 
            value={formList.reduce((a, f) => a + f.submissions, 0).toLocaleString('en-IN')} 
            icon={<AssignmentIcon />} 
            colorPrimary={P} 
            helperText="Overall form responses" 
          />
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 2.5, mb: 4 }}>
          {paginatedForms.map((form) => (
            <FormCard key={form.id} form={form} onAction={handleAction} />
          ))}
        </Box>

        {totalPages > 1 && (
          <Stack direction="row" justifyContent="center">
            <Pagination count={totalPages} page={page} onChange={(e, v) => setPage(v)} color="primary" />
          </Stack>
        )}
      </Box>

      {/* Published → Clone Notice */}
      {dialog?.type === 'clone_notice' && (
        <Dialog open onClose={() => setDialog(null)} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
          <DialogTitle sx={{ fontWeight: 800, fontSize: 15, color: P, fontFamily: '"Poppins",sans-serif' }}>Cannot Edit Published Form</DialogTitle>
          <DialogContent>
            <Alert severity="info" sx={{ borderRadius: '10px', fontSize: 13 }}>
              <b>{dialog.form.name}</b> is currently published. To make changes, a new version must be created by cloning this form.
            </Alert>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
            <Button onClick={() => setDialog(null)} variant="outlined" sx={{ borderRadius: '10px', textTransform: 'none', fontWeight: 600 }}>Cancel</Button>
            <Button onClick={() => { setToast(`${dialog.form.name} cloned as new version`); setDialog(null); }} variant="contained" sx={{ bgcolor: P, borderRadius: '10px', textTransform: 'none', fontWeight: 700 }}>Clone & Create New Version</Button>
          </DialogActions>
        </Dialog>
      )}

      {/* Clone */}
      {dialog?.type === 'clone' && (
        <Dialog open onClose={() => setDialog(null)} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
          <DialogTitle sx={{ fontWeight: 800, fontSize: 15, color: P, fontFamily: '"Poppins",sans-serif' }}>Clone Form</DialogTitle>
          <DialogContent>
            <Alert severity="info" sx={{ borderRadius: '10px', fontSize: 13 }}>Clone <b>{dialog.form.name}</b> to create an editable copy with a new version number.</Alert>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
            <Button onClick={() => setDialog(null)} variant="outlined" sx={{ borderRadius: '10px', textTransform: 'none', fontWeight: 600 }}>Cancel</Button>
            <Button onClick={() => { setToast(`${dialog.form.name} cloned successfully`); setDialog(null); }} variant="contained" sx={{ bgcolor: P, borderRadius: '10px', textTransform: 'none', fontWeight: 700 }}>Clone</Button>
          </DialogActions>
        </Dialog>
      )}

      {/* Publish */}
      {dialog?.type === 'publish' && (
        <Dialog open onClose={() => setDialog(null)} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
          <DialogTitle sx={{ fontWeight: 800, fontSize: 15, color: '#059669', fontFamily: '"Poppins",sans-serif' }}>Publish Form</DialogTitle>
          <DialogContent>
            <Alert severity="success" sx={{ borderRadius: '10px', fontSize: 13 }}>Publish <b>{dialog.form.name}</b>? It will become available to assigned stakeholders immediately. You will not be able to edit it directly after publishing.</Alert>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
            <Button onClick={() => setDialog(null)} variant="outlined" sx={{ borderRadius: '10px', textTransform: 'none', fontWeight: 600 }}>Cancel</Button>
            <Button onClick={() => { setToast(`${dialog.form.name} published`); setDialog(null); }} variant="contained" sx={{ bgcolor: '#059669', borderRadius: '10px', textTransform: 'none', fontWeight: 700 }}>Publish Now</Button>
          </DialogActions>
        </Dialog>
      )}

      {/* Unpublish */}
      {dialog?.type === 'unpublish' && (
        <Dialog open onClose={() => setDialog(null)} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
          <DialogTitle sx={{ fontWeight: 800, fontSize: 15, color: '#f59e0b', fontFamily: '"Poppins",sans-serif' }}>Unpublish Form</DialogTitle>
          <DialogContent>
            <Alert severity="warning" sx={{ borderRadius: '10px', fontSize: 13 }}>Unpublish <b>{dialog.form.name}</b>? It will no longer be available to any users.</Alert>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
            <Button onClick={() => setDialog(null)} variant="outlined" sx={{ borderRadius: '10px', textTransform: 'none', fontWeight: 600 }}>Cancel</Button>
            <Button onClick={() => { setToast(`${dialog.form.name} unpublished`); setDialog(null); }} variant="contained" sx={{ bgcolor: '#f59e0b', borderRadius: '10px', textTransform: 'none', fontWeight: 700 }}>Unpublish</Button>
          </DialogActions>
        </Dialog>
      )}

      {/* Archive */}
      {dialog?.type === 'archive' && (
        <Dialog open onClose={() => setDialog(null)} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
          <DialogTitle sx={{ fontWeight: 800, fontSize: 15, color: '#64748b', fontFamily: '"Poppins",sans-serif' }}>Archive Form</DialogTitle>
          <DialogContent>
            <Alert severity="warning" sx={{ borderRadius: '10px', fontSize: 13 }}>Archive <b>{dialog.form.name}</b>? It will be moved to the archive and will not appear in active forms.</Alert>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
            <Button onClick={() => setDialog(null)} variant="outlined" sx={{ borderRadius: '10px', textTransform: 'none', fontWeight: 600 }}>Cancel</Button>
            <Button onClick={() => { setToast(`${dialog.form.name} archived`); setDialog(null); }} variant="contained" sx={{ bgcolor: '#64748b', borderRadius: '10px', textTransform: 'none', fontWeight: 700 }}>Archive</Button>
          </DialogActions>
        </Dialog>
      )}

      <Snackbar open={!!toast} autoHideDuration={3000} onClose={() => setToast('')} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert severity="success" onClose={() => setToast('')} sx={{ borderRadius: '10px', fontFamily: '"Poppins",sans-serif', fontWeight: 600 }}>{toast}</Alert>
      </Snackbar>
    </Box>
  );
}
