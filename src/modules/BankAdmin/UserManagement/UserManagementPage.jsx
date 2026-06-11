import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Chip,
  IconButton,
  Stack,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Tooltip,
  Menu,
  MenuItem as MenuItemComp,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import {
  Visibility,
  Add,
  Block,
  Edit,
  FileDownload,
  PictureAsPdf,
  TableChart,
  Description,
  FilterList,
  FilterListOff,
  PersonAdd,
  CloudUpload,
} from '@mui/icons-material';
import { MaterialReactTable } from 'material-react-table';
import SuperAdminPageHeader from '../../SuperAdmin/components/SuperAdminPageHeader';

export default function UserManagementPage() {
  const navigate = useNavigate();
  const [rowSelection, setRowSelection] = useState({});
  const [userDialog, setUserDialog] = useState(false);
  const [exportMenu, setExportMenu] = useState(null);
  const [newUser, setNewUser] = useState({ name: '', email: '', role: '', agency: '' });
  const [selectedUser, setSelectedUser] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [deactivateDialog, setDeactivateDialog] = useState(false);
  const [showColumnFilters, setShowColumnFilters] = useState(false);
  const [bulkUploadOpen, setBulkUploadOpen] = useState(false);

  // Mock users data
  const users = useMemo(() => [
    { id: 'U001', name: 'Rahul Sharma', email: 'rahul@example.com', role: 'FI Agent', agency: 'Fidelity Agencies', status: 'Active', lastLogin: '2026-01-29' },
    { id: 'U002', name: 'Priya Singh', email: 'priya@example.com', role: 'FCU Lawyer', agency: 'Legal Associates', status: 'Active', lastLogin: '2026-01-28' },
    { id: 'U003', name: 'Amit Kumar', email: 'amit@example.com', role: 'FI Manager', agency: 'Fidelity Agencies', status: 'Active', lastLogin: '2026-01-29' },
    { id: 'U004', name: 'Neha Gupta', email: 'neha@example.com', role: 'PD Agent', agency: 'TrustPD Solutions', status: 'Active', lastLogin: '2026-01-27' },
    { id: 'U005', name: 'Vikram Rao', email: 'vikram@example.com', role: 'Credit Manager', agency: 'Bank', status: 'Active', lastLogin: '2026-01-29' },
    { id: 'U006', name: 'Sneha Patel', email: 'sneha@example.com', role: 'FI Agent', agency: 'SecureVerify', status: 'Inactive', lastLogin: '2026-01-15' },
    { id: 'U007', name: 'Rajesh Kumar', email: 'rajesh@example.com', role: 'Bank Admin', agency: 'Bank', status: 'Active', lastLogin: '2026-01-29' },
  ], []);

  const handleEdit = (user) => {
    setSelectedUser(user);
    setNewUser({ ...user });
    setEditMode(true);
    setUserDialog(true);
  };

  const handleDeactivate = (user) => {
    setSelectedUser(user);
    setDeactivateDialog(true);
  };

  const handleSaveUser = () => {
    if (editMode) {
      console.log('Updating user:', newUser);
      alert(`User "${newUser.name}" updated successfully!`);
    } else {
      console.log('Adding user:', newUser);
      alert(`User "${newUser.name}" added successfully!`);
    }
    setUserDialog(false);
    setEditMode(false);
    setNewUser({ name: '', email: '', role: '', agency: '' });
  };

  const confirmDeactivate = () => {
    console.log('Deactivating user:', selectedUser);
    alert(`User "${selectedUser?.name}" has been deactivated.`);
    setDeactivateDialog(false);
  };

  const handleExportPDF = () => {
    alert('Export PDF');
    setExportMenu(null);
  };

  const handleExportExcel = () => {
    alert('Export Excel');
    setExportMenu(null);
  };

  const handleExportCSV = () => {
    alert('Export CSV');
    setExportMenu(null);
  };

  const getStatusColor = (status) => ({
    Active: { color: '#059669', bg: '#D1FAE5' },
    Inactive: { color: '#64748b', bg: '#F3F4F6' },
  }[status] || { color: '#64748b', bg: '#F3F4F6' });

  const getRoleBadgeColor = (role) => {
    if (role.includes('Manager') || role.includes('Admin')) return { bg: '#EDE9FE', color: '#7C3AED' };
    if (role.includes('Agent')) return { bg: '#DBEAFE', color: '#0d4689' };
    return { bg: '#FEF3C7', color: '#D97706' };
  };

  const columns = useMemo(
    () => [
      {
        accessorKey: 'id',
        header: 'User ID',
        size: 100,
      },
      {
        accessorKey: 'name',
        header: 'Full Name',
        size: 180,
      },
      {
        accessorKey: 'email',
        header: 'Email',
        size: 200,
      },
      {
        accessorKey: 'role',
        header: 'Role',
        size: 150,
        Cell: ({ cell }) => {
          const colors = getRoleBadgeColor(cell.getValue());
          return (
            <Chip label={cell.getValue()} size="small" sx={{ bgcolor: colors.bg, color: colors.color, fontWeight: 700 }} />
          );
        },
      },
      {
        accessorKey: 'agency',
        header: 'Agency',
        size: 180,
      },
      {
        accessorKey: 'status',
        header: 'Status',
        size: 110,
        Cell: ({ cell }) => {
          const colors = getStatusColor(cell.getValue());
          return (
            <Chip label={cell.getValue()} size="small" sx={{ bgcolor: colors.bg, color: colors.color, fontWeight: 700 }} />
          );
        },
      },
      {
        accessorKey: 'lastLogin',
        header: 'Last Login',
        size: 130,
        Cell: ({ cell }) => new Date(cell.getValue()).toLocaleDateString('en-IN'),
      },
      {
        accessorKey: 'actions',
        header: 'Actions',
        size: 140,
        enableSorting: false,
        enableHiding: false,
        Cell: ({ row }) => (
          <Stack direction="row" spacing={1} justifyContent="center">
            <Tooltip title="Edit User">
              <IconButton size="small" onClick={() => handleEdit(row.original)} sx={{ bgcolor: '#DBEAFE', color: '#0d4689', '&:hover': { bgcolor: '#BFDBFE' } }}>
                <Edit sx={{ fontSize: 18 }} />
              </IconButton>
            </Tooltip>
            {row.original.status === 'Active' && (
              <Tooltip title="Deactivate">
                <IconButton size="small" onClick={() => handleDeactivate(row.original)} sx={{ bgcolor: '#FEE2E2', color: '#DC2626', '&:hover': { bgcolor: '#FECACA' } }}>
                  <Block sx={{ fontSize: 18 }} />
                </IconButton>
              </Tooltip>
            )}
            <Tooltip title="View Details">
              <IconButton size="small" onClick={() => navigate(`/bank-admin/user-management/${row.original.id}`)} sx={{ bgcolor: '#F3F4F6', color: '#64748b', '&:hover': { bgcolor: '#E5E7EB' } }}>
                <Visibility sx={{ fontSize: 18 }} />
              </IconButton>
            </Tooltip>
          </Stack>
        ),
      },
    ],
    []
  );

  return (
    <Box sx={{ bgcolor: '#F8FAFC', minHeight: '100vh' }}>
      <SuperAdminPageHeader
        title="User Management"
        subtitle="Manage system users, roles, and permissions"
        icon={<PersonAdd />}
        breadcrumbs={[{ label: 'Bank Admin', href: '/bank-admin/dashboard' }, { label: 'User Management' }]}
      />
      <Container maxWidth="xl" sx={{ mt: 4 }}>

        {/* Export Menu */}
        <Menu anchorEl={exportMenu} open={Boolean(exportMenu)} onClose={() => setExportMenu(null)} PaperProps={{ sx: { borderRadius: 2, mt: 1 } }}>
          <MenuItemComp onClick={handleExportPDF}>
            <ListItemIcon><PictureAsPdf fontSize="small" sx={{ color: '#DC2626' }} /></ListItemIcon>
            <ListItemText>Export as PDF</ListItemText>
          </MenuItemComp>
          <MenuItemComp onClick={handleExportExcel}>
            <ListItemIcon><TableChart fontSize="small" sx={{ color: '#059669' }} /></ListItemIcon>
            <ListItemText>Export as Excel</ListItemText>
          </MenuItemComp>
          <MenuItemComp onClick={handleExportCSV}>
            <ListItemIcon><Description fontSize="small" sx={{ color: '#D97706' }} /></ListItemIcon>
            <ListItemText>Export as CSV</ListItemText>
          </MenuItemComp>
        </Menu>

        {/* MRT Table */}
        <MaterialReactTable
          columns={columns}
          data={users}
          enableRowSelection
          enableGlobalFilter
          enableSorting
          enableHiding
          onRowSelectionChange={setRowSelection}
          state={{ rowSelection, showColumnFilters }}
          initialState={{
            density: 'comfortable',
            showGlobalFilter: false,
            pagination: { pageSize: 10, pageIndex: 0 },
            showColumnFilters: false,
          }}
          enableColumnFilters={true}
          onShowColumnFiltersChange={setShowColumnFilters}
          enableColumnActions={false}
          enableDensityToggle={false}
          enableFullScreenToggle={false}
          enableColumnOrdering={false}
          enablePinning={false}
          
          // Top toolbar with custom actions
          renderTopToolbarCustomActions={() => (
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', p: 0.5 }}>
              
            {/* Bulk Upload Button (1st) */}
            <Tooltip title="Bulk Upload Users">
                <IconButton
                  onClick={() => setBulkUploadOpen(true)}
                  sx={{
                    bgcolor: '#ffffff',
                    border: '1px solid #cbd5e1',
                    borderRadius: '8px',
                    width: 40,
                    height: 40,
                    color: '#64748b',
                    transition: 'all 0.2s',
                    '&:hover': { 
                      bgcolor: '#fdf4ff', 
                      borderColor: '#d946ef', 
                      color: '#d946ef',
                      transform: 'translateY(-1px)'
                    },
                  }}
                >
                  <CloudUpload />
                </IconButton>
              </Tooltip>

              {/* Export Button (2nd) */}
              <Tooltip title="Export Data">
                <IconButton
                  onClick={(e) => setExportMenu(e.currentTarget)}
                  sx={{
                    bgcolor: '#ffffff',
                    border: '1px solid #cbd5e1',
                    borderRadius: '8px',
                    width: 40,
                    height: 40,
                    color: '#64748b',
                    transition: 'all 0.2s',
                    '&:hover': { 
                      bgcolor: '#eff6ff', 
                      borderColor: '#3b82f6', 
                      color: '#3b82f6',
                      transform: 'translateY(-1px)'
                    },
                  }}
                >
                  <FileDownload />
                </IconButton>
              </Tooltip>

              {/* Add User Button (3rd) */}
              <Tooltip title="Add New User">
                <IconButton
                  onClick={() => { setEditMode(false); setUserDialog(true); }}
                  sx={{
                    bgcolor: '#ffffff',
                    border: '1px solid #cbd5e1',
                    borderRadius: '8px',
                    width: 40,
                    height: 40,
                    color: '#64748b',
                    transition: 'all 0.2s',
                    '&:hover': { 
                      bgcolor: '#f0fdf4', 
                      borderColor: '#16a34a', 
                      color: '#16a34a',
                      transform: 'translateY(-1px)'
                    },
                  }}
                >
                  <PersonAdd />
                </IconButton>
              </Tooltip>
            </Box>
          )}

          muiTablePaperProps={{
            elevation: 0,
            sx: { borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' },
          }}
          muiTableHeadCellProps={{
            sx: { bgcolor: '#F8FAFC', fontWeight: 900, color: '#64748b' },
          }}
          muiTableBodyRowProps={() => ({
            sx: { '&:hover': { bgcolor: '#F8FAFC' }, transition: '0.2s' },
          })}
          muiTopToolbarProps={{
            sx: { bgcolor: 'white', borderRadius: '20px 20px 0 0' },
          }}
          muiBottomToolbarProps={{
            sx: { bgcolor: 'white', borderRadius: '0 0 20px 20px' },
          }}
        />

        {/* Add/Edit User Dialog */}
        <Dialog open={userDialog} onClose={() => setUserDialog(false)} maxWidth="sm" fullWidth>
          <DialogTitle sx={{ fontWeight: 900, color: '#1e293b' }}>
            {editMode ? 'Edit User Details' : 'Add New User'}
          </DialogTitle>
          <DialogContent>
            <Stack spacing={3} sx={{ mt: 2 }}>
              <TextField fullWidth label="Full Name" value={newUser.name} onChange={(e) => setNewUser({ ...newUser, name: e.target.value })} />
              <TextField fullWidth label="Email Address" type="email" value={newUser.email} onChange={(e) => setNewUser({ ...newUser, email: e.target.value })} />
              <FormControl fullWidth>
                <InputLabel>User Role</InputLabel>
                <Select value={newUser.role} onChange={(e) => setNewUser({ ...newUser, role: e.target.value })} label="User Role">
                  <MenuItem value="FI Agent">FI Agent</MenuItem>
                  <MenuItem value="FI Manager">FI Manager</MenuItem>
                  <MenuItem value="FCU Lawyer">FCU Lawyer</MenuItem>
                  <MenuItem value="FCU Manager">FCU Manager</MenuItem>
                  <MenuItem value="PD Agent">PD Agent</MenuItem>
                  <MenuItem value="PD Manager">PD Manager</MenuItem>
                  <MenuItem value="Credit Manager">Credit Manager</MenuItem>
                  <MenuItem value="Bank Admin">Bank Admin</MenuItem>
                </Select>
              </FormControl>
              <FormControl fullWidth>
                <InputLabel>Agency</InputLabel>
                <Select value={newUser.agency} onChange={(e) => setNewUser({ ...newUser, agency: e.target.value })} label="Agency">
                  <MenuItem value="Bank">Bank (Internal)</MenuItem>
                  <MenuItem value="Fidelity Agencies">Fidelity Agencies</MenuItem>
                  <MenuItem value="Legal Associates">Legal Associates</MenuItem>
                  <MenuItem value="TrustPD Solutions">TrustPD Solutions</MenuItem>
                  <MenuItem value="SecureVerify">SecureVerify</MenuItem>
                </Select>
              </FormControl>
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <Button onClick={() => setUserDialog(false)} sx={{ fontWeight: 700 }}>Cancel</Button>
            <Button variant="contained" onClick={handleSaveUser} sx={{ bgcolor: '#0d4689', fontWeight: 700 }}>
              {editMode ? 'Save Changes' : 'Add User'}
            </Button>
          </DialogActions>
        </Dialog>

        {/* Deactivate Confirmation Dialog */}
        <Dialog open={deactivateDialog} onClose={() => setDeactivateDialog(false)} maxWidth="xs" fullWidth>
          <DialogTitle sx={{ fontWeight: 900, color: '#DC2626' }}>Confirm Deactivation</DialogTitle>
          <DialogContent>
            <Typography variant="body1" sx={{ mt: 1 }}>
              Are you sure you want to deactivate <b>{selectedUser?.name}</b>?
            </Typography>
            <Typography variant="body2" sx={{ mt: 1, color: '#64748b' }}>
              This user will no longer be able to log in to the system.
            </Typography>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <Button onClick={() => setDeactivateDialog(false)} sx={{ fontWeight: 700 }}>Cancel</Button>
            <Button variant="contained" color="error" onClick={confirmDeactivate} sx={{ fontWeight: 700 }}>
              Confirm Deactivate
            </Button>
          </DialogActions>
        </Dialog>

        {/* Bulk Upload Dialog */}
        <Dialog open={bulkUploadOpen} onClose={() => setBulkUploadOpen(false)} maxWidth="sm" fullWidth>
            <DialogTitle sx={{ fontWeight: 900, color: '#1e293b' }}>
                Bulk Upload Users
            </DialogTitle>
            <DialogContent>
                <Box
                    sx={{
                        border: '2px dashed #cbd5e1',
                        borderRadius: '16px',
                        p: 6,
                        textAlign: 'center',
                        bgcolor: '#F8FAFC',
                        cursor: 'pointer',
                        mt: 2,
                        '&:hover': {
                            bgcolor: '#f1f5f9',
                            borderColor: '#0d4689'
                        }
                    }}
                >
                    <CloudUpload sx={{ fontSize: 64, color: '#94a3b8', mb: 2 }} />
                    <Typography variant="h6" fontWeight={700} color="#1e293b">
                        Drag & Drop CSV or Excel File
                    </Typography>
                    <Typography variant="body2" color="#64748b" sx={{ mt: 1 }}>
                        or click to browse
                    </Typography>
                    <Typography variant="caption" display="block" sx={{ mt: 3, color: '#64748b' }}>
                        Supported formats: .csv, .xlsx, .xls
                    </Typography>
                </Box>
            </DialogContent>
            <DialogActions sx={{ p: 3 }}>
                <Button onClick={() => setBulkUploadOpen(false)} sx={{ fontWeight: 700 }}>Cancel</Button>
                <Button 
                    variant="contained" 
                    onClick={() => {
                        setBulkUploadOpen(false);
                        alert('Users uploaded successfully! (Mock)');
                    }} 
                    sx={{ bgcolor: '#0d4689', fontWeight: 700 }}
                >
                    Upload & Process
                </Button>
            </DialogActions>
        </Dialog>
      </Container>
    </Box>
  );
}
