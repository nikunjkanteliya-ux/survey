import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, Tooltip, IconButton, Stack, Button, Dialog, DialogTitle, DialogContent, DialogActions, Alert, Snackbar, TextField, Paper } from '@mui/material';
import { MaterialReactTable, useMaterialReactTable } from 'material-react-table';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import VisibilityIcon from '@mui/icons-material/Visibility';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import EditNoteIcon from '@mui/icons-material/EditNote';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import BusinessIcon from '@mui/icons-material/Business';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import SuperAdminPageHeader from '../components/SuperAdminPageHeader';
import StatusChip from '../components/StatusChip';
import ActionMenu from '../components/ActionMenu';
import { onboardingList, ONBOARDING_STATUS_META } from '../data/onboardingMockData';
import { SUPER_ADMIN_ROUTES } from '../utils/superAdminRoutes';

const P = '#0d4689';
const BORDER = '#e2e8f0';

export default function OnboardingList() {
  const navigate = useNavigate();
  const [dialog, setDialog] = useState(null);
  const [remark, setRemark] = useState('');
  const [toast, setToast] = useState('');
  const [newOnboardingDialog, setNewOnboardingDialog] = useState(false);
  const [onboardingType, setOnboardingType] = useState('Non-Individual');

  const columns = useMemo(() => [
    { id: 'id', header: 'ONBOARDING ID', size: 130, accessorKey: 'id',
      Cell: ({ row }) => <Typography sx={{ fontWeight: 700, fontSize: 12, color: P, fontFamily: '"Poppins",sans-serif', cursor: 'pointer' }} onClick={() => navigate(SUPER_ADMIN_ROUTES.onboardingDetails(row.original.id))}>{row.original.id}</Typography> },
    { id: 'applicantType', header: 'TYPE', size: 100, accessorKey: 'applicantType',
      filterVariant: 'select', filterSelectOptions: ['Agency', 'Individual', 'Bank', 'Branch', 'Agent', 'Agency Manager', 'Bank Manager', 'Bank Admin'],
      Cell: ({ row }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif', fontWeight: 600 }}>{row.original.applicantType}</Typography> },
    { id: 'name', header: 'NAME', size: 160, accessorKey: 'name',
      Cell: ({ row }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif', fontWeight: 600, color: '#1e293b' }}>{row.original.name}</Typography> },
    { id: 'mobile', header: 'MOBILE', size: 110, accessorKey: 'mobile',
      Cell: ({ row }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif' }}>{row.original.mobile}</Typography> },
    { id: 'stakeholderType', header: 'STAKEHOLDER', size: 120, accessorKey: 'stakeholderType',
      filterVariant: 'select', filterSelectOptions: ['Agency', 'Agent', 'Bank Manager', 'Bank Admin', 'Agency Manager'],
      Cell: ({ row }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif' }}>{row.original.stakeholderType}</Typography> },
    { id: 'bankMapping', header: 'BANK', size: 90, accessorKey: 'bankMapping',
      Cell: ({ row }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif' }}>{row.original.bankMapping}</Typography> },
    { id: 'kycStatus', header: 'KYC', size: 120, accessorKey: 'kycStatus',
      Cell: ({ row }) => <StatusChip status={row.original.kycStatus} meta={ONBOARDING_STATUS_META[row.original.kycStatus]} /> },
    { id: 'agreementStatus', header: 'AGREEMENT', size: 130, accessorKey: 'agreementStatus',
      Cell: ({ row }) => <StatusChip status={row.original.agreementStatus} meta={ONBOARDING_STATUS_META[row.original.agreementStatus]} /> },
    { id: 'rateCardStatus', header: 'RATE CARD', size: 130, accessorKey: 'rateCardStatus',
      Cell: ({ row }) => <StatusChip status={row.original.rateCardStatus} meta={ONBOARDING_STATUS_META[row.original.rateCardStatus] || { bg: '#f1f5f9', color: '#94a3b8', border: '#e2e8f0' }} /> },
    { id: 'status', header: 'STATUS', size: 130, accessorKey: 'status',
      filterVariant: 'select', filterSelectOptions: ['Draft', 'Submitted', 'KYC Pending', 'Under Review', 'Approved', 'Rejected'],
      Cell: ({ row }) => <StatusChip status={row.original.status} meta={ONBOARDING_STATUS_META[row.original.status]} /> },
    { id: 'createdDate', header: 'CREATED', size: 100, accessorKey: 'createdDate',
      Cell: ({ row }) => <Typography sx={{ fontSize: 11, fontFamily: '"Poppins",sans-serif', color: '#64748b' }}>{row.original.createdDate}</Typography> },
    {
      id: 'actions', header: 'ACTIONS', size: 130, enableSorting: false, enableColumnFilter: false,
      Cell: ({ row }) => {
        const rec = row.original;
        return (
          <Stack direction="row" spacing={0.5} alignItems="center" onClick={(e) => e.stopPropagation()}>
            <Tooltip title="View Details">
              <IconButton size="small" sx={{ color: P }} onClick={() => navigate(SUPER_ADMIN_ROUTES.onboardingDetails(rec.id))}>
                <VisibilityIcon sx={{ fontSize: 16 }} />
              </IconButton>
            </Tooltip>
            <Tooltip title="Approve">
              <IconButton size="small" sx={{ color: '#059669' }} onClick={() => { setRemark(''); setDialog({ type: 'approve', rec }); }}>
                <CheckCircleIcon sx={{ fontSize: 16 }} />
              </IconButton>
            </Tooltip>
            <Tooltip title="Reject">
              <IconButton size="small" sx={{ color: '#ef4444' }} onClick={() => { setRemark(''); setDialog({ type: 'reject', rec }); }}>
                <CancelIcon sx={{ fontSize: 16 }} />
              </IconButton>
            </Tooltip>
            <Tooltip title="Request Changes">
              <IconButton size="small" sx={{ color: '#f59e0b' }} onClick={() => { setRemark(''); setDialog({ type: 'request', rec }); }}>
                <EditNoteIcon sx={{ fontSize: 16 }} />
              </IconButton>
            </Tooltip>
            <Tooltip title="Download Agreement">
              <IconButton size="small" sx={{ color: P }} onClick={() => setToast('Agreement download started')}>
                <FileDownloadIcon sx={{ fontSize: 16 }} />
              </IconButton>
            </Tooltip>
          </Stack>
        );
      },
    },
  ], [navigate]);

  const table = useMaterialReactTable({
    columns, data: onboardingList, getRowId: (r) => r.id,
    enableRowSelection: true, enableColumnFilters: true, enablePagination: true,
    enableGlobalFilter: true, enableHiding: true, enableDensityToggle: false,
    enableFullScreenToggle: false, enableColumnActions: false, enableStickyHeader: true,
    layoutMode: 'grid',
    positionActionsColumn: 'last',
    renderTopToolbarCustomActions: () => (
      <Stack direction="row" spacing={1}>
        <Tooltip title="Export List">
          <IconButton sx={{ border: '1px solid #e2e8f0', borderRadius: 1, color: P }}>
            <FileDownloadIcon sx={{ fontSize: 20 }} />
          </IconButton>
        </Tooltip>
        <Tooltip title="New Onboarding">
          <IconButton onClick={() => setNewOnboardingDialog(true)} sx={{ bgcolor: `${P}12`, color: P, border: `1px solid ${P}40`, borderRadius: 1, '&:hover': { bgcolor: `${P}20` } }}>
            <PersonAddIcon sx={{ fontSize: 20 }} />
          </IconButton>
        </Tooltip>
      </Stack>
    ),
    initialState: { density: 'compact', pagination: { pageIndex: 0, pageSize: 10 }, showColumnFilters: false },
    muiTableContainerProps: { sx: { height: 'calc(100vh - 280px)', '&::-webkit-scrollbar': { width: 6, height: 6 }, '&::-webkit-scrollbar-thumb': { background: '#cbd5e1', borderRadius: 4 } } },
    muiTablePaperProps: { elevation: 0, sx: { boxShadow: 'none', border: 'none', borderRadius: 0 } },
    muiTopToolbarProps: { sx: { bgcolor: 'white', borderBottom: '1px solid #e2e8f0', minHeight: 48, p: '8px 16px' } },
    muiTableHeadCellProps: { sx: { bgcolor: '#fff', color: '#475569', fontFamily: '"Poppins",sans-serif', fontSize: '10px', fontWeight: 700, borderBottom: '2px solid #e2e8f0', py: '8px', px: '8px', textTransform: 'uppercase', letterSpacing: '0.3px' } },
    muiTableBodyCellProps: { sx: { borderBottom: '1px solid #f1f5f9', fontFamily: '"Poppins",sans-serif', fontSize: 12, py: '8px', px: '8px' } },
    muiTableBodyRowProps: { sx: { '&:hover': { bgcolor: '#f8fafc', cursor: 'pointer' } } },
  });

  return (
    <Box sx={{ bgcolor: '#f8fafc', minHeight: '100vh' }}>
      <SuperAdminPageHeader
        title="Onboarding Management"
        subtitle="Track and manage all stakeholder onboarding requests"
        icon={<PeopleAltIcon />}
        breadcrumbs={[{ label: 'Super Admin' }, { label: 'Onboarding' }]}
      />
      <Box sx={{ mx: 3, mt: 2, bgcolor: 'white', border: '1px solid #e2e8f0', borderRadius: 2, overflow: 'hidden' }}>
        <MaterialReactTable table={table} />
      </Box>

      {/* New Onboarding Dialog */}
      <Dialog open={newOnboardingDialog} onClose={() => setNewOnboardingDialog(false)} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
        <DialogTitle sx={{ fontWeight: 800, fontSize: 16, color: P, fontFamily: '"Poppins",sans-serif', borderBottom: `1px solid ${BORDER}` }}>Select Onboarding Type</DialogTitle>
        <DialogContent sx={{ p: 3, pt: 4 }}>
          <Stack spacing={2}>
            <Paper elevation={0} onClick={() => setOnboardingType('Non-Individual')} sx={{ p: 2, borderRadius: '12px', border: `2px solid ${onboardingType === 'Non-Individual' ? P : BORDER}`, bgcolor: onboardingType === 'Non-Individual' ? `${P}05` : '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 2 }}>
              <BusinessIcon sx={{ color: onboardingType === 'Non-Individual' ? P : '#94a3b8' }} />
              <Typography sx={{ fontWeight: 700, fontFamily: '"Poppins",sans-serif', color: onboardingType === 'Non-Individual' ? P : '#475569' }}>Non-Individual</Typography>
            </Paper>
            <Paper elevation={0} onClick={() => setOnboardingType('Individual')} sx={{ p: 2, borderRadius: '12px', border: `2px solid ${onboardingType === 'Individual' ? P : BORDER}`, bgcolor: onboardingType === 'Individual' ? `${P}05` : '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 2 }}>
              <PersonAddIcon sx={{ color: onboardingType === 'Individual' ? P : '#94a3b8' }} />
              <Typography sx={{ fontWeight: 700, fontFamily: '"Poppins",sans-serif', color: onboardingType === 'Individual' ? P : '#475569' }}>Individual</Typography>
            </Paper>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 2, pt: 0 }}>
          <Button onClick={() => setNewOnboardingDialog(false)} sx={{ textTransform: 'none', fontWeight: 600, color: '#64748b' }}>Cancel</Button>
          <Button onClick={() => { setNewOnboardingDialog(false); window.open(`/super-admin/new-onboarding?type=${onboardingType.toLowerCase()}`, '_blank'); }} variant="contained" sx={{ bgcolor: P, textTransform: 'none', fontWeight: 700, borderRadius: 2 }}>Continue</Button>
        </DialogActions>
      </Dialog>

      {/* Approve Dialog */}
      {dialog?.type === 'approve' && (
        <Dialog open onClose={() => setDialog(null)} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
          <DialogTitle sx={{ fontWeight: 800, fontSize: 15, color: '#059669', fontFamily: '"Poppins",sans-serif' }}>Approve Onboarding</DialogTitle>
          <DialogContent><Alert severity="success" sx={{ borderRadius: '10px', fontSize: 13 }}>Approve onboarding for <b>{dialog.rec.name}</b>?</Alert></DialogContent>
          <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
            <Button onClick={() => setDialog(null)} variant="outlined" sx={{ borderRadius: '10px', textTransform: 'none', fontWeight: 600 }}>Cancel</Button>
            <Button onClick={() => { setToast(`${dialog.rec.id} approved`); setDialog(null); }} variant="contained" sx={{ bgcolor: '#059669', borderRadius: '10px', textTransform: 'none', fontWeight: 700 }}>Confirm Approve</Button>
          </DialogActions>
        </Dialog>
      )}

      {/* Reject Dialog */}
      {dialog?.type === 'reject' && (
        <Dialog open onClose={() => setDialog(null)} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
          <DialogTitle sx={{ fontWeight: 800, fontSize: 15, color: '#ef4444', fontFamily: '"Poppins",sans-serif' }}>Reject Onboarding</DialogTitle>
          <DialogContent>
            <Alert severity="error" sx={{ borderRadius: '10px', fontSize: 13, mb: 2 }}>Reject onboarding for <b>{dialog.rec.name}</b>?</Alert>
            <TextField fullWidth multiline rows={3} size="small" placeholder="Reason for rejection..." value={remark} onChange={(e) => setRemark(e.target.value)} />
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
            <Button onClick={() => setDialog(null)} variant="outlined" sx={{ borderRadius: '10px', textTransform: 'none', fontWeight: 600 }}>Cancel</Button>
            <Button disabled={!remark.trim()} onClick={() => { setToast(`${dialog.rec.id} rejected`); setDialog(null); }} variant="contained" sx={{ bgcolor: '#ef4444', borderRadius: '10px', textTransform: 'none', fontWeight: 700 }}>Confirm Reject</Button>
          </DialogActions>
        </Dialog>
      )}

      {/* Request Changes Dialog */}
      {dialog?.type === 'request' && (
        <Dialog open onClose={() => setDialog(null)} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
          <DialogTitle sx={{ fontWeight: 800, fontSize: 15, color: '#f59e0b', fontFamily: '"Poppins",sans-serif' }}>Request Changes</DialogTitle>
          <DialogContent>
            <Alert severity="warning" sx={{ borderRadius: '10px', fontSize: 13, mb: 2 }}>Request changes from <b>{dialog.rec.name}</b></Alert>
            <TextField fullWidth multiline rows={3} size="small" placeholder="What needs to be corrected..." value={remark} onChange={(e) => setRemark(e.target.value)} />
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
            <Button onClick={() => setDialog(null)} variant="outlined" sx={{ borderRadius: '10px', textTransform: 'none', fontWeight: 600 }}>Cancel</Button>
            <Button disabled={!remark.trim()} onClick={() => { setToast('Change request sent'); setDialog(null); }} variant="contained" sx={{ bgcolor: '#f59e0b', borderRadius: '10px', textTransform: 'none', fontWeight: 700 }}>Send Request</Button>
          </DialogActions>
        </Dialog>
      )}

      <Snackbar open={!!toast} autoHideDuration={3000} onClose={() => setToast('')} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert severity="success" onClose={() => setToast('')} sx={{ borderRadius: '10px', fontFamily: '"Poppins",sans-serif', fontWeight: 600 }}>{toast}</Alert>
      </Snackbar>
    </Box>
  );
}
