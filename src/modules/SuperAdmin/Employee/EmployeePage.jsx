import { useMemo, useState } from 'react';
import {
  Box,
  Chip,
  Stack,
  Typography,
  IconButton,
  Tooltip,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Snackbar,
  Alert
} from '@mui/material';
import { MaterialReactTable, useMaterialReactTable } from 'material-react-table';
import { useNavigate } from 'react-router-dom';
import VisibilityIcon from '@mui/icons-material/Visibility';
import WorkIcon from '@mui/icons-material/Work';
import SecurityIcon from '@mui/icons-material/Security';
import AssignmentIcon from '@mui/icons-material/Assignment';
import GroupsIcon from '@mui/icons-material/Groups';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import EditIcon from '@mui/icons-material/Edit';
import KpiCard from '../../../Layouts/dashboard/KpiCard';
import SuperAdminPageHeader from '../components/SuperAdminPageHeader';

const P = '#0d4689';

const employees = [
  {
    id: 'EMP-001',
    name: 'Amit Legal',
    agency: 'Legal Verify Pro',
    agencyCode: 'AGN-LV-001',
    role: 'Legal Agent',
    department: 'Legal',
    serviceModule: 'Legal Opinion',
    reportingManager: 'Ramesh Sharma',
    casesVisible: 'Own assigned cases only',
    access: ['Legal Opinion', 'Title Verification'],
    verificationStatus: 'Verified',
    loginStatus: 'Sent',
    status: 'Active'
  },
  {
    id: 'EMP-002',
    name: 'Riya Field',
    agency: 'Field Verify Solutions',
    agencyCode: 'AGN-FV-002',
    role: 'FI Agent',
    department: 'Field Visit',
    serviceModule: 'FI',
    reportingManager: 'Vikram Singh',
    casesVisible: 'Own assigned cases only',
    access: ['Residence FI', 'Office FI', 'Business FI'],
    verificationStatus: 'Pending',
    loginStatus: 'Draft',
    status: 'Verification Pending'
  },
  {
    id: 'EMP-003',
    name: 'Karan Valuer',
    agency: 'Property Valuers Ltd',
    agencyCode: 'AGN-PV-003',
    role: 'Valuation Agent',
    department: 'Valuation',
    serviceModule: 'Valuation',
    reportingManager: 'Neha Gupta',
    casesVisible: 'Own assigned cases only',
    access: ['Property Valuation'],
    verificationStatus: 'Verified',
    loginStatus: 'Sent',
    status: 'Active'
  },
  {
    id: 'EMP-004',
    name: 'Rohit Manager',
    agency: 'Document Verify Pro',
    agencyCode: 'AGN-DV-004',
    role: 'Agency Manager',
    department: 'Operations',
    serviceModule: 'FCU, FI',
    reportingManager: 'Super Admin',
    casesVisible: 'Agency cases',
    access: ['Team Management', 'QC Review'],
    verificationStatus: 'Verified',
    loginStatus: 'Sent',
    status: 'Active'
  }
];

