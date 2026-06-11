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
  Paper,
  Divider,
  Menu,
  MenuItem as MenuItemComp,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import {
  Visibility,
  Add,
  Edit,
  DeleteOutline,
  FileCopy,
  FileDownload,
  PictureAsPdf,
  TableChart,
  Description,
  FilterList,
  FilterListOff
} from '@mui/icons-material';
import { MaterialReactTable } from 'material-react-table';
import SuperAdminPageHeader from '../../SuperAdmin/components/SuperAdminPageHeader';

export default function FormBuilderPage() {
  const navigate = useNavigate();
  const [rowSelection, setRowSelection] = useState({});
  const [formDialog, setFormDialog] = useState(false);
  const [previewDialog, setPreviewDialog] = useState(false);
  const [selectedForm, setSelectedForm] = useState(null);
  const [exportMenu, setExportMenu] = useState(null);
  const [newForm, setNewForm] = useState({ name: '', module: '', version: '', description: '' });

  const [showColumnFilters, setShowColumnFilters] = useState(false);

  // Mock forms data
  const forms = useMemo(() => [
    { id: 'F001', name: 'FI Residence Verification Form', module: 'FI', version: 'v2.1', status: 'Active', lastUpdated: '2026-01-25', fields: 45 },
    { id: 'F002', name: 'FI Property Valuation Form', module: 'Valuation', version: 'v1.8', status: 'Active', lastUpdated: '2026-01-20', fields: 38 },
    { id: 'F003', name: 'FCU Legal Opinion Form', module: 'Legal', version: 'v2.0', status: 'Active', lastUpdated: '2026-01-28', fields: 52 },
    { id: 'F004', name: 'PD Interview Form', module: 'PD', version: 'v1.5', status: 'Active', lastUpdated: '2026-01-22', fields: 41 },
    { id: 'F005', name: 'FI Business Verification Form', module: 'FI', version: 'v1.9', status: 'Draft', lastUpdated: '2026-01-29', fields: 48 },
    { id: 'F006', name: 'FCU Document Checklist Form', module: 'FCU', version: 'v1.3', status: 'Active', lastUpdated: '2026-01-15', fields: 28 },
    { id: 'F007', name: 'PD Employment Verification', module: 'PD', version: 'v2.2', status: 'Active', lastUpdated: '2026-01-26', fields: 35 },
    { id: 'F008', name: 'Credit Assessment Form', module: 'CREDIT', version: 'v1.0', status: 'Draft', lastUpdated: '2026-01-29', fields: 62 },
  ], []);

  const handleEdit = (form) => {
    navigate(`/bank-admin/form-builder/editor/${form.id}`);
  };

  const handleDuplicate = (form) => {
    const duplicatedForm = {
      ...form,
      id: `F${String(forms.length + 1).padStart(3, '0')}`,
      name: `${form.name} (Copy)`,
      version: 'v1.0',
      status: 'Draft',
      lastUpdated: new Date().toISOString().split('T')[0],
    };
    alert(`Form "${form.name}" duplicated successfully!\nNew ID: ${duplicatedForm.id}\nStatus: Draft`);
  };

  const handlePreview = (form) => {
    console.log('Previewing form:', form);
    navigate(`/bank-admin/form-builder/preview/${form.id}`);
  };

  const handleDelete = (form) => {
    if (window.confirm(`Are you sure you want to delete "${form.name}"?\n\nThis action cannot be undone.`)) {
      console.log('Deleting form:', form);
      alert(`Form "${form.name}" has been deleted.`);
    }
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
    Draft: { color: '#D97706', bg: '#FEF3C7' },
    Archived: { color: '#64748b', bg: '#F3F4F6' },
  }[status] || { color: '#64748b', bg: '#F3F4F6' });

  const getModuleBadgeColor = (module) => {
    const colors = {
      FI: { bg: '#DBEAFE', color: '#0d4689' },
      FCU: { bg: '#FEE2E2', color: '#DC2626' },
      PD: { bg: '#FEF3C7', color: '#D97706' },
      CREDIT: { bg: '#EDE9FE', color: '#7C3AED' },
    };
    return colors[module] || { bg: '#F3F4F6', color: '#64748b' };
  };

  const columns = useMemo(
    () => [
      {
        accessorKey: 'id',
        header: 'Form ID',
        size: 100,
      },
      {
        accessorKey: 'name',
        header: 'Form Name',
        size: 280,
      },
      {
        accessorKey: 'module',
        header: 'Module',
        size: 100,
        Cell: ({ cell }) => {
          const colors = getModuleBadgeColor(cell.getValue());
          return (
            <Chip label={cell.getValue()} size="small" sx={{ bgcolor: colors.bg, color: colors.color, fontWeight: 700 }} />
          );
        },
      },
      {
        accessorKey: 'version',
        header: 'Version',
        size: 100,
        Cell: ({ cell }) => (
          <Chip label={cell.getValue()} size="small" sx={{ bgcolor: '#F3F4F6', fontWeight: 700 }} />
        ),
      },
      {
        accessorKey: 'fields',
        header: 'Fields',
        size: 90,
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
        accessorKey: 'lastUpdated',
        header: 'Last Updated',
        size: 130,
        Cell: ({ cell }) => new Date(cell.getValue()).toLocaleDateString('en-IN'),
      },
      {
        accessorKey: 'actions',
        header: 'Actions',
        size: 180,
        enableSorting: false,
        enableHiding: false,
        Cell: ({ row }) => (
          <Stack direction="row" spacing={1} justifyContent="center">
            <Tooltip title="Edit Form">
              <IconButton size="small" onClick={() => handleEdit(row.original)} sx={{ bgcolor: '#DBEAFE', color: '#0d4689', '&:hover': { bgcolor: '#BFDBFE' } }}>
                <Edit sx={{ fontSize: 18 }} />
              </IconButton>
            </Tooltip>
            <Tooltip title="Duplicate">
              <IconButton size="small" onClick={() => handleDuplicate(row.original)} sx={{ bgcolor: '#FEF3C7', color: '#D97706', '&:hover': { bgcolor: '#FDE68A' } }}>
                <FileCopy sx={{ fontSize: 18 }} />
              </IconButton>
            </Tooltip>
            <Tooltip title="Preview">
              <IconButton size="small" onClick={() => handlePreview(row.original)} sx={{ bgcolor: '#F3F4F6', color: '#64748b', '&:hover': { bgcolor: '#E5E7EB' } }}>
                <Visibility sx={{ fontSize: 18 }} />
              </IconButton>
            </Tooltip>
            <Tooltip title="Delete">
              <IconButton size="small" onClick={() => handleDelete(row.original)} sx={{ bgcolor: '#FEE2E2', color: '#DC2626', '&:hover': { bgcolor: '#FECACA' } }}>
                <DeleteOutline sx={{ fontSize: 18 }} />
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
        title="Form Builder"
        subtitle="Create and manage dynamic form templates"
        icon={<Add />}
        breadcrumbs={[{ label: 'Bank Admin', href: '/bank-admin/dashboard' }, { label: 'Form Builder' }]}
      />
      <Container maxWidth="xl" sx={{ mt: 4 }}>

        {/* Stats Cards */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }, gap: 3, mb: 4 }}>
          <Paper sx={{ p: 3, borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.04)' }}>
            <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700 }}>Total Forms</Typography>
            <Typography variant="h4" fontWeight={900} sx={{ color: '#0d4689', mt: 1 }}>{forms.length}</Typography>
          </Paper>
          <Paper sx={{ p: 3, borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.04)' }}>
            <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700 }}>Active Forms</Typography>
            <Typography variant="h4" fontWeight={900} sx={{ color: '#059669', mt: 1 }}>{forms.filter(f => f.status === 'Active').length}</Typography>
          </Paper>
          <Paper sx={{ p: 3, borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.04)' }}>
            <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700 }}>Draft Forms</Typography>
            <Typography variant="h4" fontWeight={900} sx={{ color: '#D97706', mt: 1 }}>{forms.filter(f => f.status === 'Draft').length}</Typography>
          </Paper>
          <Paper sx={{ p: 3, borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.04)' }}>
            <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700 }}>Avg Fields/Form</Typography>
            <Typography variant="h4" fontWeight={900} sx={{ color: '#7C3AED', mt: 1 }}>{Math.round(forms.reduce((acc, f) => acc + f.fields, 0) / forms.length)}</Typography>
          </Paper>
        </Box>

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
          data={forms}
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
            showColumnFilters: false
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
              
              {/* Export Button (1st) */}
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

              {/* Create New Form Button (2nd) */}
              <Tooltip title="Create New Form">
                <IconButton
                  onClick={() => setFormDialog(true)}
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
                  <Add />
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

        {/* Create Form Dialog */}
        <Dialog open={formDialog} onClose={() => setFormDialog(false)} maxWidth="sm" fullWidth>
          <DialogTitle sx={{ fontWeight: 900, color: '#1e293b' }}>Create New Form</DialogTitle>
          <DialogContent>
            <Stack spacing={3} sx={{ mt: 2 }}>
              <TextField fullWidth label="Form Name" value={newForm.name} onChange={(e) => setNewForm({ ...newForm, name: e.target.value })} placeholder="e.g., FI Residence Verification Form" />
              <FormControl fullWidth>
                <InputLabel>Module</InputLabel>
                <Select value={newForm.module} onChange={(e) => setNewForm({ ...newForm, module: e.target.value })} label="Module">
                  <MenuItem value="FI">Field Investigation (FI)</MenuItem>
                  <MenuItem value="Valuation">Property Valuation</MenuItem>
                  <MenuItem value="Legal">Legal Verification</MenuItem>
                  <MenuItem value="FCU">Fraud Control Unit (FCU)</MenuItem>
                  <MenuItem value="PD">Personal Discussion (PD)</MenuItem>
                  <MenuItem value="CREDIT">Credit Assessment</MenuItem>
                </Select>
              </FormControl>
              <TextField fullWidth label="Version" value={newForm.version} onChange={(e) => setNewForm({ ...newForm, version: e.target.value })} placeholder="e.g., v1.0" />
              <TextField fullWidth label="Description" multiline rows={3} value={newForm.description} onChange={(e) => setNewForm({ ...newForm, description: e.target.value })} placeholder="Brief description of the form purpose..." />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <Button onClick={() => setFormDialog(false)} sx={{ fontWeight: 700 }}>Cancel</Button>
            <Button variant="contained" onClick={() => { console.log('Creating form:', newForm); setFormDialog(false); navigate('/bank-admin/form-builder/editor/new'); }} sx={{ bgcolor: '#0d4689', fontWeight: 700 }}>
              Create Form
            </Button>
          </DialogActions>
        </Dialog>

        {/* Preview Dialog */}
        <Dialog open={previewDialog} onClose={() => setPreviewDialog(false)} maxWidth="md" fullWidth>
          <DialogTitle sx={{ fontWeight: 900, color: '#1e293b', borderBottom: '2px solid #F3F4F6' }}>
            Form Preview: {selectedForm?.name}
          </DialogTitle>
          <DialogContent sx={{ mt: 3 }}>
            {selectedForm && (
              <Box>
                <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 3, mb: 4 }}>
                  <Box>
                    <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>Form ID</Typography>
                    <Typography variant="h6" fontWeight={900} sx={{ color: '#0d4689', mt: 0.5 }}>{selectedForm.id}</Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>Module</Typography>
                    <Chip label={selectedForm.module} sx={{ mt: 0.5, bgcolor: getModuleBadgeColor(selectedForm.module).bg, color: getModuleBadgeColor(selectedForm.module).color, fontWeight: 700 }} />
                  </Box>
                  <Box>
                    <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>Version</Typography>
                    <Typography variant="body1" fontWeight={700} sx={{ mt: 0.5 }}>{selectedForm.version}</Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>Status</Typography>
                    <Chip label={selectedForm.status} size="small" sx={{ mt: 0.5, bgcolor: getStatusColor(selectedForm.status).bg, color: getStatusColor(selectedForm.status).color, fontWeight: 700 }} />
                  </Box>
                  <Box>
                    <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>Total Fields</Typography>
                    <Typography variant="h6" fontWeight={900} sx={{ color: '#059669', mt: 0.5 }}>{selectedForm.fields}</Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>Last Updated</Typography>
                    <Typography variant="body1" fontWeight={700} sx={{ mt: 0.5 }}>{new Date(selectedForm.lastUpdated).toLocaleDateString('en-IN')}</Typography>
                  </Box>
                </Box>
                
                <Divider sx={{ my: 3 }} />
                
                <Typography variant="h6" fontWeight={900} sx={{ color: '#1e293b', mb: 2 }}>Form Structure Preview</Typography>
                <Paper sx={{ p: 3, bgcolor: '#F8FAFC', borderRadius: 2 }}>
                  <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 600, mb: 2 }}>
                    This form contains {selectedForm.fields} fields organized in a multi-step layout.
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#64748b' }}>
                    Click "Edit Form" to open the advanced form builder and customize fields, validation rules, and business logic.
                  </Typography>
                </Paper>
              </Box>
            )}
          </DialogContent>
          <DialogActions sx={{ p: 3, borderTop: '2px solid #F3F4F6' }}>
            <Button onClick={() => setPreviewDialog(false)} sx={{ fontWeight: 700 }}>Close</Button>
            <Button variant="contained" onClick={() => { setPreviewDialog(false); handleEdit(selectedForm); }} sx={{ bgcolor: '#0d4689', fontWeight: 700 }}>
              Edit Form
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  );
}
