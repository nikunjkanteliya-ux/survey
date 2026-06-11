import { useMemo, useState } from 'react';
import { Box, Typography, Stack, Button, Tooltip, IconButton, Dialog, DialogTitle, DialogContent, DialogActions, Alert, Snackbar, TextField, Avatar, Grid, Card, CardContent, FormControl, InputLabel, Select, MenuItem, Checkbox, FormControlLabel, Divider, Paper } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { MaterialReactTable, useMaterialReactTable } from 'material-react-table';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import VisibilityIcon from '@mui/icons-material/Visibility';
import EditIcon from '@mui/icons-material/Edit';
import BlockIcon from '@mui/icons-material/Block';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import SuperAdminPageHeader from '../components/SuperAdminPageHeader';
import StatusChip from '../components/StatusChip';
import ActionMenu from '../components/ActionMenu';
import KpiCard from '../../../Layouts/dashboard/KpiCard';

const P = '#0d4689';

const userList = [
  { id: 'USR-001', name: 'Ramesh Joshi', email: 'ramesh@fastcheck.com', mobile: '9876543210', role: 'Agency Manager', department: 'FI', stakeholder: 'AGENCY_MANAGER', agency: 'FastCheck Pvt Ltd', bank: 'SBI', status: 'Active', lastLogin: '2026-05-30', createdOn: '2026-01-15' },
  { id: 'USR-002', name: 'Anjali Mehta', email: 'anjali@email.com', mobile: '8765432109', role: 'FI Agent', department: 'FI', stakeholder: 'AGENT', agency: 'FastCheck Pvt Ltd', bank: 'HDFC', status: 'Active', lastLogin: '2026-05-29', createdOn: '2026-02-01' },
  { id: 'USR-003', name: 'Priya Sharma', email: 'priya@sbi.com', mobile: '7654321098', role: 'Bank Admin', department: 'Operations', stakeholder: 'BANK_ADMIN', agency: '—', bank: 'SBI', status: 'Active', lastLogin: '2026-05-31', createdOn: '2026-01-10' },
  { id: 'USR-004', name: 'Vikram Patel', email: 'vikram@veripro.com', mobile: '6543210987', role: 'Agency Manager', department: 'FCU', stakeholder: 'AGENCY_MANAGER', agency: 'VeriPro Solutions', bank: 'ICICI', status: 'Inactive', lastLogin: '2026-04-20', createdOn: '2026-01-25' },
  { id: 'USR-005', name: 'Sunita Rao', email: 'sunita@email.com', mobile: '9871234560', role: 'FCU Agent', department: 'FCU', stakeholder: 'AGENT', agency: 'FastCheck Pvt Ltd', bank: 'HDFC', status: 'Active', lastLogin: '2026-05-30', createdOn: '2026-03-01' },
  { id: 'USR-006', name: 'Ravi Verma', email: 'ravi@hdfc.com', mobile: '8761234569', role: 'Bank Manager', department: 'Operations', stakeholder: 'BANK_MANAGER', agency: '—', bank: 'HDFC', status: 'Active', lastLogin: '2026-05-31', createdOn: '2026-01-20' },
];

const STAKEHOLDER_META = {
  AGENT: { bg: '#eff6ff', color: '#1d4ed8', border: '#bfdbfe' },
  AGENCY_MANAGER: { bg: '#eef2ff', color: '#4338ca', border: '#c7d2fe' },
  BANK_MANAGER: { bg: '#ecfdf5', color: '#065f46', border: '#6ee7b7' },
  BANK_ADMIN: { bg: '#fdf4ff', color: '#7e22ce', border: '#e9d5ff' },
  SUPER_ADMIN: { bg: `${P}18`, color: P, border: `${P}30` },
};

