import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, Chip, Tooltip, IconButton, Stack, Dialog, DialogTitle, DialogContent, DialogActions, Button, Alert, Snackbar, TextField } from '@mui/material';
import { MaterialReactTable, useMaterialReactTable } from 'material-react-table';
import {
    Visibility as VisibilityIcon,
    FileDownload as FileDownloadIcon,
    Email as EmailIcon,
    PauseCircle as HoldIcon,
    CheckCircle as ApproveIcon,
    AccountBalanceWallet as AccountBalanceWalletIcon,
    ReceiptLong as ReceiptLongIcon,
} from '@mui/icons-material';
import { commissionList, COMM_STATUS_META } from '../../Bank/mockData/commission';
import SuperAdminPageHeader from '../../SuperAdmin/components/SuperAdminPageHeader';
import { getModuleFromRole, getModuleColors, getModuleDisplayName } from '../../../los/agencyUtils';
import { getUser } from '../../../los/rbac';

const P = '#0d4689';
const fmt = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

function StatusBadge({ status }) {
    const m = COMM_STATUS_META[status] || { bg: '#f1f5f9', color: '#475569', border: '#e2e8f0' };
    return <Chip label={status} size="small" sx={{ bgcolor: m.bg, color: m.color, border: `1px solid ${m.border}`, fontWeight: 700, fontSize: '0.65rem', height: 20, borderRadius: 1 }} />;
}

