import { useMemo, useState } from 'react';
import {
  Box,
  Chip,
  Stack,
  Typography,
  IconButton,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Alert,
  Snackbar,
  MenuItem,
  Button
} from '@mui/material';
import { MaterialReactTable, useMaterialReactTable } from 'material-react-table';
import { useNavigate } from 'react-router-dom';
import VisibilityIcon from '@mui/icons-material/Visibility';
import ReceiptIcon from '@mui/icons-material/Receipt';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import PauseCircleFilledIcon from '@mui/icons-material/PauseCircleFilled';
import SuperAdminPageHeader from '../components/SuperAdminPageHeader';

const P = '#0d4689';

const mockInvoices = [
  {
    id: 'INV-1001',
    invoiceNumber: 'LV-2024-001',
    agencyName: 'Legal Verify Pro',
    bank: 'HDFC Bank',
    product: 'Home Loan',
    verificationType: 'Legal Opinion',
    invoiceMonth: 'March 2024',
    totalCases: 45,
    grossAmount: '₹45,000',
    deductions: '₹0',
    gstTax: '₹8,100',
    netPayable: '₹53,100',
    status: 'Pending Approval',
    submittedDate: '2024-04-05',
    dueDate: '2024-04-20',
  },
  {
    id: 'INV-1002',
    invoiceNumber: 'FV-2024-042',
    agencyName: 'Field Verify Solutions',
    bank: 'ICICI Bank',
    product: 'Auto Loan',
    verificationType: 'Residence FI',
    invoiceMonth: 'March 2024',
    totalCases: 120,
    grossAmount: '₹36,000',
    deductions: '₹1,000',
    gstTax: '₹6,300',
    netPayable: '₹41,300',
    status: 'Approved',
    submittedDate: '2024-04-02',
    dueDate: '2024-04-17',
  },
  {
    id: 'INV-1003',
    invoiceNumber: 'PV-2024-015',
    agencyName: 'Property Valuers Ltd',
    bank: 'Axis Bank',
    product: 'LAP',
    verificationType: 'Property Valuation',
    invoiceMonth: 'February 2024',
    totalCases: 12,
    grossAmount: '₹60,000',
    deductions: '₹0',
    gstTax: '₹10,800',
    netPayable: '₹70,800',
    status: 'Paid',
    submittedDate: '2024-03-05',
    dueDate: '2024-03-20',
  },
  {
    id: 'INV-1004',
    invoiceNumber: 'LV-2024-002',
    agencyName: 'Legal Verify Pro',
    bank: 'SBI',
    product: 'Education Loan',
    verificationType: 'Title Search',
    invoiceMonth: 'March 2024',
    totalCases: 20,
    grossAmount: '₹20,000',
    deductions: '₹500',
    gstTax: '₹3,510',
    netPayable: '₹23,010',
    status: 'On Hold',
    submittedDate: '2024-04-08',
    dueDate: '2024-04-23',
  }
];