export default function EmployeePage() {
  const navigate = useNavigate();
  const [rowSelection, setRowSelection] = useState({});
  const [editDialog, setEditDialog] = useState(null);
  const [accessDialog, setAccessDialog] = useState(null);
  const [toast, setToast] = useState('');

  const columns = useMemo(() => [
    { id: 'id', accessorKey: 'id', header: 'EMPLOYEE ID', size: 120,
      Cell: ({ row }) => <Typography sx={{ fontWeight: 700, fontSize: 12, color: P, fontFamily: '"Poppins",sans-serif', cursor: 'pointer' }} onClick={() => navigate(`/super-admin/employee/${row.original.id}`)}>{row.original.id}</Typography> },
    {
      id: 'name',
      accessorKey: 'name',
      header: 'EMPLOYEE NAME',
      size: 160,
      Cell: ({ row }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif', fontWeight: 600, color: '#1e293b' }}>{row.original.name}</Typography>
    },
    { id: 'agency', accessorKey: 'agency', header: 'AGENCY', size: 160,
      Cell: ({ row }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif' }}>{row.original.agency}</Typography> },
    { id: 'agencyCode', accessorKey: 'agencyCode', header: 'AGENCY CODE', size: 130,
      Cell: ({ row }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif' }}>{row.original.agencyCode}</Typography> },
    { id: 'role', accessorKey: 'role', header: 'ROLE', size: 140,
      Cell: ({ row }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif', fontWeight: 600 }}>{row.original.role}</Typography> },
    {
      id: 'department',
      accessorKey: 'department',
      header: 'DEPARTMENT',
      size: 130,
      Cell: ({ cell }) => <Chip label={cell.getValue()} size="small" sx={{ bgcolor: '#DBEAFE', color: '#0D4689', fontWeight: 900, fontFamily: '"Poppins",sans-serif' }} />
    },
    { id: 'serviceModule', accessorKey: 'serviceModule', header: 'SERVICE MODULE', size: 140,
      Cell: ({ row }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif' }}>{row.original.serviceModule}</Typography> },
    { id: 'reportingManager', accessorKey: 'reportingManager', header: 'REPORTING MANAGER', size: 160,
      Cell: ({ row }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif' }}>{row.original.reportingManager}</Typography> },
    { id: 'casesVisible', accessorKey: 'casesVisible', header: 'CASE VISIBILITY', size: 180,
      Cell: ({ row }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif' }}>{row.original.casesVisible}</Typography> },
    {
      id: 'access',
      accessorKey: 'access',
      header: 'ALLOWED WORK',
      size: 200,
      Cell: ({ cell }) => (
        <Stack direction="row" spacing={0.5} flexWrap="wrap">
          {cell.getValue().map((item) => (
            <Chip key={item} label={item} size="small" sx={{ fontWeight: 700, mb: 0.5, fontFamily: '"Poppins",sans-serif', fontSize: 11 }} />
          ))}
        </Stack>
      )
    },
    {
      id: 'verificationStatus',
      accessorKey: 'verificationStatus',
      header: 'VERIFICATION STATUS',
      size: 150,
      Cell: ({ cell }) => (
        <Chip
          label={cell.getValue()}
          size="small"
          sx={{
            bgcolor: cell.getValue() === 'Verified' ? '#D1FAE5' : '#FEF3C7',
            color: cell.getValue() === 'Verified' ? '#059669' : '#D97706',
            fontWeight: 800,
            fontFamily: '"Poppins",sans-serif',
            fontSize: 11
          }}
        />
      )
    },
    {
      id: 'loginStatus',
      accessorKey: 'loginStatus',
      header: 'LOGIN STATUS',
      size: 120,
      Cell: ({ row }) => <Typography sx={{ fontSize: 12, fontFamily: '"Poppins",sans-serif' }}>{row.original.loginStatus}</Typography>
    },
    {
      id: 'status',
      accessorKey: 'status',
      header: 'STATUS',
      size: 140,
      Cell: ({ cell }) => {
        const val = cell.getValue();
        let bg = '#F1F5F9', color = '#64748B';
        if (val === 'Active') { bg = '#D1FAE5'; color = '#059669'; }
        else if (val.includes('Pending')) { bg = '#FEF3C7'; color = '#D97706'; }
        return (
          <Chip
            label={val}
            size="small"
            sx={{ bgcolor: bg, color, fontWeight: 800, fontFamily: '"Poppins",sans-serif', fontSize: 11 }}
          />
        );
      }
    },
    {
      id: 'actions',
      accessorKey: 'actions',
      header: 'ACTIONS',
      enableSorting: false,
      size: 140,
      Cell: ({ row }) => (
        <Stack direction="row" spacing={0.5}>
          <Tooltip title="View Details">
            <IconButton size="small" onClick={() => navigate(`/super-admin/employee/${row.original.id}`)} sx={{ color: P }}>
              <VisibilityIcon sx={{ fontSize: 16 }} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Edit Employee">
            <IconButton size="small" onClick={() => setEditDialog(row.original)} sx={{ color: P }}>
              <EditIcon sx={{ fontSize: 16 }} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Change Access">
            <IconButton size="small" onClick={() => setAccessDialog(row.original)} sx={{ color: P }}>
              <SecurityIcon sx={{ fontSize: 16 }} />
            </IconButton>
          </Tooltip>
        </Stack>
      )
    }
  ], [navigate]);

  const table = useMaterialReactTable({
    columns, data: employees, getRowId: (r) => r.id,
    enableRowSelection: true, enableColumnFilters: true, enablePagination: true,
    enableGlobalFilter: true, enableHiding: true, enableDensityToggle: false,
    enableFullScreenToggle: false, enableColumnActions: false, enableStickyHeader: true,
    layoutMode: 'grid',
    positionActionsColumn: 'last',
    onRowSelectionChange: setRowSelection,
    state: { rowSelection },
    renderTopToolbarCustomActions: () => (
      <Tooltip title="Add Employee">
        <IconButton onClick={() => window.open('/super-admin/employee/add', '_blank')} sx={{ border: '1px solid #e2e8f0', borderRadius: 2, color: P }}>
          <PersonAddIcon fontSize="small" />
        </IconButton>
      </Tooltip>
    ),
    initialState: { density: 'compact', pagination: { pageIndex: 0, pageSize: 10 }, showColumnFilters: false },
    muiTableContainerProps: { sx: { height: 'calc(100vh - 340px)', '&::-webkit-scrollbar': { width: 6, height: 6 }, '&::-webkit-scrollbar-thumb': { background: '#cbd5e1', borderRadius: 4 } } },
    muiTablePaperProps: { elevation: 0, sx: { boxShadow: 'none', border: 'none', borderRadius: 0 } },
    muiTopToolbarProps: { sx: { bgcolor: 'white', borderBottom: '1px solid #e2e8f0', minHeight: 48, p: '8px 16px' } },
    muiTableHeadCellProps: { sx: { bgcolor: '#fff', color: '#475569', fontFamily: '"Poppins",sans-serif', fontSize: '10px', fontWeight: 700, borderBottom: '2px solid #e2e8f0', py: '8px', px: '8px', textTransform: 'uppercase', letterSpacing: '0.3px' } },
    muiTableBodyCellProps: { sx: { borderBottom: '1px solid #f1f5f9', fontFamily: '"Poppins",sans-serif', fontSize: 12, py: '8px', px: '8px' } },
    muiTableBodyRowProps: { sx: { '&:hover': { bgcolor: '#f8fafc', cursor: 'pointer' } } },
  });

  return (
    <Box sx={{ bgcolor: '#F8FAFC', minHeight: '100vh' }}>
      <SuperAdminPageHeader
        title="Employee Management"
        subtitle="Department-wise employee visibility for legal, field visit, valuation, FCU, and PD operations"
        icon={<GroupsIcon />}
        breadcrumbs={[{ label: 'Super Admin' }, { label: 'Employee Management' }]}
      />

      <Box sx={{ px: 4, pt: 3 }}>
        <Box sx={{ bgcolor: 'white', border: '1px solid #e2e8f0', borderRadius: 2, overflow: 'hidden' }}>
          <MaterialReactTable table={table} />
        </Box>
      </Box>

      {/* Edit Employee Dialog */}
      <Dialog open={!!editDialog} onClose={() => setEditDialog(null)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
        <DialogTitle sx={{ fontWeight: 800, fontSize: 16, color: P, fontFamily: '"Poppins",sans-serif', borderBottom: '1px solid #e2e8f0' }}>Edit Employee Details</DialogTitle>
        <DialogContent sx={{ p: 3, pt: 5 }}>
          <Stack spacing={2.5}>
            <TextField label="Full Name" size="small" defaultValue={editDialog?.name || ''} fullWidth InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} />
            <TextField label="Email Address" size="small" defaultValue="" fullWidth InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} />
            <TextField label="Phone Number" size="small" defaultValue="" fullWidth InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 2, pt: 0 }}>
          <Button onClick={() => setEditDialog(null)} sx={{ textTransform: 'none', fontWeight: 600, color: '#64748b' }}>Cancel</Button>
          <Button onClick={() => { setEditDialog(null); setToast('Employee details updated'); }} variant="contained" sx={{ bgcolor: P, textTransform: 'none', fontWeight: 700, borderRadius: 2 }}>Save Changes</Button>
        </DialogActions>
      </Dialog>

      {/* Change Access Settings Dialog */}
      <Dialog open={!!accessDialog} onClose={() => setAccessDialog(null)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
        <DialogTitle sx={{ fontWeight: 800, fontSize: 16, color: P, fontFamily: '"Poppins",sans-serif', borderBottom: '1px solid #e2e8f0' }}>Change Access Settings</DialogTitle>
        <DialogContent sx={{ p: 3, pt: 5 }}>
          <Stack spacing={2.5}>
            <TextField select label="Department" size="small" defaultValue={accessDialog?.department || 'Legal'} fullWidth InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }}>
              {['Legal', 'Field Visit', 'Valuation', 'FCU', 'PD'].map(d => <MenuItem key={d} value={d} sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>{d}</MenuItem>)}
            </TextField>
            <TextField select label="System Role" size="small" defaultValue={accessDialog?.role || 'Legal Agent'} fullWidth InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }}>
              {['Legal Agent', 'FI Agent', 'FCU Manager', 'PD User', 'Agency Manager', 'Valuation Agent'].map(r => <MenuItem key={r} value={r} sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>{r}</MenuItem>)}
            </TextField>
            <TextField select label="Status" size="small" defaultValue={accessDialog?.status === 'Active' ? 'Active' : 'Inactive'} fullWidth InputProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }} InputLabelProps={{ sx: { fontFamily: '"Poppins",sans-serif', fontSize: 13 } }}>
              <MenuItem value="Active" sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>Active</MenuItem>
              <MenuItem value="Inactive" sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>Inactive</MenuItem>
              <MenuItem value="Suspended" sx={{ fontFamily: '"Poppins",sans-serif', fontSize: 13 }}>Suspended</MenuItem>
            </TextField>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 2, pt: 0 }}>
          <Button onClick={() => setAccessDialog(null)} sx={{ textTransform: 'none', fontWeight: 600, color: '#64748b' }}>Cancel</Button>
          <Button onClick={() => { setAccessDialog(null); setToast('Access settings updated'); }} variant="contained" sx={{ bgcolor: P, textTransform: 'none', fontWeight: 700, borderRadius: 2 }}>Update Access</Button>
        </DialogActions>
      </Dialog>

      <Snackbar open={!!toast} autoHideDuration={3000} onClose={() => setToast('')} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert severity="success" onClose={() => setToast('')} sx={{ borderRadius: '10px', fontFamily: '"Poppins",sans-serif', fontWeight: 600 }}>{toast}</Alert>
      </Snackbar>
    </Box>
  );
}

