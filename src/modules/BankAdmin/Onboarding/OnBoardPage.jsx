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
  Tooltip,
  Card,
  CardContent,
  Avatar,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  TextField,
  Alert
} from '@mui/material';
import {
  Visibility,
  Add,
  Block,
  CheckCircle,
  Person,
  Business,
  FileDownload,
  PictureAsPdf,
  TableChart,
  Description,
  Refresh,
  PersonAdd,
  CloudUpload,
  FilterList,
  FilterListOff
} from '@mui/icons-material';
import { MaterialReactTable } from 'material-react-table';
import SuperAdminPageHeader from '../../SuperAdmin/components/SuperAdminPageHeader';

export default function OnBoardPage() {
  const navigate = useNavigate();
  const [rowSelection, setRowSelection] = useState({});
  const [selectionDialog, setSelectionDialog] = useState(false);
  const [exportMenu, setExportMenu] = useState(null);
  const [showColumnFilters, setShowColumnFilters] = useState(false);
  const [bulkUploadOpen, setBulkUploadOpen] = useState(false);
  const [verificationComplete, setVerificationComplete] = useState(false);

  const handleSimulateUpload = () => {
    // Simulate upload verification delay
    setTimeout(() => {
        setVerificationComplete(true);
    }, 1500);
  };

  // Convert agencies to state to allow UI updates
  const [agenciesData, setAgenciesData] = useState([
    { id: 'AG001', name: 'Fidelity Agencies', type: 'FI', status: 'Active', casesHandled: 245, accuracy: 92, onboardedDate: '2025-01-15', city: 'Delhi', contact: '+91 9876543210', email: 'contact@fidelity.com' },
    { id: 'AG002', name: 'Property Valuers Pro', type: 'Valuation', status: 'Active', casesHandled: 189, accuracy: 95, onboardedDate: '2025-02-01', city: 'Mumbai', contact: '+91 9876543211', email: 'info@propvaluers.com' },
    { id: 'AG003', name: 'Legal Associates', type: 'Legal', status: 'Active', casesHandled: 156, accuracy: 94, onboardedDate: '2024-12-10', city: 'Bangalore', contact: '+91 9876543212', email: 'contact@legalassociates.com' },
    { id: 'AG004', name: 'TrustPD Solutions', type: 'PD', status: 'Active', casesHandled: 134, accuracy: 88, onboardedDate: '2024-11-20', city: 'Pune', contact: '+91 9876543213', email: 'support@trustpd.com' },
    { id: 'AG005', name: 'SecureDoc FCU', type: 'FCU', status: 'Active', casesHandled: 178, accuracy: 91, onboardedDate: '2025-01-10', city: 'Hyderabad', contact: '+91 9876543214', email: 'info@securedocfcu.com' },
    { id: 'AG006', name: 'Rapid Verification', type: 'FI', status: 'Active', casesHandled: 198, accuracy: 89, onboardedDate: '2024-10-05', city: 'Chennai', contact: '+91 9876543215', email: 'info@rapidverify.com' },
    { id: 'AG007', name: 'Sterling Valuations', type: 'Valuation', status: 'Active', casesHandled: 145, accuracy: 93, onboardedDate: '2025-01-20', city: 'Kolkata', contact: '+91 9876543216', email: 'contact@sterlingval.com' },
    { id: 'AG008', name: 'Crown Legal Services', type: 'Legal', status: 'Inactive', casesHandled: 67, accuracy: 85, onboardedDate: '2024-09-15', city: 'Ahmedabad', contact: '+91 9876543217', email: 'admin@crownlegal.com' },
    { id: 'AG009', name: 'CharacterCheck PD', type: 'PD', status: 'Pending', casesHandled: 23, accuracy: 87, onboardedDate: '2026-01-25', city: 'Jaipur', contact: '+91 9876543218', email: 'info@charactercheck.com' },
    { id: 'AG010', name: 'FraudBuster FCU', type: 'FCU', status: 'Active', casesHandled: 156, accuracy: 96, onboardedDate: '2024-12-01', city: 'Lucknow', contact: '+91 9876543219', email: 'contact@fraudbuster.com' },
    { id: 'AG011', name: 'Elite Field Investigators', type: 'FI', status: 'Active', casesHandled: 267, accuracy: 94, onboardedDate: '2024-08-10', city: 'Chandigarh', contact: '+91 9876543220', email: 'elite@fieldfi.com' },
    { id: 'AG012', name: 'PrimeValue Assessors', type: 'Valuation', status: 'Pending', casesHandled: 12, accuracy: 0, onboardedDate: '2026-01-28', city: 'Indore', contact: '+91 9876543221', email: 'info@primevalue.com' },
  ]);

  const handleDeactivateAgency = (agencyId) => {
    if (window.confirm('Are you sure you want to deactivate this agency?')) {
      setAgenciesData(prev => prev.map(a => a.id === agencyId ? { ...a, status: 'Inactive' } : a));
      alert('Agency has been deactivated successfully.');
    }
  };

  const handleApproveAgency = (agencyId) => {
    setAgenciesData(prev => prev.map(a => a.id === agencyId ? { ...a, status: 'Active' } : a));
    alert('Agency has been approved successfully.');
  };

  const handleOpenIndividual = () => {
    window.open('/bank-admin/onboard/individual', '_blank');
    setSelectionDialog(false);
  };

  const handleOpenCompany = () => {
    window.open('/bank-admin/onboard/company', '_blank');
    setSelectionDialog(false);
  };

  const handleExportPDF = () => {
    const table = document.createElement('table');
    table.border = '1';
    table.style.width = '100%';
    table.style.borderCollapse = 'collapse';
    
    const header = table.createTHead();
    const headerRow = header.insertRow();
    ['ID', 'Name', 'Type', 'Status', 'City', 'Cases', 'Accuracy'].forEach(text => {
      const th = document.createElement('th');
      th.textContent = text;
      th.style.padding = '8px';
      th.style.backgroundColor = '#f3f4f6';
      headerRow.appendChild(th);
    });

    const tbody = table.createTBody();
    agenciesData.forEach(agency => {
      const row = tbody.insertRow();
      [agency.id, agency.name, agency.type, agency.status, agency.city, agency.casesHandled, 
       agency.accuracy > 0 ? `${agency.accuracy}%` : '—'].forEach(text => {
        const cell = row.insertCell();
        cell.textContent = text;
        cell.style.padding = '8px';
      });
    });

    const newWindow = window.open('', '', 'width=800,height=600');
    newWindow.document.write('<html><head><title>Partner Agencies Report</title></head><body>');
    newWindow.document.write('<h2>Partner Agencies Report</h2>');
    newWindow.document.write(table.outerHTML);
    newWindow.document.write('</body></html>');
    newWindow.document.close();
    newWindow.print();
    setExportMenu(null);
  };

  const handleExportExcel = () => {
    const data = agenciesData.map(a => `${a.id}\t${a.name}\t${a.type}\t${a.status}\t${a.city}\t${a.casesHandled}\t${a.accuracy > 0 ? a.accuracy + '%' : '—'}`).join('\n');
    const header = 'ID\tName\tType\tStatus\tCity\tCases Handled\tAccuracy\n';
    const blob = new Blob([header + data], { type: 'application/vnd.ms-excel' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `partner_agencies_${new Date().toISOString().split('T')[0]}.xls`;
    a.click();
    URL.revokeObjectURL(url);
    setExportMenu(null);
  };

  const handleExportCSV = () => {
    const data = agenciesData.map(a => `"${a.id}","${a.name}","${a.type}","${a.status}","${a.city}","${a.casesHandled}","${a.accuracy > 0 ? a.accuracy + '%' : '—'}"`).join('\n');
    const header = '"ID","Name","Type","Status","City","Cases Handled","Accuracy"\n';
    const blob = new Blob([header + data], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `partner_agencies_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    setExportMenu(null);
  };

  const getStatusColor = (status) => ({
    Active: { color: '#059669', bg: '#D1FAE5' },
    Inactive: { color: '#64748b', bg: '#F3F4F6' },
    Pending: { color: '#D97706', bg: '#FEF3C7' },
  }[status] || { color: '#64748b', bg: '#F3F4F6' });

  const columns = useMemo(
    () => [
      {
        accessorKey: 'id',
        header: 'Agency ID',
        size: 120,
      },
      {
        accessorKey: 'name',
        header: 'Agency Name',
        size: 200,
      },
      {
        accessorKey: 'type',
        header: 'Type',
        size: 130,
        Cell: ({ cell }) => {
          const type = cell.getValue();
          const colors = {
            FI: { bg: '#DBEAFE', color: '#0d4689' },
            Valuation: { bg: '#F0FDF4', color: '#16a34a' },
            Legal: { bg: '#FDF2F8', color: '#db2777' },
            PD: { bg: '#FEF3C7', color: '#D97706' },
            FCU: { bg: '#FEE2E2', color: '#DC2626' },
          }[type] || { bg: '#F3F4F6', color: '#64748b' };

          return (
            <Chip
              label={type}
              size="small"
              sx={{
                bgcolor: colors.bg,
                color: colors.color,
                fontWeight: 900,
                fontSize: '0.75rem',
                borderRadius: '8px',
              }}
            />
          );
        },
      },
      {
        accessorKey: 'status',
        header: 'Status',
        size: 120,
        Cell: ({ cell }) => {
          const colors = getStatusColor(cell.getValue());
          return (
            <Chip label={cell.getValue()} size="small" sx={{ bgcolor: colors.bg, color: colors.color, fontWeight: 700 }} />
          );
        },
      },
      {
        accessorKey: 'city',
        header: 'City',
        size: 130,
      },
      {
        accessorKey: 'casesHandled',
        header: 'Cases Handled',
        size: 130,
      },
      {
        accessorKey: 'accuracy',
        header: 'Accuracy',
        size: 110,
        Cell: ({ cell }) => (
          <Typography variant="body2" fontWeight={900} sx={{ color: cell.getValue() >= 90 ? '#059669' : '#D97706' }}>
            {cell.getValue() > 0 ? `${cell.getValue()}%` : '—'}
          </Typography>
        ),
      },
      {
        accessorKey: 'onboardedDate',
        header: 'Onboarded',
        size: 130,
        Cell: ({ cell }) => new Date(cell.getValue()).toLocaleDateString('en-IN'),
      },
      {
        accessorKey: 'actions',
        header: 'Actions',
        size: 160,
        enableSorting: false,
        enableHiding: false,
        Cell: ({ row }) => (
          <Stack direction="row" spacing={1} justifyContent="center">
            {row.original.status === 'Active' && (
              <Tooltip title="Deactivate">
                <IconButton 
                  size="small" 
                  onClick={() => handleDeactivateAgency(row.original.id)}
                  sx={{ bgcolor: '#FEE2E2', color: '#DC2626', '&:hover': { bgcolor: '#FECACA' } }}
                >
                  <Block sx={{ fontSize: 18 }} />
                </IconButton>
              </Tooltip>
            )}
            {row.original.status === 'Pending' && (
              <Tooltip title="Approve">
                <IconButton 
                  size="small"
                  onClick={() => handleApproveAgency(row.original.id)}
                  sx={{ bgcolor: '#D1FAE5', color: '#059669', '&:hover': { bgcolor: '#A7F3D0' } }}
                >
                  <CheckCircle sx={{ fontSize: 18 }} />
                </IconButton>
              </Tooltip>
            )}
            <Tooltip title="View Details">
              <IconButton
                size="small"
                onClick={() => navigate(`/bank-admin/onboard/${row.original.id}`)}
                sx={{ bgcolor: '#F3F4F6', color: '#64748b', '&:hover': { bgcolor: '#E5E7EB' } }}
              >
                <Visibility sx={{ fontSize: 18 }} />
              </IconButton>
            </Tooltip>
          </Stack>
        ),
      },
    ],
    [navigate, agenciesData]
  );

  return (
    <Box sx={{ bgcolor: '#F8FAFC', minHeight: '100vh' }}>
      <SuperAdminPageHeader
        title="Partner Agencies"
        subtitle="Manage and onboard verification agencies (FI/FCU/PD)"
        icon={<Business />}
        breadcrumbs={[{ label: 'Bank Admin', href: '/bank-admin/dashboard' }, { label: 'Partner Agencies' }]}
      />
      <Box sx={{ mx: 3, mt: 2, bgcolor: 'white', border: '1px solid #e2e8f0', borderRadius: 2, overflow: 'hidden' }}>

        {/* Export Menu */}
        <Menu
          anchorEl={exportMenu}
          open={Boolean(exportMenu)}
          onClose={() => setExportMenu(null)}
          PaperProps={{ sx: { borderRadius: 2, mt: 1 } }}
        >
          <MenuItem onClick={handleExportCSV}>
            <ListItemIcon><TableChart fontSize="small" sx={{ color: '#059669' }} /></ListItemIcon>
            <ListItemText><Typography fontWeight={700}>Export as CSV</Typography></ListItemText>
          </MenuItem>
          <MenuItem onClick={handleExportExcel}>
            <ListItemIcon><Description fontSize="small" sx={{ color: '#16a34a' }} /></ListItemIcon>
            <ListItemText><Typography fontWeight={700}>Export as Excel</Typography></ListItemText>
          </MenuItem>
          <MenuItem onClick={handleExportPDF}>
            <ListItemIcon><PictureAsPdf fontSize="small" sx={{ color: '#DC2626' }} /></ListItemIcon>
            <ListItemText><Typography fontWeight={700}>Export as PDF</Typography></ListItemText>
          </MenuItem>
        </Menu>

        {/* MRT Table */}
        <MaterialReactTable
          columns={columns}
          data={agenciesData}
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
            showColumnFilters: false // Initial state
          }}
          enableColumnFilters={true} // Enable functionality
          onShowColumnFiltersChange={setShowColumnFilters} // State updater
          enableColumnActions={false}
          enableDensityToggle={false}
          enableFullScreenToggle={false}
          enableColumnOrdering={false}
          enablePinning={false}
          // Top toolbar with custom actions (LEFT SIDE)
          renderTopToolbarCustomActions={() => (
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', p: 0.5 }}>
              {/* Bulk Upload Button */}
              <Tooltip title="Bulk Upload Partners">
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
                      bgcolor: '#f0fdf4', 
                      borderColor: '#16a34a', 
                      color: '#16a34a',
                      transform: 'translateY(-1px)'
                    },
                  }}
                >
                  <CloudUpload />
                </IconButton>
              </Tooltip>

              {/* Export Button */}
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

              {/* Refresh Button */}
              <Tooltip title="Refresh Data">
                <IconButton
                  onClick={() => window.location.reload()}
                  sx={{
                    bgcolor: '#ffffff',
                    border: '1px solid #cbd5e1',
                    borderRadius: '8px',
                    width: 40,
                    height: 40,
                    color: '#64748b',
                    transition: 'all 0.2s',
                    '&:hover': { 
                      bgcolor: '#f1f5f9', 
                      borderColor: '#64748b', 
                      color: '#0f172a',
                      transform: 'translateY(-1px)'
                    },
                  }}
                >
                  <Refresh />
                </IconButton>
              </Tooltip>

              {/* Onboard New Agency Button */}
              <Tooltip title="Onboard New Agency">
                <IconButton
                  onClick={() => setSelectionDialog(true)}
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
                      borderColor: '#1d4ed8', 
                      color: '#1d4ed8',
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
            sx: { boxShadow: 'none', border: 'none', borderRadius: 0 },
          }}
          muiTableHeadCellProps={{
            sx: { bgcolor: '#fff', color: '#475569', fontFamily: '"Poppins",sans-serif', fontSize: '10px', fontWeight: 700, borderBottom: '2px solid #e2e8f0', py: '8px', px: '8px', textTransform: 'uppercase', letterSpacing: '0.3px' },
          }}
          muiTableBodyCellProps={{
            sx: { borderBottom: '1px solid #f1f5f9', fontFamily: '"Poppins",sans-serif', fontSize: 12, py: '8px', px: '8px' }
          }}
          muiTableBodyRowProps={() => ({
            sx: { '&:hover': { bgcolor: '#f8fafc', cursor: 'pointer' }, transition: '0.2s' },
          })}
          muiTopToolbarProps={{
            sx: { bgcolor: 'white', borderBottom: '1px solid #e2e8f0', minHeight: 48, p: '8px 16px' },
          }}
        />
      </Box>

      {/* Selection Dialog */}
        <Dialog open={selectionDialog} onClose={() => setSelectionDialog(false)} maxWidth="md" fullWidth>
          <DialogTitle sx={{ fontWeight: 900, color: '#1e293b', textAlign: 'center' }}>
            Select Onboarding Type
          </DialogTitle>
          <DialogContent sx={{ py: 4 }}>
            <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', mb: 4 }}>
              Choose the type of partner you want to onboard
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} justifyContent="center">
              {/* Individual Partner Card */}
              <Card
                sx={{
                  flex: 1,
                  maxWidth: 280,
                  borderRadius: 4,
                  border: '2px solid #e2e8f0',
                  cursor: 'pointer',
                  transition: '0.3s',
                  '&:hover': {
                    borderColor: '#0d4689',
                    boxShadow: '0 10px 30px rgba(13, 70, 137, 0.15)',
                    transform: 'translateY(-4px)',
                  },
                }}
                onClick={handleOpenIndividual}
              >
                <CardContent sx={{ p: 4, textAlign: 'center' }}>
                  <Avatar sx={{ width: 80, height: 80, bgcolor: '#DBEAFE', mx: 'auto', mb: 2 }}>
                    <Person sx={{ fontSize: 40, color: '#0d4689' }} />
                  </Avatar>
                  <Typography variant="h6" fontWeight={900} sx={{ color: '#1e293b', mb: 1 }}>
                    Individual Partner
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    Onboard freelance agents or individual contractors
                  </Typography>
                  <Chip label="Agent Enrollment" size="small" sx={{ bgcolor: '#DBEAFE', color: '#0d4689', fontWeight: 700 }} />
                </CardContent>
              </Card>

              {/* Company Partner Card */}
              <Card
                sx={{
                  flex: 1,
                  maxWidth: 280,
                  borderRadius: 4,
                  border: '2px solid #e2e8f0',
                  cursor: 'pointer',
                  transition: '0.3s',
                  '&:hover': {
                    borderColor: '#10b981',
                    boxShadow: '0 10px 30px rgba(16, 185, 129, 0.15)',
                    transform: 'translateY(-4px)',
                  },
                }}
                onClick={handleOpenCompany}
              >
                <CardContent sx={{ p: 4, textAlign: 'center' }}>
                  <Avatar sx={{ width: 80, height: 80, bgcolor: '#D1FAE5', mx: 'auto', mb: 2 }}>
                    <Business sx={{ fontSize: 40, color: '#059669' }} />
                  </Avatar>
                  <Typography variant="h6" fontWeight={900} sx={{ color: '#1e293b', mb: 1 }}>
                    Agency Company
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    Register corporate verification agencies
                  </Typography>
                  <Chip label="Corporate Registration" size="small" sx={{ bgcolor: '#D1FAE5', color: '#059669', fontWeight: 700 }} />
                </CardContent>
              </Card>
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 3, justifyContent: 'center' }}>
            <Button onClick={() => setSelectionDialog(false)} sx={{ fontWeight: 700 }}>
              Cancel
            </Button>
          </DialogActions>
        </Dialog>

        {/* Bulk Upload Dialog */}
        <Dialog 
          open={bulkUploadOpen} 
          onClose={() => setBulkUploadOpen(false)}
          maxWidth="sm"
          fullWidth
          PaperProps={{ sx: { borderRadius: 3 } }}
        >
          <DialogTitle sx={{ fontWeight: 900 }}>Bulk Upload Partners</DialogTitle>
          <DialogContent>
            {!verificationComplete ? (
              <Stack spacing={3} sx={{ mt: 1 }}>
                <TextField
                  fullWidth
                  label="Batch Description"
                  placeholder="e.g., North Region Agencies Batch 1"
                  variant="outlined"
                />
                
                <Box 
                  sx={{ 
                    border: '2px dashed #cbd5e1', 
                    borderRadius: 3, 
                    p: 4, 
                    textAlign: 'center',
                    bgcolor: '#f8fafc',
                    cursor: 'pointer',
                    '&:hover': { bgcolor: '#f1f5f9', borderColor: '#94a3b8' }
                  }}
                  onClick={handleSimulateUpload}
                >
                  <CloudUpload sx={{ fontSize: 48, color: '#64748b', mb: 2 }} />
                  <Typography variant="h6" fontWeight={700} color="#334155">
                    Click to Upload CSV/Excel
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    or drag and drop file here
                  </Typography>
                </Box>
              </Stack>
            ) : (
              <Stack spacing={2} sx={{ mt: 1 }}>
                 <Alert severity="success" sx={{ borderRadius: 2 }}>
                    <Typography fontWeight={700}>File Verified Successfully</Typography>
                    5 valid records found. Ready to import.
                 </Alert>
                 
                 <Box sx={{ border: '1px solid #e2e8f0', borderRadius: 2, overflow: 'hidden' }}>
                    <Stack direction="row" sx={{ bgcolor: '#f1f5f9', p: 1.5, borderBottom: '1px solid #e2e8f0' }}>
                        <Typography variant="caption" fontWeight={700} sx={{ width: '40%' }}>AGENCY NAME</Typography>
                        <Typography variant="caption" fontWeight={700} sx={{ width: '30%' }}>TYPE</Typography>
                        <Typography variant="caption" fontWeight={700} sx={{ width: '30%' }}>STATUS</Typography>
                    </Stack>
                    {[
                        { name: 'Alpha Verifiers', type: 'FI', status: 'Pending' },
                        { name: 'Beta Valuers', type: 'Valuation', status: 'Pending' },
                        { name: 'Gamma Legal', type: 'Legal', status: 'Pending' }
                    ].map((row, i) => (
                        <Stack key={i} direction="row" sx={{ p: 1.5, borderBottom: '1px solid #f1f5f9' }}>
                            <Typography variant="body2" sx={{ width: '40%' }}>{row.name}</Typography>
                            <Typography variant="body2" sx={{ width: '30%' }}>{row.type}</Typography>
                            <Chip label={row.status} size="small" color="warning" sx={{ height: 20, fontSize: '0.65rem' }} />
                        </Stack>
                    ))}
                    <Box sx={{ p: 1, textAlign: 'center', bgcolor: '#f8fafc' }}>
                        <Typography variant="caption" color="text.secondary">+ 2 more records</Typography>
                    </Box>
                 </Box>
              </Stack>
            )}
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <Button onClick={() => setBulkUploadOpen(false)} sx={{ fontWeight: 700 }}>Cancel</Button>
            {!verificationComplete ? (
                <Button 
                    variant="contained" 
                    onClick={handleSimulateUpload}
                    sx={{ bgcolor: '#0d4689', fontWeight: 800 }}
                >
                    Verify & Upload
                </Button>
            ) : (
                <Button 
                    variant="contained" 
                    color="success"
                    onClick={() => {
                        setBulkUploadOpen(false);
                        setVerificationComplete(false);
                        alert('5 Agencies Imported Successfully!');
                    }}
                    sx={{ fontWeight: 800 }}
                >
                    Confirm Import
                </Button>
            )}
          </DialogActions>
        </Dialog>
    </Box>
  );
}