export default function AgencyManagerPayout() {
    const user = getUser();
    const managerModule = getModuleFromRole(user?.roleKey);
    const navigate = useNavigate();
    const [dialog, setDialog] = useState(null);
    const [toast, setToast] = useState('');
    const [reason, setReason] = useState('');

    const handleAction = (type, comm = null) => {
        setReason('');
        setDialog({ type, comm });
    };
    const closeDialog = () => setDialog(null);

    const columns = useMemo(() => [
        {
            id: 'id', header: 'COMM ID', size: 100,
            accessorFn: (r) => r.id,
            Cell: ({ row }) => <Typography variant="body2" sx={{ fontFamily: '"Poppins",sans-serif', fontWeight: 600, color: P, fontSize: '12px' }}>{row.original.id}</Typography>,
        },
        {
            id: 'appId', header: 'APP ID', size: 95,
            accessorFn: (r) => r.appId,
            Cell: ({ row }) => <Typography variant="body2" sx={{ fontFamily: '"Poppins",sans-serif', fontWeight: 600, fontSize: '12px', color: '#1e40af' }}>{row.original.appId}</Typography>,
        },
        {
            id: 'partner', header: 'PARTNER', size: 160,
            accessorFn: (r) => r.partner,
            filterVariant: 'select',
            filterSelectOptions: [...new Set(commissionList.map(c => c.partner))],
            Cell: ({ row }) => <Typography sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 12, fontWeight: 600, color: '#111827' }}>{row.original.partner}</Typography>,
        },
        {
            id: 'product', header: 'PRODUCT', size: 120,
            accessorFn: (r) => r.product,
            filterVariant: 'select',
            filterSelectOptions: ['Home Loan', 'LAP', 'Business Loan', 'Personal Loan'],
            Cell: ({ row }) => <Typography sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 12, color: '#374151' }}>{row.original.product}</Typography>,
        },
        {
            id: 'disbursedAmt', header: 'DISBURSED AMOUNT', size: 145,
            accessorFn: (r) => r.disbursedAmt,
            Cell: ({ row }) => <Typography sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 12, fontWeight: 700 }}>{fmt(row.original.disbursedAmt)}</Typography>,
        },
        {
            id: 'payoutRule', header: 'PAYOUT RULE', size: 115,
            accessorFn: (r) => r.payoutRule,
            Cell: ({ row }) => <Chip label={row.original.payoutRule} size="small" sx={{ bgcolor: '#f1f5f9', color: '#374151', fontFamily: '"Poppins",sans-serif', fontSize: '11px', fontWeight: 600, height: 20, borderRadius: 1 }} />,
        },
        {
            id: 'commissionAmt', header: 'COMMISSION', size: 115,
            accessorFn: (r) => r.commissionAmt,
            Cell: ({ row }) => <Typography sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 12, fontWeight: 700, color: '#059669' }}>{fmt(row.original.commissionAmt)}</Typography>,
        },
        {
            id: 'clawbackAdj', header: 'CLAWBACK ADJ.', size: 120,
            accessorFn: (r) => r.clawbackAdj,
            Cell: ({ row }) => {
                const val = row.original.clawbackAdj;
                return <Typography sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 12, fontWeight: 600, color: val > 0 ? '#dc2626' : '#94a3b8' }}>{val > 0 ? `-${fmt(val)}` : '—'}</Typography>;
            },
        },
        {
            id: 'payableAmt', header: 'PAYABLE AMT', size: 120,
            accessorFn: (r) => r.payableAmt,
            Cell: ({ row }) => <Typography sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 12, fontWeight: 700, color: P }}>{fmt(row.original.payableAmt)}</Typography>,
        },
        {
            id: 'status', header: 'STATUS', size: 110,
            accessorFn: (r) => r.status,
            filterVariant: 'select',
            filterSelectOptions: ['Calculated', 'On Hold', 'Approved', 'Paid'],
            Cell: ({ row }) => <StatusBadge status={row.original.status} />,
        },
        {
            id: 'actions', header: 'ACTIONS', size: 150,
            enableSorting: false, enableColumnFilter: false,
            Cell: ({ row }) => {
                const comm = row.original;
                const canApprove = comm.status === 'Calculated';
                const canHold = comm.status === 'Calculated';
                return (
                    <Box sx={{ display: 'flex', gap: 0.4, alignItems: 'center' }} onClick={(e) => e.stopPropagation()}>
                        <Tooltip title="View Details">
                            <IconButton size="small" sx={{ color: P, '&:hover': { bgcolor: `${P}10` } }} onClick={() => navigate(`/${managerModule.toLowerCase()}/manager/payout/${comm.id}`)}>
                                <VisibilityIcon sx={{ fontSize: 17 }} />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title={canApprove ? 'Approve Commission' : `Status: ${comm.status}`}>
                            <span>
                                <IconButton size="small" disabled={!canApprove} onClick={(e) => { e.stopPropagation(); handleAction('approve', comm); }} sx={{ color: canApprove ? '#059669' : '#d1d5db', '&:hover': { bgcolor: '#dcfce7' }, '&.Mui-disabled': { color: '#d1d5db' } }}>
                                    <ApproveIcon sx={{ fontSize: 17 }} />
                                </IconButton>
                            </span>
                        </Tooltip>
                        <Tooltip title={canHold ? 'Put on Hold' : 'Cannot Hold'}>
                            <span>
                                <IconButton size="small" disabled={!canHold} onClick={(e) => { e.stopPropagation(); handleAction('hold', comm); }} sx={{ color: canHold ? '#d97706' : '#d1d5db', '&:hover': { bgcolor: '#fef3c7' }, '&.Mui-disabled': { color: '#d1d5db' } }}>
                                    <HoldIcon sx={{ fontSize: 17 }} />
                                </IconButton>
                            </span>
                        </Tooltip>
                        <Tooltip title="Export MIS">
                            <IconButton size="small" onClick={(e) => { e.stopPropagation(); handleAction('export', comm); }} sx={{ color: '#6366f1', '&:hover': { bgcolor: '#eef2ff' } }}>
                                <FileDownloadIcon sx={{ fontSize: 17 }} />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title="Email MIS to Partner">
                            <IconButton size="small" onClick={(e) => { e.stopPropagation(); handleAction('email', comm); }} sx={{ color: '#64748b', '&:hover': { bgcolor: '#f1f5f9' } }}>
                                <EmailIcon sx={{ fontSize: 17 }} />
                            </IconButton>
                        </Tooltip>
                    </Box>
                );
            },
        },
    ], [navigate, managerModule]);

    const table = useMaterialReactTable({
        columns,
        data: useMemo(() => commissionList, []),
        getRowId: (row) => row.id,
        enableRowSelection: true,
        enableColumnFilters: true,
        enablePagination: true,
        enableGlobalFilter: true,
        enableHiding: true,
        enableDensityToggle: false,
        enableFullScreenToggle: false,
        enableColumnActions: false,
        enableStickyHeader: true,
        layoutMode: 'grid',
        initialState: { density: 'compact', pagination: { pageIndex: 0, pageSize: 10 }, showColumnFilters: false },
        muiTableContainerProps: {
            sx: {
                height: 'calc(100vh - 300px)', maxHeight: 'calc(100vh - 300px)',
                '&::-webkit-scrollbar': { width: '7px', height: '7px' },
                '&::-webkit-scrollbar-track': { background: '#f1f5f9' },
                '&::-webkit-scrollbar-thumb': { background: '#cbd5e1', borderRadius: '4px' },
                '&::-webkit-scrollbar-thumb:hover': { background: '#94a3b8' },
            },
        },
        muiTableProps: { sx: { tableLayout: 'fixed', width: '100%', minWidth: '1400px' } },
        renderTopToolbarCustomActions: () => (
            <Stack direction="row" spacing={1}>
                <Tooltip title="Export All MIS">
                    <IconButton size="small" onClick={() => handleAction('export_all')} sx={{ bgcolor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '6px', width: 36, height: 36, color: '#64748b', '&:hover': { bgcolor: '#ECFDF5', borderColor: '#059669', color: '#059669' } }}>
                        <FileDownloadIcon sx={{ fontSize: 18 }} />
                    </IconButton>
                </Tooltip>
                <Tooltip title="Email MIS to All Partners">
                    <IconButton size="small" onClick={() => handleAction('email_all')} sx={{ bgcolor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '6px', width: 36, height: 36, color: '#64748b', '&:hover': { bgcolor: '#ECFDF5', borderColor: '#059669', color: '#059669' } }}>
                        <EmailIcon sx={{ fontSize: 18 }} />
                    </IconButton>
                </Tooltip>
                <Tooltip title="Invoice Generator">
                    <IconButton size="small" onClick={() => window.open('/super-admin/invoice-generator', '_blank')} sx={{ bgcolor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '6px', width: 36, height: 36, color: '#10b981', '&:hover': { bgcolor: '#ECFDF5', borderColor: '#059669', color: '#059669' } }}>
                        <ReceiptLongIcon sx={{ fontSize: 18 }} />
                    </IconButton>
                </Tooltip>
            </Stack>
        ),
        muiTablePaperProps: { elevation: 0, sx: { boxShadow: 'none', border: 'none', borderRadius: '0px' } },
        muiTopToolbarProps: { sx: { bgcolor: 'white', borderBottom: '1px solid #e2e8f0', minHeight: '48px', p: '8px 16px' } },
        muiTableHeadCellProps: {
            sx: {
                bgcolor: '#ffffff', color: '#475569', fontFamily: '"Poppins", sans-serif',
                fontSize: '10px', fontWeight: 700, borderBottom: '2px solid #e2e8f0',
                py: '8px', px: '8px', textTransform: 'uppercase', letterSpacing: '0.3px',
                position: 'sticky', top: 0, backgroundColor: '#ffffff !important',
                whiteSpace: 'normal', wordWrap: 'break-word', lineHeight: 1.3,
            },
        },
        muiTableBodyCellProps: {
            sx: { borderBottom: '1px solid #f1f5f9', fontFamily: '"Poppins", sans-serif', fontSize: '12px', py: '8px', px: '8px' },
        },
        muiTableBodyRowProps: { sx: { '&:hover': { bgcolor: '#f8fafc' } } },
    });

    return (
        <Box sx={{ bgcolor: '#f8fafc', minHeight: '100vh' }}>
            <SuperAdminPageHeader 
                title="Commission Payouts" 
                subtitle="File-level commission tracking as per payout agreements" 
                icon={<AccountBalanceWalletIcon />}
                breadcrumbs={[
                    { label: 'Agency Manager' },
                    { label: 'Payout' }
                ]}
            />
            <Box sx={{ mx: 3, mt: 2, bgcolor: 'white', border: '1px solid #e2e8f0', borderRadius: 2, overflow: 'hidden' }}>
                <MaterialReactTable table={table} />
            </Box>

            {/* Dialogs */}
            {dialog && dialog.type === 'approve' && (
                <Dialog open onClose={closeDialog} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
                    <DialogTitle sx={{ fontWeight: 800, fontSize: 16, color: '#059669', fontFamily: '"Poppins", sans-serif' }}>Approve Commission</DialogTitle>
                    <DialogContent>
                        <Alert severity="success" sx={{ borderRadius: '10px', fontSize: 13 }}>Approve commission payout of <b>{fmt(dialog.comm?.payableAmt)}</b> for <b>{dialog.comm?.partner}</b>. This will push it to the Invoicing flow.</Alert>
                    </DialogContent>
                    <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
                        <Button onClick={closeDialog} variant="outlined" sx={{ borderRadius: '10px', textTransform: 'none', fontWeight: 600 }}>Cancel</Button>
                        <Button onClick={() => { setToast(`Commission ${dialog.comm?.id} approved`); closeDialog(); }} variant="contained" sx={{ bgcolor: '#059669', color: '#fff', borderRadius: '10px', textTransform: 'none', fontWeight: 700, boxShadow: 'none' }}>Confirm Approve</Button>
                    </DialogActions>
                </Dialog>
            )}

            {dialog && dialog.type === 'hold' && (
                <Dialog open onClose={closeDialog} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
                    <DialogTitle sx={{ fontWeight: 800, fontSize: 16, color: '#d97706', fontFamily: '"Poppins", sans-serif' }}>Put Commission on Hold</DialogTitle>
                    <DialogContent>
                        <Alert severity="warning" sx={{ borderRadius: '10px', fontSize: 13, mb: 2 }}>Hold commission payout for <b>{dialog.comm?.partner}</b>. They will not be able to invoice this amount.</Alert>
                        <TextField fullWidth multiline rows={3} size="small" placeholder="Reason for hold..." value={reason} onChange={(e) => setReason(e.target.value)} sx={{ '& .MuiInputBase-input': { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} />
                    </DialogContent>
                    <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
                        <Button onClick={closeDialog} variant="outlined" sx={{ borderRadius: '10px', textTransform: 'none', fontWeight: 600 }}>Cancel</Button>
                        <Button disabled={!reason.trim()} onClick={() => { setToast(`Commission ${dialog.comm?.id} put on hold`); closeDialog(); }} variant="contained" sx={{ bgcolor: '#d97706', color: '#fff', borderRadius: '10px', textTransform: 'none', fontWeight: 700, boxShadow: 'none' }}>Confirm Hold</Button>
                    </DialogActions>
                </Dialog>
            )}

            {dialog && (dialog.type === 'export' || dialog.type === 'export_all') && (
                <Dialog open onClose={closeDialog} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
                    <DialogTitle sx={{ fontWeight: 800, fontSize: 16, color: '#6366f1', fontFamily: '"Poppins", sans-serif' }}>Export MIS</DialogTitle>
                    <DialogContent>
                        <Alert severity="info" sx={{ borderRadius: '10px', fontSize: 13 }}>
                            Generate and download the Commission MIS report {dialog.comm ? `for ${dialog.comm.partner}` : 'for all partners'}.
                        </Alert>
                    </DialogContent>
                    <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
                        <Button onClick={closeDialog} variant="outlined" sx={{ borderRadius: '10px', textTransform: 'none', fontWeight: 600 }}>Cancel</Button>
                        <Button onClick={() => { setToast(`MIS Export started`); closeDialog(); }} variant="contained" sx={{ bgcolor: '#6366f1', color: '#fff', borderRadius: '10px', textTransform: 'none', fontWeight: 700, boxShadow: 'none' }}>Download Report</Button>
                    </DialogActions>
                </Dialog>
            )}

            {dialog && (dialog.type === 'email' || dialog.type === 'email_all') && (
                <Dialog open onClose={closeDialog} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
                    <DialogTitle sx={{ fontWeight: 800, fontSize: 16, color: P, fontFamily: '"Poppins", sans-serif' }}>Email MIS to Partner</DialogTitle>
                    <DialogContent>
                        <Alert severity="success" sx={{ borderRadius: '10px', fontSize: 13 }}>
                            Send the Commission MIS report via email to {dialog.comm ? `the registered email of ${dialog.comm.partner}` : 'the registered emails of all partners'}.
                        </Alert>
                    </DialogContent>
                    <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
                        <Button onClick={closeDialog} variant="outlined" sx={{ borderRadius: '10px', textTransform: 'none', fontWeight: 600 }}>Cancel</Button>
                        <Button onClick={() => { setToast(`MIS Email dispatched`); closeDialog(); }} variant="contained" sx={{ bgcolor: P, color: '#fff', borderRadius: '10px', textTransform: 'none', fontWeight: 700, boxShadow: 'none' }}>Send Email</Button>
                    </DialogActions>
                </Dialog>
            )}

            <Snackbar open={!!toast} autoHideDuration={3000} onClose={() => setToast('')} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
                <Alert severity="success" onClose={() => setToast('')} sx={{ borderRadius: '10px', fontFamily: '"Poppins",sans-serif', fontWeight: 600 }}>{toast}</Alert>
            </Snackbar>
        </Box>
    );
}
