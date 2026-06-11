import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, Stack, Button, Tooltip, IconButton, Paper, Dialog, DialogTitle, DialogContent, DialogActions, Alert, Snackbar, TextField } from '@mui/material';
import { MaterialReactTable, useMaterialReactTable } from 'material-react-table';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import VisibilityIcon from '@mui/icons-material/Visibility';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PauseCircleIcon from '@mui/icons-material/PauseCircle';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import ReportProblemIcon from '@mui/icons-material/ReportProblem';
import EmailIcon from '@mui/icons-material/Email';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import SuperAdminPageHeader from '../components/SuperAdminPageHeader';
import StatusChip from '../components/StatusChip';
import { payoutList, PAYOUT_STATUS_META, fmt } from '../data/payoutMockData';

const P = '#0d4689';
const BG = '#f8fafc';
const BORDER = '#e2e8f0';

export default function PayoutManagement() {
  const navigate = useNavigate();
  const [dialog, setDialog] = useState(null);
  const [remark, setRemark] = useState('');
  const [toast, setToast] = useState('');

  const payoutColumns = useMemo(() => [
    { id: 'id', header: 'PAYOUT ID', size: 120, accessorKey: 'id', Cell: ({ row }) => <Typography sx={{ fontWeight: 700, fontSize: 12, color: P, fontFamily: '"Poppins",sans-serif' }}>{row.original.id}</Typography> },
    { id: 'appId', header: 'APP ID', size: 100, accessorKey: 'appId', Cell: ({ row }) => <Typography sx={{ fontSize: 12, color: '#1e40af', fontWeight: 600, fontFamily: '"Poppins",sans-serif' }}>{row.original.appId}</Typography> },
    { id: 'partner', header: 'PARTNER', size: 150, accessorKey: 'partner', Cell: ({ row }) => <Typography sx={{ fontSize: 12, fontWeight: 600, fontFamily: '"Poppins",sans-serif' }}>{row.original.partner}</Typography> },
    { id: 'disbursedAmt', header: 'DISBURSED AMOUNT', size: 120, accessorKey: 'disbursedAmt', Cell: ({ row }) => <Typography sx={{ fontSize: 12, fontWeight: 700, fontFamily: '"Poppins",sans-serif' }}>{fmt(row.original.disbursedAmt)}</Typography> },
    { id: 'payoutRule', header: 'PAYOUT RULE', size: 100, accessorKey: 'payoutRule', Cell: ({ row }) => <Typography sx={{ fontSize: 12, fontWeight: 600, color: '#059669', fontFamily: '"Poppins",sans-serif' }}>{row.original.payoutRule}</Typography> },
    { id: 'clawbackAdj', header: 'CLAWBACK AMOUNT', size: 130, accessorKey: 'clawbackAdj', Cell: ({ row }) => <Typography sx={{ fontSize: 12, fontWeight: 600, color: row.original.clawbackAdj < 0 ? '#ef4444' : '#94a3b8', fontFamily: '"Poppins",sans-serif' }}>{row.original.clawbackAdj < 0 ? fmt(row.original.clawbackAdj) : '—'}</Typography> },
    { id: 'payableAmt', header: 'PAYABLE AMT', size: 120, accessorKey: 'payableAmt', Cell: ({ row }) => <Typography sx={{ fontSize: 12, fontWeight: 800, color: P, fontFamily: '"Poppins",sans-serif' }}>{fmt(row.original.payableAmt)}</Typography> },
    { id: 'status', header: 'STATUS', size: 130, accessorKey: 'status', filterVariant: 'select', filterSelectOptions: Object.keys(PAYOUT_STATUS_META), Cell: ({ row }) => <StatusChip status={row.original.status} meta={PAYOUT_STATUS_META[row.original.status]} /> },
    {
      id: 'actions', header: 'ACTIONS', size: 180, enableSorting: false, enableColumnFilter: false,
      Cell: ({ row }) => {
        const p = row.original;
        const canApprove = ['Calculated', 'Under Review'].includes(p.status);
        return (
          <Stack direction="row" spacing={0.5} alignItems="center" onClick={(e) => e.stopPropagation()}>
            <Tooltip title="View Details"><IconButton size="small" sx={{ color: P }} onClick={() => navigate(`/super-admin/payout/${p.id}`)}><VisibilityIcon sx={{ fontSize: 16 }} /></IconButton></Tooltip>
            <Tooltip title={canApprove ? 'Approve Payout' : 'Cannot Approve'}><span><IconButton size="small" disabled={!canApprove} onClick={() => { setRemark(''); setDialog({ type: 'approve', payout: p }); }} sx={{ color: canApprove ? '#059669' : '#d1d5db', '&.Mui-disabled': { color: '#d1d5db' } }}><CheckCircleIcon sx={{ fontSize: 16 }} /></IconButton></span></Tooltip>
            <Tooltip title="Hold"><span><IconButton size="small" disabled={!canApprove} onClick={() => { setRemark(''); setDialog({ type: 'hold', payout: p }); }} sx={{ color: canApprove ? '#f59e0b' : '#d1d5db', '&.Mui-disabled': { color: '#d1d5db' } }}><PauseCircleIcon sx={{ fontSize: 16 }} /></IconButton></span></Tooltip>
            <Tooltip title="Mark Disputed"><IconButton size="small" onClick={() => { setRemark(''); setDialog({ type: 'dispute', payout: p }); }} sx={{ color: '#ef4444' }}><ReportProblemIcon sx={{ fontSize: 16 }} /></IconButton></Tooltip>
          </Stack>
        );
      },
    },
  ], [navigate]);

  const table = useMaterialReactTable({
    columns: payoutColumns, data: payoutList, getRowId: (r) => r.id,
    enableRowSelection: true, enableColumnFilters: true, enablePagination: true,
    enableGlobalFilter: true, enableHiding: true, enableDensityToggle: false,
    enableFullScreenToggle: false, enableColumnActions: false, enableStickyHeader: true, layoutMode: 'grid',
    initialState: { density: 'compact', pagination: { pageIndex: 0, pageSize: 10 } },
    renderTopToolbarCustomActions: () => (
      <Stack direction="row" spacing={1} alignItems="center">
        <Tooltip title="Invoice Generator">
          <IconButton onClick={() => window.open('/super-admin/invoice-generator', '_blank')} sx={{ border: '1px solid #e2e8f0', borderRadius: 2, color: P }}>
            <ReceiptLongIcon fontSize="small" />
          </IconButton>
        </Tooltip>
        <Tooltip title="Export MIS">
          <IconButton onClick={() => setDialog({ type: 'export' })} sx={{ border: '1px solid #e2e8f0', borderRadius: 2, color: '#6366f1' }}>
            <FileDownloadIcon fontSize="small" />
          </IconButton>
        </Tooltip>
        <Tooltip title="Email MIS to Partners">
          <IconButton onClick={() => setDialog({ type: 'email' })} sx={{ border: '1px solid #e2e8f0', borderRadius: 2, color: '#64748b' }}>
            <EmailIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Stack>
    ),
    muiTableContainerProps: { sx: { height: 'calc(100vh - 200px)', '&::-webkit-scrollbar': { width: 6, height: 6 }, '&::-webkit-scrollbar-thumb': { background: '#cbd5e1', borderRadius: 4 } } },
    muiTablePaperProps: { elevation: 0, sx: { boxShadow: 'none', border: 'none', borderRadius: 0 } },
    muiTopToolbarProps: { sx: { bgcolor: 'white', borderBottom: '1px solid #e2e8f0', minHeight: 48, p: '8px 16px' } },
    muiTableHeadCellProps: { sx: { bgcolor: '#fff', color: '#475569', fontFamily: '"Poppins",sans-serif', fontSize: '10px', fontWeight: 700, borderBottom: '2px solid #e2e8f0', py: '8px', px: '8px', textTransform: 'uppercase', letterSpacing: '0.3px' } },
    muiTableBodyCellProps: { sx: { borderBottom: '1px solid #f1f5f9', fontFamily: '"Poppins",sans-serif', fontSize: 12, py: '8px', px: '8px' } },
    muiTableBodyRowProps: { sx: { '&:hover': { bgcolor: '#f8fafc' } } },
  });

  return (
    <Box sx={{ bgcolor: BG, minHeight: '100vh' }}>
      <SuperAdminPageHeader
        title="Payout Management"
        subtitle="End-to-end payout calculation, approval, and settlement management"
        icon={<AccountBalanceWalletIcon />}
        breadcrumbs={[{ label: 'Super Admin' }, { label: 'Payout Management' }]}
      />

      <Box sx={{ px: 4, pt: 3 }}>
        <Box sx={{ bgcolor: 'white', border: '1px solid #e2e8f0', borderRadius: 2, overflow: 'hidden' }}>
          <MaterialReactTable table={table} />
        </Box>
      </Box>

      {/* Dialogs */}
      {dialog?.type === 'approve' && (
        <Dialog open onClose={() => setDialog(null)} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
          <DialogTitle sx={{ fontWeight: 800, fontSize: 15, color: '#059669', fontFamily: '"Poppins",sans-serif' }}>Approve Payout</DialogTitle>
          <DialogContent><Alert severity="success" sx={{ borderRadius: '10px', fontSize: 13 }}>Approve payout of <b>{fmt(dialog.payout?.payableAmt)}</b> for <b>{dialog.payout?.partner}</b>?</Alert></DialogContent>
          <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
            <Button onClick={() => setDialog(null)} variant="outlined" sx={{ borderRadius: '10px', textTransform: 'none', fontWeight: 600 }}>Cancel</Button>
            <Button onClick={() => { setToast(`${dialog.payout?.id} approved`); setDialog(null); }} variant="contained" sx={{ bgcolor: '#059669', borderRadius: '10px', textTransform: 'none', fontWeight: 700, boxShadow: 'none' }}>Confirm Approve</Button>
          </DialogActions>
        </Dialog>
      )}

      {dialog?.type === 'hold' && (
        <Dialog open onClose={() => setDialog(null)} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
          <DialogTitle sx={{ fontWeight: 800, fontSize: 15, color: '#f59e0b', fontFamily: '"Poppins",sans-serif' }}>Hold Payout</DialogTitle>
          <DialogContent>
            <Alert severity="warning" sx={{ borderRadius: '10px', fontSize: 13, mb: 2 }}>Hold payout for <b>{dialog.payout?.partner}</b>?</Alert>
            <TextField fullWidth multiline rows={2} size="small" placeholder="Reason for hold..." value={remark} onChange={(e) => setRemark(e.target.value)} />
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
            <Button onClick={() => setDialog(null)} variant="outlined" sx={{ borderRadius: '10px', textTransform: 'none', fontWeight: 600 }}>Cancel</Button>
            <Button disabled={!remark.trim()} onClick={() => { setToast(`${dialog.payout?.id} put on hold`); setDialog(null); }} variant="contained" sx={{ bgcolor: '#f59e0b', borderRadius: '10px', textTransform: 'none', fontWeight: 700, boxShadow: 'none' }}>Confirm Hold</Button>
          </DialogActions>
        </Dialog>
      )}

      {dialog?.type === 'dispute' && (
        <Dialog open onClose={() => setDialog(null)} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
          <DialogTitle sx={{ fontWeight: 800, fontSize: 15, color: '#ef4444', fontFamily: '"Poppins",sans-serif' }}>Mark as Disputed</DialogTitle>
          <DialogContent>
            <Alert severity="error" sx={{ borderRadius: '10px', fontSize: 13, mb: 2 }}>Mark payout <b>{dialog.payout?.id}</b> as disputed?</Alert>
            <TextField fullWidth multiline rows={2} size="small" placeholder="Describe the dispute..." value={remark} onChange={(e) => setRemark(e.target.value)} />
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
            <Button onClick={() => setDialog(null)} variant="outlined" sx={{ borderRadius: '10px', textTransform: 'none', fontWeight: 600 }}>Cancel</Button>
            <Button disabled={!remark.trim()} onClick={() => { setToast(`${dialog.payout?.id} marked disputed`); setDialog(null); }} variant="contained" sx={{ bgcolor: '#ef4444', borderRadius: '10px', textTransform: 'none', fontWeight: 700, boxShadow: 'none' }}>Confirm</Button>
          </DialogActions>
        </Dialog>
      )}

      {dialog?.type === 'export' && (
        <Dialog open onClose={() => setDialog(null)} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
            <DialogTitle sx={{ fontWeight: 800, fontSize: 16, color: '#6366f1', fontFamily: '"Poppins", sans-serif' }}>Export MIS</DialogTitle>
            <DialogContent>
                <Alert severity="info" sx={{ borderRadius: '10px', fontSize: 13 }}>
                    Generate and download the global Payout MIS report.
                </Alert>
            </DialogContent>
            <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
                <Button onClick={() => setDialog(null)} variant="outlined" sx={{ borderRadius: '10px', textTransform: 'none', fontWeight: 600 }}>Cancel</Button>
                <Button onClick={() => { setToast(`MIS Export started`); setDialog(null); }} variant="contained" sx={{ bgcolor: '#6366f1', color: '#fff', borderRadius: '10px', textTransform: 'none', fontWeight: 700, boxShadow: 'none' }}>Download Report</Button>
            </DialogActions>
        </Dialog>
      )}

      {dialog?.type === 'email' && (
        <Dialog open onClose={() => setDialog(null)} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
            <DialogTitle sx={{ fontWeight: 800, fontSize: 16, color: P, fontFamily: '"Poppins", sans-serif' }}>Email MIS to Partner</DialogTitle>
            <DialogContent>
                <Alert severity="success" sx={{ borderRadius: '10px', fontSize: 13 }}>
                    Send the global Payout MIS report via email to all registered partners.
                </Alert>
            </DialogContent>
            <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
                <Button onClick={() => setDialog(null)} variant="outlined" sx={{ borderRadius: '10px', textTransform: 'none', fontWeight: 600 }}>Cancel</Button>
                <Button onClick={() => { setToast(`MIS Email dispatched`); setDialog(null); }} variant="contained" sx={{ bgcolor: P, color: '#fff', borderRadius: '10px', textTransform: 'none', fontWeight: 700, boxShadow: 'none' }}>Send Email</Button>
            </DialogActions>
        </Dialog>
      )}



      <Snackbar open={!!toast} autoHideDuration={3000} onClose={() => setToast('')} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert severity="success" onClose={() => setToast('')} sx={{ borderRadius: '10px', fontFamily: '"Poppins",sans-serif', fontWeight: 600 }}>{toast}</Alert>
      </Snackbar>
    </Box>
  );
}