const STATUS_META = {
  Active: { bg: '#ecfdf5', color: '#065f46', border: '#6ee7b7' },
  Inactive: { bg: '#f1f5f9', color: '#475569', border: '#e2e8f0' },
  Suspended: { bg: '#fef2f2', color: '#991b1b', border: '#fca5a5' },
  'Pending Approval': { bg: '#fef3c7', color: '#92400e', border: '#fde68a' },
  Deactivated: { bg: '#f1f5f9', color: '#475569', border: '#e2e8f0' }
};

export default function UserManagementPage() {
  const navigate = useNavigate();
  const [dialog, setDialog] = useState(null);
  const [toast, setToast] = useState('');

  const kpis = [
    { title: 'Total Users', value: '1,248', color: '#2563EB', bg: '#DBEAFE' },
    { title: 'Active Users', value: '1,192', color: '#059669', bg: '#D1FAE5' },
    { title: 'Inactive / Suspended', value: '42', color: '#DC2626', bg: '#FEE2E2' },
    { title: 'Pending Approval', value: '14', color: '#D97706', bg: '#FEF3C7' }
  ];

  const columns = useMemo(() => [
    { id: 'id', header: 'USER ID', size: 100, accessorKey: 'id', Cell: ({ row }) => <Typography sx={{ fontSize: 11, fontWeight: 700, color: P, fontFamily: '"Poppins",sans-serif' }}>{row.original.id}</Typography> },
    {
      id: 'name', header: 'NAME', size: 180, accessorKey: 'name',
      Cell: ({ row }) => (
        <Stack direction="row" spacing={1.5} alignItems="center">
          <Avatar sx={{ width: 28, height: 28, fontSize: 12, bgcolor: P, fontFamily: '"Poppins",sans-serif' }}>{row.original.name[0]}</Avatar>
          <Box>
            <Typography sx={{ fontSize: 12, fontWeight: 700, color: '#1e293b', fontFamily: '"Poppins",sans-serif' }}>{row.original.name}</Typography>
            <Typography sx={{ fontSize: 10, color: '#94a3b8', fontFamily: '"Poppins",sans-serif' }}>{row.original.email}</Typography>
          </Box>
        </Stack>
      ),
    },
    { id: 'mobile', header: 'MOBILE', size: 100, accessorKey: 'mobile', Cell: ({ row }) => <Typography sx={{ fontSize: 11, fontFamily: '"Poppins",sans-serif' }}>{row.original.mobile}</Typography> },
    { id: 'role', header: 'ROLE', size: 130, accessorKey: 'role', filterVariant: 'select', filterSelectOptions: ['FI Agent', 'FCU Agent', 'PD Agent', 'Agency Manager', 'Bank Manager', 'Bank Admin', 'Super Admin'], Cell: ({ row }) => <Typography sx={{ fontSize: 11, fontWeight: 600, fontFamily: '"Poppins",sans-serif' }}>{row.original.role}</Typography> },
    { id: 'department', header: 'DEPT', size: 90, accessorKey: 'department', Cell: ({ row }) => <Typography sx={{ fontSize: 11, fontFamily: '"Poppins",sans-serif' }}>{row.original.department}</Typography> },
    { id: 'stakeholder', header: 'STAKEHOLDER', size: 130, accessorKey: 'stakeholder', filterVariant: 'select', filterSelectOptions: ['AGENT', 'AGENCY_MANAGER', 'BANK_MANAGER', 'BANK_ADMIN', 'SUPER_ADMIN'], Cell: ({ row }) => <StatusChip status={row.original.stakeholder} meta={STAKEHOLDER_META[row.original.stakeholder]} /> },
    { id: 'agency', header: 'AGENCY', size: 130, accessorKey: 'agency', Cell: ({ row }) => <Typography sx={{ fontSize: 11, fontFamily: '"Poppins",sans-serif' }}>{row.original.agency}</Typography> },
    { id: 'bank', header: 'BANK', size: 90, accessorKey: 'bank', Cell: ({ row }) => <Typography sx={{ fontSize: 11, fontFamily: '"Poppins",sans-serif' }}>{row.original.bank}</Typography> },
    { id: 'status', header: 'STATUS', size: 100, accessorKey: 'status', filterVariant: 'select', filterSelectOptions: ['Active', 'Inactive', 'Suspended', 'Pending Approval', 'Deactivated'], Cell: ({ row }) => <StatusChip status={row.original.status} meta={STATUS_META[row.original.status]} /> },
    {
      id: 'actions', header: 'ACTIONS', size: 160, enableSorting: false, enableColumnFilter: false,
      Cell: ({ row }) => {
        const u = row.original;
        return (
          <Stack direction="row" spacing={0.5} alignItems="center" onClick={(e) => e.stopPropagation()}>
            <Tooltip title="View Details">
              <IconButton size="small" sx={{ color: P }} onClick={() => navigate(`/super-admin/users/${u.id}`)}>
                <VisibilityIcon sx={{ fontSize: 16 }} />
              </IconButton>
            </Tooltip>
            <Tooltip title="Edit User">
              <IconButton size="small" sx={{ color: P }} onClick={() => setDialog({ type: 'edit', user: u })}>
                <EditIcon sx={{ fontSize: 16 }} />
              </IconButton>
            </Tooltip>
            <Tooltip title="Assign Role">
              <IconButton size="small" sx={{ color: P }} onClick={() => setDialog({ type: 'assign', user: u })}>
                <VerifiedUserIcon sx={{ fontSize: 16 }} />
              </IconButton>
            </Tooltip>
            <Tooltip title={u.status === 'Active' ? 'Deactivate' : 'Activate'}>
              <IconButton size="small" sx={{ color: u.status === 'Active' ? '#ef4444' : '#059669' }} onClick={() => setDialog({ type: 'deactivate', user: u })}>
                <BlockIcon sx={{ fontSize: 16 }} />
              </IconButton>
            </Tooltip>
          </Stack>
        );
      },
    },
  ], []);

  const table = useMaterialReactTable({
    columns, data: userList, getRowId: (r) => r.id,
    enableRowSelection: true, enableColumnFilters: true, enablePagination: true,
    enableGlobalFilter: true, enableHiding: true, enableDensityToggle: false,
    enableFullScreenToggle: false, enableColumnActions: false, enableStickyHeader: true, layoutMode: 'grid',
    initialState: { density: 'compact', pagination: { pageIndex: 0, pageSize: 15 } },
    muiTableContainerProps: { sx: { height: 'calc(100vh - 360px)', '&::-webkit-scrollbar': { width: 6, height: 6 }, '&::-webkit-scrollbar-thumb': { background: '#cbd5e1', borderRadius: 4 } } },
    muiTablePaperProps: { elevation: 0, sx: { boxShadow: 'none', border: 'none', borderRadius: 0 } },
    muiTopToolbarProps: { sx: { bgcolor: 'white', borderBottom: '1px solid #e2e8f0', minHeight: 48, p: '8px 16px' } },
    muiTableHeadCellProps: { sx: { bgcolor: '#fff', color: '#475569', fontFamily: '"Poppins",sans-serif', fontSize: '10px', fontWeight: 700, borderBottom: '2px solid #e2e8f0', py: '8px', px: '8px', textTransform: 'uppercase', letterSpacing: '0.3px' } },
    muiTableBodyCellProps: { sx: { borderBottom: '1px solid #f1f5f9', fontFamily: '"Poppins",sans-serif', fontSize: 12, py: '8px', px: '8px' } },
    muiTableBodyRowProps: { sx: { '&:hover': { bgcolor: '#f8fafc', cursor: 'pointer' } } },
    renderTopToolbarCustomActions: () => (
      <Tooltip title="Add User">
        <IconButton onClick={() => setDialog({ type: 'add' })} sx={{ bgcolor: `${P}12`, color: P, border: `1px solid ${P}40`, borderRadius: 1, '&:hover': { bgcolor: `${P}20` } }}>
          <PersonAddIcon sx={{ fontSize: 20 }} />
        </IconButton>
      </Tooltip>
    ),
  });

  return (
    <Box sx={{ bgcolor: '#f8fafc', minHeight: '100vh' }}>
      <SuperAdminPageHeader
        title="User Management"
        subtitle="Manage all platform users — agents, managers, admins — with role-based access control"
        icon={<PeopleAltIcon />}
        breadcrumbs={[{ label: 'Super Admin' }, { label: 'User Management' }]}
      />
      <Box sx={{ px: 3, pt: 3 }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: 'repeat(4, 1fr)' }, gap: 3, mb: 3 }}>
          {kpis.map((kpi) => (
            <KpiCard 
              key={kpi.title}
              title={kpi.title}
              value={kpi.value}
              icon={<PeopleAltIcon />}
              colorPrimary={kpi.color}
              helperText="Manage system access"
            />
          ))}
        </Box>

        <Box sx={{ bgcolor: 'white', border: '1px solid #e2e8f0', borderRadius: 2, overflow: 'hidden' }}>
          <MaterialReactTable table={table} />
        </Box>
      </Box>

      {/* View Details Popup is now handled by UserManagementViewDetails.jsx page */}

      {/* Add User Popup */}
      {dialog?.type === 'add' && (
        <Dialog open onClose={() => setDialog(null)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
          <DialogTitle sx={{ fontWeight: 800, fontSize: 16, color: P, borderBottom: '1px solid #e2e8f0' }}>Add New User</DialogTitle>
          <DialogContent sx={{ p: 3, pt: 5 }}>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
              <TextField fullWidth size="small" label="Full Name" />
              <TextField fullWidth size="small" label="Mobile" />
              <TextField fullWidth size="small" label="Email Address" sx={{ gridColumn: { xs: 'span 1', sm: 'span 2' } }} />
              <FormControl fullWidth size="small">
                <InputLabel>Department</InputLabel>
                <Select label="Department" defaultValue="">
                  <MenuItem value="FI">FI</MenuItem>
                  <MenuItem value="FCU">FCU</MenuItem>
                  <MenuItem value="PD">PD</MenuItem>
                  <MenuItem value="Legal">Legal</MenuItem>
                  <MenuItem value="Operations">Operations</MenuItem>
                </Select>
              </FormControl>
              <FormControl fullWidth size="small">
                <InputLabel>Status</InputLabel>
                <Select label="Status" defaultValue="Active">
                  <MenuItem value="Active">Active</MenuItem>
                  <MenuItem value="Inactive">Inactive</MenuItem>
                  <MenuItem value="Suspended">Suspended</MenuItem>
                </Select>
              </FormControl>
              <TextField fullWidth size="small" label="Agency Mapping" />
              <TextField fullWidth size="small" label="Bank Mapping" />
              <TextField fullWidth size="small" label="Reporting Manager" />
              <TextField fullWidth size="small" label="Location Coverage" />
            </Box>
          </DialogContent>
          <DialogActions sx={{ p: 2, borderTop: '1px solid #e2e8f0' }}>
            <Button onClick={() => setDialog(null)} sx={{ textTransform: 'none' }}>Cancel</Button>
            <Button onClick={() => { setToast('User added successfully'); setDialog(null); }} variant="contained" sx={{ bgcolor: P, textTransform: 'none' }}>Add User</Button>
          </DialogActions>
        </Dialog>
      )}

      {/* Edit User Popup */}
      {dialog?.type === 'edit' && (
        <Dialog open onClose={() => setDialog(null)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
          <DialogTitle sx={{ fontWeight: 800, fontSize: 16, color: P, borderBottom: '1px solid #e2e8f0' }}>Edit User Profile</DialogTitle>
          <DialogContent sx={{ p: 3, pt: 5 }}>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
              <TextField fullWidth size="small" label="Full Name" defaultValue={dialog.user?.name} />
              <TextField fullWidth size="small" label="Mobile" defaultValue={dialog.user?.mobile} />
              <TextField fullWidth size="small" label="Email Address" defaultValue={dialog.user?.email} sx={{ gridColumn: { xs: 'span 1', sm: 'span 2' } }} />
              <FormControl fullWidth size="small">
                <InputLabel>Department</InputLabel>
                <Select label="Department" defaultValue={dialog.user?.department}>
                  <MenuItem value="FI">FI</MenuItem>
                  <MenuItem value="FCU">FCU</MenuItem>
                  <MenuItem value="PD">PD</MenuItem>
                  <MenuItem value="Legal">Legal</MenuItem>
                  <MenuItem value="Operations">Operations</MenuItem>
                </Select>
              </FormControl>
              <FormControl fullWidth size="small">
                <InputLabel>Status</InputLabel>
                <Select label="Status" defaultValue={dialog.user?.status}>
                  <MenuItem value="Active">Active</MenuItem>
                  <MenuItem value="Inactive">Inactive</MenuItem>
                  <MenuItem value="Suspended">Suspended</MenuItem>
                </Select>
              </FormControl>
              <TextField fullWidth size="small" label="Agency Mapping" defaultValue={dialog.user?.agency} />
              <TextField fullWidth size="small" label="Bank Mapping" defaultValue={dialog.user?.bank} />
              <TextField fullWidth size="small" label="Reporting Manager" defaultValue="Super Admin" />
              <TextField fullWidth size="small" label="Location Coverage" defaultValue="Mumbai, India" />
            </Box>
          </DialogContent>
          <DialogActions sx={{ p: 2, borderTop: '1px solid #e2e8f0' }}>
            <Button onClick={() => setDialog(null)} sx={{ textTransform: 'none' }}>Cancel</Button>
            <Button onClick={() => { setToast('User details updated'); setDialog(null); }} variant="contained" sx={{ bgcolor: P, textTransform: 'none' }}>Save Changes</Button>
          </DialogActions>
        </Dialog>
      )}

      {/* Assign Role Popup */}
      {dialog?.type === 'assign' && (
        <Dialog open onClose={() => setDialog(null)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
          <DialogTitle sx={{ fontWeight: 800, fontSize: 16, color: P, borderBottom: '1px solid #e2e8f0' }}>Assign Role & Access</DialogTitle>
          <DialogContent sx={{ p: 3, pt: 5 }}>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
              <FormControl fullWidth size="small">
                <InputLabel>Stakeholder Type</InputLabel>
                <Select label="Stakeholder Type" defaultValue={dialog.user?.stakeholder}>
                  <MenuItem value="SUPER_ADMIN">Super Admin</MenuItem>
                  <MenuItem value="BANK_ADMIN">Bank Admin</MenuItem>
                  <MenuItem value="BANK_MANAGER">Bank Manager</MenuItem>
                  <MenuItem value="AGENCY_MANAGER">Agency Manager</MenuItem>
                  <MenuItem value="AGENT">Agent</MenuItem>
                </Select>
              </FormControl>
              <FormControl fullWidth size="small">
                <InputLabel>Role</InputLabel>
                <Select label="Role" defaultValue={dialog.user?.role}>
                  <MenuItem value="FI Agent">FI Agent</MenuItem>
                  <MenuItem value="Agency Manager">Agency Manager</MenuItem>
                  <MenuItem value="Bank Admin">Bank Admin</MenuItem>
                  <MenuItem value="Super Admin">Super Admin</MenuItem>
                </Select>
              </FormControl>
              <Box sx={{ gridColumn: { xs: 'span 1', sm: 'span 2' } }}>
                <Typography sx={{ fontSize: 13, fontWeight: 700, mb: 1.5, mt: 1 }}>Permissions</Typography>
                <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1 }}>
                  <FormControlLabel control={<Checkbox size="small" defaultChecked />} label={<Typography sx={{ fontSize: 12 }}>Dashboard Access</Typography>} />
                  <FormControlLabel control={<Checkbox size="small" defaultChecked />} label={<Typography sx={{ fontSize: 12 }}>Case View</Typography>} />
                  <FormControlLabel control={<Checkbox size="small" />} label={<Typography sx={{ fontSize: 12 }}>Case Assignment</Typography>} />
                  <FormControlLabel control={<Checkbox size="small" />} label={<Typography sx={{ fontSize: 12 }}>Case Approval</Typography>} />
                  <FormControlLabel control={<Checkbox size="small" />} label={<Typography sx={{ fontSize: 12 }}>Onboarding Access</Typography>} />
                  <FormControlLabel control={<Checkbox size="small" />} label={<Typography sx={{ fontSize: 12 }}>Payout Access</Typography>} />
                </Box>
              </Box>
            </Box>
          </DialogContent>
          <DialogActions sx={{ p: 2, borderTop: '1px solid #e2e8f0' }}>
            <Button onClick={() => setDialog(null)} sx={{ textTransform: 'none' }}>Cancel</Button>
            <Button onClick={() => { setToast('Role assigned successfully'); setDialog(null); }} variant="contained" sx={{ bgcolor: P, textTransform: 'none' }}>Confirm Role</Button>
          </DialogActions>
        </Dialog>
      )}

      {/* Deactivate Confirmation Popup */}
      {dialog?.type === 'deactivate' && (
        <Dialog open onClose={() => setDialog(null)} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: '16px' } }}>
          <DialogTitle sx={{ fontWeight: 800, fontSize: 16, color: dialog.user?.status === 'Active' ? '#ef4444' : '#059669', borderBottom: '1px solid #e2e8f0' }}>
            {dialog.user?.status === 'Active' ? 'Deactivate User' : 'Activate User'}
          </DialogTitle>
          <DialogContent sx={{ p: 3, pt: 5 }}>
            <Alert severity={dialog.user?.status === 'Active' ? 'error' : 'success'} sx={{ borderRadius: '8px', fontSize: 13, mb: 3 }}>
              Are you sure you want to {dialog.user?.status === 'Active' ? 'deactivate' : 'activate'} user <b>{dialog.user?.name}</b>?
            </Alert>
            {dialog.user?.status === 'Active' && (
              <Stack spacing={2}>
                <TextField fullWidth size="small" type="date" label="Effective Date" InputLabelProps={{ shrink: true }} />
                <FormControl fullWidth size="small">
                  <InputLabel>Reason</InputLabel>
                  <Select label="Reason" defaultValue="Left Organization">
                    <MenuItem value="Left Organization">Left Organization</MenuItem>
                    <MenuItem value="Compliance Violation">Compliance Violation</MenuItem>
                    <MenuItem value="Contract Expired">Contract Expired</MenuItem>
                  </Select>
                </FormControl>
                <TextField fullWidth multiline rows={2} size="small" label="Remarks" placeholder="Additional details..." />
              </Stack>
            )}
          </DialogContent>
          <DialogActions sx={{ p: 2, borderTop: '1px solid #e2e8f0' }}>
            <Button onClick={() => setDialog(null)} variant="outlined" sx={{ borderRadius: 1, textTransform: 'none' }}>Cancel</Button>
            <Button onClick={() => { setToast(`${dialog.user?.name} ${dialog.user?.status === 'Active' ? 'deactivated' : 'activated'}`); setDialog(null); }} variant="contained" sx={{ bgcolor: dialog.user?.status === 'Active' ? '#ef4444' : '#059669', borderRadius: 1, textTransform: 'none' }}>
              Confirm {dialog.user?.status === 'Active' ? 'Deactivation' : 'Activation'}
            </Button>
          </DialogActions>
        </Dialog>
      )}

      <Snackbar open={!!toast} autoHideDuration={3000} onClose={() => setToast('')} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert severity="success" onClose={() => setToast('')} sx={{ borderRadius: '10px', fontFamily: '"Poppins",sans-serif', fontWeight: 600 }}>{toast}</Alert>
      </Snackbar>
    </Box>
  );
}