export default function InvoicePage() {
  const navigate = useNavigate();
  const [rowSelection, setRowSelection] = useState({});
  const [approveDialog, setApproveDialog] = useState(null);
  const [rejectDialog, setRejectDialog] = useState(null);
  const [holdDialog, setHoldDialog] = useState(null);
  const [toast, setToast] = useState('');

  const columns = useMemo(() => [
    { id: 'id', accessorKey: 'id', header: 'INVOICE ID', size: 120,
      Cell: ({ row }) => <Typography sx={{ fontWeight: 700, fontSize: 12, color: P, fontFamily: '"Poppins",sans-serif', cursor: 'pointer' }} onClick={() => navigate(`/super-admin/invoice/${row.original.id}`)}>{row.original.id}</Typography> },
    { id: 'invoiceNumber', accessorKey: 'invoiceNumber', header: 'INVOICE NUMBER', size: 140,
      Cell: ({ row }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif', fontWeight: 600 }}>{row.original.invoiceNumber}</Typography> },
    {
      id: 'agencyName',
      accessorKey: 'agencyName',
      header: 'AGENCY NAME',
      size: 180,
      Cell: ({ row }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif', fontWeight: 600, color: '#1e293b' }}>{row.original.agencyName}</Typography>
    },
    { id: 'bank', accessorKey: 'bank', header: 'BANK', size: 130,
      Cell: ({ row }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif' }}>{row.original.bank}</Typography> },
    { id: 'product', accessorKey: 'product', header: 'PRODUCT', size: 130,
      Cell: ({ row }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif' }}>{row.original.product}</Typography> },
    { id: 'verificationType', accessorKey: 'verificationType', header: 'VERIFICATION TYPE', size: 160,
      Cell: ({ row }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif' }}>{row.original.verificationType}</Typography> },
    { id: 'invoiceMonth', accessorKey: 'invoiceMonth', header: 'INVOICE MONTH', size: 140,
      Cell: ({ row }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif' }}>{row.original.invoiceMonth}</Typography> },
    { id: 'totalCases', accessorKey: 'totalCases', header: 'TOTAL CASES', size: 110,
      Cell: ({ row }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif', fontWeight: 600 }}>{row.original.totalCases}</Typography> },
    { id: 'grossAmount', accessorKey: 'grossAmount', header: 'GROSS AMOUNT', size: 130,
      Cell: ({ row }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif' }}>{row.original.grossAmount}</Typography> },
    { id: 'deductions', accessorKey: 'deductions', header: 'DEDUCTIONS', size: 120,
      Cell: ({ row }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif', color: '#DC2626' }}>{row.original.deductions}</Typography> },
    { id: 'gstTax', accessorKey: 'gstTax', header: 'GST/TAX', size: 120,
      Cell: ({ row }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif' }}>{row.original.gstTax}</Typography> },
    { id: 'netPayable', accessorKey: 'netPayable', header: 'NET PAYABLE', size: 130, 
      Cell: ({ row }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif', fontWeight: 700, color: '#059669' }}>{row.original.netPayable}</Typography> },
    {
      id: 'status',
      accessorKey: 'status',
      header: 'STATUS',
      size: 150,
      Cell: ({ cell }) => {
        const val = cell.getValue();
        let bg = '#F1F5F9', color = '#64748B';
        if (val === 'Approved' || val === 'Paid') { bg = '#D1FAE5'; color = '#059669'; }
        else if (val.includes('Pending') || val === 'On Hold') { bg = '#FEF3C7'; color = '#D97706'; }
        else if (val === 'Rejected' || val === 'Overdue') { bg = '#FEE2E2'; color = '#DC2626'; }
        return (
          <Chip
            label={val}
            size="small"
            sx={{ bgcolor: bg, color, fontWeight: 700, fontFamily: '"Poppins",sans-serif', fontSize: 11 }}
          />
        );
      }
    },
    { id: 'submittedDate', accessorKey: 'submittedDate', header: 'SUBMITTED', size: 120,
      Cell: ({ row }) => <Typography sx={{ fontSize: 11, fontFamily: '"Poppins",sans-serif', color: '#64748b' }}>{row.original.submittedDate}</Typography> },
    { id: 'dueDate', accessorKey: 'dueDate', header: 'DUE DATE', size: 120,
      Cell: ({ row }) => <Typography sx={{ fontSize: 11, fontFamily: '"Poppins",sans-serif', color: '#64748b' }}>{row.original.dueDate}</Typography> },
    {
      id: 'actions',
      accessorKey: 'actions',
      header: 'ACTIONS',
      enableSorting: false,
      size: 140,
      Cell: ({ row }) => (
        <Stack direction="row" spacing={0.5} alignItems="center" onClick={(e) => e.stopPropagation()}>
          <Tooltip title="View Details">
            <IconButton size="small" onClick={() => navigate(`/super-admin/invoice/${row.original.id}`)} sx={{ color: P }}>
              <VisibilityIcon sx={{ fontSize: 16 }} />
            </IconButton>
          </Tooltip>
          {row.original.status === 'Pending Approval' && (
            <>
              <Tooltip title="Approve">
                <IconButton size="small" sx={{ color: '#059669' }} onClick={() => setApproveDialog(row.original)}>
                  <CheckCircleIcon sx={{ fontSize: 16 }} />
                </IconButton>
              </Tooltip>
              <Tooltip title="Reject">
                <IconButton size="small" sx={{ color: '#ef4444' }} onClick={() => setRejectDialog(row.original)}>
                  <CancelIcon sx={{ fontSize: 16 }} />
                </IconButton>
              </Tooltip>
              <Tooltip title="Put On Hold">
                <IconButton size="small" sx={{ color: '#f59e0b' }} onClick={() => setHoldDialog(row.original)}>
                  <PauseCircleFilledIcon sx={{ fontSize: 16 }} />
                </IconButton>
              </Tooltip>
            </>
          )}
          {row.original.status === 'On Hold' && (
            <>
              <Tooltip title="Approve">
                <IconButton size="small" sx={{ color: '#059669' }} onClick={() => setApproveDialog(row.original)}>
                  <CheckCircleIcon sx={{ fontSize: 16 }} />
                </IconButton>
              </Tooltip>
              <Tooltip title="Reject">
                <IconButton size="small" sx={{ color: '#ef4444' }} onClick={() => setRejectDialog(row.original)}>
                  <CancelIcon sx={{ fontSize: 16 }} />
                </IconButton>
              </Tooltip>
            </>
          )}
        </Stack>
      )
    }
  ], [navigate]);

  const table = useMaterialReactTable({
    columns, data: mockInvoices, getRowId: (r) => r.id,
    enableRowSelection: true, enableColumnFilters: true, enablePagination: true,
    enableGlobalFilter: true, enableHiding: true, enableDensityToggle: false,
    enableFullScreenToggle: false, enableColumnActions: false, enableStickyHeader: true,
    layoutMode: 'grid',
    positionActionsColumn: 'last',
    onRowSelectionChange: setRowSelection,
    state: { rowSelection },
    initialState: { density: 'compact', pagination: { pageIndex: 0, pageSize: 10 }, showColumnFilters: false },
    muiTableContainerProps: { sx: { height: 'calc(100vh - 310px)', '&::-webkit-scrollbar': { width: 6, height: 6 }, '&::-webkit-scrollbar-thumb': { background: '#cbd5e1', borderRadius: 4 } } },
    muiTablePaperProps: { elevation: 0, sx: { boxShadow: 'none', border: 'none', borderRadius: 0 } },
    muiTopToolbarProps: { sx: { bgcolor: 'white', borderBottom: '1px solid #e2e8f0', minHeight: 48, p: '8px 16px' } },
    muiTableHeadCellProps: { sx: { bgcolor: '#fff', color: '#475569', fontFamily: '"Poppins",sans-serif', fontSize: '10px', fontWeight: 700, borderBottom: '2px solid #e2e8f0', py: '8px', px: '8px', textTransform: 'uppercase', letterSpacing: '0.3px' } },
    muiTableBodyCellProps: { sx: { borderBottom: '1px solid #f1f5f9', fontFamily: '"Poppins",sans-serif', fontSize: 12, py: '8px', px: '8px' } },
    muiTableBodyRowProps: { sx: { '&:hover': { bgcolor: '#f8fafc', cursor: 'pointer' } } },
  });

  return (
    <Box sx={{ bgcolor: '#F8FAFC', minHeight: '100vh' }}>
      <SuperAdminPageHeader
        title="Agency Invoices"
        subtitle="View, verify and approve agency payout invoices"
        icon={<ReceiptIcon />}
        breadcrumbs={[{ label: 'Super Admin' }, { label: 'Invoices' }]}
      />

      <Box sx={{ px: 4, pt: 3 }}>
        <Box sx={{ bgcolor: 'white', border: '1px solid #e2e8f0', borderRadius: 2, overflow: 'hidden' }}>
          <MaterialReactTable table={table} />
        </Box>
      </Box>

      {/* Approve Dialog */}
      <Dialog open={!!approveDialog} onClose={() => setApproveDialog(null)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
        <DialogTitle sx={{ fontWeight: 800, fontSize: 16, color: '#059669', fontFamily: '"Poppins",sans-serif', borderBottom: '1px solid #e2e8f0' }}>Approve Invoice</DialogTitle>
        <DialogContent sx={{ p: 3, pt: 4 }}>
          <Stack spacing={2.5}>
            <Alert severity="info" sx={{ borderRadius: '8px', fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>Approving invoice {approveDialog?.id} for {approveDialog?.agencyName}</Alert>
            <TextField label="Approved Amount" size="small" defaultValue={approveDialog?.netPayable || ''} fullWidth InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} />
            <TextField select label="Payment Priority" size="small" defaultValue="Normal" fullWidth InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }}>
              {['High', 'Normal', 'Low'].map(p => <MenuItem key={p} value={p} sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>{p}</MenuItem>)}
            </TextField>
            <TextField label="Expected Payment Date" type="date" size="small" defaultValue="2024-04-20" fullWidth InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 }, shrink: true }} />
            <TextField label="Approval Remarks" size="small" multiline rows={3} fullWidth InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 2, pt: 0 }}>
          <Button onClick={() => setApproveDialog(null)} sx={{ textTransform: 'none', fontWeight: 600, color: '#64748b' }}>Cancel</Button>
          <Button onClick={() => { setToast(`Invoice ${approveDialog?.id} Approved successfully`); setApproveDialog(null); }} variant="contained" sx={{ bgcolor: '#059669', textTransform: 'none', fontWeight: 700, borderRadius: 2 }}>Confirm Approval</Button>
        </DialogActions>
      </Dialog>

      {/* Reject Dialog */}
      <Dialog open={!!rejectDialog} onClose={() => setRejectDialog(null)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
        <DialogTitle sx={{ fontWeight: 800, fontSize: 16, color: '#DC2626', fontFamily: '"Poppins",sans-serif', borderBottom: '1px solid #e2e8f0' }}>Reject Invoice</DialogTitle>
        <DialogContent sx={{ p: 3, pt: 4 }}>
          <Stack spacing={2.5}>
            <Alert severity="error" sx={{ borderRadius: '8px', fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>Rejecting invoice {rejectDialog?.id} for {rejectDialog?.agencyName}</Alert>
            <TextField select label="Reason for Rejection" size="small" defaultValue="" fullWidth InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }}>
              {['Incorrect Amount', 'Invalid GST Details', 'Missing Documents', 'Other'].map(p => <MenuItem key={p} value={p} sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>{p}</MenuItem>)}
            </TextField>
            <TextField label="Required Correction" size="small" fullWidth InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} />
            <TextField label="Remarks" size="small" multiline rows={3} fullWidth InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 2, pt: 0 }}>
          <Button onClick={() => setRejectDialog(null)} sx={{ textTransform: 'none', fontWeight: 600, color: '#64748b' }}>Cancel</Button>
          <Button onClick={() => { setToast(`Invoice ${rejectDialog?.id} Rejected`); setRejectDialog(null); }} variant="contained" sx={{ bgcolor: '#DC2626', textTransform: 'none', fontWeight: 700, borderRadius: 2 }}>Confirm Rejection</Button>
        </DialogActions>
      </Dialog>

      {/* Hold Dialog */}
      <Dialog open={!!holdDialog} onClose={() => setHoldDialog(null)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
        <DialogTitle sx={{ fontWeight: 800, fontSize: 16, color: '#D97706', fontFamily: '"Poppins",sans-serif', borderBottom: '1px solid #e2e8f0' }}>Put Invoice On Hold</DialogTitle>
        <DialogContent sx={{ p: 3, pt: 4 }}>
          <Stack spacing={2.5}>
            <Alert severity="warning" sx={{ borderRadius: '8px', fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>Putting invoice {holdDialog?.id} for {holdDialog?.agencyName} on hold</Alert>
            <TextField select label="Hold Reason" size="small" defaultValue="" fullWidth InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }}>
              {['Pending Case Verification', 'Awaiting Tax Details', 'Rate Card Dispute', 'Other'].map(p => <MenuItem key={p} value={p} sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>{p}</MenuItem>)}
            </TextField>
            <TextField label="Review Date" type="date" size="small" fullWidth InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 }, shrink: true }} />
            <TextField label="Remarks" size="small" multiline rows={3} fullWidth InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 2, pt: 0 }}>
          <Button onClick={() => setHoldDialog(null)} sx={{ textTransform: 'none', fontWeight: 600, color: '#64748b' }}>Cancel</Button>
          <Button onClick={() => { setToast(`Invoice ${holdDialog?.id} Put On Hold`); setHoldDialog(null); }} variant="contained" sx={{ bgcolor: '#D97706', textTransform: 'none', fontWeight: 700, borderRadius: 2 }}>Confirm Hold</Button>
        </DialogActions>
      </Dialog>

      <Snackbar open={!!toast} autoHideDuration={3000} onClose={() => setToast('')} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert severity="success" onClose={() => setToast('')} sx={{ borderRadius: '10px', fontFamily: '"Poppins",sans-serif', fontWeight: 600 }}>{toast}</Alert>
      </Snackbar>
    </Box>
  );
}
